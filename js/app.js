import {EX, WORKOUTS, TIERS, WARMUP, ALT} from './data.js';
import * as S from './store.js';
import * as Run from './run.js';
import * as Food from './food.js';
import * as Ch from './charts.js';

// ---------- utilidades ----------
const $ = s => document.querySelector(s);
const esc = v => String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fmt = v => (Math.round(v * 10) / 10).toString().replace('.', ',');
const mmss = s => Math.floor(s / 60) + ':' + String(Math.max(0, s % 60)).padStart(2, '0');
const DIA1 = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
const DIA3 = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
const DIAN = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
const MES3 = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
const MES = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
const br = s => { const d = S.pd(s); return d.getDate() + ' ' + MES3[d.getMonth()]; };
const brLong = s => { const d = S.pd(s); return DIA3[d.getDay()] + ', ' + d.getDate() + ' ' + MES3[d.getMonth()] + (d.getFullYear() !== new Date().getFullYear() ? ' ' + d.getFullYear() : ''); };
const range = e => e.min + '–' + e.max + (e.load === 'tempo' ? ' s' : '');
const kgLabel = e => e.load === 'barra' ? 'Kg na barra (total)' : e.um ? 'Kg do halter' : 'Kg de cada halter';
const setTxt = st => st.s ? st.s + ' s' : st.kg > 0 ? st.r + ' × ' + fmt(st.kg) + ' kg' : st.r + ' rep';
function setsLine(sets) {
  if (!sets.length) return '';
  if (sets[0].s) return sets.map(s => s.s).join(', ') + ' s';
  const kg = sets[0].kg, same = sets.every(s => s.kg === kg);
  if (same) return sets.map(s => s.r).join(', ') + (kg > 0 ? ' × ' + fmt(kg) + ' kg' : ' rep');
  return sets.map(setTxt).join(' · ');
}

const P = {
  home: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v10h4.5v-6h4v6h4.5V10"/>',
  dumbbell: '<path d="M6.5 6.5v11M3.5 9v6M17.5 6.5v11M20.5 9v6M6.5 12h11"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  list: '<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r=".8"/><circle cx="4.5" cy="12" r=".8"/><circle cx="4.5" cy="18" r=".8"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 20.5c0-4 3.6-6 8-6s8 2 8 6"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  play: '<path d="M8 5v14l11-7z" fill="currentColor"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  chev: '<path d="M9 6l6 6-6 6"/>',
  chevL: '<path d="M15 6l-6 6 6 6"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8.5 20h7M10 17h4"/>',
  bolt: '<path d="M13 2.5 4.5 13.5H11l-1 8 8.5-11H12z"/>',
  pulse: '<path d="M2.5 12h4l2.5-7 4.5 14 2.5-7h5.5"/>',
  target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1" fill="currentColor"/>',
  info: '<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 7.8v.2"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6.5 7l1 13h9l1-13"/>',
  table: '<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M3.5 14.5h17M9.5 10v9.5"/>',
  skip: '<path d="M5 5v14l9-7zM18 5v14"/>',
  cloud: '<path d="M7 18.5h10a4 4 0 0 0 .7-7.94A6 6 0 0 0 6.05 11.6 3.5 3.5 0 0 0 7 18.5z"/>',
  lock: '<rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  som: '<path d="M4 10v4h3l5 4V6L7 10z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',
  mudo: '<path d="M4 10v4h3l5 4V6L7 10z"/><path d="M16.5 9.5l5 5M21.5 9.5l-5 5"/>',
  pause: '<path d="M8 5v14M16 5v14"/>',
  food: '<path d="M7 3v18M4.5 3v5a2.5 2.5 0 0 0 5 0V3M17 21V3c-2 1.5-3.2 4-3.2 7.5H17"/>',
  drop: '<path d="M12 3.5c3 4 6 7.2 6 10.6a6 6 0 0 1-12 0C6 10.7 9 7.5 12 3.5z"/>',
  chart: '<path d="M3.5 20.5h17M6.5 20.5v-7M12 20.5v-14M17.5 20.5v-10"/>',
  stop: '<rect x="6" y="6" width="12" height="12" rx="2.5" fill="currentColor"/>',
  swap: '<path d="M4 8h14l-3.5-3.5M20 16H6l3.5 3.5"/>',
  flame: '<path d="M12 2.5c.4 3.6 5 5.6 5 11a5 5 0 0 1-10 0c0-2.2 1-3.8 1.8-5.2.5 1.3 1.2 2 2 2.5C10.6 8 10.6 5 12 2.5z" fill="currentColor" stroke="none"/>'
};
const ic = (n, c = '') => `<svg class="ic ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || ''}</svg>`;
function flameSvg(state) {
  const on = state !== 'off';
  return `<svg class="flame ${state}" viewBox="0 0 64 80" aria-hidden="true"><defs><linearGradient id="fg" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff3d6e"/><stop offset=".55" stop-color="#ff8a00"/><stop offset="1" stop-color="#ffd24a"/></linearGradient></defs>
    <path class="f1" d="M32 2C34 18 54 26 54 50A22 22 0 0 1 10 50C10 40 15 33 19 26C21 32 24 35 27 37C26 24 26 12 32 2Z" fill="${on ? 'url(#fg)' : '#2b3342'}"/>
    <path class="f2" d="M32 40C33 48 42 51 42 60A10 10 0 0 1 22 60C22 53 29 49 32 40Z" fill="${on ? '#fff3c4' : '#3a4354'}"/></svg>`;
}
function ring(v, max, color) {
  const c = 2 * Math.PI * 38, p = Math.min(1, max ? v / max : 0);
  return `<div class="ring ${p >= 1 ? 'full' : ''}"><svg viewBox="0 0 92 92"><circle cx="46" cy="46" r="38" class="ring-bg"/><circle cx="46" cy="46" r="38" class="ring-fg" stroke="${color}" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${(c * (1 - p)).toFixed(1)}" transform="rotate(-90 46 46)"/></svg><div class="ring-in"><b>${v}</b><span>de ${max}</span></div></div>`;
}

// ---------- estado da tela ----------
const TABS = [['inicio', 'Início', 'home'], ['historico', 'Progresso', 'chart'], ['comida', 'Comida', 'food'], ['plano', 'Plano', 'list'], ['perfil', 'Perfil', 'user']];
const ui = {tab: 'inicio', open: false, pickW: null, month: null, edit: null, draft: null, tip: false, sw: 0, lastBeep: -1, cardioEdit: false,
  run: false, lock: false, watch: null, gpsErr: '', runSave: 0, food: 'hoje', foodEdit: false, pf: {}, pesar: {busca: '', f: null, g: ''},
  hist: 'cal', per: 'p8', gex: null, gmed: 'cintura', bodyDate: null};

function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('on'), 2200); }
S.setOnSaved((ok, quiet) => { if (!ok) toast('Não consegui salvar neste navegador. Faça um backup no Perfil.'); else if (!quiet) scheduleSync(2500); });

// ---------- sincronização ----------
let syncT = null, syncSt = '', syncErr = '';
const quando = ts => { const d = new Date(ts), h = d.toLocaleTimeString('pt-BR', {hour: '2-digit', minute: '2-digit'}); return S.iso(d) === S.today() ? 'hoje às ' + h : 'em ' + br(S.iso(d)) + ' às ' + h; };
function syncTxt() {
  const m = S.db.meta.sync;
  if (!m) return '';
  if (syncSt === 'indo') return 'Sincronizando...';
  if (syncSt === 'erro') return 'Sem conexão com a sincronização agora. O que você marcar fica guardado aqui e sobe quando a conexão voltar.';
  return m.last ? 'Sincronizado ' + quando(m.last) + '.' : 'Ainda não sincronizou.';
}
function paintSync() {
  const i = $('#sync-ind'), t = $('#sync-status');
  if (i) i.className = 'sync-ind ' + syncSt;
  if (t) t.textContent = syncTxt();
}
function scheduleSync(ms) { if (!S.db.meta.sync) return; clearTimeout(syncT); syncT = setTimeout(() => doSync(), ms); }
async function doSync(manual, opts) {
  if (!S.db.meta.sync) return false;
  clearTimeout(syncT);
  syncSt = 'indo'; paintSync();
  try {
    const r = await S.sync(opts);
    syncSt = 'ok'; syncErr = '';
    const digitando = ['INPUT', 'TEXTAREA', 'SELECT'].includes((document.activeElement || {}).tagName);
    if (r && r.changed && !ui.open && !ui.edit && !digitando && !$('#sheet').classList.contains('on')) render(); else paintSync();
    if (r && r.changed) scheduleSync(3000);   // se juntou algo aqui, manda de volta
    if (manual) toast(r && r.changed ? `Sincronizado. ${r.changed} registro${r.changed === 1 ? '' : 's'} recebido${r.changed === 1 ? '' : 's'}.` : 'Tudo sincronizado.');
    return true;
  } catch (e) {
    syncSt = 'erro'; syncErr = e.erro || 'rede'; paintSync();
    if (manual) toast('Não consegui sincronizar agora. Confira a internet.');
    return false;
  }
}
function cardSync() {
  const m = S.db.meta.sync;
  if (!m) {
    return `<section class="card"><div class="eyebrow">Celular e computador juntos</div>
      <p class="mut">Com um código, o que você marcar num aparelho aparece no outro sozinho. Crie o código em um aparelho e digite o mesmo código no outro.</p>
      <button class="btn pri" data-act="sync-new" style="margin-top:14px">Criar meu código</button>
      <div class="lbl">Já criou em outro aparelho? Digite o código aqui:</div>
      <div class="sync-join"><input id="sync-code" placeholder="XXXX-XXXX-XXXX" autocapitalize="characters" autocomplete="off" spellcheck="false" maxlength="20"><button class="btn" data-act="sync-join">Conectar</button></div></section>`;
  }
  return `<section class="card"><div class="eyebrow">Celular e computador juntos</div>
    <div class="sync-code">${S.fmtCode(m.code)}</div>
    <p class="mut" id="sync-status">${syncTxt()}</p>
    <p class="mut sm" style="margin-top:8px">Digite este código no outro aparelho, em Perfil. Quem tiver o código vê seus registros, então não passe para ninguém.</p>
    <div class="row" style="margin-top:14px"><button class="btn pri" data-act="sync-now">Sincronizar agora</button><button class="btn" data-act="sync-copy">Copiar código</button></div>
    <div class="links"><button class="danger" data-act="sync-off">Desconectar este aparelho</button></div></section>`;
}

function openSheet(html, cls = '') { $('#sheet').className = 'on ' + cls; $('#sheet').innerHTML = html; $('#sheet-bg').classList.add('on'); }
function closeSheet() { $('#sheet').className = ''; $('#sheet-bg').classList.remove('on'); }

// ---------- som, vibração e tela ligada ----------
let ac = null, wl = null;
function audio() {
  if (!S.db.settings.som) return null;
  if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} }
  if (ac && ac.state === 'suspended') ac.resume();
  return ac;
}
function beep(f = 880, ms = 150) {
  const c = audio(); if (!c) return;
  const o = c.createOscillator(), g = c.createGain();
  o.frequency.value = f; o.connect(g); g.connect(c.destination);
  g.gain.setValueAtTime(0.3, c.currentTime); g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + ms / 1000);
  o.start(); o.stop(c.currentTime + ms / 1000 + 0.02);
}
const buzz = p => { if (navigator.vibrate) navigator.vibrate(p); };
async function wake(on) {
  try {
    if (on && 'wakeLock' in navigator && !wl) { wl = await navigator.wakeLock.request('screen'); wl.addEventListener('release', () => { wl = null; }); }
    else if (!on && wl) { await wl.release(); wl = null; }
  } catch (e) {}
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && (ui.open || S.db.run)) wake(true); });

function confetti() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = $('#confetti'), x = c.getContext('2d'), W = c.width = innerWidth, H = c.height = innerHeight;
  const cols = ['#c6f432', '#4cc9ff', '#ff8a00', '#ff3d6e', '#a78bfa', '#ffffff'];
  const ps = Array.from({length: 150}, () => ({x: W / 2 + (Math.random() - .5) * W * .3, y: H * .4, vx: (Math.random() - .5) * 16, vy: -Math.random() * 15 - 4,
    s: 5 + Math.random() * 6, r: Math.random() * 6, vr: (Math.random() - .5) * .4, c: cols[Math.random() * cols.length | 0]}));
  c.style.display = 'block';
  let t0 = performance.now();
  (function f(t) {
    const dt = Math.min(32, t - t0) / 16; t0 = t; let alive = 0;
    x.clearRect(0, 0, W, H);
    for (const p of ps) {
      p.vy += .35 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.vr * dt;
      if (p.y < H + 20) { alive++; x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = p.c; x.fillRect(-p.s / 2, -p.s / 3, p.s, p.s * .66); x.restore(); }
    }
    if (alive) requestAnimationFrame(f); else c.style.display = 'none';
  })(t0);
}

// ---------- Início ----------
function streakMsg(st) {
  if (!st.streak) return st.best ? 'A sequência zerou. Hoje começa uma nova.' : 'Faça um treino ou o cárdio de hoje para acender a chama.';
  if (st.gap === 0) return 'Hoje já está garantido. Um dia de folga não quebra a sequência; dois seguidos, sim.';
  if (st.gap === 1) return 'Hoje pode ser folga, mas amanhã precisa ter treino ou cárdio.';
  return 'Último dia! Treine ou faça o cárdio hoje para não zerar.';
}
function weekStrip(st) {
  const t = S.today();
  return `<div class="week">${st.semana.map(x => {
    const cls = (x.forca ? ' f' : '') + (x.cardio ? ' c' : '') + (x.d === t ? ' today' : '') + (x.d > t ? ' fut' : '');
    return `<div class="wd${cls}"><span>${DIA1[S.pd(x.d).getDay()]}</span><i>${x.forca ? ic('dumbbell') : x.cardio ? ic('pulse') : ''}</i></div>`;
  }).join('')}</div>`;
}
function exPreview(w, tier) {
  return `<ol class="exlist">${S.buildPlan(w, tier).map(p => `<li><span>${esc(EX[p.ex].n)}</span><em>${p.n} × ${range(EX[p.ex])}</em></li>`).join('')}</ol>`;
}
function cardNext() {
  const a = S.db.active;
  if (a) {
    const feitas = a.items.reduce((n, it) => n + it.sets.length, 0);
    return `<section class="card next live"><div class="eyebrow">Treino em andamento</div>
      <h2>${esc(WORKOUTS[a.w] ? WORKOUTS[a.w].nome : 'Treino livre')}</h2>
      <p class="mut">${feitas} série${feitas === 1 ? '' : 's'} feita${feitas === 1 ? '' : 's'} · começou às ${new Date(a.start).toLocaleTimeString('pt-BR', {hour: '2-digit', minute: '2-digit'})}</p>
      <button class="btn pri big" data-act="wk-open">${ic('play')} Continuar treino</button></section>`;
  }
  const w = ui.pickW || S.nextWorkout(), W = WORKOUTS[w], tier = S.db.settings.tier, outro = w === 'A' ? 'B' : 'A';
  return `<section class="card next ${W.cor}"><div class="eyebrow">Próximo treino</div>
    <h2>${W.nome}</h2><p class="mut">${W.foco}</p>
    <div class="lbl">Quanto tempo você tem hoje?</div>
    <div class="seg">${Object.entries(TIERS).map(([k, T]) => `<button class="${+k === tier ? 'on' : ''}" data-tier="${k}">${T.rot}</button>`).join('')}</div>
    ${exPreview(w, tier)}
    <button class="btn pri big" data-act="start">${ic('play')} Começar treino</button>
    <div class="links"><button data-act="swap">Fazer o Treino ${outro} hoje</button><button data-act="tabela">Preencher em tabela</button></div></section>`;
}
function cardCardio() {
  const t = S.today(), c = S.db.cardio[t], s = S.db.settings, done = S.cardioDone(c);
  const meta = `${fmt(s.cardioMin)} min · ${fmt(s.cardioKm)} km`;
  if (done && !ui.cardioEdit) {
    return `<section class="card cardio done"><div class="eyebrow">Cárdio de hoje</div>
      <div class="cardio-ok">${ic('check')}<div><b>${c.min ? fmt(c.min) + ' min' : ''}${c.min && c.km ? ' · ' : ''}${c.km ? fmt(c.km) + ' km' : ''}</b><span>${S.cardioMeta(c) ? 'Meta batida' : 'Registrado'}</span></div></div>
      ${c.runs && c.runs.length ? runCard(c.runs[c.runs.length - 1]) : ''}
      <div class="links"><button data-act="cardio-edit">Editar</button><button data-act="run-open">${S.db.run && S.db.run.ini ? 'Voltar para a corrida' : 'Correr de novo com GPS'}</button></div></section>`;
  }
  return `<section class="card cardio"><div class="eyebrow">Cárdio de hoje</div>
    <p class="mut">Meta: ${meta}</p>
    <button class="btn sky big" data-act="run-open">${ic('pulse')} ${S.db.run && S.db.run.ini ? 'Voltar para a corrida' : 'Correr com GPS'}</button>
    <button class="btn big" data-act="cardio-meta">${ic('check')} Já fiz a meta</button>
    <div class="cardio-in"><label>Minutos<input id="c-min" inputmode="decimal" value="${c && c.min ? fmt(c.min) : ''}" placeholder="${fmt(s.cardioMin)}"></label>
      <label>Km<input id="c-km" inputmode="decimal" value="${c && c.km ? fmt(c.km) : ''}" placeholder="${fmt(s.cardioKm)}"></label>
      <button class="btn" data-act="cardio-save">Salvar</button></div></section>`;
}
function cardMetas(st) {
  const s = S.db.settings;
  return `<section class="card metas"><div class="eyebrow">Metas da semana</div>
    <div class="rings"><div>${ring(st.semanaForca, s.metaForca, 'var(--lime)')}<span>Treinos de força</span></div>
      <div>${ring(st.semanaCardio, s.metaCardio, 'var(--sky)')}<span>Dias de cárdio</span></div></div>
    <p class="mut">${st.semanasSeguidas ? `${st.semanasSeguidas} semana${st.semanasSeguidas > 1 ? 's' : ''} seguida${st.semanasSeguidas > 1 ? 's' : ''} batendo a meta de força.` : 'Bata a meta de força para começar uma sequência de semanas.'}</p>
    <div class="links"><button data-act="ir-medidas">${st.pesouSemana ? 'Pesagem da semana feita' : 'Registrar a pesagem da semana'}</button></div></section>`;
}
function cardNivel(st) {
  const n = st.nivel;
  return `<section class="card nivel"><div class="eyebrow">Nível ${n.lvl}</div>
    <h2>${n.titulo}</h2>
    <div class="bar"><i style="width:${Math.round(n.into / n.need * 100)}%"></i></div>
    <p class="mut">${n.into} de ${n.need} XP · faltam ${n.need - n.into} para o nível ${n.lvl + 1}</p></section>`;
}
function badgeRow(b) {
  return `<div class="badge ${b.ok ? 'ok' : ''}"><div class="badge-ic">${ic(b.i)}</div><div class="badge-tx"><b>${b.n}</b><span>${b.d}</span>
    ${b.ok ? '' : `<div class="bar sm"><i style="width:${Math.round(Math.min(1, b.v / b.meta) * 100)}%"></i></div>`}</div>
    <em>${b.ok ? ic('check') : `${Math.min(b.v, b.meta).toLocaleString('pt-BR')}/${b.meta.toLocaleString('pt-BR')}`}</em></div>`;
}
function cardBadges(st) {
  const prox = st.badges.filter(b => !b.ok).sort((a, b) => b.v / b.meta - a.v / a.meta).slice(0, 3);
  const feitas = st.badges.filter(b => b.ok).length;
  return `<section class="card"><div class="row between"><div class="eyebrow">Próximas conquistas</div><span class="mut sm">${feitas}/${st.badges.length}</span></div>
    ${prox.map(badgeRow).join('') || '<p class="mut">Você tem todas. Absurdo.</p>'}
    <div class="links"><button data-tab="perfil">Ver todas</button></div></section>`;
}
function cardMissoes(st) {
  const dias = 6 - ((new Date().getDay() + 6) % 7);
  return `<section class="card"><div class="row between"><div class="eyebrow">Missões da semana</div><span class="mut sm">${dias === 0 ? 'acaba hoje' : `faltam ${dias} dia${dias > 1 ? 's' : ''}`}</span></div>
    ${st.missoes.map(m => `<div class="mis ${m.ok ? 'ok' : ''}"><div class="mis-ck">${m.ok ? ic('check') : ''}</div><div class="mis-tx"><b>${m.n}</b><div class="bar sm"><i style="width:${Math.round(m.v / m.meta * 100)}%"></i></div></div><em>${m.ok ? '+40 XP' : fmt(m.v) + '/' + m.meta}</em></div>`).join('')}
    <p class="mut sm" style="margin-top:10px">Completar as três vale mais 60 XP.</p></section>`;
}
function vInicio() {
  const st = S.stats(), h = new Date().getHours();
  const oi = h < 5 ? 'Boa madrugada' : h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite';
  const fl = !st.streak ? 'off' : st.gap === 0 ? 'on' : 'warm';
  return `<header class="top"><div><h1>${oi}</h1><p class="mut">${DIAN[new Date().getDay()]}, ${new Date().getDate()} de ${MES[new Date().getMonth()].toLowerCase()}</p></div>
      <div class="top-r">${S.db.meta.sync ? `<button class="sync-ind ${syncSt}" id="sync-ind" data-tab="perfil" aria-label="Sincronização">${ic('cloud')}</button>` : ''}
      <button class="lvl-chip" data-tab="perfil">${ic('bolt')}<b>${st.xp.toLocaleString('pt-BR')}</b> XP</button></div></header>
    <div class="home">
      <section class="hero ${fl}"><div class="hero-main"><div class="flame-wrap">${flameSvg(fl)}</div>
        <div><div class="streak-n">${st.streak}</div><div class="streak-l">dia${st.streak === 1 ? '' : 's'} ativo${st.streak === 1 ? '' : 's'} em sequência</div></div></div>
        <p class="hero-msg ${st.streak && st.gap === 2 ? 'alert' : ''}">${streakMsg(st)}</p>${weekStrip(st)}
        ${st.best > st.streak ? `<p class="mut sm">Recorde: ${st.best} dias</p>` : ''}</section>
      ${cardNext()}${cardCardio()}${cardComida()}${cardMetas(st)}${cardMissoes(st)}${cardNivel(st)}${cardBadges(st)}
    </div>`;
}

// ---------- Treino guiado ----------
const A = () => S.db.active;
const curP = a => a.plan[a.i];
const curIt = a => a.items[a.i];
const pendente = (a, i) => !a.plan[i].skip && a.items[i].sets.length < a.plan[i].n;
function proximo(a) {
  const n = a.plan.length;
  for (let k = 1; k <= n; k++) { const j = (a.i + k) % n; if (pendente(a, j)) return j; }
  return -1;
}
function startWorkout(w, tier) {
  const plan = S.buildPlan(w, tier);
  S.db.active = {id: S.uid(), date: S.today(), start: Date.now(), w, tier, plan, items: plan.map(p => ({ex: p.ex, sets: []})), i: 0, phase: 'warm'};
  ui.open = true; ui.draft = null; ui.tip = false; ui.pickW = null;
  audio(); wake(true); S.saveNow(); render(true);
}
function hintFor(a) {
  const p = curP(a), e = EX[p.ex], last = S.lastSets(p.ex, a.id), carga = e.load === 'barra' || e.load === 'halter';
  if (!last) return {t: carga ? 'Primeira vez neste exercício: escolha um peso em que sobrem 1 a 3 repetições no fim da série.' : 'Primeira vez neste exercício: pare quando sobrarem 1 ou 2 repetições.'};
  const top = last.sets.every(s => (e.load === 'tempo' ? s.s : s.r) >= e.max);
  const linha = `Última vez (${br(last.date)}): ${setsLine(last.sets)}.`;
  if (top) return {up: 1, t: `${linha} Você bateu o topo da faixa: hoje é dia de dificultar. ${e.prog}`};
  return {t: `${linha} Tente fazer uma repetição a mais.`};
}
function getDraft(a) {
  const p = curP(a), it = curIt(a), e = EX[p.ex], key = a.i + ':' + it.sets.length;
  if (ui.draft && ui.draft.key === key) return ui.draft;
  const last = S.lastSets(p.ex, a.id);
  let src = it.sets.length ? it.sets[it.sets.length - 1] : last ? last.sets[Math.min(it.sets.length, last.sets.length - 1)] : null;
  const d = {key};
  if (e.load === 'tempo') d.s = src && src.s ? src.s : e.min;
  else { d.r = src && src.r ? src.r : e.min; if (e.load !== 'corpo') d.kg = src && src.kg > 0 ? src.kg : (e.ini || 0); }
  if (a.sug && a.sug.i === a.i && it.sets.length) {
    if (a.sug.r && 'r' in d) d.r = a.sug.r;
    if (a.sug.kg != null && 'kg' in d) d.kg = a.sug.kg;
    if (a.sug.s && 's' in d) d.s = a.sug.s;
  }
  return (ui.draft = d);
}
function stepper(id, label, val, step) {
  return `<div class="stepper"><label for="in-${id}">${label}</label><div class="st-row">
    <button data-step="${id}" data-d="${-step}" aria-label="menos">${ic('minus')}</button>
    <input id="in-${id}" data-draft="${id}" inputmode="decimal" value="${fmt(val)}" autocomplete="off">
    <button data-step="${id}" data-d="${step}" aria-label="mais">${ic('plus')}</button></div></div>`;
}
// Orientação depois de cada série, a partir do esforço marcado.
function coach(a) {
  const L = a.last, it = a.items[L.i], st = it.sets[L.j], e = EX[it.ex], fim = it.sets.length >= a.plan[L.i].n;
  const carga = e.load === 'barra' || e.load === 'halter', inc = e.load === 'barra' ? 2 : 1;
  if (!st.e) return {t: ''};
  if (e.load === 'tempo') {
    if (st.e === 1) return {t: 'Sobrou tempo. Segure mais na próxima.', sug: {s: Math.min(e.max, st.s + 10)}};
    return {t: st.e === 2 ? 'Boa. Mantenha esse tempo.' : 'Foi no limite. Se a postura cair, pare antes.'};
  }
  if (st.e === 1) {
    if (st.r < e.max) {
      const r = Math.min(e.max, st.r + 2);
      return {t: fim ? `Sobrou muito. No próximo treino, comece com ${r} repetições.` : `Sobrou muito. Na próxima série, faça ${r} repetições.`, sug: {r, kg: st.kg}};
    }
    if (carga) {
      const kg = (st.kg || 0) + inc;
      return {t: fim ? `Ficou leve. No próximo treino, suba para ${fmt(kg)} kg.` : `Ficou leve. Suba para ${fmt(kg)} kg na próxima série e faça ${e.min} ou mais.`, sug: {r: e.min, kg}};
    }
    return {t: `Ficou leve. Deixe mais difícil: ${e.prog}`};
  }
  if (st.e === 2) return {t: 'Perfeito. É esse esforço que faz o músculo crescer. Repita na próxima.', sug: {r: st.r, kg: st.kg}};
  if (st.r < e.min && carga && st.kg > inc) return {t: `Ficou abaixo do alvo de ${e.min}. Baixe para ${fmt(st.kg - inc)} kg na próxima.`, sug: {r: e.min, kg: st.kg - inc}};
  return {t: 'Boa, foi no limite. É normal sair 1 ou 2 repetições a menos na próxima.', sug: {r: Math.max(1, st.r - 1), kg: st.kg}};
}
function quick(e, d) {
  const step = e.max - e.min > 6 ? 2 : 1, vs = [];
  for (let v = e.min; v <= e.max; v += step) vs.push(v);
  return `<div class="quick">${vs.map(v => `<button class="${S.num(d.r) === v ? 'on' : ''}" data-quick="${v}">${v}</button>`).join('')}</div>`;
}
function syncQuick() {
  const a = A(); if (!a) return;
  const r = S.num(getDraft(a).r);
  document.querySelectorAll('.quick button').forEach(b => b.classList.toggle('on', +b.dataset.quick === r));
}
const faltam = a => Math.round(a.plan.reduce((s, p, i) => s + (p.skip ? 0 : Math.max(0, p.n - a.items[i].sets.length) * (40 + EX[p.ex].rest)), 0) / 60);
function notify(body) {
  if (!S.db.settings.notif || !document.hidden || !('Notification' in window) || Notification.permission !== 'granted') return;
  const o = {body, tag: 'descanso', renotify: true, icon: 'icon-192.png'};
  if (navigator.serviceWorker && navigator.serviceWorker.controller) navigator.serviceWorker.ready.then(r => r.showNotification('O descanso acabou', o)).catch(() => {});
  else { try { new Notification('O descanso acabou', o); } catch (e) {} }
}
function sheetSet(k) {
  const a = A(), it = curIt(a), st = it.sets[k], e = EX[it.ex];
  openSheet(`<h3>Série ${k + 1} · ${esc(e.n)}</h3>
    <div class="grid2">${e.load === 'tempo' ? `<label>Segundos<input id="fx-s" inputmode="decimal" value="${st.s}"></label>`
      : `<label>Repetições<input id="fx-r" inputmode="decimal" value="${st.r}"></label>${e.load === 'corpo' ? '' : `<label>${kgLabel(e)}<input id="fx-kg" inputmode="decimal" value="${st.kg != null ? fmt(st.kg) : ''}"></label>`}`}</div>
    <button class="btn pri full" data-act="fx-save" data-k="${k}">Salvar</button>
    <button class="btn full danger" data-act="fx-del" data-k="${k}">Apagar esta série</button>
    <button class="btn full ghost" data-act="sheet-close">Cancelar</button>`);
}
function sheetTip() {
  const a = A(), e = EX[curP(a).ex];
  openSheet(`<h3>${esc(e.n)}</h3>
    <div class="howto"><p>${esc(e.dica)}</p><p><b>Para deixar mais difícil:</b> ${esc(e.prog)}</p><p class="mut">Descanso entre séries: ${e.rest} s.</p>
      <p><a href="https://www.youtube.com/results?search_query=${encodeURIComponent('como fazer ' + e.n)}" target="_blank" rel="noopener">Ver vídeos deste exercício</a></p></div>
    <button class="btn pri full" data-act="sheet-close">Entendi</button>`);
}
function sheetSwap() {
  const a = A(), p = curP(a), base = p.orig || p.ex, doTreino = WORKOUTS[a.w] ? WORKOUTS[a.w].ex.map(x => x[0]) : [];
  if (curIt(a).sets.length) return toast('Você já fez séries deste. Para outro exercício, use Lista.');
  const alts = (ALT[base] || []).concat(p.orig ? [p.orig] : []).filter(id => id !== p.ex && (id === base || !doTreino.includes(id)) && !a.plan.find(x => x.ex === id));
  if (!alts.length) return toast('Não há troca cadastrada para este. Use Lista para adicionar outro.');
  openSheet(`<h3>Trocar ${esc(EX[p.ex].n)}</h3><p class="mut" style="margin-bottom:12px">O site lembra a troca nos próximos treinos. Para desfazer, troque de volta.</p>
    <div class="pick">${alts.map(id => `<button data-swap="${id}"><span><b>${esc(EX[id].n)}</b><em>${id === base ? 'exercício original do plano' : range(EX[id]) + (EX[id].load === 'tempo' ? '' : ' repetições')}</em></span>${ic('chev')}</button>`).join('')}</div>
    <button class="btn full ghost" data-act="sheet-close">Cancelar</button>`);
}
function wkTop(a) {
  const seg = a.plan.map((p, i) => `<i class="${i === a.i && a.phase !== 'finish' ? 'cur' : ''}${p.skip ? ' skip' : ''}"><b style="width:${Math.round(Math.min(1, a.items[i].sets.length / p.n) * 100)}%"></b></i>`).join('');
  return `<header class="wk-top"><button class="icon-btn" data-act="wk-close" aria-label="Fechar">${ic('x')}</button><div class="wk-prog">${seg}</div><span id="wk-elapsed">${mmss(Math.floor((Date.now() - a.start) / 1000))}</span></header>`;
}
function vWorkout() {
  const a = A();
  let body = '';
  if (a.phase === 'warm') {
    body = `<div class="eyebrow">Aquecimento · 3 minutos</div><h1>Prepare o corpo</h1>
      <ul class="warmup">${WARMUP.map(x => `<li>${ic('check')}<span>${x}</span></li>`).join('')}</ul>
      <button class="btn pri huge" data-act="wk-go">Começar a primeira série</button>
      <p class="mut center">${WORKOUTS[a.w].nome} · ${TIERS[a.tier].rot} · ${a.plan.length} exercícios</p>`;
  } else if (a.phase === 'set') {
    const p = curP(a), it = curIt(a), e = EX[p.ex], d = getDraft(a), hint = hintFor(a), j = it.sets.length;
    const dots = Array.from({length: Math.max(p.n, j + 1)}, (_, k) => k < j ? `<i class="ok" data-setdot="${k}" role="button" title="Corrigir série ${k + 1}">${it.sets[k].s || it.sets[k].r}</i>` : k === j ? '<i class="cur"></i>' : '<i></i>').join('');
    body = `<div class="eyebrow">Exercício ${a.i + 1} de ${a.plan.length} · ${e.g} · faltam ~${faltam(a)} min</div><h1>${esc(e.n)}</h1>
      <div class="setdots">${dots}</div>
      <div class="target">Série <b>${j + 1}</b> de ${p.n} · alvo <b>${range(e)}</b>${e.load === 'tempo' ? '' : ' repetições'}${e.lado ? ' de cada lado' : ''}</div>
      <div class="hint ${hint.up ? 'up' : ''}">${hint.up ? ic('bolt') : ic('info')}<span>${esc(hint.t)}</span></div>
      <div class="steppers">${e.load === 'tempo'
        ? stepper('s', 'Segundos', d.s, 5) + `<button class="btn sw ${ui.sw ? 'on' : ''}" data-act="wk-sw">${ic('clock')} ${ui.sw ? 'Parar cronômetro' : 'Cronometrar'}</button>`
        : quick(e, d) + stepper('r', 'Repetições', d.r, 1) + (e.load === 'corpo' ? '' : stepper('kg', kgLabel(e), d.kg, 1))}</div>
      <button class="btn pri huge" data-act="wk-done">${ic('check')} Série feita</button>
      <div class="wk-links"><button data-act="wk-tip">${ic('info')} Como fazer</button><button data-act="wk-swap">${ic('swap')} Trocar</button><button data-act="wk-list">${ic('list')} Lista</button><button data-act="wk-skip">${ic('skip')} Pular</button></div>`;
  } else if (a.phase === 'rest') {
    const L = a.last, it = a.items[L.i], st = it.sets[L.j], e = EX[it.ex], c = 2 * Math.PI * 88;
    const completo = !pendente(a, L.i), nx = completo ? proximo(a) : L.i;
    const fb = coach(a).t, prox = a.sug && a.sug.i === L.i ? {...st, ...a.sug} : st;
    body = `${a.pr ? `<div class="pr-banner">${ic('trophy')} Novo recorde pessoal!</div>` : ''}<div class="eyebrow">Descanso · ${esc(e.n)}</div>
      <div class="rest-ring"><svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="88" class="ring-bg"/><circle id="rest-arc" cx="100" cy="100" r="88" class="ring-fg" stroke="var(--sky)" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="0" transform="rotate(-90 100 100)"/></svg>
        <div class="rest-in"><div id="rest-time">${mmss(Math.max(0, Math.ceil((a.restEnd - Date.now()) / 1000)))}</div><span>${setTxt(st)}</span></div></div>
      <div class="effort"><p>Como foi essa série?</p><div class="seg">${[[1, 'Sobrou muito'], [2, 'Sobrou 1 a 3'], [3, 'No limite']].map(([v, t]) => `<button class="${st.e === v ? 'on' : ''}" data-effort="${v}">${t}</button>`).join('')}</div>
        <p class="fb">${esc(fb)}</p></div>
      <div class="rest-btns"><button class="btn" data-rest="-15">−15 s</button><button class="btn pri" data-act="rest-skip">Pular descanso</button><button class="btn" data-rest="15">+15 s</button></div>
      <div class="upnext">${nx < 0 ? 'Era a última série do treino.' : completo ? `A seguir: <b>${esc(EX[a.plan[nx].ex].n)}</b>` : `A seguir: série ${it.sets.length + 1} de ${a.plan[L.i].n} · <b>${setTxt(prox)}</b>`}</div>
      ${completo ? `<div class="links center"><button data-act="wk-more">Fazer mais uma série deste exercício</button></div>` : ''}`;
  } else {
    const series = a.items.reduce((n, it) => n + it.sets.length, 0), vol = S.sessionVolume(a);
    body = `<div class="eyebrow">Fim do treino</div><h1>Treino feito!</h1>
      <div class="stats3"><div><b>${Math.max(1, Math.round((Date.now() - a.start) / 60000))}</b><span>minutos</span></div><div><b>${series}</b><span>séries</span></div><div><b>${Math.round(vol).toLocaleString('pt-BR')}</b><span>kg levantados</span></div></div>
      <div class="lbl">Esforço geral do treino (1 = leve, 10 = máximo)</div>
      <div class="chips">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(v => `<button class="${a.borg === v ? 'on' : ''}" data-borg="${v}">${v}</button>`).join('')}</div>
      <textarea id="wk-note" placeholder="Anotações: dor, o que deu certo, o que mudar...">${esc(a.note || '')}</textarea>
      <button class="btn pri huge" data-act="wk-save">${ic('check')} Salvar treino</button>
      <div class="links center"><button data-act="wk-list">Voltar e fazer mais séries</button></div>`;
  }
  return wkTop(a) + `<div class="wk-body ${a.phase}">${body}</div>`;
}
function setDone() {
  const a = A(), p = curP(a), it = curIt(a), e = EX[p.ex], d = getDraft(a), st = {t: Date.now()};
  if (ui.sw) ui.sw = 0;
  if (e.load === 'tempo') { st.s = Math.round(S.num(d.s)); if (!(st.s > 0)) return toast('Coloque os segundos.'); }
  else {
    st.r = Math.round(S.num(d.r)); if (!(st.r > 0)) return toast('Coloque as repetições.');
    if (e.load !== 'corpo') { const kg = S.num(d.kg); if (kg > 0) st.kg = kg; }
  }
  const rec = S.stats().bestSet[p.ex], antes = Math.max(rec ? S.score(e, rec) : 0, ...it.sets.map(x => S.score(e, x)));
  a.pr = !!rec && S.score(e, st) > antes + 1e-9;
  a.sug = null;
  it.sets.push(st); a.last = {i: a.i, j: it.sets.length - 1};
  ui.draft = null; ui.tip = false; ui.lastBeep = -1;
  audio(); buzz(40); beep(520, 60);
  if (!pendente(a, a.i) && proximo(a) < 0) a.phase = 'finish';
  else { a.phase = 'rest'; a.restTotal = e.rest; a.restEnd = Date.now() + e.rest * 1000; }
  S.saveNow(); render(true);
  if (a.pr && a.phase === 'rest') { confetti(); setTimeout(() => beep(880, 120), 120); setTimeout(() => beep(1175, 240), 250); buzz([60, 60, 160]); }
}
function restOver(som) {
  const a = A();
  if (som) { beep(1040, 450); buzz([300, 120, 300]); notify('Hora da próxima série.'); }
  a.pr = false;
  if (!pendente(a, a.i)) { const n = proximo(a); if (n < 0) a.phase = 'finish'; else { a.i = n; a.phase = 'set'; } } else a.phase = 'set';
  ui.draft = null; S.saveNow(); render(true);
}
function tick() {
  const r = S.db.run;
  if (r && r.est === 'on') {
    const now = Date.now(), s = S.db.settings;
    Run.tique(r, now);
    if (!r.mKm && r.dist >= s.cardioKm * 1000) { r.mKm = 1; beep(880, 150); setTimeout(() => beep(1175, 320), 170); buzz([200, 100, 200]); falar('Meta de distância batida.'); }
    if (now - ui.runSave > 5000) { ui.runSave = now; S.saveNow(true); }
  }
  if (r && ui.run) paintRun();
  const a = A();
  if (!a || !ui.open) return;
  const el = $('#wk-elapsed'); if (el) el.textContent = mmss(Math.floor((Date.now() - a.start) / 1000));
  if (ui.sw && a.phase === 'set') {
    const v = Math.floor((Date.now() - ui.sw) / 1000), inp = $('#in-s'), e = EX[curP(a).ex];
    if (inp && +inp.value !== v) { inp.value = v; getDraft(a).s = v; if (v === e.min) beep(660, 150); if (v === e.max) { beep(1040, 400); buzz(300); } }
  }
  if (a.phase === 'rest') {
    const left = Math.ceil((a.restEnd - Date.now()) / 1000);
    if (left <= 0) return restOver(left > -5);
    const tEl = $('#rest-time'), arc = $('#rest-arc'), c = 2 * Math.PI * 88;
    if (tEl) tEl.textContent = mmss(left);
    document.title = mmss(left) + ' · Descanso';
    if (arc) arc.setAttribute('stroke-dashoffset', (c * (1 - Math.max(0, Math.min(1, (a.restEnd - Date.now()) / 1000 / a.restTotal)))).toFixed(1));
    if (left <= 3 && left !== ui.lastBeep) { ui.lastBeep = left; beep(660, 90); }
  }
}
setInterval(tick, 250);

function sheetList() {
  const a = A();
  openSheet(`<h3>Exercícios deste treino</h3><div class="pick">${a.plan.map((p, i) => {
    const n = a.items[i].sets.length;
    return `<button data-jump="${i}" class="${i === a.i ? 'cur' : ''}"><span><b>${esc(EX[p.ex].n)}</b><em>${n ? setsLine(a.items[i].sets) : p.skip ? 'pulado' : 'ainda não feito'}</em></span><i class="${n >= p.n ? 'ok' : ''}">${n}/${p.n}</i></button>`;
  }).join('')}</div>
    <div class="lbl">Adicionar outro exercício</div>
    <select id="add-ex"><option value="">Escolher...</option>${Object.entries(EX).filter(([id]) => !a.plan.find(p => p.ex === id)).map(([id, e]) => `<option value="${id}">${esc(e.n)}</option>`).join('')}</select>
    <button class="btn full" data-act="sheet-close">Fechar</button>`);
}
function sheetClose() {
  openSheet(`<h3>Sair do treino?</h3>
    <button class="btn full" data-act="wk-later">Continuar depois<span>O treino fica guardado e você volta de onde parou.</span></button>
    <button class="btn full" data-act="wk-end">Encerrar agora<span>Salva as séries que você já fez.</span></button>
    <button class="btn full danger" data-act="wk-discard">Descartar treino<span>Apaga as séries deste treino.</span></button>
    <button class="btn full ghost" data-act="sheet-close">Voltar ao treino</button>`);
}
function saveWorkout() {
  const a = A(), items = a.items.filter(it => it.sets.length);
  const note = ($('#wk-note') ? $('#wk-note').value : a.note || '').trim();
  if (!items.length) { S.db.active = null; ui.open = false; wake(false); S.saveNow(); return render(true); }
  const antes = S.stats();
  const s = {id: a.id, date: a.date, start: a.start, end: Date.now(), w: a.w, tier: a.tier, items, updatedAt: Date.now()};
  if (a.borg) s.borg = a.borg;
  if (note) s.note = note;
  S.db.sessions[s.id] = s; S.db.active = null; ui.open = false; wake(false); S.saveNow();
  const dep = S.stats();
  ui.tab = 'inicio'; render(true);
  celebrate(antes, dep, s.id);
}
function celebrate(antes, dep, sid) {
  const prs = dep.prs.filter(p => p.sid === sid), novas = dep.badges.filter(b => b.ok && !antes.badges.find(x => x.id === b.id).ok);
  const subiu = dep.nivel.lvl > antes.nivel.lvl, metaSemana = dep.semanasMeta > antes.semanasMeta;
  openSheet(`<div class="cele"><div class="flame-wrap big">${flameSvg('on')}</div>
    <h2>${subiu ? 'Subiu de nível!' : 'Mandou bem!'}</h2>
    <div class="xp-gain">+${dep.xp - antes.xp} XP</div>
    <div class="cele-rows">
      <div>${ic('flame')}<span><b>${dep.streak} dia${dep.streak === 1 ? '' : 's'}</b> de sequência${dep.streak > antes.streak ? ' (+1)' : ''}</span></div>
      ${subiu ? `<div>${ic('bolt')}<span>Agora você é <b>nível ${dep.nivel.lvl} · ${dep.nivel.titulo}</b></span></div>` : ''}
      ${metaSemana ? `<div>${ic('target')}<span><b>Meta da semana batida!</b> +100 XP</span></div>` : ''}
      ${prs.map(p => `<div>${ic('trophy')}<span>Recorde em <b>${esc(S.exName(p.ex))}</b>: ${setTxt(p.set)}</span></div>`).join('')}
      ${dep.missoes.filter(m => m.ok && !(antes.missoes.find(x => x.id === m.id) || {}).ok).map(m => `<div>${ic('check')}<span>Missão cumprida: <b>${m.n}</b> +40 XP</span></div>`).join('')}
      ${novas.map(b => `<div>${ic(b.i)}<span>Conquista: <b>${b.n}</b></span></div>`).join('')}
    </div>
    <button class="btn pri big full" data-act="sheet-close">Continuar</button></div>`, 'center');
  confetti(); beep(660, 120); setTimeout(() => beep(880, 120), 130); setTimeout(() => beep(1175, 260), 260);
}

// ---------- Alimentação ----------
const metasHoje = () => Food.metas(S.perfil());
const foodDia = date => { const f = S.db.food[date]; return (f && f.d) || Food.diaDaData(S.pd(date)); };
// Proteína e calorias do dia: refeições marcadas + toques de 25 g + o que foi pesado na balança.
function totais(f, pl) {
  let p = (f.ex || 0) * 25, k = (f.ex || 0) * 160;
  for (const r of pl.refs) if (f.r && f.r[r.slot]) { p += r.p; k += r.kcal; }
  for (const w of f.w || []) { const F = Food.PESAR[w.f]; if (F) { p += F.p * w.q; k += F.kcal * w.q; } }
  return {p: Math.round(p), k: Math.round(k)};
}
const semAcento = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
function pesarLista() {
  const b = semAcento(ui.pesar.busca || '');
  return Object.entries(Food.PESAR).filter(([, F]) => !b || semAcento(F.n).includes(b)).sort((x, y) => x[1].n.localeCompare(y[1].n))
    .map(([id, F]) => `<button data-pesar="${id}"><span><b>${esc(F.n)}</b><em>${Math.round(F.kcal * 100)} kcal · ${fmt(F.p * 100)} g de proteína por 100 ${F.ml ? 'ml' : 'g'}</em></span>${ic('chev')}</button>`).join('')
    || '<p class="mut">Não achei esse alimento. Tente outro nome ou use o botão de 25 g de proteína.</p>';
}
function pesarTxt() {
  const F = Food.PESAR[ui.pesar.f], g = S.num(ui.pesar.g);
  return g > 0 ? `<b>${Math.round(F.kcal * g)} kcal</b> e <b>${fmt(F.p * g)} g</b> de proteína` : 'Digite o peso para ver as calorias e a proteína.';
}
function sheetPesar() {
  const st = ui.pesar;
  if (st.f) {
    const F = Food.PESAR[st.f];
    openSheet(`<h3>${esc(F.n)}</h3><p class="mut">Em 100 ${F.ml ? 'ml' : 'g'}: ${Math.round(F.kcal * 100)} kcal e ${fmt(F.p * 100)} g de proteína.</p>
      <label style="margin-top:14px">Quanto a balança mostrou, em ${F.ml ? 'ml' : 'gramas'}<input id="pesar-g" inputmode="decimal" autocomplete="off" value="${esc(st.g)}" placeholder="ex.: 150"></label>
      <div class="pesar-res" id="pesar-res">${pesarTxt()}</div>
      <button class="btn pri full" data-act="pesar-add">Adicionar ao dia</button>
      <button class="btn full ghost" data-act="pesar-voltar">Escolher outro alimento</button>`);
    return setTimeout(() => { const i = $('#pesar-g'); if (i) i.focus(); }, 320);
  }
  openSheet(`<h3>Registrar pelo peso</h3><p class="mut">Zere a balança com o prato em cima, coloque a comida e veja os gramas.</p>
    <input id="pesar-busca" placeholder="Procurar alimento..." autocomplete="off" value="${esc(st.busca)}" style="margin:12px 0">
    <div class="pick" id="pesar-lista">${pesarLista()}</div>
    <button class="btn full ghost" data-act="sheet-close">Fechar</button>`);
}
function comer(fn) {
  const m = metasHoje(), date = S.today();
  if (!m) return;
  const f = S.db.food[date] || (S.db.food[date] = {r: {}, ex: 0, a: 0}), antes = f.p || 0;
  fn(f);
  const tt = totais(f, Food.plano(foodDia(date), m.kcal));
  f.p = tt.p; f.k = tt.k; f.pm = m.prot; f.am = Math.round(m.aguaL * 2); f.updatedAt = Date.now();
  S.saveNow(); render();
  if (antes < f.pm && f.p >= f.pm) { confetti(); beep(880, 120); setTimeout(() => beep(1175, 260), 140); toast('Meta de proteína batida! +20 XP'); }
}
function refDe(id) {
  const m = metasHoje();
  for (const d of Object.keys(Food.DIAS)) { const r = Food.plano(d, m ? m.kcal : 0).refs.find(x => x.id === id); if (r) return r; }
  return null;
}
function barraProt(p, alvo) {
  return `<div class="prot"><div class="row between"><b>Proteína</b><span><b class="${p >= alvo ? 'okc' : ''}">${p}</b> de ${alvo} g</span></div><div class="bar"><i style="width:${Math.min(100, p / alvo * 100).toFixed(0)}%"></i></div></div>`;
}
function cardComida() {
  const m = metasHoje();
  if (!m) return `<section class="card"><div class="eyebrow">Alimentação</div><p class="mut">Calcule quanto comer por dia e veja o cardápio com modo de preparo.</p><button class="btn big" data-tab="comida" style="margin-top:12px">${ic('food')} Configurar alimentação</button></section>`;
  const f = S.db.food[S.today()] || {};
  return `<section class="card"><div class="row between"><div class="eyebrow">Alimentação de hoje</div><button class="mini" data-tab="comida">Abrir ${ic('chev')}</button></div>
    ${barraProt(f.p || 0, m.prot)}
    <p class="mut sm">Água: ${fmt((f.a || 0) / 2)} de ${fmt(m.aguaL)} L · Creatina: ${f.cr ? 'feita' : 'pendente'}</p></section>`;
}
function formPerfil() {
  const s = S.db.settings, peso = S.pesoAtual();
  ui.pf = {sexo: s.sexo || 'm', objetivo: s.objetivo || 'manter'};
  const seg = (key, ops) => `<div class="seg">${ops.map(([v, n]) => `<button class="${ui.pf[key] === v ? 'on' : ''}" data-pf="${key}" data-v="${v}">${n}</button>`).join('')}</div>`;
  return `<div class="comida"><section class="card"><div class="eyebrow">Seus dados</div><p class="mut">Servem para calcular quanto comer. Ficam só nos seus aparelhos e na sua sincronização.</p>
    <div class="grid3"><label>Peso (kg)<input id="pf-peso" inputmode="decimal" value="${peso ? fmt(peso) : ''}" placeholder="70"></label><label>Altura (cm)<input id="pf-altura" inputmode="numeric" value="${s.altura || ''}" placeholder="175"></label><label>Ano em que nasceu<input id="pf-nasc" inputmode="numeric" value="${s.nasc || ''}" placeholder="2000"></label></div>
    <div class="lbl">Sexo (muda a conta de calorias)</div>${seg('sexo', [['m', 'Masculino'], ['f', 'Feminino']])}
    <div class="lbl">Objetivo</div>${seg('objetivo', [['manter', 'Ganhar músculo'], ['ganhar', 'Ganhar peso'], ['perder', 'Perder gordura']])}
    <button class="btn pri big" data-act="pf-save" style="margin-top:16px">Calcular minhas metas</button>
    ${metasHoje() ? '<div class="links"><button data-act="pf-cancel">Cancelar</button></div>' : ''}</section></div>`;
}
function vComidaHoje() {
  const m = metasHoje();
  if (!m || ui.foodEdit) return formPerfil();
  const date = S.today(), f = S.db.food[date] || {r: {}, ex: 0, a: 0}, pl = Food.plano(foodDia(date), m.kcal), tt = totais(f, pl), p = tt.p, am = Math.round(m.aguaL * 2);
  const obj = {manter: 'Comer o que gasta, com proteína alta: ganha músculo sem engordar.', ganhar: 'Um pouco acima do que gasta, para ganhar peso devagar.', perder: 'Um pouco abaixo do que gasta, com proteína alta para não perder músculo.'}[S.db.settings.objetivo || 'manter'];
  return `<div class="comida">
    <section class="card"><div class="eyebrow">Sua meta por dia</div>
      <div class="stats3"><div><b>${m.kcal.toLocaleString('pt-BR')}</b><span>calorias</span></div><div><b>${m.prot} g</b><span>proteína</span></div><div><b>${fmt(m.aguaL)} L</b><span>água</span></div></div>
      <p class="mut sm" style="margin-top:10px">${obj} O resto vem de cerca de ${m.carb} g de carboidrato e ${m.gord} g de gordura.</p>
      <div class="links"><button data-act="pf-edit">Mudar peso ou dados</button></div></section>
    <section class="card"><div class="eyebrow">Hoje</div>
      ${barraProt(p, m.prot)}
      <div class="kcalbar"><div class="row between"><span class="mut sm">Calorias (aproximado)</span><span class="mut sm"><b>${tt.k.toLocaleString('pt-BR')}</b> de ${m.kcal.toLocaleString('pt-BR')}</span></div><div class="bar sm"><i style="width:${Math.min(100, tt.k / m.kcal * 100).toFixed(0)}%"></i></div></div>
      <div class="extra"><span class="mut sm">Comeu proteína fora do cardápio? Cada toque soma 25 g (um bife, 4 ovos, uma dose de whey).</span><div class="pm"><button data-ex="-1" aria-label="Menos">${ic('minus')}</button><b>${f.ex || 0}</b><button data-ex="1" aria-label="Mais">${ic('plus')}</button></div></div>
      <div class="lbl">Pesou na balança?</div>
      ${(f.w || []).map((w, i) => { const F = Food.PESAR[w.f]; return F ? `<div class="wrow"><span><b>${w.q} ${F.ml ? 'ml' : 'g'}</b> de ${esc(F.n.toLowerCase())}</span><em>${Math.round(F.kcal * w.q)} kcal · ${Math.round(F.p * w.q)} g</em><button data-wdel="${i}" aria-label="Remover">${ic('x')}</button></div>` : ''; }).join('')}
      <button class="btn pesarbtn" data-act="pesar">${ic('plus')} Registrar pelo peso</button>
      <div class="lbl">Água: cada gota é meio litro</div>
      <div class="drops">${Array.from({length: am}, (_, i) => `<button class="${i < (f.a || 0) ? 'on' : ''}" data-agua="${i + 1}" aria-label="${(i + 1) * 500} ml">${ic('drop')}</button>`).join('')}</div>
      <label class="switch"><input type="checkbox" data-cr="1" ${f.cr ? 'checked' : ''}><span>Creatina de hoje (5 g)</span></label></section>
    <section class="card"><div class="row between"><div><div class="eyebrow">Cardápio de hoje</div><h2>${pl.nome}</h2></div><button class="btn" data-act="food-dia">Trocar</button></div>
      <p class="mut" style="margin:6px 0 4px">Toque no círculo quando comer. Toque no nome para ver o modo de preparo.</p>
      ${pl.refs.map(r => { const ok = f.r && f.r[r.slot]; return `<div class="meal ${ok ? 'ok' : ''}"><button class="meal-ck" data-meal="${r.slot}" aria-label="Marcar como comido">${ok ? ic('check') : ''}</button><button class="meal-tx" data-rec="${r.id}"><span>${Food.SLOTS[r.slot]}</span><b>${esc(r.n)}</b><em>${r.kcal} kcal · ${r.p} g de proteína · ${r.t} min</em></button></div>`; }).join('')}
      <p class="mut sm" style="margin-top:12px">Total do dia: ${pl.kcal.toLocaleString('pt-BR')} kcal e ${pl.p} g de proteína. As quantidades de arroz, macarrão e aveia já estão ajustadas para a sua meta.</p></section>
    <p class="mut sm aviso">Valores aproximados. Isso é um guia geral e não substitui nutricionista, principalmente se você tiver algum problema de saúde.</p></div>`;
}
function vComidaSemana() {
  const m = metasHoje(), hoje = (new Date().getDay() + 6) % 7, nomes = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'];
  return `<div class="comida"><section class="card"><div class="eyebrow">Como cozinhar só duas vezes por semana</div><ul class="rules">
      <li><b>Domingo:</b> faça arroz, feijão, frango desfiado e carne moída. Separe em potes e congele as porções que só vai comer de quinta em diante.</li>
      <li><b>Quarta:</b> faça a lentilha e mais arroz. Na noite anterior, passe do congelador para a geladeira o que vai usar.</li>
      <li><b>No dia:</b> só o que é rápido, como ovos, mingau, vitamina e macarrão.</li>
      <li><b>Uma refeição livre por semana</b> não atrapalha. Coma o que quiser e volte ao plano na seguinte.</li></ul></section>
    ${Food.SEMANA.map((d, i) => { const pl = Food.plano(d, m ? m.kcal : 0); return `<section class="card ${i === hoje ? 'hojec' : ''}"><div class="row between"><div><div class="eyebrow">${nomes[i]}${i === hoje ? ' · hoje' : ''}</div><h2>${pl.nome}</h2></div><span class="mut sm">${pl.kcal.toLocaleString('pt-BR')} kcal · ${pl.p} g</span></div>
      ${pl.refs.map(r => `<button class="wkmeal" data-rec="${r.id}"><span>${Food.SLOTS[r.slot]}</span><b>${esc(r.n)}</b></button>`).join('')}</section>`; }).join('')}</div>`;
}
function vComidaReceitas() {
  return `<div class="comida"><section class="card"><div class="eyebrow">Preparos da semana</div><p class="mut">Faça uma vez e use em várias refeições.</p>
      ${Object.entries(Food.BASES).map(([id, b]) => `<button class="wkmeal" data-base="${id}"><span>${b.t} min · rende ${esc(b.rende.replace(/^cerca de /, ''))}</span><b>${esc(b.n)}</b></button>`).join('')}</section>
    <section class="card"><div class="eyebrow">Refeições</div>
      ${Object.entries(Food.MEALS).map(([id, M]) => { const r = refDe(id); return `<button class="wkmeal" data-rec="${id}"><span>${M.t} min${r ? ` · ${r.kcal} kcal · ${r.p} g de proteína` : ''}</span><b>${esc(M.n)}</b></button>`; }).join('')}</section></div>`;
}
function vComidaCompras() {
  const m = metasHoje(), lista = Food.compras(m ? m.kcal : 0), ok = S.db.settings.compras || {};
  let cat = '', h = '';
  for (const c of lista) {
    if (c.cat !== cat) { cat = c.cat; h += `<div class="lbl">${cat}</div>`; }
    h += `<button class="buy ${ok[c.id] ? 'ok' : ''}" data-buy="${c.id}"><i>${ok[c.id] ? ic('check') : ''}</i><b>${esc(c.n)}</b><span>${c.txt}</span></button>`;
  }
  return `<div class="comida"><section class="card"><div class="eyebrow">Compras da semana</div>
      <p class="mut">Quantidade para os 7 dias do cardápio${m ? ', já na sua meta' : ''}. Arredondei para cima. Toque para marcar o que já pegou.</p>
      ${h}<div class="links"><button data-act="buy-clear">Desmarcar tudo</button></div></section>
    <section class="card"><div class="eyebrow">Temperos e básicos</div><p class="mut">Confira se tem em casa: ${Food.BASICOS.join(', ').toLowerCase()}.</p>
      <p class="mut sm" style="margin-top:8px">Para gastar menos: frango e ovos costumam ser a proteína mais barata; compre arroz e feijão em pacote grande; banana, cenoura e repolho duram e custam pouco. Os preços mudam por cidade, então não coloquei valores.</p></section></div>`;
}
function vComidaDicas() {
  return `<div class="comida dicas">${Food.DICAS.map(d => `<details class="card dica"><summary><span><b>${esc(d.n)}</b><em>${esc(d.regra)}</em></span>${ic('chev')}</summary>
      <div class="lbl">O que fazer</div><ul class="lista sim">${d.faz.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      <div class="lbl">Vá com calma</div><ul class="lista nao">${d.evita.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      ${d.obs ? `<p class="note">${esc(d.obs)}</p>` : ''}</details>`).join('')}</div>`;
}
function vComida() {
  const tabs = [['hoje', 'Hoje'], ['semana', 'Semana'], ['receitas', 'Receitas'], ['compras', 'Compras'], ['dicas', 'Dicas']];
  return `<header class="top"><div><h1>Comida</h1><p class="mut">Metas, cardápio barato, receitas, compras e dicas.</p></div></header>
    <div class="seg ftabs">${tabs.map(([k, n]) => `<button class="${ui.food === k ? 'on' : ''}" data-ftab="${k}">${n}</button>`).join('')}</div>
    ${{hoje: vComidaHoje, semana: vComidaSemana, receitas: vComidaReceitas, compras: vComidaCompras, dicas: vComidaDicas}[ui.food]()}`;
}
const passos = l => `<ol class="passos">${l.map(x => `<li>${esc(x)}</li>`).join('')}</ol>`;
function sheetMeal(id) {
  const M = Food.MEALS[id], r = refDe(id);
  openSheet(`<h3>${esc(M.n)}</h3><p class="mut">${M.t} min${r ? ` · ${r.kcal} kcal · ${r.p} g de proteína` : ''}</p>
    <div class="lbl">Ingredientes (1 porção)</div><ul class="ing">${(r ? r.itens.map(i => i.txt) : M.itens.map(([f, q]) => Food.qtd(f, q))).map(x => `<li>${esc(x)}</li>`).join('')}</ul>
    ${M.base ? `<div class="lbl">Usa o que você já deixou pronto</div><div class="pick">${M.base.map(b => `<button data-base="${b}"><span><b>${esc(Food.BASES[b].n)}</b><em>ver como fazer</em></span>${ic('chev')}</button>`).join('')}</div>` : ''}
    <div class="lbl">Modo de preparo</div>${passos(M.prep)}
    ${M.obs ? `<p class="note">${esc(M.obs)}</p>` : ''}
    <button class="btn full ghost" data-act="sheet-close">Fechar</button>`);
}
function sheetBase(id) {
  const B = Food.BASES[id];
  openSheet(`<h3>${esc(B.n)}</h3><p class="mut">${B.t} min · rende ${esc(B.rende)}</p>
    <div class="lbl">Ingredientes</div><ul class="ing">${B.ing.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
    <div class="lbl">Modo de preparo</div>${passos(B.prep)}
    <p class="note">${esc(B.guarda)}</p>
    <button class="btn full ghost" data-act="sheet-close">Fechar</button>`);
}

// ---------- Modo corrida (GPS) ----------
const fmt2 = v => v.toFixed(2).replace('.', ',');
function ritmo(sKm) { if (!(sKm > 0) || sKm > 3599) return '–'; const t = Math.round(sKm); return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'); }
function falar(txt) {
  if (S.db.settings.voz === false || !('speechSynthesis' in window)) return;
  try { const u = new SpeechSynthesisUtterance(txt); u.lang = 'pt-BR'; u.rate = 1.05; speechSynthesis.speak(u); } catch (e) {}
}
function gpsStart() {
  if (ui.watch != null) return;
  if (!('geolocation' in navigator)) { ui.gpsErr = 'Este navegador não tem acesso ao GPS.'; return; }
  ui.gpsErr = '';
  ui.watch = navigator.geolocation.watchPosition(p => {
    const r = S.db.run;
    if (!r) return;
    ui.gpsErr = '';
    const ev = Run.ponto(r, {lat: p.coords.latitude, lon: p.coords.longitude, acc: p.coords.accuracy, speed: p.coords.speed, t: Date.now()});
    if (ev === 'km') {
      const n = r.splits.length, s = r.splits[n - 1];
      beep(880, 140); setTimeout(() => beep(880, 140), 200); buzz([150, 80, 150]);
      falar(`${n} quilômetro${n > 1 ? 's' : ''}. Último em ${Math.floor(s / 60)} minutos e ${s % 60} segundos.`);
    }
  }, e => {
    ui.gpsErr = e.code === 1 ? 'Sem permissão de localização. Libere a localização para este site no navegador.' : 'Sem sinal de GPS agora. Vá para um lugar aberto.';
    paintRun();
  }, {enableHighAccuracy: true, maximumAge: 0, timeout: 20000});
}
function gpsStop() { if (ui.watch != null) { navigator.geolocation.clearWatch(ui.watch); ui.watch = null; } }
function gpsTxt(r) {
  if (ui.gpsErr) return ['ruim', ui.gpsErr];
  if (r.acc == null) return ['ruim', 'Procurando sinal de GPS...'];
  if (r.acc > Run.LIM.acc) return ['ruim', 'GPS impreciso (' + Math.round(r.acc) + ' m). Vá para um lugar aberto.'];
  if (Date.now() - r.tfix > 12000) return ['ruim', 'Sinal de GPS perdido...'];
  return r.acc <= 15 ? ['bom', 'GPS bom (' + Math.round(r.acc) + ' m)'] : ['medio', 'GPS fraco (' + Math.round(r.acc) + ' m)'];
}
function splitBar(u) {
  const tot = Math.max(1, u.c[0] + u.a[0] + u.p + (u.x || 0)), w = v => (v / tot * 100).toFixed(1);
  return `<div class="sbar"><i class="c" style="width:${w(u.c[0])}%"></i><i class="a" style="width:${w(u.a[0])}%"></i><i class="p" style="width:${w(u.p + (u.x || 0))}%"></i></div>
    <div class="sleg"><span><i class="c"></i>Correndo <b>${mmss(u.c[0])}</b> · ${fmt2(u.c[1] / 1000)} km</span><span><i class="a"></i>Andando <b>${mmss(u.a[0])}</b> · ${fmt2(u.a[1] / 1000)} km</span><span><i class="p"></i>Parado <b>${mmss(u.p)}</b></span>${u.x > 10 ? `<span><i class="p"></i>Sem sinal <b>${mmss(u.x)}</b></span>` : ''}</div>`;
}
function rota(path) {
  if (!path || path.length < 8) return '';
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
  for (let i = 0; i < path.length; i += 2) { x0 = Math.min(x0, path[i]); x1 = Math.max(x1, path[i]); y0 = Math.min(y0, path[i + 1]); y1 = Math.max(y1, path[i + 1]); }
  const W = 300, H = 150, pad = 12, k = Math.min((W - 2 * pad) / Math.max(1, x1 - x0), (H - 2 * pad) / Math.max(1, y1 - y0));
  const ox = (W - (x1 - x0) * k) / 2, oy = (H - (y1 - y0) * k) / 2, px = i => (ox + (path[i] - x0) * k).toFixed(1), py = i => (H - oy - (path[i + 1] - y0) * k).toFixed(1);
  let pts = '';
  for (let i = 0; i < path.length; i += 2) pts += px(i) + ',' + py(i) + ' ';
  const n = path.length - 2;
  return `<svg class="rota" viewBox="0 0 ${W} ${H}" aria-label="Desenho do percurso"><polyline points="${pts}" fill="none" stroke="var(--sky)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${px(0)}" cy="${py(0)}" r="5" fill="var(--lime)"/><circle cx="${px(n)}" cy="${py(n)}" r="5" fill="var(--f2)"/></svg>`;
}
function runCard(u) {
  return `<div class="runcard"><div class="stats3 sm"><div><b>${fmt2(u.m / 1000)}</b><span>km</span></div><div><b>${mmss(u.s)}</b><span>tempo</span></div><div><b>${ritmo(u.m > 20 ? u.s / (u.m / 1000) : 0)}</b><span>ritmo por km</span></div></div>
    ${splitBar(u)}
    ${u.sp && u.sp.length ? `<div class="kms">${u.sp.map((s, i) => `<span>km ${i + 1} <b>${mmss(s)}</b></span>`).join('')}</div>` : ''}
    ${rota(u.path)}</div>`;
}
function vRun() {
  const r = S.db.run, now = Date.now(), u = Run.resumo(r, now), s = S.db.settings, g = gpsTxt(r), on = r.est === 'on', v = Run.velAgora(r, now);
  const pct = Math.min(100, u.m / (s.cardioKm * 1000) * 100);
  const btns = r.est === 'pronto'
    ? `<button class="btn pri huge" data-act="run-go">${ic('play')} Começar</button>
       <p class="mut center" style="margin-top:14px">Deixe o site aberto e a tela ligada durante a corrida. Para guardar o celular no bolso, comece e toque em "Travar tela".</p>`
    : on ? `<div class="run-btns"><button class="btn huge" data-act="run-pause">${ic('pause')} Pausar</button><button class="btn huge" data-act="run-lock">${ic('lock')} Travar tela</button></div>`
    : `<div class="run-btns"><button class="btn pri huge" data-act="run-go">${ic('play')} Continuar</button><button class="btn huge" data-act="run-fim">${ic('stop')} Terminar</button></div>`;
  return `<header class="wk-top"><button class="icon-btn" data-act="run-close" aria-label="Fechar">${ic('x')}</button>
      <div class="gps ${g[0]}" id="run-gps"><i></i><span>${esc(g[1])}</span></div>
      <button class="icon-btn" data-act="run-voz" aria-label="Avisos por voz">${ic(s.voz === false ? 'mudo' : 'som')}</button></header>
    <div class="wk-body run"><div class="eyebrow">${r.est === 'pronto' ? 'Pronto para começar' : on ? 'Corrida em andamento' : 'Pausado'}</div>
      <div class="run-big"><b id="run-km">${fmt2(u.m / 1000)}</b><span>km</span></div>
      <div class="run-time" id="run-t">${mmss(u.s)}</div>
      <div class="stats3"><div><b id="run-rit">${ritmo(v ? 1000 / v : 0)}</b><span>ritmo agora</span></div><div><b id="run-med">${ritmo(u.m > 20 ? u.s / (u.m / 1000) : 0)}</b><span>ritmo médio</span></div><div><b id="run-vel">${fmt(v * 3.6)}</b><span>km/h</span></div></div>
      <div id="run-split">${splitBar(u)}</div>
      <div class="run-meta"><div class="row between"><span class="mut sm">Meta do dia: ${fmt(s.cardioKm)} km</span><span class="mut sm" id="run-pct">${Math.round(pct)}%</span></div><div class="bar"><i id="run-bar" style="width:${pct.toFixed(1)}%"></i></div></div>
      ${btns}</div>
    ${ui.lock ? `<div id="lock"><div class="lock-in"><b id="lock-km">${fmt2(u.m / 1000)} km</b><span id="lock-t">${mmss(u.s)}</span><em id="lock-rit">${ritmo(u.m > 20 ? u.s / (u.m / 1000) : 0)} por km</em></div><button id="lock-btn"><i id="lock-fill"></i><span>Segure para destravar</span></button></div>` : ''}`;
}
function paintRun() {
  const r = S.db.run;
  if (!r || !ui.run || !$('#run-km')) return;
  const now = Date.now(), u = Run.resumo(r, now), v = Run.velAgora(r, now), g = gpsTxt(r), med = ritmo(u.m > 20 ? u.s / (u.m / 1000) : 0);
  const pct = Math.min(100, u.m / (S.db.settings.cardioKm * 1000) * 100), set = (id, t) => { const e = $(id); if (e && e.textContent !== t) e.textContent = t; };
  set('#run-km', fmt2(u.m / 1000)); set('#run-t', mmss(u.s)); set('#run-rit', ritmo(v ? 1000 / v : 0)); set('#run-med', med); set('#run-vel', fmt(v * 3.6)); set('#run-pct', Math.round(pct) + '%');
  $('#run-bar').style.width = pct.toFixed(1) + '%';
  $('#run-split').innerHTML = splitBar(u);
  const ge = $('#run-gps'); ge.className = 'gps ' + g[0]; set('#run-gps span', g[1]);
  set('#lock-km', fmt2(u.m / 1000) + ' km'); set('#lock-t', mmss(u.s)); set('#lock-rit', med + ' por km');
}
function runClear() {
  S.db.run = null; ui.run = false; ui.lock = false; gpsStop();
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  if (!ui.open) wake(false);
  S.saveNow(true);
}
function sheetRunFim() {
  const u = Run.resumo(S.db.run), curto = u.m < 50 && u.s < 60;
  openSheet(`<h3>Corrida terminada</h3>${runCard(u)}
    ${curto ? '<p class="mut" style="margin:10px 0">Corrida curta demais para salvar.</p>' : `<button class="btn pri full" data-act="run-save">Salvar corrida</button>`}
    <button class="btn full danger" data-act="run-del">Descartar</button>
    <button class="btn full ghost" data-act="sheet-close">Voltar</button>`);
}

// ---------- Cárdio ----------
function saveCardio(date, min, km) {
  const c = {updatedAt: Date.now()};
  if (min > 0) c.min = min;
  if (km > 0) c.km = km;
  if (!c.min && !c.km) c.deleted = true;
  else if (S.db.cardio[date] && S.db.cardio[date].runs) c.runs = S.db.cardio[date].runs;
  putCardio(date, c);
}
function putCardio(date, c) {
  const antes = S.stats();
  S.db.cardio[date] = c; ui.cardioEdit = false; S.saveNow();
  const dep = S.stats();
  render();
  if (c.deleted) return toast('Cárdio removido.');
  if (dep.streak > antes.streak || dep.nivel.lvl > antes.nivel.lvl || dep.badges.some(b => b.ok && !antes.badges.find(x => x.id === b.id).ok)) celebrate(antes, dep, null);
  else toast(`Cárdio salvo · +${Math.max(0, dep.xp - antes.xp)} XP`);
}

// ---------- Editor em tabela ----------
function draftSession(w, date) {
  const items = S.buildPlan(w, 50).map(p => {
    const last = S.lastSets(p.ex), e = EX[p.ex], kg = last && last.sets[0].kg ? last.sets[0].kg : (e.ini || undefined);
    return {ex: p.ex, sets: Array.from({length: p.n}, () => e.load === 'tempo' || e.load === 'corpo' ? {} : {kg})};
  });
  return {id: S.uid(), date, start: S.pd(date).getTime() + 12 * 36e5, w, items};
}
function openEditor(sess, isNew) { ui.edit = {s: JSON.parse(JSON.stringify(sess)), isNew}; closeSheet(); render(true); }
function vEditor() {
  const {s, isNew} = ui.edit;
  const rows = s.items.map((it, i) => {
    const e = EX[it.ex] || {load: 'barra'}, tempo = e.load === 'tempo';
    return `<div class="ed-item"><div class="row between"><b>${esc(S.exName(it.ex))}</b><button class="icon-btn sm" data-act="ed-rmitem" data-i="${i}" aria-label="Remover exercício">${ic('trash')}</button></div>
      ${EX[it.ex] ? `<p class="mut sm">Alvo: ${range(e)}${tempo ? '' : ' repetições'}${e.lado ? ' de cada lado' : ''}${e.load === 'barra' ? ' · kg total da barra' : e.load === 'halter' ? ' · kg de cada halter' : ''}</p>` : ''}
      <div class="ed-sets">${it.sets.map((st, j) => `<div class="ed-set"><span>S${j + 1}</span>
        <input inputmode="decimal" data-es="${i},${j},${tempo ? 's' : 'r'}" value="${tempo ? (st.s ?? '') : (st.r ?? '')}" placeholder="${tempo ? 'seg' : 'rep'}">
        ${tempo || e.load === 'corpo' ? '' : `<input inputmode="decimal" data-es="${i},${j},kg" value="${st.kg != null ? fmt(st.kg) : ''}" placeholder="kg">`}
        <button data-act="ed-rmset" data-i="${i}" data-j="${j}" aria-label="Remover série">${ic('x')}</button></div>`).join('')}
        <button class="ed-add" data-act="ed-addset" data-i="${i}">${ic('plus')} série</button></div>
      <input class="ed-note" data-en="${i}" value="${esc(it.note || '')}" placeholder="Observação (opcional)"></div>`;
  }).join('');
  return `<header class="top"><div><h1>${isNew ? 'Registrar treino' : 'Editar treino'}</h1><p class="mut">Preencha repetições e peso de cada série.</p></div></header>
    <div class="editor"><section class="card">
      <div class="grid2"><label>Data<input type="date" data-ef="date" value="${s.date}" max="${S.today()}"></label>
        <label>Treino<select data-ef="w">${['A', 'B'].map(k => `<option value="${k}" ${s.w === k ? 'selected' : ''}>${WORKOUTS[k].nome}</option>`).join('')}<option value="livre" ${s.w === 'livre' ? 'selected' : ''}>Treino livre</option>${s.w === 'antigo' ? '<option value="antigo" selected>Plano antigo</option>' : ''}</select></label></div>
      ${rows}
      <div class="lbl">Adicionar exercício</div>
      <select id="ed-addex"><option value="">Escolher...</option>${Object.entries(EX).map(([id, e]) => `<option value="${id}">${esc(e.n)}</option>`).join('')}</select>
      <div class="lbl">Esforço geral (1 a 10)</div>
      <div class="chips">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(v => `<button class="${s.borg === v ? 'on' : ''}" data-eborg="${v}">${v}</button>`).join('')}</div>
      <textarea data-ef="note" placeholder="Anotações do treino">${esc(s.note || '')}</textarea>
      <div class="ed-btns"><button class="btn pri big" data-act="ed-save">${ic('check')} Salvar</button><button class="btn big" data-act="ed-cancel">Cancelar</button>
        ${isNew ? '' : `<button class="btn big danger" data-act="ed-del">${ic('trash')} Apagar</button>`}</div>
    </section></div>`;
}
function saveEditor() {
  const {s, isNew} = ui.edit;
  s.items = s.items.map(it => ({...it, sets: it.sets.map(st => {
    const o = {}, r = Math.round(S.num(st.r)), sec = Math.round(S.num(st.s)), kg = S.num(st.kg);
    if (sec > 0) o.s = sec; else if (r > 0) { o.r = r; if (kg > 0) o.kg = kg; }
    if (st.e) o.e = st.e; if (st.t) o.t = st.t;
    return o;
  }).filter(st => st.r || st.s)})).filter(it => it.sets.length || it.note);
  s.items.forEach(it => { if (!it.note) delete it.note; });
  if (!s.items.some(it => it.sets.length)) return toast('Preencha pelo menos uma série.');
  if (s.note != null && !String(s.note).trim()) delete s.note;
  if (s.w === 'antigo' && !s.rot) s.rot = 'Plano antigo';
  if (s.w !== 'antigo') delete s.rot;
  if (isNew) s.start = S.pd(s.date).getTime() + 12 * 36e5;
  s.updatedAt = Date.now();
  if (!isNew) s.ed = 1;
  const antes = S.stats();
  S.db.sessions[s.id] = s; S.saveNow(); ui.edit = null; ui.tab = 'historico'; ui.hist = 'cal'; ui.month = s.date.slice(0, 7);
  const dep = S.stats();
  render(true);
  if (isNew && dep.xp > antes.xp) celebrate(antes, dep, s.id); else toast('Treino salvo.');
}

// ---------- Histórico ----------
function sessionCard(s, prs) {
  const min = s.end && s.start ? Math.round((s.end - s.start) / 60000) : 0, vol = S.sessionVolume(s), n = prs.filter(p => p.sid === s.id).length;
  return `<button class="sess" data-sess="${s.id}"><div class="sess-d"><b>${S.pd(s.date).getDate()}</b><span>${DIA3[S.pd(s.date).getDay()]}</span></div>
    <div class="sess-m"><b>${esc(S.sessionLabel(s))}</b><span>${S.countSets(s)} séries${min ? ' · ' + min + ' min' : ''}${vol ? ' · ' + Math.round(vol).toLocaleString('pt-BR') + ' kg' : ''}</span>
      <em>${s.items.filter(it => it.sets.length).map(it => esc(S.exName(it.ex))).join(' · ')}</em></div>
    ${n ? `<i class="pr">${ic('trophy')}${n}</i>` : ic('chev')}</button>`;
}
function vCalendario() {
  const t = S.today(), ym = ui.month || t.slice(0, 7), [y, m] = ym.split('-').map(Number), st = S.stats();
  const first = new Date(y, m - 1, 1), off = (first.getDay() + 6) % 7, nd = new Date(y, m, 0).getDate();
  let cells = '';
  for (let i = 0; i < off; i++) cells += '<span></span>';
  for (let d = 1; d <= nd; d++) {
    const ds = ym + '-' + String(d).padStart(2, '0'), f = st.forca.has(ds), c = st.cardio.has(ds);
    cells += `<button class="cal-d${f ? ' f' : ''}${c ? ' c' : ''}${ds === t ? ' today' : ''}${ds > t ? ' fut' : ''}" data-day="${ds}" ${ds > t ? 'disabled' : ''}>${d}<i></i></button>`;
  }
  const doMes = S.sessionsSorted().filter(s => s.date.startsWith(ym)).reverse();
  const cDias = [...st.cardio].filter(d => d.startsWith(ym)).length;
  return `<div class="hist"><section class="card cal">
      <div class="row between"><button class="icon-btn" data-mo="-1" aria-label="Mês anterior">${ic('chevL')}</button><b>${MES[m - 1]} ${y}</b><button class="icon-btn" data-mo="1" aria-label="Próximo mês" ${ym >= t.slice(0, 7) ? 'disabled' : ''}>${ic('chev')}</button></div>
      <div class="cal-h">${['S', 'T', 'Q', 'Q', 'S', 'S', 'D'].map(x => `<span>${x}</span>`).join('')}</div>
      <div class="cal-g">${cells}</div>
      <div class="legend"><span><i class="f"></i>Força</span><span><i class="c"></i>Cárdio</span></div>
      <div class="stats3 sm"><div><b>${doMes.length}</b><span>treinos</span></div><div><b>${cDias}</b><span>dias de cárdio</span></div><div><b>${st.prs.filter(p => p.date.startsWith(ym)).length}</b><span>recordes</span></div></div>
    </section>
    <section class="sess-list">${doMes.map(s => sessionCard(s, st.prs)).join('') || '<div class="empty">Nenhum treino neste mês ainda.</div>'}</section></div>`;
}
function sheetDay(ds) {
  const ss = S.sessionsSorted().filter(s => s.date === ds), c = S.db.cardio[ds], st = S.stats();
  openSheet(`<h3>${brLong(ds)}</h3>
    ${ss.map(s => sessionCard(s, st.prs)).join('') || '<p class="mut">Nenhum treino de força neste dia.</p>'}
    <div class="lbl">Registrar treino neste dia</div>
    <div class="row">${['A', 'B'].map(k => `<button class="btn" data-newsess="${k}" data-date="${ds}">${WORKOUTS[k].nome}</button>`).join('')}</div>
    <div class="lbl">Cárdio</div>
    ${S.cardioDone(c) && c.runs ? c.runs.map(runCard).join('') : ''}
    <div class="cardio-in"><label>Minutos<input id="d-min" inputmode="decimal" value="${S.cardioDone(c) && c.min ? fmt(c.min) : ''}"></label><label>Km<input id="d-km" inputmode="decimal" value="${S.cardioDone(c) && c.km ? fmt(c.km) : ''}"></label>
      <button class="btn" data-act="day-cardio" data-date="${ds}">Salvar</button></div>
    <button class="btn full ghost" data-act="sheet-close">Fechar</button>`);
}
function sheetSession(id) {
  const s = S.db.sessions[id], st = S.stats(), prs = st.prs.filter(p => p.sid === id);
  openSheet(`<h3>${esc(S.sessionLabel(s))}</h3><p class="mut">${brLong(s.date)}${s.end && s.start && s.end - s.start >= 60000 ? ' · ' + Math.round((s.end - s.start) / 60000) + ' min' : ''}${s.borg ? ' · esforço ' + s.borg + '/10' : ''}</p>
    <div class="det">${s.items.map(it => `<div><b>${esc(S.exName(it.ex))}${prs.find(p => p.ex === it.ex) ? ` <i class="pr">${ic('trophy')}</i>` : ''}</b><span>${it.sets.length ? setsLine(it.sets) : '—'}</span>${it.note ? `<em>${esc(it.note)}</em>` : ''}</div>`).join('')}</div>
    ${s.note ? `<p class="note">${esc(s.note)}</p>` : ''}
    <div class="row"><button class="btn pri" data-act="sess-edit" data-id="${id}">Editar</button><button class="btn ghost" data-act="sheet-close">Fechar</button></div>`);
}

// ---------- Progresso: gráficos e medidas ----------
const PERS = [['p8', '8 semanas'], ['p26', '6 meses'], ['p52', '1 ano'], ['tudo', 'Tudo']];
const COR = {forca: '#c6f432', cardio: '#4cc9ff', comida: '#ff8a00', corpo: '#a78bfa'};
const vazio = t => `<p class="mut vazio">${t}</p>`;
const compacto = v => v >= 10000 ? fmt(v / 1000) + ' t' : Math.round(v).toLocaleString('pt-BR') + ' kg';
// Divide o período em semanas (até 6 meses) ou meses, e soma o que aconteceu em cada parte.
function baldes(per) {
  const t = S.today(), seg = S.monday(t), n = {p8: 8, p26: 26, p52: 52}[per];
  let ini;
  if (n) ini = S.add(seg, -7 * (n - 1));
  else {
    const ds = [...S.sessionsSorted().map(x => x.date), ...Object.keys(S.db.cardio), ...Object.keys(S.db.food), ...Object.keys(S.db.body)].filter(d => /^\d{4}-\d{2}-\d{2}$/.test(d) && d <= t).sort();
    ini = S.monday(ds[0] || t);
    if (S.diff(ini, seg) < 49) ini = S.add(seg, -49);
  }
  const semanas = S.diff(ini, seg) / 7 + 1, lista = [], novo = o => ({...o, forca: new Set(), vol: 0, km: 0, prot: 0});
  if (semanas <= 26) {
    for (let i = 0; i < semanas; i++) { const k = S.add(ini, i * 7), d = S.pd(k); lista.push(novo({k, fim: S.add(k, 6), l: d.getDate() + '/' + (d.getMonth() + 1), nome: 'Semana de ' + br(k)})); }
  } else {
    const a = S.pd(ini), b = S.pd(t);
    for (let c = new Date(a.getFullYear(), a.getMonth(), 1); c <= b; c = new Date(c.getFullYear(), c.getMonth() + 1, 1)) {
      lista.push(novo({k: S.iso(c), fim: S.iso(new Date(c.getFullYear(), c.getMonth() + 1, 0)), l: MES3[c.getMonth()], nome: MES[c.getMonth()] + ' de ' + c.getFullYear()}));
    }
  }
  const achar = d => lista.find(x => d >= x.k && d <= x.fim);
  for (const s of S.sessionsSorted()) { const b = achar(s.date); if (b) { b.forca.add(s.date); b.vol += S.sessionVolume(s); } }
  for (const [d, c] of Object.entries(S.db.cardio)) { const b = S.cardioDone(c) && achar(d); if (b) b.km += c.km || 0; }
  for (const [d, f] of Object.entries(S.db.food)) { const b = f && !f.deleted && f.pm > 0 && f.p >= f.pm && achar(d); if (b) b.prot++; }
  return {lista, semanal: semanas <= 26, ini: lista[0].k};
}
function vGraficos() {
  Ch.reset();
  const B = baldes(ui.per), L = B.lista, st = S.stats(), s = S.db.settings, de = B.semanal ? 'por semana' : 'por mês', col = [B.semanal ? 'Semana' : 'Mês', 'Valor'];
  const tot = L.reduce((a, b) => ({tre: a.tre + b.forca.size, vol: a.vol + b.vol, km: a.km + b.km}), {tre: 0, vol: 0, km: 0});
  const freq = {};
  for (const x of S.sessionsSorted()) for (const it of x.items) if (it.sets.length) freq[it.ex] = (freq[it.ex] || 0) + 1;
  const exs = Object.keys(freq).sort((a, b) => freq[b] - freq[a] || S.exName(a).localeCompare(S.exName(b)));
  const ex = exs.includes(ui.gex) ? ui.gex : exs[0], E = ex ? EX[ex] : null, carga = !E || E.load === 'barra' || E.load === 'halter';
  const sEx = ex ? S.exSerie(ex).filter(p => p.d >= B.ini).map(p => ({d: p.d, v: p.v, t: brLong(p.d) + ' · ' + setTxt(p.set)})) : [];
  const corpo = S.bodyList().filter(([d]) => d >= B.ini), sPeso = corpo.filter(([, b]) => b.peso > 0).map(([d, b]) => ({d, v: b.peso, t: brLong(d)}));
  const med = S.MEDIDAS.slice(1), mk = med.find(m => m[0] === ui.gmed) || med[0], sMed = corpo.filter(([, b]) => b[mk[0]] > 0).map(([d, b]) => ({d, v: b[mk[0]], t: brLong(d)}));
  const runs = [];
  for (const [d, c] of Object.entries(S.db.cardio)) if (d >= B.ini && S.cardioDone(c)) for (const u of c.runs || []) if (u.m >= 300 && u.s > 0) runs.push({d, v: u.s / (u.m / 1000) / 60, t: brLong(d) + ' · ' + fmt2(u.m / 1000) + ' km'});
  runs.sort((a, b) => a.d < b.d ? -1 : 1);
  const g = (tit, sub, html) => `<section class="card gcard"><div class="eyebrow">${tit}</div>${sub ? `<p class="mut sm">${sub}</p>` : ''}${html}</section>`;
  const dado = k => L.map(b => ({l: b.l, v: k === 'forca' ? b.forca.size : b[k], t: b.nome})), emT = L.some(b => b.vol >= 10000);
  return `<div class="seg pers">${PERS.map(([k, n]) => `<button class="${ui.per === k ? 'on' : ''}" data-per="${k}">${n}</button>`).join('')}</div>
    <div class="stats3 wrap tiles"><div><b>${tot.tre}</b><span>treinos</span></div><div><b>${compacto(tot.vol)}</b><span>levantados</span></div><div><b>${fmt(tot.km)}</b><span>km de cárdio</span></div><div><b>${st.prs.filter(p => p.date >= B.ini).length}</b><span>recordes</span></div></div>
    <div class="graficos">
    ${g('Treinos de força ' + de, '', tot.tre ? Ch.bars({data: dado('forca'), cor: COR.forca, inteiro: 1, un: 'treinos', col, ref: B.semanal ? {v: s.metaForca, l: 'meta ' + s.metaForca} : null, rotulo: 'Treinos de força ' + de}) : vazio('Seus treinos aparecem aqui depois do primeiro.'))}
    ${g('Evolução por exercício', E ? (carga ? 'Força estimada: quanto você levantaria uma única vez, calculado pelo peso e pelas repetições da melhor série do treino.' : E.load === 'tempo' ? 'Segundos da melhor série de cada treino.' : 'Repetições da melhor série de cada treino.') : '',
      ex ? `<select id="g-ex">${exs.map(id => `<option value="${id}" ${id === ex ? 'selected' : ''}>${esc(S.exName(id))}</option>`).join('')}</select>${sEx.length ? Ch.line({data: sEx, cor: COR.forca, un: carga ? 'kg' : E.load === 'tempo' ? 's' : 'rep', col: ['Treino', carga ? 'Força estimada' : 'Melhor série'], rotulo: 'Evolução em ' + S.exName(ex)}) : vazio('Sem treinos deste exercício neste período.')}` : vazio('Aparece depois do primeiro treino.'))}
    ${g('Carga levantada ' + de, 'Soma de peso × repetições de todas as séries' + (emT ? ', em toneladas.' : ', em kg.'), tot.vol ? Ch.bars({data: emT ? dado('vol').map(x => ({...x, v: x.v / 1000})) : dado('vol'), cor: COR.forca, fmt: emT ? undefined : v => Math.round(v).toLocaleString('pt-BR'), un: emT ? 't' : 'kg', col, rotulo: 'Carga levantada ' + de}) : vazio('Aparece quando houver treinos com peso.'))}
    ${g('Cárdio ' + de, 'Quilômetros somados.', tot.km ? Ch.bars({data: dado('km'), cor: COR.cardio, un: 'km', col, ref: B.semanal ? {v: Math.round(s.cardioKm * s.metaCardio * 10) / 10, l: 'meta ' + fmt(s.cardioKm * s.metaCardio) + ' km'} : null, rotulo: 'Quilômetros de cárdio ' + de}) : vazio('Aparece quando você registrar os quilômetros do cárdio.'))}
    ${g('Ritmo das corridas com GPS', 'Minutos por quilômetro. Quanto menor, mais rápido.', runs.length ? Ch.line({data: runs, cor: COR.cardio, fmt: v => ritmo(v * 60), un: 'por km', col: ['Corrida', 'Ritmo'], rotulo: 'Ritmo das corridas'}) : vazio('Aparece depois da primeira corrida com GPS.'))}
    ${g('Peso', 'Olhe a tendência de várias semanas, não um dia isolado.', sPeso.length ? Ch.line({data: sPeso, cor: COR.corpo, un: 'kg', col: ['Data', 'Peso'], rotulo: 'Peso ao longo do tempo'}) : vazio('Registre seu peso em Medidas para ver o gráfico.'))}
    ${g('Medidas do corpo', '', `<div class="chips">${med.map(([k, n]) => `<button class="${k === mk[0] ? 'on' : ''}" data-gmed="${k}">${n}</button>`).join('')}</div>${sMed.length ? Ch.line({data: sMed, cor: COR.corpo, un: 'cm', col: ['Data', mk[1]], rotulo: mk[1] + ' ao longo do tempo'}) : vazio('Sem registros de ' + mk[1].toLowerCase() + ' neste período.')}`)}
    ${g('Proteína: dias com a meta batida ' + de, '', L.some(b => b.prot) ? Ch.bars({data: dado('prot'), cor: COR.comida, inteiro: 1, un: 'dias', col, rotulo: 'Dias com a meta de proteína batida ' + de}) : vazio('Aparece quando você bater a meta de proteína em algum dia.'))}
    </div>`;
}
function vMedidas() {
  const date = ui.bodyDate || S.today(), cur = S.db.body[date], b = cur && !cur.deleted ? cur : {}, lista = S.bodyList();
  const linhas = S.MEDIDAS.map(([k, n, u]) => {
    const com = lista.filter(([, r]) => r[k] > 0);
    if (!com.length) return '';
    const [d1, r1] = com[com.length - 1], [d0, r0] = com[0], dl = r1[k] - r0[k];
    return `<div><b>${n}</b><span>${fmt(r1[k])} ${u}</span><em>${br(d1)}${com.length > 1 ? ` · ${dl > 0 ? '+' : ''}${fmt(dl)} ${u} desde ${br(d0)}` : ''}</em></div>`;
  }).join('');
  const ult = k => { for (let i = lista.length - 1; i >= 0; i--) if (lista[i][1][k] > 0) return lista[i][1][k]; return 0; };
  const om = ult('ombros'), ci = ult('cintura');
  return `<div class="medidas">
    <section class="card"><div class="eyebrow">Registrar medidas</div>
      <label>Data<input type="date" id="bd-date" value="${date}" max="${S.today()}"></label>
      <div class="grid3">${S.MEDIDAS.map(([k, n, u]) => `<label>${n} (${u})<input inputmode="decimal" data-bd="${k}" value="${b[k] ? fmt(b[k]) : ''}"></label>`).join('')}</div>
      <button class="btn pri big" data-act="bd-save" style="margin-top:16px">Salvar medidas</button>
      <p class="mut sm" style="margin-top:10px">Preencha só o que mediu. O peso entra uma vez por semana; as outras medidas, a cada 2 a 4 semanas.</p></section>
    <section class="card"><div class="eyebrow">Como está</div>
      ${linhas ? `<div class="det">${linhas}${om && ci ? `<div><b>Ombros ÷ cintura</b><span>${(om / ci).toFixed(2).replace('.', ',')}</span><em>Quanto maior, mais o tronco fica em V. É o número que mais muda com o treino de ombros e costas.</em></div>` : ''}</div>` : vazio('Suas medidas mais recentes e quanto mudaram aparecem aqui.')}</section>
    <section class="card"><div class="eyebrow">Como medir sempre igual</div><ul class="rules">
      <li><b>Peso:</b> de manhã, depois do banheiro e antes de comer. Sempre no mesmo dia da semana.</li>
      <li><b>Cintura:</b> fita na altura do umbigo, barriga solta, sem encolher.</li>
      <li><b>Peito:</b> fita na linha dos mamilos, braços soltos, depois de soltar o ar.</li>
      <li><b>Ombros:</b> fita em volta dos dois ombros, no ponto mais largo. Se puder, peça ajuda.</li>
      <li><b>Braço:</b> dobrado e contraído, no ponto mais grosso. Sempre o mesmo braço.</li>
      <li><b>Coxa:</b> em pé, no meio da coxa, perna relaxada. Sempre a mesma perna.</li>
      <li><b>Fotos:</b> uma vez por mês, no mesmo lugar, com a mesma luz e a mesma pose. Elas ficam só no seu celular; o site não guarda fotos.</li></ul></section>
    <section class="card"><div class="eyebrow">Registros</div>
      ${lista.slice().reverse().map(([d, r]) => `<div class="bdrow"><button data-bdsel="${d}"><b>${brLong(d)}</b><span>${S.MEDIDAS.filter(([k]) => r[k] > 0).map(([k, n, u]) => n + ' ' + fmt(r[k]) + ' ' + u).join(' · ')}</span></button><button class="icon-btn sm" data-bddel="${d}" aria-label="Apagar registro">${ic('trash')}</button></div>`).join('') || vazio('Nenhuma medida registrada ainda.')}</section></div>`;
}
function vHistorico() {
  const tabs = [['cal', 'Calendário'], ['graf', 'Gráficos'], ['med', 'Medidas']];
  return `<header class="top"><div><h1>Progresso</h1><p class="mut">Calendário, gráficos de evolução e medidas do corpo.</p></div></header>
    <div class="seg ftabs">${tabs.map(([k, n]) => `<button class="${ui.hist === k ? 'on' : ''}" data-htab="${k}">${n}</button>`).join('')}</div>
    ${{cal: vCalendario, graf: vGraficos, med: vMedidas}[ui.hist]()}`;
}

// ---------- Plano ----------
function vPlano() {
  const s = S.db.settings;
  const treino = k => { const W = WORKOUTS[k]; return `<section class="card ${W.cor}"><div class="eyebrow">${W.foco}</div><h2>${W.nome}</h2>
    ${W.ex.map(([id, n], i) => { const e = EX[id]; return `<details class="exd"><summary><span class="num">${i + 1}</span><span><b>${esc(e.n)}</b><em>${n} × ${range(e)}${e.lado ? ' cada lado' : ''} · descanso ${e.rest} s</em></span>${ic('chev')}</summary><p>${esc(e.dica)}</p><p><b>Para deixar mais difícil:</b> ${esc(e.prog)}</p></details>`; }).join('')}
    <p class="mut sm">Com 20 min ficam os 3 primeiros. Com 35 min, os 5 primeiros. Com 50 min, todos.</p></section>`; };
  return `<header class="top"><div><h1>Plano</h1><p class="mut">Dois treinos de corpo inteiro, feitos em fila.</p></div></header>
    <div class="plano"><section class="card"><div class="eyebrow">Como funciona</div>
      <ul class="rules">
        <li><b>Fila A → B → A.</b> Não tem dia fixo. Você faz o próximo no dia que der.</li>
        <li><b>Meta: ${s.metaForca} treinos por semana.</b> Dê pelo menos um dia entre dois treinos iguais.</li>
        <li><b>Esforço certo:</b> termine cada série quando sobrarem 1 a 3 repetições. Se sobrou muito, o peso está leve.</li>
        <li><b>Descanso certo:</b> o cronômetro começa sozinho quando você marca a série. Só volte quando apitar.</li>
        <li><b>Progressão:</b> bateu o topo da faixa em todas as séries? No próximo treino, suba o peso.</li>
        <li><b>Cárdio:</b> ${fmt(s.cardioMin)} min ou ${fmt(s.cardioKm)} km por dia. Curto assim, não atrapalha o ganho de massa.</li>
      </ul></section>
      ${treino('A')}${treino('B')}
      <section class="card"><div class="eyebrow">Equipamento</div>
        <ul class="rules"><li><b>Você já tem:</b> barra com anilhas, halteres, suportes de flexão e rodinha abdominal.</li>
        <li><b>Vale comprar:</b> 2 anilhas de 5 kg e 2 de 10 kg. Confira antes o diâmetro do furo da sua barra. Supino e remada já estão no limite dos 20 kg.</li>
        <li><b>Halter leve:</b> elevação lateral e crucifixo inverso pedem 4 a 6 kg. Com 10 kg o movimento sai errado.</li></ul></section>
      <section class="card"><div class="eyebrow">Pare na hora se</div>
        <ul class="rules"><li>Sentir dor aguda em articulação ou na lombar. Dor de músculo cansado é normal; pontada não é.</li><li>Tiver dor no peito, tontura ou falta de ar fora do normal.</li></ul></section></div>`;
}

// ---------- Perfil ----------
function vPerfil() {
  const st = S.stats(), s = S.db.settings, n = st.nivel, horas = st.tot.seg / 3600;
  const recs = Object.entries(st.bestSet).sort((a, b) => S.exName(a[0]).localeCompare(S.exName(b[0])));
  const chipsN = (key, vals) => `<div class="chips">${vals.map(v => `<button class="${s[key] === v ? 'on' : ''}" data-set="${key}" data-v="${v}">${v}</button>`).join('')}</div>`;
  return `<header class="top"><div><h1>Perfil</h1><p class="mut">Nível, conquistas, recordes e ajustes.</p></div></header>
    <div class="perfil">
      <section class="card nivel big"><div class="lvl-n">${n.lvl}</div><div><div class="eyebrow">Nível ${n.lvl}</div><h2>${n.titulo}</h2>
        <div class="bar"><i style="width:${Math.round(n.into / n.need * 100)}%"></i></div><p class="mut">${st.xp.toLocaleString('pt-BR')} XP no total · faltam ${n.need - n.into} para o nível ${n.lvl + 1}</p></div></section>
      <section class="card"><div class="eyebrow">Totais</div>
        <div class="stats3 wrap"><div><b>${st.tot.treinos}</b><span>treinos</span></div><div><b>${st.tot.series}</b><span>séries</span></div><div><b>${Math.round(st.tot.volume).toLocaleString('pt-BR')}</b><span>kg levantados</span></div>
          <div><b>${st.best}</b><span>maior sequência</span></div><div><b>${st.tot.cardioDias}</b><span>dias de cárdio</span></div><div><b>${fmt(st.tot.km)}</b><span>km corridos</span></div>
          ${horas >= 1 ? `<div><b>${fmt(horas)}</b><span>horas treinando</span></div>` : ''}</div></section>
      <section class="card"><div class="row between"><div class="eyebrow">Conquistas</div><span class="mut sm">${st.badges.filter(b => b.ok).length}/${st.badges.length}</span></div>
        <div class="badges">${st.badges.slice().sort((a, b) => b.ok - a.ok).map(badgeRow).join('')}</div></section>
      <section class="card"><div class="eyebrow">Recordes pessoais</div>
        ${recs.length ? `<div class="det">${recs.map(([id, b]) => `<div><b>${esc(S.exName(id))}</b><span>${setTxt(b)}</span><em>${br(b.date)}</em></div>`).join('')}</div>` : '<p class="mut">Seus melhores números de cada exercício aparecem aqui.</p>'}</section>
      <section class="card"><div class="eyebrow">Metas</div>
        <div class="lbl">Treinos de força por semana</div>${chipsN('metaForca', [2, 3, 4, 5, 6])}
        <div class="lbl">Dias de cárdio por semana</div>${chipsN('metaCardio', [2, 3, 4, 5, 6, 7])}
        <div class="grid2"><label>Cárdio: minutos por dia<input inputmode="decimal" data-setn="cardioMin" value="${fmt(s.cardioMin)}"></label><label>Cárdio: km por dia<input inputmode="decimal" data-setn="cardioKm" value="${fmt(s.cardioKm)}"></label></div>
        <label class="switch"><input type="checkbox" data-setb="som" ${s.som ? 'checked' : ''}><span>Som no fim do descanso</span></label>
        <label class="switch"><input type="checkbox" data-setb="notif" ${s.notif ? 'checked' : ''}><span>Avisar o fim do descanso quando o site estiver em outra aba</span></label></section>
      ${cardSync()}
      <section class="card"><div class="eyebrow">Backup</div>
        <p class="mut">Uma cópia em arquivo, para guardar onde quiser. "Juntar backup" soma o arquivo ao que já existe aqui: nada é apagado.</p>
        <div class="row"><button class="btn pri" data-act="export">Fazer backup</button><button class="btn" data-act="import">Juntar backup</button></div>
        <div class="links"><button class="danger" data-act="reset">Apagar tudo deste navegador</button></div></section>
    </div>`;
}

// ---------- montar a tela ----------
const VIEWS = {inicio: vInicio, historico: vHistorico, comida: vComida, plano: vPlano, perfil: vPerfil};
function render(top) {
  const a = A(), corr = !!(ui.run && S.db.run), wk = !corr && !!(a && ui.open);
  document.body.classList.toggle('in-workout', wk || corr);
  if (!wk || a.phase !== 'rest') document.title = 'Treino';
  $('#app').innerHTML = corr ? vRun() : wk ? vWorkout() : ui.edit ? vEditor() : VIEWS[ui.tab]();
  $('#nav').innerHTML = TABS.map(([id, n, i]) => `<button class="${!ui.edit && ui.tab === id ? 'on' : ''}" data-tab="${id}">${ic(i)}<span>${n}</span></button>`).join('');
  const st = wk || corr ? null : S.stats();
  $('#side-foot').innerHTML = st ? `<div class="side-streak">${ic('flame')}<b>${st.streak}</b><span>dia${st.streak === 1 ? '' : 's'}</span></div>` : '';
  if (top) window.scrollTo(0, 0);
}

async function exportar() {
  const name = `treino-backup-${S.today()}.json`, file = new File([S.exportText()], name, {type: 'application/json'});
  const ok = () => { S.db.meta.backup = S.today(); S.save(); toast('Backup feito.'); };
  if (navigator.canShare && navigator.canShare({files: [file]}) && matchMedia('(pointer: coarse)').matches) {
    try { await navigator.share({files: [file], title: 'Backup do treino'}); return ok(); } catch (e) { if (e.name === 'AbortError') return; }
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(file); a.download = name; document.body.appendChild(a); a.click(); a.remove(); ok();
}

// ---------- eventos ----------
document.addEventListener('input', e => {
  const t = e.target, a = A();
  if (t.dataset.draft && a) { getDraft(a)[t.dataset.draft] = t.value; syncQuick(); }
  if (t.dataset.es && ui.edit) { const [i, j, k] = t.dataset.es.split(','); ui.edit.s.items[i].sets[j][k] = t.value; }
  if (t.dataset.en && ui.edit) ui.edit.s.items[t.dataset.en].note = t.value;
  if (t.dataset.ef && ui.edit && t.dataset.ef === 'note') ui.edit.s.note = t.value;
  if (t.id === 'wk-note' && a) { a.note = t.value; S.save(); }
  if (t.id === 'pesar-busca') { ui.pesar.busca = t.value; $('#pesar-lista').innerHTML = pesarLista(); }
  if (t.id === 'pesar-g') { ui.pesar.g = t.value; $('#pesar-res').innerHTML = pesarTxt(); }
});
document.addEventListener('change', e => {
  const t = e.target, a = A();
  if (t.dataset.ef && ui.edit) {
    if (t.dataset.ef === 'date' && t.value) ui.edit.s.date = t.value > S.today() ? S.today() : t.value;
    if (t.dataset.ef === 'w') ui.edit.s.w = t.value;
  }
  if (t.id === 'ed-addex' && t.value && ui.edit) { const e2 = EX[t.value]; ui.edit.s.items.push({ex: t.value, sets: [e2.load === 'barra' || e2.load === 'halter' ? {kg: e2.ini} : {}]}); render(); }
  if (t.id === 'add-ex' && t.value && a) {
    a.plan.push({ex: t.value, n: 3}); a.items.push({ex: t.value, sets: []}); a.i = a.plan.length - 1; a.phase = 'set'; ui.draft = null;
    S.saveNow(); closeSheet(); render(true);
  }
  if (t.dataset.setn) { const v = S.num(t.value); if (v > 0) S.setS(t.dataset.setn, v); }
  if (t.dataset.cr) return comer(f => { f.cr = t.checked ? 1 : 0; });
  if (t.id === 'g-ex') { ui.gex = t.value; return render(); }
  if (t.id === 'bd-date' && t.value) { ui.bodyDate = t.value > S.today() ? S.today() : t.value; return render(); }
  if (t.dataset.setb) {
    const k = t.dataset.setb;
    S.db.settings[k] = t.checked; S.save();
    if (k === 'som' && t.checked) beep(880, 120);
    if (k === 'notif' && t.checked) {
      const nega = () => { S.db.settings.notif = false; S.save(); t.checked = false; toast('O navegador não permitiu avisos.'); };
      if (!('Notification' in window)) nega();
      else Notification.requestPermission().then(p => { if (p !== 'granted') nega(); }).catch(nega);
    }
  }
  if (t.id === 'impfile' && t.files[0]) {
    t.files[0].text().then(txt => {
      try { const n = S.importText(txt); render(true); toast(n ? `${n} registro${n === 1 ? '' : 's'} adicionado${n === 1 ? '' : 's'}.` : 'Nada novo neste backup.'); }
      catch (err) { toast('Esse arquivo não parece um backup do treino.'); }
      t.value = '';
    });
  }
});
document.addEventListener('keydown', e => {
  const a = A();
  if (e.key === 'Escape' && $('#sheet').classList.contains('on')) return closeSheet();
  if (e.key === 'Enter' && e.target.id === 'pesar-g') { e.preventDefault(); const b = $('[data-act="pesar-add"]'); if (b) b.click(); return; }
  if (e.key === 'Enter' && a && ui.open && !$('#sheet').classList.contains('on') && e.target.tagName !== 'TEXTAREA') {
    if (a.phase === 'set') { e.preventDefault(); setDone(); }
    else if (a.phase === 'warm') { e.preventDefault(); a.phase = 'set'; S.saveNow(); render(true); }
  }
});
document.addEventListener('click', e => {
  const q = s => e.target.closest(s), a = A();
  let b;
  if (e.target.id === 'sheet-bg') return closeSheet();
  if ((b = q('[data-tab]'))) { ui.tab = b.dataset.tab; ui.edit = null; ui.open = false; ui.run = false; closeSheet(); return render(true); }
  if ((b = q('[data-tier]'))) { S.db.settings.tier = +b.dataset.tier; S.save(); return render(); }
  if ((b = q('[data-ftab]'))) { ui.food = b.dataset.ftab; ui.foodEdit = false; return render(true); }
  if ((b = q('[data-htab]'))) { ui.hist = b.dataset.htab; ui.bodyDate = null; return render(true); }
  if ((b = q('[data-per]'))) { ui.per = b.dataset.per; return render(); }
  if ((b = q('[data-gmed]'))) { ui.gmed = b.dataset.gmed; return render(); }
  if ((b = q('[data-bdsel]'))) { ui.bodyDate = b.dataset.bdsel; return render(true); }
  if ((b = q('[data-bddel]'))) { if (confirm('Apagar as medidas deste dia?')) { S.setBody(b.dataset.bddel, {}); render(); toast('Registro apagado.'); } return; }
  if ((b = q('[data-pf]'))) { ui.pf[b.dataset.pf] = b.dataset.v; b.parentElement.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); return; }
  if ((b = q('[data-meal]'))) return comer(f => { f.r = f.r || {}; if (f.r[b.dataset.meal]) delete f.r[b.dataset.meal]; else f.r[b.dataset.meal] = 1; });
  if ((b = q('[data-ex]'))) return comer(f => { f.ex = Math.max(0, (f.ex || 0) + +b.dataset.ex); });
  if ((b = q('[data-agua]'))) return comer(f => { const n = +b.dataset.agua; f.a = f.a === n ? n - 1 : n; });
  if ((b = q('[data-pesar]'))) { ui.pesar.f = b.dataset.pesar; ui.pesar.g = ''; return sheetPesar(); }
  if ((b = q('[data-wdel]'))) return comer(f => { (f.w || []).splice(+b.dataset.wdel, 1); });
  if ((b = q('[data-rec]'))) return sheetMeal(b.dataset.rec);
  if ((b = q('[data-base]'))) return sheetBase(b.dataset.base);
  if ((b = q('[data-buy]'))) { const c = S.db.settings.compras || (S.db.settings.compras = {}); if (c[b.dataset.buy]) delete c[b.dataset.buy]; else c[b.dataset.buy] = 1; S.save(); return render(); }
  if ((b = q('[data-step]')) && a) {
    const d = getDraft(a), k = b.dataset.step, v = Math.max(0, (S.num(d[k]) || 0) + +b.dataset.d);
    d[k] = v; $('#in-' + k).value = fmt(v); syncQuick(); return;
  }
  if ((b = q('[data-effort]')) && a) {
    const L = a.last, st = a.items[L.i].sets[L.j];
    st.e = st.e === +b.dataset.effort ? undefined : +b.dataset.effort;
    const c = coach(a);
    a.sug = c.sug && pendente(a, L.i) ? {i: L.i, ...c.sug} : null;
    S.save(); return render();
  }
  if ((b = q('[data-quick]')) && a) { getDraft(a).r = +b.dataset.quick; $('#in-r').value = b.dataset.quick; return syncQuick(); }
  if ((b = q('[data-setdot]')) && a) return sheetSet(+b.dataset.setdot);
  if ((b = q('[data-swap]')) && a) {
    const p = curP(a), base = p.orig || p.ex, id = b.dataset.swap;
    if (id === base) { delete S.db.settings.troca[base]; delete p.orig; } else { S.db.settings.troca[base] = id; p.orig = base; }
    p.ex = id; curIt(a).ex = id; ui.draft = null; ui.tip = false; S.touchS(); S.saveNow(); closeSheet(); toast('Exercício trocado.'); return render(true);
  }
  if ((b = q('[data-rest]')) && a) { a.restEnd += +b.dataset.rest * 1000; a.restTotal = Math.max(a.restTotal, Math.ceil((a.restEnd - Date.now()) / 1000)); S.save(); return tick(); }
  if ((b = q('[data-borg]')) && a) { a.borg = a.borg === +b.dataset.borg ? undefined : +b.dataset.borg; a.note = $('#wk-note') ? $('#wk-note').value : a.note; S.save(); return render(); }
  if ((b = q('[data-jump]')) && a) {
    const i = +b.dataset.jump, p = a.plan[i];
    p.skip = false; if (a.items[i].sets.length >= p.n) p.n = a.items[i].sets.length + 1;
    a.i = i; a.phase = 'set'; ui.draft = null; S.saveNow(); closeSheet(); return render(true);
  }
  if ((b = q('[data-day]'))) return sheetDay(b.dataset.day);
  if ((b = q('[data-sess]'))) return sheetSession(b.dataset.sess);
  if ((b = q('[data-newsess]'))) return openEditor(draftSession(b.dataset.newsess, b.dataset.date), true);
  if ((b = q('[data-mo]'))) { const [y, m] = (ui.month || S.today().slice(0, 7)).split('-').map(Number), d = new Date(y, m - 1 + +b.dataset.mo, 1); ui.month = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0'); return render(); }
  if ((b = q('[data-set]'))) { S.setS(b.dataset.set, +b.dataset.v); return render(); }
  if ((b = q('[data-eborg]')) && ui.edit) { const v = +b.dataset.eborg; ui.edit.s.borg = ui.edit.s.borg === v ? undefined : v; return render(); }
  if (!(b = q('[data-act]'))) return;
  const act = b.dataset.act;
  switch (act) {
    case 'sheet-close': return closeSheet();
    case 'start': return startWorkout(ui.pickW || S.nextWorkout(), S.db.settings.tier);
    case 'swap': ui.pickW = (ui.pickW || S.nextWorkout()) === 'A' ? 'B' : 'A'; return render();
    case 'tabela': return openEditor(draftSession(ui.pickW || S.nextWorkout(), S.today()), true);
    case 'wk-open': ui.open = true; audio(); wake(true); return render(true);
    case 'wk-go': a.phase = 'set'; S.saveNow(); return render(true);
    case 'wk-done': return setDone();
    case 'wk-tip': return sheetTip();
    case 'wk-list': return sheetList();
    case 'wk-swap': return sheetSwap();
    case 'fx-save': {
      const st = curIt(a).sets[b.dataset.k], r = $('#fx-r'), s = $('#fx-s'), kg = $('#fx-kg');
      if (s) { const v = Math.round(S.num(s.value)); if (!(v > 0)) return toast('Coloque os segundos.'); st.s = v; }
      if (r) { const v = Math.round(S.num(r.value)); if (!(v > 0)) return toast('Coloque as repetições.'); st.r = v; }
      if (kg) { const v = S.num(kg.value); if (v > 0) st.kg = v; else delete st.kg; }
      ui.draft = null; S.saveNow(); closeSheet(); return render();
    }
    case 'fx-del': curIt(a).sets.splice(b.dataset.k, 1); a.sug = null; ui.draft = null; S.saveNow(); closeSheet(); return render();
    case 'wk-sw': if (ui.sw) { ui.sw = 0; } else { ui.sw = Date.now(); getDraft(a).s = 0; audio(); } return render();
    case 'wk-skip': { curP(a).skip = true; const n = proximo(a); ui.draft = null; ui.tip = false; if (n < 0) a.phase = 'finish'; else a.i = n; S.saveNow(); return render(true); }
    case 'rest-skip': return restOver(false);
    case 'wk-more': { const L = a.last; a.plan[L.i].n = a.items[L.i].sets.length + 1; S.save(); return render(); }
    case 'wk-close': return sheetClose();
    case 'wk-later': ui.open = false; wake(false); closeSheet(); return render(true);
    case 'wk-end': a.phase = 'finish'; S.saveNow(); closeSheet(); return render(true);
    case 'wk-discard': if (confirm('Descartar este treino? As séries feitas nele serão apagadas.')) { S.db.active = null; ui.open = false; wake(false); S.saveNow(); closeSheet(); render(true); } return;
    case 'wk-save': return saveWorkout();
    case 'cardio-meta': return saveCardio(S.today(), S.db.settings.cardioMin, S.db.settings.cardioKm);
    case 'cardio-save': return saveCardio(S.today(), S.num($('#c-min').value), S.num($('#c-km').value));
    case 'cardio-edit': ui.cardioEdit = true; return render();
    case 'day-cardio': { const d = b.dataset.date; closeSheet(); return saveCardio(d, S.num($('#d-min').value), S.num($('#d-km').value)); }
    case 'sess-edit': return openEditor(S.db.sessions[b.dataset.id], false);
    case 'ed-addset': { const it = ui.edit.s.items[b.dataset.i], l = it.sets[it.sets.length - 1]; it.sets.push(l && l.kg != null ? {kg: l.kg} : {}); return render(); }
    case 'ed-rmset': ui.edit.s.items[b.dataset.i].sets.splice(b.dataset.j, 1); return render();
    case 'ed-rmitem': ui.edit.s.items.splice(b.dataset.i, 1); return render();
    case 'ed-save': return saveEditor();
    case 'ed-cancel': ui.edit = null; return render(true);
    case 'ed-del': if (confirm('Apagar este treino?')) { const id = ui.edit.s.id; S.db.sessions[id] = {id, deleted: true, items: [], updatedAt: Date.now()}; S.saveNow(); ui.edit = null; render(true); toast('Treino apagado.'); } return;
    case 'sync-new': {
      const m = S.db.meta.sync = {code: S.newCode(), since: 0, pushedAt: 0};
      b.disabled = true;
      doSync(false, {criar: true}).then(ok => {
        if (!ok) { if (S.db.meta.sync === m) delete S.db.meta.sync; S.saveNow(true); toast(syncErr === 'cheio' ? 'O limite de códigos foi atingido. Use o código que já existe.' : 'Não consegui criar o código agora. Confira a internet e tente de novo.'); }
        else toast('Código criado. Agora digite ele no outro aparelho.');
        render();
      });
      return;
    }
    case 'sync-join': {
      const code = S.normCode($('#sync-code').value);
      if (!S.validCode(code)) return toast('O código tem 12 letras e números. Confira.');
      const m = S.db.meta.sync = {code, since: 0, pushedAt: 0};
      b.disabled = true;
      doSync(false).then(ok => {
        if (!ok) { if (S.db.meta.sync === m) delete S.db.meta.sync; S.saveNow(true); toast(syncErr === 'codigo_desconhecido' ? 'Esse código não existe. Confira as letras.' : 'Não consegui conectar agora. Confira a internet e tente de novo.'); }
        else toast('Conectado. Os registros dos dois aparelhos foram juntados.');
        render(true);
      });
      return;
    }
    case 'sync-now': return void doSync(true);
    case 'sync-copy': { const c = S.fmtCode(S.db.meta.sync.code); if (navigator.clipboard) navigator.clipboard.writeText(c).then(() => toast('Código copiado.'), () => toast(c)); else toast(c); return; }
    case 'sync-off': if (confirm('Desconectar este aparelho? Os registros continuam aqui, mas param de ir para o outro aparelho.')) { delete S.db.meta.sync; syncSt = ''; S.saveNow(true); render(); } return;
    case 'run-open': if (!S.db.run) S.db.run = Run.novo(); ui.run = true; ui.lock = false; gpsStart(); wake(true); return render(true);
    case 'run-go': { const r = S.db.run, primeira = !r.ini; audio(); Run.iniciar(r, Date.now()); if (primeira) falar('Corrida iniciada.'); S.saveNow(true); return render(); }
    case 'run-pause': Run.pausar(S.db.run, Date.now()); S.saveNow(true); return render();
    case 'run-lock': ui.lock = true; try { document.documentElement.requestFullscreen().catch(() => {}); } catch (e) {} return render();
    case 'run-voz': S.db.settings.voz = S.db.settings.voz === false; S.save(); if (S.db.settings.voz) falar('Avisos por voz ligados.'); return render();
    case 'run-close': if (S.db.run && S.db.run.est === 'pronto') runClear(); else ui.run = false; return render(true);
    case 'run-fim': return sheetRunFim();
    case 'run-del': if (confirm('Descartar esta corrida? Ela não será salva.')) { runClear(); closeSheet(); render(true); } return;
    case 'run-save': {
      const r = S.db.run, u = Run.resumo(r), date = S.iso(new Date(r.ini)), old = S.db.cardio[date], base = S.cardioDone(old) ? old : {};
      const c = {min: Math.round(((base.min || 0) + u.s / 60) * 10) / 10, km: Math.round(((base.km || 0) + u.m / 1000) * 100) / 100, runs: [...(base.runs || []), u].slice(-6), updatedAt: Date.now()};
      runClear(); closeSheet(); ui.tab = 'inicio';
      return putCardio(date, c);
    }
    case 'ir-medidas': ui.tab = 'historico'; ui.hist = 'med'; ui.bodyDate = null; return render(true);
    case 'bd-save': {
      const date = $('#bd-date').value || S.today(), vals = {};
      let erro = '';
      document.querySelectorAll('[data-bd]').forEach(i => {
        if (i.value.trim() === '') return;
        const v = S.num(i.value), k = i.dataset.bd;
        if (!(v > 0) || (k === 'peso' ? v < 30 || v > 250 : v < 10 || v > 250)) erro = S.MEDIDAS.find(m => m[0] === k)[1]; else vals[k] = v;
      });
      if (erro) return toast('Confira o valor de ' + erro.toLowerCase() + '.');
      if (!Object.keys(vals).length) return toast('Preencha pelo menos uma medida.');
      const antes = S.stats().xp;
      S.setBody(date > S.today() ? S.today() : date, vals);
      const ganho = S.stats().xp - antes;
      ui.bodyDate = null; render(true);
      return toast(ganho > 0 ? `Medidas salvas · +${ganho} XP` : 'Medidas salvas.');
    }
    case 'pesar': ui.pesar = {busca: '', f: null, g: ''}; return sheetPesar();
    case 'pesar-voltar': ui.pesar.f = null; return sheetPesar();
    case 'pesar-add': {
      const id = ui.pesar.f, g = Math.round(S.num(ui.pesar.g));
      if (!(g >= 1 && g <= 3000)) return toast('Digite o peso que a balança mostrou.');
      closeSheet();
      comer(f => { (f.w = f.w || []).push({f: id, q: g}); });
      return toast('Registrado.');
    }
    case 'pf-edit': ui.foodEdit = true; return render(true);
    case 'pf-cancel': ui.foodEdit = false; return render(true);
    case 'pf-save': {
      const peso = S.num($('#pf-peso').value), alt = Math.round(S.num($('#pf-altura').value)), nasc = Math.round(S.num($('#pf-nasc').value)), ano = new Date().getFullYear();
      if (!(peso >= 30 && peso <= 250)) return toast('Confira o peso, em kg.');
      if (!(alt >= 120 && alt <= 230)) return toast('Confira a altura, em centímetros (ex.: 175).');
      if (!(nasc >= 1930 && nasc <= ano - 12)) return toast('Confira o ano em que você nasceu (ex.: 2000).');
      S.setS('altura', alt); S.setS('nasc', nasc); S.setS('sexo', ui.pf.sexo || 'm'); S.setS('objetivo', ui.pf.objetivo || 'manter');
      if (Math.abs(peso - S.pesoAtual()) > 0.001) S.setPeso(peso);
      ui.foodEdit = false; S.saveNow(); toast('Metas calculadas.'); return render(true);
    }
    case 'food-dia': return comer(f => { const ks = Object.keys(Food.DIAS); f.d = ks[(ks.indexOf(foodDia(S.today())) + 1) % ks.length]; f.r = {}; });
    case 'buy-clear': S.db.settings.compras = {}; S.save(); return render();
    case 'export': return exportar();
    case 'import': return $('#impfile').click();
    case 'reset': if (confirm('Apagar TODOS os registros deste navegador?') && confirm('Tem certeza? Sem backup, não dá para desfazer.')) { S.wipe(); render(true); toast('Dados apagados.'); } return;
  }
});

if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
if (S.db.run) { if (S.db.run.est === 'pronto') S.db.run = null; else { S.db.run.k = null; S.db.run.anc = null; gpsStart(); } }
render();
let lockT = null;
const lockCancel = () => { clearTimeout(lockT); const f = $('#lock-fill'); if (f) f.classList.remove('go'); };
document.addEventListener('pointerdown', e => {
  if (!e.target.closest('#lock-btn')) return;
  const f = $('#lock-fill'); if (f) f.classList.add('go');
  lockT = setTimeout(() => { ui.lock = false; if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); render(); }, 1300);
});
document.addEventListener('pointerup', lockCancel);
document.addEventListener('pointercancel', lockCancel);
Ch.ligar();
doSync();
setInterval(() => { if (document.visibilityState === 'visible') doSync(); }, 120000);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') scheduleSync(600); });
addEventListener('online', () => scheduleSync(600));
if (S.db.meta.importouAntigo && !S.db.meta.avisouAntigo) { S.db.meta.avisouAntigo = true; S.saveNow(); toast(`${S.db.meta.importouAntigo} treinos do site antigo foram trazidos.`); }
