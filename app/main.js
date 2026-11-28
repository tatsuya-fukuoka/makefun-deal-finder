// Plainprice: a deal finder on two hash routes. The deals live in data.js, so nothing here touches the network.
//
//   #/?q=&cat=&store=&min=&verdict=&sort=   the list, its filters kept in the address so a view can be shared
//   #/deal/<id>                             one deal
//
// window.__shotReady is false while a page renders and true once it is on screen, for screenshot scripts.

import { deals } from './data.js';
import { DEFAULTS, applyFilters, filtersToQuery, parseFilters } from './filters.js';
import { dealPage, listPage, missingPage, results } from './views.js';

const app = document.getElementById('app');

function showResults(filters) {
  document.getElementById('results').innerHTML = results(applyFilters(deals, filters), deals.length);
}

function renderList(queryString) {
  const filters = parseFilters(queryString);
  document.title = 'Plainprice: checked Black Friday deals';
  app.innerHTML = listPage(deals, filters);
  showResults(filters);
  const form = app.querySelector('form.controls');
  const sync = () => {
    const data = new FormData(form);
    const next = { ...DEFAULTS, ...Object.fromEntries(data), min: Number(data.get('min')) };
    const query = filtersToQuery(next);
    history.replaceState(null, '', query ? `#/?${query}` : '#/');
    showResults(next);
  };
  form.addEventListener('input', sync);
  form.addEventListener('change', sync);
}

function render() {
  window.__shotReady = false;
  const hash = location.hash.replace(/^#/, '');
  const match = hash.match(/^\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : 'Not found'} | Plainprice`;
    app.innerHTML = found ? dealPage(found, deals) : missingPage();
  } else {
    renderList(hash.includes('?') ? hash.slice(hash.indexOf('?') + 1) : '');
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
