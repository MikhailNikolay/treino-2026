// Motor do modo corrida: recebe os pontos do GPS e calcula distância, tempo, ritmo
// e quanto foi correndo, andando ou parado. Não mexe na tela.
//
// Como funciona: cada ponto do GPS passa por um filtro que tira o tremor. A distância só conta
// quando a posição filtrada se afasta alguns metros do último ponto aceito (o "trecho"). O tempo
// de cada trecho vai para correndo, andando ou parado conforme a velocidade média dele.

export const LIM = {
  parado: 0.7,    // abaixo disso (m/s) conta como parado  (~2,5 km/h)
  corrida: 1.9,   // a partir disso (m/s) conta como corrida (~6,8 km/h)
  acc: 35,        // precisão máxima aceita do GPS, em metros
  salto: 12,      // velocidade impossível a pé (m/s): descarta o trecho
  passo: 8,       // tamanho mínimo de um trecho, em metros
  q: 3            // quanto a posição pode mudar por segundo (m/s), para o filtro
};
const RAD = Math.PI / 180, RT = 6371000;

export function metros(a, b) {
  const dLat = (b.lat - a.lat) * RAD, dLon = (b.lon - a.lon) * RAD;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * RAD) * Math.cos(b.lat * RAD) * Math.sin(dLon / 2) ** 2;
  return 2 * RT * Math.asin(Math.sqrt(h));
}

export function novo() {
  return {est: 'pronto', ini: 0, ms: 0, dist: 0, c: {ms: 0, m: 0}, a: {ms: 0, m: 0}, p: {ms: 0}, x: {ms: 0},
    splits: [], kmMs: 0, path: [0, 0], o: null, k: null, anc: null, tSeg: 0, vel: 0, vmax: 0, acc: null, tfix: 0, tick: 0};
}
export function iniciar(r, now) {
  if (!r.ini) r.ini = now;
  if (r.k && now - r.k.t > 10000) r.k = null;
  r.anc = r.k ? {lat: r.k.lat, lon: r.k.lon} : null;
  r.est = 'on'; r.tick = now; r.tSeg = now; r.vel = 0;
}
// Em que categoria está o tempo ainda não fechado (desde o último trecho aceito).
function palpite(r, now) {
  if (now - r.tfix > 12000) return 'x';
  const pend = now - r.tSeg, esperado = r.vel > 0 ? 20000 / r.vel : 0;
  if (pend > Math.max(6000, esperado)) return 'p';
  return r.vel >= LIM.corrida ? 'c' : r.vel >= LIM.parado ? 'a' : 'p';
}
export function pausar(r, now) {
  tique(r, now);
  if (r.est === 'on') { r[palpite(r, now)].ms += Math.max(0, now - r.tSeg); r.tSeg = now; }
  r.est = 'pausa'; r.vel = 0;
}
// Velocidade do momento, em m/s (zero se parece parado).
export function velAgora(r, now) { const g = r.est === 'on' ? palpite(r, now) : 'p'; return g === 'c' || g === 'a' ? r.vel : 0; }

// Um ponto novo do GPS: f = {lat, lon, acc, speed, t}. Devolve 'km' quando fecha um quilômetro.
export function ponto(r, f) {
  r.acc = f.acc;
  if (!(f.acc <= LIM.acc)) return null;
  r.tfix = f.t;
  if (!r.k || f.t - r.k.t > 15000) r.k = {lat: f.lat, lon: f.lon, v: f.acc * f.acc, t: f.t};
  else {
    const dt = (f.t - r.k.t) / 1000;
    if (dt > 0) {
      r.k.v += dt * LIM.q * LIM.q;
      const g = r.k.v / (r.k.v + f.acc * f.acc);
      r.k.lat += g * (f.lat - r.k.lat); r.k.lon += g * (f.lon - r.k.lon); r.k.v *= 1 - g; r.k.t = f.t;
    }
  }
  const pos = {lat: r.k.lat, lon: r.k.lon};
  if (r.est !== 'on') { r.anc = pos; return null; }
  if (!r.o) r.o = pos;
  if (!r.anc) { r.anc = pos; return null; }
  const d = metros(r.anc, pos), dt = (f.t - r.tSeg) / 1000;
  if (dt <= 0) return null;
  const vg = f.speed != null && f.speed >= 0 ? f.speed : null;
  if (vg != null && vg < 0.4 && d < 20) return null;                  // o GPS diz que está parado
  if (d < Math.max(LIM.passo, Math.min(f.acc, 15))) return null;      // ainda perto demais do último ponto
  const v = d / dt;
  if (v > LIM.salto) { r.x.ms += f.t - r.tSeg; r.tSeg = f.t; r.anc = pos; return null; }   // salto do GPS
  const k = v >= LIM.corrida ? 'c' : v >= LIM.parado ? 'a' : 'p';
  r[k].ms += f.t - r.tSeg; r.tSeg = f.t;
  r.dist += d; r[k === 'c' ? 'c' : 'a'].m += d;
  r.vel = r.vel && k !== 'p' ? r.vel * 0.4 + v * 0.6 : v;
  if (dt < 15 && f.acc <= 20) r.vmax = Math.max(r.vmax, vg != null ? vg : v);
  r.anc = pos;
  // desenho do percurso: metros a partir do ponto de partida (não guarda o lugar de verdade)
  const x = (pos.lon - r.o.lon) * RAD * RT * Math.cos(r.o.lat * RAD), y = (pos.lat - r.o.lat) * RAD * RT;
  r.path.push(Math.round(x), Math.round(y));
  if (r.path.length > 1200) { const q = []; for (let i = 0; i < r.path.length; i += 4) q.push(r.path[i], r.path[i + 1]); r.path = q; }
  let ev = null;
  while (r.dist >= (r.splits.length + 1) * 1000) { r.splits.push(Math.round((r.ms - r.kmMs) / 1000)); r.kmMs = r.ms; ev = 'km'; }
  return ev;
}

// Chamado a cada instante com a hora atual: soma o tempo total da corrida.
export function tique(r, now) {
  if (r.est !== 'on') { r.tick = now; return; }
  r.ms += Math.max(0, now - (r.tick || now));
  r.tick = now;
}

// O que fica guardado: s = segundos, m = metros; c/a = [segundos, metros] correndo e andando;
// p = segundos parado; x = segundos sem sinal; sp = segundos de cada km; path = desenho do percurso.
export function resumo(r, now) {
  const t = {c: r.c.ms, a: r.a.ms, p: r.p.ms, x: r.x.ms}, s = v => Math.round(v / 1000);
  if (r.est === 'on' && now) t[palpite(r, now)] += Math.max(0, now - r.tSeg);
  return {ini: r.ini, s: s(r.ms), m: Math.round(r.dist), c: [s(t.c), Math.round(r.c.m)], a: [s(t.a), Math.round(r.a.m)],
    p: s(t.p), x: s(t.x), sp: r.splits.slice(), vmax: Math.round(r.vmax * 10) / 10, path: r.path.slice()};
}
