// Gráficos simples em SVG: barras e linha, com dica ao passar o dedo ou o mouse e tabela com os números.
// Cada gráfico mostra uma coisa só (uma cor), então não precisa de legenda.

const W = 340, H = 198, PL = 38, PR = 14, PT = 32, PB = 24;
const REG = new Map();
let seq = 0, atual = null;
const esc = v => String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const num = v => (Math.round(v * 10) / 10).toLocaleString('pt-BR');
const f = v => +v.toFixed(1);

export function reset() { REG.clear(); seq = 0; atual = null; }

// Passo "redondo" para as linhas de grade (1, 2, 5, 10, 20...).
function passo(faixa, alvo = 4) {
  const bruto = faixa / alvo, pot = 10 ** Math.floor(Math.log10(bruto)), r = bruto / pot;
  return (r <= 1 ? 1 : r <= 2 ? 2 : r <= 5 ? 5 : 10) * pot;
}
function tabela(col, linhas) {
  return `<details class="nums"><summary>Ver os números</summary><table><tr><th>${esc(col[0])}</th><th>${esc(col[1])}</th></tr>${linhas.map(l => `<tr><td>${esc(l[0])}</td><td>${esc(l[1])}</td></tr>`).join('')}</table></details>`;
}
function moldura(id, svg, col, linhas, rotulo) {
  return `<div class="gbox"><div class="chart" data-cid="${id}"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(rotulo)}">${svg}</svg><div class="tip"><b></b><span></span></div></div>${tabela(col, linhas)}</div>`;
}

// data: [{l: rótulo curto do eixo, v: valor, t: nome completo do período}]. ref: {v, l} desenha a linha de meta.
export function bars({data, cor, ref, fmt = num, un = '', inteiro, col = ['Período', 'Valor'], rotulo = 'Gráfico de barras'}) {
  const id = 'g' + (++seq), n = data.length;
  let mx = Math.max(0, ...data.map(d => d.v), ref ? ref.v : 0);
  if (!(mx > 0)) mx = 1;
  let st = passo(mx);
  if (inteiro) st = Math.max(1, Math.round(st));
  const top = Math.ceil(mx / st - 1e-9) * st, pw = W - PL - PR, ph = H - PT - PB, band = pw / n, bw = Math.min(24, band * 0.7);
  const y = v => PT + ph * (1 - v / top), x = i => PL + band * (i + 0.5);
  let s = '';
  for (let v = 0; v <= top + 1e-9; v += st) s += `<line class="gr" x1="${PL}" x2="${W - PR}" y1="${f(y(v))}" y2="${f(y(v))}"/><text class="ax" x="${PL - 6}" y="${f(y(v) + 3.5)}" text-anchor="end">${esc(fmt(v))}</text>`;
  const maior = data.reduce((b, d, i) => d.v > data[b].v ? i : b, 0), rot = n <= 8 ? data.map((d, i) => i) : [maior, n - 1], cada = Math.ceil(n / 6);
  data.forEach((d, i) => {
    const cx = x(i), yy = y(d.v), h = y(0) - yy, r = Math.max(0, Math.min(4, h, bw / 2)), a = f(cx - bw / 2), b = f(cx + bw / 2);
    if (d.v > 0) s += `<path class="bar" data-i="${i}" fill="${cor}" d="M${a},${f(y(0))}V${f(yy + r)}Q${a},${f(yy)} ${f(a + r)},${f(yy)}H${f(b - r)}Q${b},${f(yy)} ${b},${f(yy + r)}V${f(y(0))}Z"/>`;
    if (d.v > 0 && rot.includes(i)) s += `<text class="vl" x="${f(cx)}" y="${f(yy - 5)}" text-anchor="middle">${esc(fmt(d.v))}</text>`;
    if ((n - 1 - i) % cada === 0) s += `<text class="ax" x="${f(cx)}" y="${H - 7}" text-anchor="middle">${esc(d.l)}</text>`;
  });
  if (ref && ref.v > 0) s += `<line class="rf" x1="${PL}" x2="${W - PR}" y1="${f(y(ref.v))}" y2="${f(y(ref.v))}"/><line class="rf" x1="${f(W - PR - ref.l.length * 5.6 - 24)}" x2="${f(W - PR - ref.l.length * 5.6 - 6)}" y1="9" y2="9"/><text class="rft" x="${W - PR}" y="12.5" text-anchor="end">${esc(ref.l)}</text>`;
  s += `<rect class="hit" x="${PL}" y="${PT - 10}" width="${pw}" height="${ph + 14}" fill="transparent"/>`;
  REG.set(id, {tipo: 'bar', pts: data.map((d, i) => ({x: x(i), y: y(d.v), t: d.t || d.l, v: fmt(d.v) + (un ? ' ' + un : '')}))});
  return moldura(id, s, col, data.map(d => [d.t || d.l, fmt(d.v) + (un ? ' ' + un : '')]), rotulo);
}

// data: [{d: 'AAAA-MM-DD', v: valor, t: texto da dica}], já em ordem de data.
export function line({data, cor, fmt = num, un = '', col = ['Data', 'Valor'], rotulo = 'Gráfico de linha'}) {
  const id = 'g' + (++seq), n = data.length;
  const ts = data.map(p => Date.parse(p.d + 'T12:00:00')), t0 = ts[0], t1 = ts[n - 1], vs = data.map(p => p.v);
  let mn = Math.min(...vs), mx = Math.max(...vs);
  if (mn === mx) { mn -= 1; mx += 1; }
  const st = passo(mx - mn, 3), lo = Math.floor(mn / st + 1e-9) * st, hi = Math.ceil(mx / st - 1e-9) * st, pw = W - PL - PR, ph = H - PT - PB;
  const x = i => t1 === t0 ? PL + pw / 2 : PL + pw * (ts[i] - t0) / (t1 - t0), y = v => PT + ph * (1 - (v - lo) / (hi - lo));
  const anos = new Date(t0).getFullYear() !== new Date(t1).getFullYear();
  const dia = i => { const d = new Date(ts[i]); return d.getDate() + '/' + (d.getMonth() + 1) + (anos ? '/' + String(d.getFullYear()).slice(2) : ''); };
  let s = '';
  for (let v = lo; v <= hi + 1e-9; v += st) s += `<line class="gr" x1="${PL}" x2="${W - PR}" y1="${f(y(v))}" y2="${f(y(v))}"/><text class="ax" x="${PL - 6}" y="${f(y(v) + 3.5)}" text-anchor="end">${esc(fmt(v))}</text>`;
  s += `<text class="ax" x="${PL}" y="${H - 7}" text-anchor="start">${dia(0)}</text>`;
  if (n > 1 && t1 !== t0) s += `<text class="ax" x="${W - PR}" y="${H - 7}" text-anchor="end">${dia(n - 1)}</text>`;
  s += `<line class="xh" y1="${PT}" y2="${PT + ph}" style="display:none"/>`;
  if (n > 1) s += `<polyline class="ln" stroke="${cor}" points="${data.map((p, i) => f(x(i)) + ',' + f(y(p.v))).join(' ')}"/>`;
  const ex = x(n - 1), ey = y(vs[n - 1]);
  s += `<circle class="dot" cx="${f(ex)}" cy="${f(ey)}" r="5" fill="${cor}"/>`;
  s += `<text class="rft" x="${W - PR}" y="12.5" text-anchor="end">mais recente: <tspan class="ult">${esc(fmt(vs[n - 1]) + (un ? ' ' + un : ''))}</tspan></text>`;
  s += `<circle class="dot hd" r="5" fill="${cor}" style="display:none"/>`;
  s += `<rect class="hit" x="${PL - 8}" y="${PT - 10}" width="${pw + 16}" height="${ph + 14}" fill="transparent"/>`;
  REG.set(id, {tipo: 'line', pts: data.map((p, i) => ({x: x(i), y: y(p.v), t: p.t || dia(i), v: fmt(p.v) + (un ? ' ' + un : '')}))});
  return moldura(id, s, col, data.map((p, i) => [p.t || dia(i), fmt(p.v) + (un ? ' ' + un : '')]), rotulo);
}

function mostrar(svg, clientX) {
  const box = svg.parentElement, r = REG.get(box.dataset.cid);
  if (!r || !r.pts.length) return;
  if (atual && atual !== box) esconder();
  const bb = svg.getBoundingClientRect(), vx = (clientX - bb.left) / bb.width * W;
  let k = 0;
  r.pts.forEach((p, i) => { if (Math.abs(p.x - vx) < Math.abs(r.pts[k].x - vx)) k = i; });
  const p = r.pts[k], tip = box.querySelector('.tip');
  tip.querySelector('b').textContent = p.v;
  tip.querySelector('span').textContent = p.t;
  tip.style.left = Math.min(86, Math.max(14, p.x / W * 100)) + '%';
  tip.style.top = (Math.max(PT, Math.min(p.y, H - PB)) / H * 100) + '%';
  tip.classList.add('on');
  if (r.tipo === 'bar') svg.querySelectorAll('.bar').forEach(b => b.classList.toggle('hv', +b.dataset.i === k));
  else {
    const xh = svg.querySelector('.xh'), hd = svg.querySelector('.hd');
    xh.setAttribute('x1', f(p.x)); xh.setAttribute('x2', f(p.x)); xh.style.display = '';
    hd.setAttribute('cx', f(p.x)); hd.setAttribute('cy', f(p.y)); hd.style.display = '';
  }
  atual = box;
}
function esconder() {
  if (!atual) return;
  const tip = atual.querySelector('.tip'), xh = atual.querySelector('.xh'), hd = atual.querySelector('.hd');
  if (tip) tip.classList.remove('on');
  if (xh) xh.style.display = 'none';
  if (hd) hd.style.display = 'none';
  atual.querySelectorAll('.bar.hv').forEach(b => b.classList.remove('hv'));
  atual = null;
}
// Liga uma vez só: a dica segue o dedo ou o mouse sobre qualquer gráfico da página.
export function ligar() {
  const mover = e => {
    const svg = e.target instanceof Element ? e.target.closest('.chart svg') : null;
    if (svg) mostrar(svg, e.clientX); else esconder();
  };
  document.addEventListener('pointermove', mover);
  document.addEventListener('pointerdown', mover);
}
