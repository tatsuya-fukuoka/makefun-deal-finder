// Everything that decides which deals show: reading filters from the address, matching them, sorting.

import { percentOff } from './format.js';
import { VERDICTS } from './verdicts.js';

export const DEFAULTS = { q: '', cat: '', store: '', min: 0, verdict: '', sort: 'best' };

export const SORTS = {
  best: { label: 'Best verdict first', by: (a, b) => VERDICTS[a.verdict].rank - VERDICTS[b.verdict].rank || percentOff(b) - percentOff(a) },
  discount: { label: 'Biggest discount', by: (a, b) => percentOff(b) - percentOff(a) },
  cheapest: { label: 'Lowest price', by: (a, b) => a.price - b.price },
  saved: { label: 'Most dollars saved', by: (a, b) => b.was - b.price - (a.was - a.price) },
};

export function parseFilters(queryString) {
  const p = new URLSearchParams(queryString);
  const min = Number(p.get('min'));
  const sort = p.get('sort');
  return {
    q: p.get('q') ?? '',
    cat: p.get('cat') ?? '',
    store: p.get('store') ?? '',
    min: Number.isFinite(min) && min > 0 ? min : 0,
    verdict: p.get('verdict') ?? '',
    sort: sort in SORTS ? sort : 'best',
  };
}

export function filtersToQuery(f) {
  const p = new URLSearchParams();
  for (const key of Object.keys(DEFAULTS)) {
    if (f[key] !== DEFAULTS[key]) p.set(key, String(f[key]));
  }
  return p.toString();
}

function matchesSearch(d, q) {
  if (!q) return true;
  const hay = `${d.title} ${d.store} ${d.category} ${VERDICTS[d.verdict].label}`.toLowerCase();
  return q.toLowerCase().split(/\s+/).filter(Boolean).every((word) => hay.includes(word));
}

export function applyFilters(deals, f) {
  return deals
    .filter((d) => matchesSearch(d, f.q.trim()))
    .filter((d) => !f.cat || d.category === f.cat)
    .filter((d) => !f.store || d.store === f.store)
    .filter((d) => !f.verdict || d.verdict === f.verdict)
    .filter((d) => percentOff(d) >= f.min)
    .sort(SORTS[f.sort].by);
}

export const uniqueSorted = (deals, key) => [...new Set(deals.map((d) => d[key]))].sort();
