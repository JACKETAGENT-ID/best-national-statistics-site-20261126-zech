// Page renderers for Nippon Numbers. Each view returns an HTML string for #app.
// All controls are real: they re-render from the data in data.js, no network.
import { INDICATORS, TRENDS, PREFECTURES, COMPARE, SOURCE_LIST } from './data.js';
import { lineChart, barChart } from './charts.js';

function sourceLine(source, year) {
  return `<p class="src">Source: ${source} · ${year}</p>`;
}

function indicatorCard(ind) {
  return `<article class="card">
    <h3>${ind.label}</h3>
    <p class="big">${ind.value}</p>
    <p class="delta">${ind.change}</p>
    <p class="note">${ind.note}</p>
    ${sourceLine(ind.source, ind.year)}
  </article>`;
}

export function dashboardView() {
  const cards = INDICATORS.map(indicatorCard).join('');
  const pop = TRENDS.population;
  const top5 = [...PREFECTURES].sort((a, b) => b.pop - a.pop).slice(0, 5);
  const topRows = top5
    .map((p, i) => `<tr><td>${i + 1}</td><td>${p.name}</td><td class="num">${p.pop.toFixed(2)}m</td><td class="num">${Math.round((p.pop * 1000000) / p.area).toLocaleString('en-US')}</td></tr>`)
    .join('');
  return `
  <section class="hero">
    <p class="eyebrow">Japan · 日本 · National statistics, 1950–2024</p>
    <h1>Nippon Numbers</h1>
    <p class="lede">The numbers behind the world's fourth-largest economy — population, growth, births, longevity and all 47 prefectures, each figure with its source and year.</p>
    <p class="hero-links"><a class="btn" href="#/trends">Explore 75 years of trends</a> <a class="btn ghost" href="#/prefectures">Rank the prefectures</a></p>
  </section>
  <section>
    <h2>Japan at a glance</h2>
    <div class="grid">${cards}</div>
  </section>
  <section class="split">
    <div>
      <h2>Population: peak to decline</h2>
      ${lineChart(pop.points, { label: 'Population 1950–2024' })}
      ${sourceLine(pop.source, '1950–2024')}
      <p class="note">Japan's population peaked at 128.1 million in 2010 and has fallen every year since — down 4.1 million by 2024.</p>
    </div>
    <div>
      <h2>Largest prefectures</h2>
      <div class="table-scroll"><table class="mini"><thead><tr><th>#</th><th>Prefecture</th><th class="num">Population</th><th class="num">Density /km²</th></tr></thead><tbody>${topRows}</tbody></table></div>
      ${sourceLine('Statistics Bureau of Japan', 2024)}
      <p><a href="#/prefectures">See all 47 prefectures →</a></p>
    </div>
  </section>
  <section>
    <h2>Japan vs the world</h2>
    ${barChart(COMPARE[0].rows, { highlight: 'Japan', label: 'Life expectancy by country' })}
    ${sourceLine(COMPARE[0].source, '')}
    <p><a href="#/compare">Compare on GDP, fertility and median age →</a></p>
  </section>`;
}

export function trendsView(state) {
  const key = state.indicator || 'population';
  const range = state.range || 'all';
  const trend = TRENDS[key];
  let points = trend.points;
  if (range !== 'all') {
    const from = Number(range);
    points = points.filter((p) => p[0] >= from);
  }
  const options = Object.entries(TRENDS)
    .map(([k, t]) => `<option value="${k}"${k === key ? ' selected' : ''}>${t.label}</option>`)
    .join('');
  const ranges = [['all', '1950–now'], ['1970', '1970–now'], ['1990', '1990–now'], ['2000', '2000–now']]
    .map(([v, l]) => `<option value="${v}"${v === range ? ' selected' : ''}>${l}</option>`)
    .join('');
  const rows = points
    .map(([y, v]) => `<tr><td>${y}</td><td class="num">${v.toLocaleString('en-US')}</td></tr>`)
    .join('');
  return `
  <h1>Historical trends</h1>
  <p class="lede">Seven decades of Japan's headline statistics. Pick an indicator and a time range — the chart and the table update together.</p>
  <div class="controls">
    <label>Indicator <select id="trend-indicator">${options}</select></label>
    <label>Years <select id="trend-range">${ranges}</select></label>
  </div>
  <h2>${trend.label} <span class="unit">(${trend.unit})</span></h2>
  ${lineChart(points, { label: trend.label })}
  ${sourceLine(trend.source, `${points[0][0]}–${points[points.length - 1][0]}`)}
  <h2>Data table</h2>
  <div class="table-scroll"><table class="data"><thead><tr><th>Year</th><th class="num">${trend.label} (${trend.unit})</th></tr></thead><tbody>${rows}</tbody></table></div>`;
}

export function prefecturesView(state) {
  const sortKey = state.sort || 'pop';
  const dir = state.dir === 'asc' ? 1 : -1;
  const query = (state.q || '').toLowerCase();
  const metric = state.metric || 'pop';
  let rows = PREFECTURES.map((p) => ({ ...p, density: Math.round((p.pop * 1000000) / p.area) }));
  if (query) rows = rows.filter((p) => p.name.toLowerCase().includes(query) || p.capital.toLowerCase().includes(query));
  rows.sort((a, b) => (a[sortKey] < b[sortKey] ? -1 : a[sortKey] > b[sortKey] ? 1 : 0) * dir);
  const head = (key, label) => {
    const arrow = sortKey === key ? (dir === 1 ? ' ▲' : ' ▼') : '';
    const nextDir = sortKey === key && dir === -1 ? 'asc' : 'desc';
    return `<th><a href="#/prefectures?sort=${key}&dir=${nextDir}${query ? `&q=${encodeURIComponent(query)}` : ''}">${label}${arrow}</a></th>`;
  };
  const body = rows
    .map((p, i) => `<tr><td>${i + 1}</td><td>${p.name}</td><td>${p.capital}</td><td class="num">${p.pop.toFixed(2)}</td><td class="num">${p.area.toLocaleString('en-US')}</td><td class="num">${p.density.toLocaleString('en-US')}</td></tr>`)
    .join('');
  const chartRows = [...rows].sort((a, b) => b[metric] - a[metric]).slice(0, 10)
    .map((p) => [p.name, metric === 'pop' ? p.pop : p.density]);
  const metricLabel = metric === 'pop' ? 'Population (millions)' : 'Density (people per km²)';
  return `
  <h1>Prefectures ranked</h1>
  <p class="lede">All 47 prefectures. Click any column header to sort; type in the filter to find one. Tokyo holds 14.18 million people — 27 times Tottori's 0.53 million.</p>
  <div class="controls">
    <label>Filter <input id="pref-filter" type="search" placeholder="Type a prefecture or capital…" value="${state.q || ''}"></label>
    <label>Chart shows <select id="pref-metric"><option value="pop"${metric === 'pop' ? ' selected' : ''}>Population</option><option value="density"${metric === 'density' ? ' selected' : ''}>Density</option></select></label>
  </div>
  <h2>Top 10 by ${metricLabel.toLowerCase()}</h2>
  ${barChart(chartRows, { highlight: 'Tokyo', label: `Top 10 prefectures by ${metricLabel}` })}
  ${sourceLine('Statistics Bureau of Japan', 2024)}
  <h2>All prefectures <span class="unit">(${rows.length} shown)</span></h2>
  <div class="table-scroll"><table class="data"><thead><tr><th>#</th>${head('name', 'Prefecture')}${head('capital', 'Capital')}${head('pop', 'Population (m)')}${head('area', 'Area (km²)')}${head('density', 'Density /km²')}</tr></thead><tbody>${body}</tbody></table></div>
  ${sourceLine('Statistics Bureau of Japan · Geospatial Information Authority of Japan', 2024)}`;
}

export function compareView(state) {
  const key = state.metric || 'life';
  const metric = COMPARE.find((m) => m.id === key) || COMPARE[0];
  const buttons = COMPARE.map((m) => `<a class="chip${m.id === metric.id ? ' active' : ''}" href="#/compare?metric=${m.id}">${m.label.split(' (')[0]}</a>`).join(' ');
  const table = metric.rows
    .map(([c, v], i) => `<tr${c === 'Japan' ? ' class="japan"' : ''}><td>${i + 1}</td><td>${c}</td><td class="num">${v.toLocaleString('en-US')}</td></tr>`)
    .join('');
  return `
  <h1>Japan vs the world</h1>
  <p class="lede">Six economies, four measures. Japan leads the world on longevity, trails the US and Europe on income per head, and ages faster than any of them.</p>
  <div class="controls">${buttons}</div>
  <h2>${metric.label}</h2>
  ${barChart(metric.rows, { highlight: 'Japan', label: metric.label })}
  ${sourceLine(metric.source, '')}
  <div class="table-scroll"><table class="data"><thead><tr><th>#</th><th>Country</th><th class="num">Value</th></tr></thead><tbody>${table}</tbody></table></div>
  <p class="note">Japan is highlighted in red in every chart and table on this page.</p>`;
}

export function sourcesView() {
  const items = SOURCE_LIST.map(
    (s) => `<li><strong>${s.name}</strong> — ${s.what}<br><span class="src">${s.url} · latest data ${s.year}</span></li>`,
  ).join('');
  return `
  <h1>Sources &amp; method</h1>
  <p class="lede">Every figure on this site comes from an official statistics office or an international body, and every page names its source and year next to the number.</p>
  <h2>Where the numbers come from</h2>
  <ul class="sources">${items}</ul>
  <h2>Method notes</h2>
  <ul>
    <li>Population figures are the Statistics Bureau's 1 October estimates; the 2020 census is the last full count.</li>
    <li>GDP per capita is nominal, in current US dollars, from the IMF World Economic Outlook (October 2024 vintage).</li>
    <li>Prefecture density is population divided by land area; area from the Geospatial Information Authority of Japan.</li>
    <li>Life expectancy is period life expectancy at birth from the MHLW life tables.</li>
    <li>Figures are rounded for display; the underlying series keep their published precision.</li>
  </ul>
  <h2>About this site</h2>
  <p>Nippon Numbers is an independent, original statistics portal. It is not affiliated with the Statistics Bureau of Japan or any government body. All charts are drawn in the browser from the numbers on this page — no data is fetched from anywhere else.</p>`;
}
