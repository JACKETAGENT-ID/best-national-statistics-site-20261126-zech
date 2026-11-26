// Nippon Numbers router. Hash routes: #/ (dashboard), #/trends, #/prefectures,
// #/compare, #/sources. Query strings on the hash carry control state, so every
// view is linkable and the back button works.
import { dashboardView, trendsView, prefecturesView, compareView, sourcesView } from './views.js';

const app = document.getElementById('app');
const nav = document.querySelectorAll('nav a');

function parseHash() {
  const raw = location.hash.replace(/^#/, '') || '/';
  const [path, query] = raw.split('?');
  const state = {};
  if (query) {
    for (const pair of query.split('&')) {
      const [k, v] = pair.split('=');
      if (k) state[decodeURIComponent(k)] = decodeURIComponent(v || '');
    }
  }
  return { path, state };
}

function go(path, state) {
  const q = Object.entries(state)
    .filter(([, v]) => v !== undefined && v !== '')
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
    .join('&');
  location.hash = '#' + path + (q ? `?${q}` : '');
}

function render() {
  const { path, state } = parseHash();
  let html;
  if (path === '/trends') html = trendsView(state);
  else if (path === '/prefectures') html = prefecturesView(state);
  else if (path === '/compare') html = compareView(state);
  else if (path === '/sources') html = sourcesView();
  else html = dashboardView();
  app.innerHTML = html;
  nav.forEach((a) => {
    const target = a.getAttribute('href').slice(1);
    a.classList.toggle('current', target === path || (target === '/' && path === '/'));
  });
  window.scrollTo(0, 0);
  wireControls(path, state);
}

function wireControls(path, state) {
  if (path === '/trends') {
    const ind = document.getElementById('trend-indicator');
    const rng = document.getElementById('trend-range');
    if (ind) ind.addEventListener('change', () => go('/trends', { indicator: ind.value, range: rng.value }));
    if (rng) rng.addEventListener('change', () => go('/trends', { indicator: ind.value, range: rng.value }));
  }
  if (path === '/prefectures') {
    const filter = document.getElementById('pref-filter');
    const metric = document.getElementById('pref-metric');
    let timer = null;
    if (filter) {
      filter.addEventListener('input', () => {
        clearTimeout(timer);
        timer = setTimeout(() => go('/prefectures', { ...state, q: filter.value }), 250);
      });
    }
    if (metric) metric.addEventListener('change', () => go('/prefectures', { ...state, metric: metric.value }));
  }
}

window.addEventListener('hashchange', render);
render();
