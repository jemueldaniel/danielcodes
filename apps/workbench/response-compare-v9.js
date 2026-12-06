(() => {
  'use strict';

  const byId = id => document.getElementById(id);
  const root = byId('wbExplorer');
  if (!root || !byId('output') || !byId('http-status') || !byId('request-summary') || root.dataset.responseCompareReady === 'true') return;
  root.dataset.responseCompareReady = 'true';

  const MAX_RESPONSE_CHARS = 65536;
  const MAX_FIELDS = 64;
  const MAX_DEPTH = 6;
  const MAX_RENDERED_CHANGES = 48;
  const style = document.createElement('style');
  style.textContent = [
    '.wb-compare{margin-top:16px;padding-top:16px;border-top:1px solid #444;display:grid;gap:10px;min-width:0}',
    '.wb-compare__heading{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;flex-wrap:wrap}',
    '.wb-compare__heading h3{margin:0;font-size:15px;letter-spacing:-.02em}',
    '.wb-compare__help,.wb-compare__source{margin:0;color:#bdbdbd;font-size:12px;line-height:1.55}',
    '.wb-compare__button{min-height:40px;padding:8px 12px;border:1px solid #777;border-radius:9px;background:#f5f5f5;color:#111;font:650 13px/1.3 system-ui,sans-serif}',
    '.wb-compare__button:disabled{opacity:.48;cursor:not-allowed}',
    '.wb-compare__button:focus-visible{outline:3px solid #fff;outline-offset:3px}',
    '.wb-compare__state{margin:0;min-height:20px;color:#e5e5e5;font-size:12px;line-height:1.5}',
    '.wb-compare__counts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}',
    '.wb-compare__count{min-width:0;padding:9px 10px;background:#202020;border:1px solid #444;border-radius:9px}',
    '.wb-compare__count span{display:block;color:#bdbdbd;font-size:10px;text-transform:uppercase;letter-spacing:.08em}',
    '.wb-compare__count strong{display:block;margin-top:3px;color:#fff;font-size:20px;font-variant-numeric:tabular-nums}',
    '.wb-compare__items{list-style:none;margin:0;padding:0;display:grid;gap:7px;min-width:0}',
    '.wb-compare__item{display:grid;grid-template-columns:72px minmax(110px,.85fr) minmax(0,1.35fr);gap:8px;align-items:start;padding:9px 10px;border:1px solid #414141;border-radius:9px;background:#1b1b1b;min-width:0}',
    '.wb-compare__kind{font:700 10px/1.45 ui-monospace,Consolas,monospace;letter-spacing:.04em;color:#e5e5e5;text-transform:uppercase}',
    '.wb-compare__path{font:12px/1.5 ui-monospace,Consolas,monospace;color:#fff;overflow-wrap:anywhere}',
    '.wb-compare__values{display:grid;gap:4px;min-width:0}',
    '.wb-compare__value{font:11px/1.5 ui-monospace,Consolas,monospace;color:#c9c9c9;overflow-wrap:anywhere;white-space:pre-wrap}',
    '.wb-compare__empty{padding:12px;border:1px dashed #555;border-radius:9px;color:#bdbdbd;font-size:12px}',
    '@media(max-width:600px){.wb-compare__heading{display:grid}.wb-compare__button{width:100%;text-align:center}.wb-compare__item{grid-template-columns:minmax(0,1fr);gap:4px}.wb-compare__counts{gap:5px}.wb-compare__count{padding:8px}.wb-compare__count strong{font-size:17px}}',
    '@media(prefers-reduced-motion:reduce){.wb-compare *, .wb-compare *::before, .wb-compare *::after{transition:none!important;animation:none!important;scroll-behavior:auto!important}}'
  ].join('\n');
  document.head.appendChild(style);

  const make = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  const section = make('section', 'wb-compare');
  section.setAttribute('aria-labelledby', 'wbCompareTitle');
  const heading = make('div', 'wb-compare__heading');
  const headingText = make('div');
  const title = make('h3', '', 'Compare recent responses');
  title.id = 'wbCompareTitle';
  headingText.append(
    title,
    make('p', 'wb-compare__help', 'Compare the two most recent confirmed JSON responses observed in this tab. Only two bounded snapshots are kept in memory; nothing is persisted or sent.')
  );
  const compareButton = make('button', 'wb-compare__button', 'Compare the last two responses');
  compareButton.type = 'button';
  compareButton.id = 'wbCompareButton';
  compareButton.disabled = true;
  compareButton.setAttribute('aria-describedby', 'wbCompareHelp');
  heading.append(headingText, compareButton);
  const help = make('p', 'wb-compare__help', 'A response must have an observed HTTP status and valid JSON. Each response is bounded to 64 paths and a depth of 6.');
  help.id = 'wbCompareHelp';
  const state = make('p', 'wb-compare__state', 'Waiting for two confirmed JSON responses.');
  state.id = 'wbCompareState';
  state.setAttribute('role', 'status');
  state.setAttribute('aria-live', 'polite');
  const source = make('p', 'wb-compare__source', 'No comparison rendered.');
  source.id = 'wbCompareSource';
  const counts = make('div', 'wb-compare__counts');
  const countNodes = {
    added: make('strong', '', '—'),
    removed: make('strong', '', '—'),
    changed: make('strong', '', '—')
  };
  for (const [label, key] of [['Added', 'added'], ['Removed', 'removed'], ['Changed', 'changed']]) {
    const card = make('div', 'wb-compare__count');
    card.append(make('span', '', label), countNodes[key]);
    counts.appendChild(card);
  }
  const list = make('ol', 'wb-compare__items');
  list.id = 'wbCompareChanges';
  list.setAttribute('aria-label', 'JSON response field changes');
  list.hidden = true;
  section.append(heading, help, state, source, counts, list);
  root.appendChild(section);

  let previous = null;
  let current = null;
  let lastFingerprint = null;
  let scheduled = false;

  function clearSnapshots(message) {
    previous = null;
    current = null;
    compareButton.disabled = true;
    state.textContent = message;
    source.textContent = 'No comparison rendered.';
    countNodes.added.textContent = '—';
    countNodes.removed.textContent = '—';
    countNodes.changed.textContent = '—';
    list.replaceChildren();
    list.hidden = true;
  }

  function inspectResponse() {
    const outputNode = byId('output');
    const statusNode = byId('http-status');
    const summaryNode = byId('request-summary');
    if (!outputNode || !statusNode || !summaryNode) {
      clearSnapshots('Workbench response fields are temporarily unavailable. Comparison was reset.');
      return;
    }
    const statusText = statusNode.textContent.trim();
    const summaryText = summaryNode.textContent.trim();
    const requestCount = byId('wbRequestCount')?.textContent.trim() || '';
    const body = outputNode.textContent;
    const fingerprint = [requestCount, statusText, summaryText, body].join('\u0000');
    if (fingerprint === lastFingerprint) return;
    lastFingerprint = fingerprint;

    if (/Pending/.test(statusText)) {
      state.textContent = previous && current
        ? 'A new request is in progress. The last two confirmed responses remain available.'
        : current
          ? 'A new request is in progress. One confirmed response is retained.'
          : 'Waiting for two confirmed JSON responses.';
      return;
    }
    if (!/^HTTP\s+[1-5]\d\d(?:\s|$)/.test(statusText) || !body.trim()) {
      const untouched = statusText === 'No request' && summaryText === 'No operation sent.' && (!body.trim() || body.trim() === 'No operation sent.' || body.trim() === 'Run a preset API operation to inspect its real JSON response.');
      clearSnapshots(untouched
        ? 'Waiting for two confirmed JSON responses.'
        : /Unknown/.test(statusText)
          ? 'Latest transport outcome is unconfirmed. Comparison was reset.'
          : 'A confirmed HTTP JSON response is needed.');
      return;
    }
    if (body.length > MAX_RESPONSE_CHARS) {
      clearSnapshots('Latest response exceeds the 64 KB comparison limit. Comparison was reset.');
      return;
    }

    let data;
    try {
      data = JSON.parse(body);
    } catch {
      clearSnapshots('Latest response is not valid JSON. Comparison was reset.');
      return;
    }

    previous = current;
    current = {
      data,
      status: statusText,
      operation: summaryText.slice(0, 180)
    };
    compareButton.disabled = !(previous && current);
    state.textContent = previous
      ? 'Two confirmed JSON responses are ready. Press Compare to inspect their differences.'
      : 'One confirmed JSON response captured. A second response is needed.';
    source.textContent = 'Comparison uses the two latest confirmed JSON responses only.';
    countNodes.added.textContent = '—';
    countNodes.removed.textContent = '—';
    countNodes.changed.textContent = '—';
    list.replaceChildren();
    list.hidden = true;
  }

  function scheduleInspection() {
    if (scheduled) return;
    scheduled = true;
    queueMicrotask(() => {
      scheduled = false;
      inspectResponse();
    });
  }

  function flattenJson(value) {
    const fields = new Map();
    let truncated = false;

    function visit(node, path, depth) {
      if (fields.size >= MAX_FIELDS) {
        truncated = true;
        return;
      }
      if (node !== null && typeof node === 'object') {
        if (depth >= MAX_DEPTH) {
          fields.set(path, node);
          truncated = true;
          return;
        }
        const isArray = Array.isArray(node);
        const keys = isArray ? node.map((_, index) => String(index)) : Object.keys(node).sort();
        if (!keys.length) {
          fields.set(path, node);
          return;
        }
        for (const key of keys) {
          if (fields.size >= MAX_FIELDS) {
            truncated = true;
            break;
          }
          const childPath = isArray
            ? path + '[' + key + ']'
            : path + (/^[a-zA-Z_$][\w$]*$/.test(key) ? '.' + key : '[' + JSON.stringify(key) + ']');
          visit(isArray ? node[Number(key)] : node[key], childPath, depth + 1);
        }
        return;
      }
      fields.set(path, node);
    }

    visit(value, '$', 0);
    return { fields, truncated };
  }

  function displayValue(value) {
    let text;
    try {
      text = JSON.stringify(value);
    } catch {
      text = '[unavailable]';
    }
    if (text === undefined) text = 'undefined';
    return text.length > 180 ? text.slice(0, 177) + '...' : text;
  }

  function renderDifference(kind, path, before, after) {
    const item = make('li', 'wb-compare__item');
    item.appendChild(make('span', 'wb-compare__kind', kind));
    item.appendChild(make('code', 'wb-compare__path', path));
    const values = make('div', 'wb-compare__values');
    if (kind !== 'ADDED') values.appendChild(make('span', 'wb-compare__value', 'Before: ' + displayValue(before)));
    if (kind !== 'REMOVED') values.appendChild(make('span', 'wb-compare__value', 'After: ' + displayValue(after)));
    item.appendChild(values);
    return item;
  }

  function renderComparison() {
    if (!previous || !current) {
      clearSnapshots('Two confirmed JSON responses are required.');
      return;
    }
    const before = flattenJson(previous.data);
    const after = flattenJson(current.data);
    const allPaths = new Set([...before.fields.keys(), ...after.fields.keys()]);
    const changes = [];
    let added = 0;
    let removed = 0;
    let changed = 0;

    for (const path of [...allPaths].sort()) {
      const hasBefore = before.fields.has(path);
      const hasAfter = after.fields.has(path);
      if (!hasBefore && hasAfter) {
        added++;
        changes.push({ kind: 'ADDED', path, before: undefined, after: after.fields.get(path) });
      } else if (hasBefore && !hasAfter) {
        removed++;
        changes.push({ kind: 'REMOVED', path, before: before.fields.get(path), after: undefined });
      } else {
        const oldValue = JSON.stringify(before.fields.get(path));
        const newValue = JSON.stringify(after.fields.get(path));
        if (oldValue !== newValue) {
          changed++;
          changes.push({ kind: 'CHANGED', path, before: before.fields.get(path), after: after.fields.get(path) });
        }
      }
    }

    countNodes.added.textContent = String(added);
    countNodes.removed.textContent = String(removed);
    countNodes.changed.textContent = String(changed);
    source.textContent = 'Previous: ' + previous.operation + ' (' + previous.status + ') → Current: ' + current.operation + ' (' + current.status + ').';
    list.replaceChildren();
    if (!changes.length) {
      list.appendChild(make('li', 'wb-compare__empty', 'No field differences found across these two responses.'));
    } else {
      for (const entry of changes.slice(0, MAX_RENDERED_CHANGES)) {
        list.appendChild(renderDifference(entry.kind, entry.path, entry.before, entry.after));
      }
      if (changes.length > MAX_RENDERED_CHANGES) {
        list.appendChild(make('li', 'wb-compare__empty', (changes.length - MAX_RENDERED_CHANGES) + ' additional field changes omitted by the display limit.'));
      }
    }
    if (before.truncated || after.truncated) {
      list.appendChild(make('li', 'wb-compare__empty', 'At least one response reached the 64-path or depth-6 traversal bound. Fields beyond that bound are not compared.'));
    }
    list.hidden = false;
    state.textContent = 'Compared two observed JSON responses: ' + changes.length + ' field differences.';
  }

  compareButton.addEventListener('click', renderComparison);
  // Workbench can replace the response nodes while rendering each request.
  // Observe the page subtree and re-resolve the current nodes every time.
  new MutationObserver(scheduleInspection).observe(document.body, {
    childList: true,
    characterData: true,
    subtree: true
  });
  inspectResponse();
})();
