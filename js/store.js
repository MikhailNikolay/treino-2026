// Dados: carregar, salvar, importar o formato antigo e calcular sequência, XP, recordes e metas.
import {EX, WORKOUTS, TIERS, BADGES, LEVELS, MISSOES} from './data.js';

const KEY = 'treino_v3';
const OLD_KEY = 'treino2026_v2';
const V2_DIA = {1: 'A', 2: 'B', 3: 'C', 5: 'D'};
const DEFAULTS = {metaForca: 4, metaCardio: 5, cardioMin: 12, cardioKm: 2.1, tier: 35, som: true, notif: false, voz: true};

// ---------- datas ----------
const pad = n => String(n).padStart(2, '0');
export const iso = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
export const pd = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
export const today = () => iso(new Date());
export const add = (s, n) => { const d = pd(s); d.setDate(d.getDate() + n); return iso(d); };
export const diff = (a, b) => Math.round((pd(b) - pd(a)) / 864e5);
export const monday = s => add(s, -((pd(s).getDay() + 6) % 7));
export const num = v => { const x = parseFloat(String(v ?? '').replace(',', '.')); return isNaN(x) ? NaN : x; };
export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

// ---------- carregar e salvar ----------
function blank() { return {v: 3, sessions: {}, cardio: {}, body: {}, settings: {}, active: null, meta: {criado: Date.now()}}; }
function normalize(d) {
  d.v = 3;
  for (const k of ['sessions', 'cardio', 'body', 'food', 'settings', 'meta']) if (!d[k] || typeof d[k] !== 'object') d[k] = {};
  d.settings = {...DEFAULTS, ...d.settings};
  d.settings.troca = {...(d.settings.troca || {})};
  if (d.active === undefined) d.active = null;
  if (d.run === undefined) d.run = null;
  return d;
}
function load() {
  let d = null;
  try { d = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
  if (!d || d.v !== 3) {
    d = blank();
    try { const old = JSON.parse(localStorage.getItem(OLD_KEY)); if (old && old.days) { d.meta.importouAntigo = mergeV2(d, old); } } catch (e) {}
  }
  return normalize(d);
}
export let db = load();

let saveT, onSaved = () => {};
export function setOnSaved(fn) { onSaved = fn; }
export function saveNow(quiet) {
  clearTimeout(saveT);
  try { localStorage.setItem(KEY, JSON.stringify(db)); onSaved(true, quiet); } catch (e) { onSaved(false, quiet); }
}
export function save() { clearTimeout(saveT); saveT = setTimeout(saveNow, 200); }
export function wipe() { localStorage.removeItem(KEY); db = normalize(blank()); saveNow(); }

// ---------- importar ----------
export function mergeV2(d, old) {
  let n = 0;
  for (const [date, r] of Object.entries(old.days || {})) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !r) continue;
    const items = [];
    for (const [ex, sets] of Object.entries(r.sets || {})) {
      const def = EX[ex], kg = num(r.kg && r.kg[ex]), arr = [];
      for (const k of Object.keys(sets).sort((a, b) => a - b)) {
        const v = num(sets[k]);
        if (!(v > 0)) continue;
        const s = def && def.load === 'tempo' ? {s: v} : {r: v};
        if (kg > 0 && s.r) s.kg = kg;
        arr.push(s);
      }
      const note = r.var && r.var[ex] ? String(r.var[ex]).trim() : '';
      if (arr.length || note) items.push(note ? {ex, sets: arr, note} : {ex, sets: arr});
    }
    for (const [ex, note] of Object.entries(r.var || {})) {
      if (note && !items.find(i => i.ex === ex)) items.push({ex, sets: [], note: String(note).trim()});
    }
    const id = 'v2-' + date;
    if (items.some(i => i.sets.length) && !d.sessions[id]) {
      const letra = V2_DIA[pd(date).getDay()];
      const note = [r.dor, r.notas].filter(Boolean).map(x => String(x).trim()).join(' · ');
      d.sessions[id] = {id, date, start: pd(date).getTime() + 12 * 36e5, w: 'antigo',
        rot: letra ? 'Treino ' + letra + ' (plano antigo)' : 'Plano antigo', items, updatedAt: Date.now()};
      if (r.borgF) d.sessions[id].borg = r.borgF;
      if (note) d.sessions[id].note = note;
      n++;
    }
    const min = num(r.run && r.run.min), km = num(r.run && r.run.km), alt = num(r.alt);
    if ((min > 0 || km > 0 || alt > 0) && !d.cardio[date]) {
      const c = {updatedAt: Date.now()};
      if (min > 0) c.min = min; else if (alt > 0) c.min = alt;
      if (km > 0) c.km = km;
      d.cardio[date] = c;
    }
  }
  const start = old.settings && old.settings.start;
  if (start && /^\d{4}-\d{2}-\d{2}$/.test(start)) {
    for (const [w, m] of Object.entries(old.weekly || {})) {
      const date = +w === 0 ? start : add(start, (+w - 1) * 7 + 6), b = {};
      for (const k of ['peso', 'cintura', 'quadril']) { const v = num(m[k]); if (v > 0) b[k] = v; }
      if (Object.keys(b).length && !d.body[date]) d.body[date] = {...b, updatedAt: Date.now()};
    }
  }
  return n;
}
function mergeV3(d, o) {
  let n = 0;
  for (const k of ['sessions', 'cardio', 'body', 'food']) {
    for (const [id, r] of Object.entries(o[k] || {})) {
      const mine = d[k][id];
      if (!mine || (r.updatedAt || 0) > (mine.updatedAt || 0)) { d[k][id] = r; n++; }
    }
  }
  return n;
}
// Junta um arquivo de backup (novo ou antigo) com o que já existe. Nunca apaga nada.
export function importText(txt) {
  const o = JSON.parse(txt);
  let n;
  if (o && o.v === 3 && o.sessions) n = mergeV3(db, o);
  else if (o && o.days) n = mergeV2(db, o);
  else throw new Error('formato');
  if (db.meta.sync) db.meta.sync.pushedAt = 0;
  saveNow();
  return n;
}
export function exportText() {
  const {active, run, meta, ...rest} = db, {sync: fora, ...m} = meta;
  return JSON.stringify({...rest, meta: m, exportado: new Date().toISOString()});
}

// ---------- consultas ----------
export const exName = id => (EX[id] && EX[id].n) || id;
export const countSets = s => s.items.reduce((a, it) => a + it.sets.length, 0);
export function sessionsSorted() {
  return Object.values(db.sessions).filter(s => !s.deleted && s.items && countSets(s) > 0)
    .sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : (a.start || 0) - (b.start || 0));
}
export function buildPlan(w, tier) {
  const T = TIERS[tier] || TIERS[35], tr = db.settings.troca || {};
  return WORKOUTS[w].ex.slice(0, T.n).map(([ex, n]) => {
    const alt = tr[ex] && EX[tr[ex]] ? tr[ex] : null;
    return alt ? {ex: alt, n: Math.min(n, T.max), orig: ex} : {ex, n: Math.min(n, T.max)};
  });
}
export function planMinutes(w, tier) {
  const secs = buildPlan(w, tier).reduce((a, p) => a + p.n * (40 + EX[p.ex].rest), 0);
  return Math.round(secs / 60 + 3);
}
export function nextWorkout() {
  const S = sessionsSorted();
  for (let i = S.length - 1; i >= 0; i--) if (WORKOUTS[S[i].w]) return S[i].w === 'A' ? 'B' : 'A';
  return 'A';
}
export function lastSets(ex, exceptId) {
  const S = sessionsSorted();
  for (let i = S.length - 1; i >= 0; i--) {
    if (S[i].id === exceptId) continue;
    const it = S[i].items.find(x => x.ex === ex && x.sets.length);
    if (it) return {date: S[i].date, sets: it.sets};
  }
  return null;
}
export const sessionLabel = s => s.rot || (WORKOUTS[s.w] ? WORKOUTS[s.w].nome : 'Treino livre');
export const cardioDone = c => !!c && !c.deleted && (c.min > 0 || c.km > 0);
export const cardioMeta = c => cardioDone(c) && ((c.min || 0) >= db.settings.cardioMin || (c.km || 0) >= db.settings.cardioKm);

function missoesDe(k, w) {
  const idx = Math.round(diff('2026-01-05', k) / 7), n = MISSOES.length;
  return [0, 2, 4].map(o => {
    const m = MISSOES[(((idx + o) % n) + n) % n], v = m.val(w);
    return {id: m.id, n: m.n, meta: m.meta, v: Math.min(v, m.meta), ok: v >= m.meta};
  });
}
export function score(e, st) {
  if (!e) return st.kg > 0 ? st.kg * (1 + (st.r || 0) / 30) : (st.r || st.s || 0);
  if (e.load === 'tempo') return st.s || 0;
  if (e.load === 'corpo') return (st.r || 0) + (st.kg > 0 ? st.kg : 0);
  return st.kg > 0 ? st.kg * (1 + (st.r || 0) / 30) : 0;
}
export function volume(e, st) {
  if (!(st.kg > 0) || !(st.r > 0)) return 0;
  return st.kg * st.r * (e && e.load === 'halter' && !e.um ? 2 : 1);
}
export function sessionVolume(s) { return s.items.reduce((a, it) => a + it.sets.reduce((b, st) => b + volume(EX[it.ex], st), 0), 0); }

export function levelInfo(xp) {
  let lvl = 1, need = 200, base = 0;
  while (xp >= base + need) { base += need; lvl++; need = 200 + 100 * (lvl - 1); }
  return {lvl, into: xp - base, need, titulo: LEVELS[Math.min(lvl - 1, LEVELS.length - 1)]};
}

// ---------- peso e dados para a alimentação ----------
export function pesoAtual() {
  let d0 = '', v = 0;
  for (const [d, b] of Object.entries(db.body)) if (b && !b.deleted && b.peso > 0 && d >= d0) { d0 = d; v = b.peso; }
  return v;
}
export function setPeso(v) {
  const d = today(), b = {...(db.body[d] || {}), peso: v, updatedAt: Date.now()};
  delete b.deleted; db.body[d] = b; save();
}
export function perfil() {
  const s = db.settings;
  return {peso: pesoAtual(), altura: s.altura, idade: s.nasc ? new Date().getFullYear() - s.nasc : 0, sexo: s.sexo || 'm', treinos: s.metaForca, objetivo: s.objetivo || 'manter'};
}

// ---------- medidas do corpo e séries para os gráficos ----------
export const MEDIDAS = [['peso', 'Peso', 'kg'], ['cintura', 'Cintura', 'cm'], ['peito', 'Peito', 'cm'], ['ombros', 'Ombros', 'cm'], ['braco', 'Braço', 'cm'], ['coxa', 'Coxa', 'cm']];
export function bodyList() {
  return Object.entries(db.body).filter(([d, b]) => b && !b.deleted && /^\d{4}-\d{2}-\d{2}$/.test(d)).sort((a, b) => a[0] < b[0] ? -1 : 1);
}
export function setBody(date, vals) {
  const b = {updatedAt: Date.now()};
  for (const [k] of MEDIDAS) if (vals[k] > 0) b[k] = vals[k];
  if (Object.keys(b).length === 1) b.deleted = true;
  db.body[date] = b; saveNow();
}
// Melhor série de cada treino para um exercício: v = força estimada (kg), repetições ou segundos.
export function exSerie(ex) {
  const e = EX[ex], out = [];
  for (const s of sessionsSorted()) {
    const it = s.items.find(x => x.ex === ex && x.sets.length);
    if (!it) continue;
    let mx = 0, best = null;
    for (const st of it.sets) { const sc = score(e, st); if (sc > mx) { mx = sc; best = st; } }
    if (best) out.push({d: s.date, v: Math.round(mx * 10) / 10, set: best});
  }
  return out;
}

// ---------- sincronização entre aparelhos ----------
// Cada registro (treino, cárdio, medida) sobe com a hora em que foi alterado; vale sempre o mais novo.
export const SYNC_URL = 'https://treino-sync.lamamuniz2304.workers.dev/sync';
const SYNCED = ['metaForca', 'metaCardio', 'cardioMin', 'cardioKm', 'troca', 'altura', 'nasc', 'sexo', 'objetivo'];
const ALFA = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
export const normCode = s => String(s || '').toUpperCase().replace(/[^0-9A-Z]/g, '');
export const validCode = s => /^[2-9A-HJ-NP-Z]{12}$/.test(s);
export const fmtCode = s => s.replace(/(.{4})(?=.)/g, '$1-');
export function newCode() { const a = new Uint8Array(12); crypto.getRandomValues(a); return Array.from(a, x => ALFA[x % 32]).join(''); }
export function setS(k, v) { db.settings[k] = v; if (SYNCED.includes(k)) db.settings.ts = Date.now(); save(); }
export function touchS() { db.settings.ts = Date.now(); }

function dirty(desde) {
  const out = [];
  for (const k of ['sessions', 'cardio', 'body', 'food']) {
    for (const [id, r] of Object.entries(db[k])) { const ts = r.updatedAt || 1; if (ts > desde) out.push({k, id, ts, d: JSON.stringify(r)}); }
  }
  const s = db.settings;
  if ((s.ts || 0) > desde) { const d = {}; for (const k of SYNCED) d[k] = s[k]; out.push({k: 'settings', id: 'main', ts: s.ts, d: JSON.stringify(d)}); }
  return out;
}
// Dois aparelhos podem ter o mesmo dia do site antigo com exercícios diferentes: junta em vez de escolher um.
function unir(novo, velho) {
  const items = novo.items.map(x => ({...x})), porEx = new Map(items.map(x => [x.ex, x]));
  for (const it of velho.items) {
    const o = porEx.get(it.ex);
    if (!o) items.push(it);
    else if (it.sets.length > o.sets.length) Object.assign(o, it, o.note && !it.note ? {note: o.note} : {});
    else if (!o.note && it.note) o.note = it.note;
  }
  return {...velho, ...novo, items};
}
function applyRemote(recs) {
  let n = 0;
  for (const r of recs) {
    let d;
    try { d = JSON.parse(r.d); } catch (e) { continue; }
    if (!d || typeof d !== 'object') continue;
    if (r.k === 'settings') {
      if (r.ts > (db.settings.ts || 0)) { for (const k of SYNCED) if (d[k] !== undefined) db.settings[k] = d[k]; db.settings.ts = r.ts; n++; }
      continue;
    }
    if (!['sessions', 'cardio', 'body', 'food'].includes(r.k)) continue;
    const mine = db[r.k][r.id];
    if (!mine) { db[r.k][r.id] = d; n++; continue; }
    const mt = mine.updatedAt || 1;
    if (r.k === 'sessions' && r.id.startsWith('v2-') && !mine.deleted && !d.deleted && !mine.ed && !d.ed && mine.items && d.items) {
      const sa = JSON.stringify(mine.items), sb = JSON.stringify(d.items);
      if (sa !== sb) {
        const meuNovo = mt > r.ts || (mt === r.ts && sa > sb), u = meuNovo ? unir(mine, d) : unir(d, mine), su = JSON.stringify(u.items);
        if (su === sb) { if (r.ts > mt) { db.sessions[r.id] = d; n++; } }
        else if (su !== sa) { u.updatedAt = Date.now(); db.sessions[r.id] = u; n++; }
        continue;
      }
    }
    if (r.ts > mt) { db[r.k][r.id] = d; n++; }
  }
  return n;
}
let sincronizando = false;
export async function sync(opts = {}) {
  const m = db.meta.sync;
  if (!m || !m.code || sincronizando) return null;
  sincronizando = true;
  try {
    const t0 = Date.now(), fila = dirty(m.pushedAt || 0);
    let since = m.since || 0, changed = 0, mais = true, criar = !!opts.criar;
    while (mais || fila.length) {
      const parte = [];
      let tam = 0;
      while (fila.length && parte.length < 300 && tam + fila[0].d.length < 900000) { tam += fila[0].d.length; parte.push(fila.shift()); }
      if (!parte.length && fila.length) fila.shift();   // registro grande demais: pula
      const res = await fetch(SYNC_URL, {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({code: m.code, since, criar, recs: parte})});
      const j = await res.json().catch(() => ({}));
      if (!res.ok || !j.ok) throw Object.assign(new Error(j.erro || 'falha'), {erro: j.erro || 'falha'});
      changed += applyRemote(j.recs || []);
      since = j.seq; mais = !!j.mais; criar = false;
    }
    if (db.meta.sync !== m) return null;   // desconectou no meio
    m.since = since; m.pushedAt = t0; m.last = Date.now();
    saveNow(true);
    return {changed};
  } finally { sincronizando = false; }
}

// Tudo o que é "jogo" (XP, sequência, recordes, conquistas) é calculado a partir dos registros.
// Nada disso é guardado, então nunca fica errado depois de editar ou sincronizar.
export function stats() {
  const t = today(), S = sessionsSorted().filter(s => s.date <= t);
  const forca = new Set(), cardio = new Set(), best = {}, bestSet = {}, prs = [];
  const tot = {treinos: 0, series: 0, volume: 0, min: 0, km: 0, cardioDias: 0, seg: 0, protDias: 0};
  let xp = 0;
  const WK = {}, agg = k => WK[k] || (WK[k] = {prs: 0, esf: 0, ws: new Set(), km: 0, longo: 0, series: 0, dias: new Set()});
  for (const s of S) {
    tot.treinos++; forca.add(s.date); xp += 50;
    const wk = agg(monday(s.date));
    wk.ws.add(s.w); wk.dias.add(s.date);
    if (s.tier === 50 || countSets(s) >= 18) wk.longo = 1;
    if (s.end && s.start && s.end > s.start) tot.seg += Math.min((s.end - s.start) / 1000, 4 * 3600);
    for (const it of s.items) {
      const e = EX[it.ex];
      let mx = 0, mxSet = null;
      for (const st of it.sets) {
        tot.series++; xp += 10; tot.volume += volume(e, st);
        wk.series++; if (st.e) wk.esf++;
        const sc = score(e, st);
        if (sc > mx) { mx = sc; mxSet = st; }
      }
      if (!mxSet) continue;
      if (best[it.ex] != null && mx > best[it.ex] + 1e-9) { prs.push({ex: it.ex, sid: s.id, date: s.date, set: mxSet}); xp += 25; wk.prs++; }
      if (best[it.ex] == null || mx > best[it.ex]) { best[it.ex] = mx; bestSet[it.ex] = {...mxSet, date: s.date}; }
    }
  }
  for (const [d, c] of Object.entries(db.cardio)) {
    if (d > t || !cardioDone(c)) continue;
    cardio.add(d); tot.cardioDias++; tot.min += c.min || 0; tot.km += c.km || 0;
    const wk = agg(monday(d)); wk.km += c.km || 0; wk.dias.add(d);
    xp += cardioMeta(c) ? 30 : 15;
  }
  const pesoSem = new Set();
  for (const [d, b] of Object.entries(db.body)) if (d <= t && b && !b.deleted && b.peso > 0) pesoSem.add(monday(d));
  xp += pesoSem.size * 15; tot.pesagens = pesoSem.size;
  for (const [d, f] of Object.entries(db.food)) {
    if (d > t || !f || f.deleted || !(f.pm > 0) || !(f.p >= f.pm)) continue;
    tot.protDias++; xp += 20;
    if (f.cr && f.a >= (f.am || 99)) xp += 10;
  }
  // sequência: um dia de folga entre dois dias ativos não quebra; dois seguidos quebram
  const dias = [...new Set([...forca, ...cardio])].sort();
  let bestRun = 0, run = 0, prev = null;
  for (const d of dias) { run = prev && diff(prev, d) <= 2 ? run + 1 : 1; bestRun = Math.max(bestRun, run); prev = d; }
  const gap = prev ? diff(prev, t) : 99;
  const streak = gap <= 2 ? run : 0;
  // semanas
  const porSemana = {};
  for (const d of forca) { const k = monday(d); porSemana[k] = (porSemana[k] || 0) + 1; }
  const meta = db.settings.metaForca, wkNow = monday(t);
  let semanasMeta = 0, bestSemanas = 0, runW = 0, prevW = null;
  for (const k of Object.keys(porSemana).sort()) {
    if (porSemana[k] < meta) continue;
    semanasMeta++; xp += 100;
    runW = prevW && diff(prevW, k) === 7 ? runW + 1 : 1; bestSemanas = Math.max(bestSemanas, runW); prevW = k;
  }
  const semanasSeguidas = prevW && diff(prevW, wkNow) <= 7 ? runW : 0;
  let semanasPerfeitas = 0;
  for (const k of Object.keys(WK)) {
    const ms = missoesDe(k, WK[k]), ok = ms.filter(m => m.ok).length;
    xp += ok * 40;
    if (ok === ms.length) { semanasPerfeitas++; xp += 60; }
  }
  const missoes = missoesDe(wkNow, agg(wkNow));
  const semana = [0, 1, 2, 3, 4, 5, 6].map(i => { const d = add(wkNow, i); return {d, forca: forca.has(d), cardio: cardio.has(d)}; });
  const st = {xp, nivel: levelInfo(xp), streak, best: bestRun, gap, forca, cardio, tot, prs, bestSet,
    semana, semanaForca: semana.filter(x => x.forca).length, semanaCardio: semana.filter(x => x.cardio).length,
    semanasMeta, bestSemanas, semanasSeguidas, semanasPerfeitas, missoes, pesouSemana: pesoSem.has(wkNow)};
  st.badges = BADGES.map(b => { const v = b.val(st); return {...b, v, ok: v >= b.meta}; });
  return st;
}
