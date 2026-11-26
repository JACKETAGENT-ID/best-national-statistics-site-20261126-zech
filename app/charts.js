// SVG chart builders for Nippon Numbers. Pure functions: data in, SVG string out.
// No libraries, no network — the charts are drawn from the numbers in data.js.

function niceTicks(min, max, count) {
  const span = max - min || 1;
  const step = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(step)));
  const norm = step / mag;
  const nice = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const size = nice * mag;
  const start = Math.ceil(min / size) * size;
  const ticks = [];
  for (let v = start; v <= max + size * 0.001; v += size) ticks.push(v);
  return ticks;
}

function fmt(v) {
  if (Math.abs(v) >= 1000) return Math.round(v).toLocaleString('en-US');
  if (Number.isInteger(v)) return String(v);
  return v.toFixed(2).replace(/0$/, '');
}

// Line + area chart. points: [[year, value], ...]. Returns an SVG string.
export function lineChart(points, opts = {}) {
  const w = opts.width || 760;
  const h = opts.height || 300;
  const pad = { l: 64, r: 16, t: 18, b: 34 };
  const xs = points.map((p) => p[0]);
  const ys = points.map((p) => p[1]);
  const xMin = Math.min(...xs);
  const xMax = Math.max(...xs);
  let yMin = Math.min(...ys);
  let yMax = Math.max(...ys);
  const padY = (yMax - yMin) * 0.12 || 1;
  yMin -= padY;
  yMax += padY;
  const x = (v) => pad.l + ((v - xMin) / (xMax - xMin || 1)) * (w - pad.l - pad.r);
  const y = (v) => h - pad.b - ((v - yMin) / (yMax - yMin)) * (h - pad.t - pad.b);
  const line = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(p[0]).toFixed(1)},${y(p[1]).toFixed(1)}`).join(' ');
  const area = `${line} L${x(xMax).toFixed(1)},${h - pad.b} L${x(xMin).toFixed(1)},${h - pad.b} Z`;
  const ticks = niceTicks(yMin, yMax, 4);
  const grid = ticks
    .map((t) => `<line x1="${pad.l}" y1="${y(t).toFixed(1)}" x2="${w - pad.r}" y2="${y(t).toFixed(1)}" class="grid"/><text x="${pad.l - 8}" y="${(y(t) + 4).toFixed(1)}" class="tick" text-anchor="end">${fmt(t)}</text>`)
    .join('');
  const xLabels = points
    .filter((_, i) => i % 2 === 0 || i === points.length - 1)
    .map((p) => `<text x="${x(p[0]).toFixed(1)}" y="${h - 10}" class="tick" text-anchor="middle">${p[0]}</text>`)
    .join('');
  const dots = points
    .map((p) => `<circle cx="${x(p[0]).toFixed(1)}" cy="${y(p[1]).toFixed(1)}" r="4" class="dot"><title>${p[0]}: ${fmt(p[1])}</title></circle>`)
    .join('');
  const last = points[points.length - 1];
  const endLabel = `<text x="${x(last[0]).toFixed(1)}" y="${(y(last[1]) - 12).toFixed(1)}" class="endval" text-anchor="end">${fmt(last[1])}</text>`;
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Line chart, ${opts.label || 'trend'}" class="chart">${grid}${xLabels}<path d="${area}" class="area"/><path d="${line}" class="line" fill="none"/>${dots}${endLabel}</svg>`;
}

// Horizontal bar chart. rows: [[label, value], ...]. highlight: label to paint red.
export function barChart(rows, opts = {}) {
  const w = opts.width || 760;
  const rowH = 34;
  const h = rows.length * rowH + 30;
  const padL = opts.labelWidth || 130;
  const max = Math.max(...rows.map((r) => r[1]));
  const bars = rows
    .map(([label, value], i) => {
      const y = 8 + i * rowH;
      const bw = Math.max(2, ((w - padL - 70) * value) / max);
      const cls = label === opts.highlight ? 'bar-hi' : 'bar';
      return `<text x="${padL - 10}" y="${y + 17}" class="barlabel" text-anchor="end">${label}</text><rect x="${padL}" y="${y}" width="${bw.toFixed(1)}" height="20" rx="3" class="${cls}"><title>${label}: ${fmt(value)}</title></rect><text x="${padL + bw + 8}" y="${y + 17}" class="barval">${fmt(value)}</text>`;
    })
    .join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Bar chart, ${opts.label || 'comparison'}" class="chart">${bars}</svg>`;
}
