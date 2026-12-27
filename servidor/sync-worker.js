// Sincronização do Treino (Cloudflare Worker + banco D1).
// Guarda os registros de cada código e devolve o que mudou desde a última visita do aparelho.
// Publicado como "treino-sync". O banco D1 "treino-sync" entra como env.DB.
//
// Tabelas:
//   CREATE TABLE space (space TEXT PRIMARY KEY, seq INTEGER NOT NULL, created INTEGER NOT NULL);
//   CREATE TABLE rec (space TEXT NOT NULL, kind TEXT NOT NULL, id TEXT NOT NULL, ts INTEGER NOT NULL,
//                     seq INTEGER NOT NULL, data TEXT NOT NULL, PRIMARY KEY (space, kind, id));
//   CREATE INDEX rec_seq ON rec (space, seq);

const ORIGINS = ['https://mikhailnikolay.github.io', 'http://localhost:8765'];
const KINDS = ['sessions', 'cardio', 'body', 'food', 'settings'];
const MAX_SPACES = 3;       // quantos códigos diferentes podem existir
const MAX_BODY = 1500000;   // tamanho máximo de um pedido
const MAX_RECS = 500;       // registros por pedido
const MAX_REC = 40000;      // tamanho máximo de um registro
const PAGE = 2000;          // registros devolvidos por pedido

const UPSERT = 'INSERT INTO rec (space, kind, id, ts, seq, data) ' +
  "SELECT ?1, json_extract(j.value, '$.k'), json_extract(j.value, '$.id'), json_extract(j.value, '$.ts'), ?2, json_extract(j.value, '$.d') " +
  'FROM json_each(?3) AS j WHERE true ' +
  'ON CONFLICT (space, kind, id) DO UPDATE SET ts = excluded.ts, seq = excluded.seq, data = excluded.data WHERE excluded.ts > rec.ts';

function json(obj, status, cors) {
  return new Response(JSON.stringify(obj), {status: status, headers: Object.assign({'Content-Type': 'application/json', 'Cache-Control': 'no-store'}, cors)});
}
async function sha(s) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('treino:' + s));
  return Array.from(new Uint8Array(buf)).map(function (x) { return x.toString(16).padStart(2, '0'); }).join('');
}

export default {
  async fetch(req, env) {
    const origin = req.headers.get('Origin') || '';
    const cors = {
      'Access-Control-Allow-Origin': ORIGINS.includes(origin) ? origin : ORIGINS[0],
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Max-Age': '86400',
      'Vary': 'Origin'
    };
    if (req.method === 'OPTIONS') return new Response(null, {status: 204, headers: cors});
    const url = new URL(req.url);
    if (url.pathname !== '/sync' || req.method !== 'POST') return json({erro: 'nao_encontrado'}, 404, cors);
    if (!ORIGINS.includes(origin)) return json({erro: 'origem'}, 403, cors);
    try {
      const txt = await req.text();
      if (txt.length > MAX_BODY) return json({erro: 'grande'}, 413, cors);
      const b = JSON.parse(txt);
      const code = String(b.code || '').toUpperCase().replace(/[^0-9A-Z]/g, '');
      if (!/^[2-9A-HJ-NP-Z]{12}$/.test(code)) return json({erro: 'codigo_invalido'}, 400, cors);
      const since = Number.isFinite(+b.since) ? Math.max(0, Math.floor(+b.since)) : 0;
      const recs = Array.isArray(b.recs) ? b.recs : [];
      if (recs.length > MAX_RECS) return json({erro: 'grande'}, 413, cors);
      const now = Date.now(), clean = [];
      for (const r of recs) {
        if (!r || !KINDS.includes(r.k) || typeof r.id !== 'string' || !r.id || r.id.length > 80) continue;
        if (typeof r.d !== 'string' || r.d.length > MAX_REC) continue;
        const ts = Math.floor(+r.ts);
        if (!(ts > 0)) continue;
        clean.push({k: r.k, id: r.id, ts: Math.min(ts, now + 86400000), d: r.d});
      }
      const space = await sha(code);
      let sp = await env.DB.prepare('SELECT seq FROM space WHERE space = ?').bind(space).first();
      if (!sp) {
        if (!b.criar) return json({erro: 'codigo_desconhecido'}, 404, cors);
        const n = await env.DB.prepare('SELECT COUNT(*) AS n FROM space').first();
        if (n.n >= MAX_SPACES) return json({erro: 'cheio'}, 403, cors);
        await env.DB.prepare('INSERT INTO space (space, seq, created) VALUES (?, 0, ?)').bind(space, now).run();
        sp = {seq: 0};
      }
      const seq = Math.max(now, sp.seq + 1);
      if (clean.length) {
        await env.DB.prepare(UPSERT).bind(space, seq, JSON.stringify(clean)).run();
        await env.DB.prepare('UPDATE space SET seq = ? WHERE space = ?').bind(seq, space).run();
      }
      const rows = await env.DB.prepare('SELECT kind AS k, id, ts, seq, data AS d FROM rec WHERE space = ? AND seq > ? AND seq < ? ORDER BY seq LIMIT ?')
        .bind(space, since, seq, PAGE + 1).all();
      let out = rows.results, cursor = clean.length ? seq : Math.max(since, sp.seq), mais = false;
      if (out.length > PAGE) {
        const cut = out[PAGE].seq;
        out = out.filter(function (r) { return r.seq < cut; });
        cursor = cut - 1; mais = true;
      }
      return json({ok: true, seq: cursor, mais: mais, recs: out.map(function (r) { return {k: r.k, id: r.id, ts: r.ts, d: r.d}; })}, 200, cors);
    } catch (e) {
      return json({erro: 'falha'}, 500, cors);
    }
  }
};
