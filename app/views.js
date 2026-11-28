// HTML for each part of the page, built from deal data and the current filters. Every value is escaped.

import { VERDICTS, verdictOrder } from './verdicts.js';
import { SORTS, uniqueSorted } from './filters.js';
import { checkedLabel, escapeHtml as e, percentOff, saved, usd } from './format.js';

const MIN_STEPS = [0, 20, 30, 40, 50, 60];

const options = (values, current, any) =>
  `<option value="">${e(any)}</option>` +
  values.map((v) => `<option value="${e(v)}"${v === current ? ' selected' : ''}>${e(v)}</option>`).join('');

export function badge(verdict) {
  const v = VERDICTS[verdict];
  return `<span class="badge badge-${verdict}" title="${e(v.hint)}"><span aria-hidden="true">${v.glyph}</span> ${e(v.label)}</span>`;
}

export function masthead(deals) {
  const counts = verdictOrder.map((k) => `<li>${badge(k)} <b>${deals.filter((d) => d.verdict === k).length}</b></li>`).join('');
  const stores = new Set(deals.map((d) => d.store)).size;
  return `<header class="masthead">
  <div class="brand"><a href="#/" class="wordmark">Plainprice</a><span class="tag">Black Friday deals, with the receipts.</span></div>
  <p class="lede">${deals.length} deals at ${stores} stores, each read at the store or in a source that names it on Nov 28 (JST). Every one carries a verdict and the evidence behind it.</p>
  <ul class="tally" aria-label="Verdicts">${counts}</ul>
</header>`;
}

export function controls(deals, f) {
  const steps = MIN_STEPS.map((n) => `<option value="${n}"${n === f.min ? ' selected' : ''}>${n === 0 ? 'Any discount' : `${n}% off or more`}</option>`).join('');
  const verdicts = verdictOrder.map((k) => `<option value="${k}"${k === f.verdict ? ' selected' : ''}>${e(VERDICTS[k].label)}</option>`).join('');
  const sorts = Object.entries(SORTS).map(([k, s]) => `<option value="${k}"${k === f.sort ? ' selected' : ''}>${e(s.label)}</option>`).join('');
  return `<form class="controls" role="search" onsubmit="return false">
  <label class="field search"><span>Search</span><input type="search" name="q" value="${e(f.q)}" placeholder="Product, store or category" autocomplete="off"></label>
  <label class="field"><span>Category</span><select name="cat">${options(uniqueSorted(deals, 'category'), f.cat, 'All categories')}</select></label>
  <label class="field"><span>Store</span><select name="store">${options(uniqueSorted(deals, 'store'), f.store, 'All stores')}</select></label>
  <label class="field"><span>Minimum discount</span><select name="min">${steps}</select></label>
  <label class="field"><span>Verdict</span><select name="verdict"><option value="">Any verdict</option>${verdicts}</select></label>
  <label class="field"><span>Sort by</span><select name="sort">${sorts}</select></label>
</form>`;
}

export function card(d) {
  return `<li class="card">
  <div class="card-top"><span class="store">${e(d.store)}</span><span class="cat">${e(d.category)}</span></div>
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${e(d.title)}</a></h3>
  <p class="prices"><span class="now">${usd(d.price)}</span><s class="was" title="Usual price">${usd(d.was)}</s><span class="off">${percentOff(d)}% off</span></p>
  <p class="verdict">${badge(d.verdict)}<span class="evidence">${e(d.evidence)}</span></p>
  <p class="foot"><span class="checked">Checked ${e(checkedLabel(d.checked))}</span><a class="go" href="${e(d.url)}" rel="noopener noreferrer" target="_blank">View at ${e(d.store)} <span aria-hidden="true">↗</span></a></p>
</li>`;
}

export function results(shown, total) {
  const summary = `<p class="count" role="status">Showing <b>${shown.length}</b> of ${total} deals</p>`;
  if (shown.length === 0) {
    return `${summary}<div class="empty"><p>No deal matches those filters.</p><p><a href="#/">Clear all filters</a></p></div>`;
  }
  return `${summary}<ul class="grid">${shown.map(card).join('')}</ul>`;
}

export function listPage(deals, f) {
  return `${masthead(deals)}${controls(deals, f)}<section id="results" aria-live="polite"></section>
<footer class="foot-note"><p><b>How to read a verdict.</b> ${verdictOrder.map((k) => `${badge(k)} ${e(VERDICTS[k].hint)}`).join(' ')}</p>
<p>Prices are what each store, or the source named on the deal, showed when read; they move fast and some Best Buy offers end Nov 28. Confirm at checkout.</p></footer>`;
}

function sameProduct(d, deals) {
  const others = deals.filter((o) => d.group && o.group === d.group && o.id !== d.id);
  if (others.length === 0) return '';
  const rows = others.map((o) => `<li><a href="#/deal/${encodeURIComponent(o.id)}">${e(o.store)}</a> <b>${usd(o.price)}</b> ${badge(o.verdict)}</li>`).join('');
  return `<section class="compare"><h2>Same product, other stores</h2><ul>${rows}</ul></section>`;
}

export function dealPage(d, deals) {
  const note = d.note ? `<p class="note">${e(d.note)}</p>` : '';
  const wasNote = d.wasNote ? `<p class="note">Usual price: ${e(d.wasNote)}</p>` : '';
  const ends = d.ends ? `<div><dt>Timing</dt><dd>${e(d.ends)}</dd></div>` : '';
  return `<nav class="crumbs"><a href="#/">← All deals</a></nav>
<article class="detail">
  <p class="card-top"><span class="store">${e(d.store)}</span><span class="cat">${e(d.category)}</span></p>
  <h1>${e(d.title)}</h1>
  <p class="prices big"><span class="now">${usd(d.price)}</span><s class="was">${usd(d.was)}</s><span class="off">${percentOff(d)}% off · save ${usd(saved(d))}</span></p>
  <section class="verdict-box verdict-${d.verdict}"><h2>${badge(d.verdict)}</h2><p>${e(d.evidence)}</p></section>
  ${note}${wasNote}
  <dl class="facts">
    <div><dt>Store</dt><dd>${e(d.store)}</dd></div>
    <div><dt>Checked</dt><dd>${e(checkedLabel(d.checked))}</dd></div>
    <div><dt>Price read in</dt><dd><a href="${e(d.source.url)}" rel="noopener noreferrer" target="_blank">${e(d.source.name)}</a> (${e(d.source.date)})</dd></div>
    ${ends}
  </dl>
  <p><a class="go big-go" href="${e(d.url)}" rel="noopener noreferrer" target="_blank">View at ${e(d.store)} <span aria-hidden="true">↗</span></a></p>
  ${sameProduct(d, deals)}
</article>`;
}

export function missingPage() {
  return `<nav class="crumbs"><a href="#/">← All deals</a></nav><div class="empty"><h1>No such deal</h1><p>That address does not match a deal we checked.</p></div>`;
}
