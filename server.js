/**
 * Shahat Quran API — zero-dependency REST API (Node.js >= 18, built-ins only).
 * Run:  node server.js        (PORT env var supported, default 3000)
 */
const http = require('http');
const fs = require('fs');
const path = require('path');

const DATA = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'surahs.json'), 'utf8'));
const { reciter, surahs } = DATA;
const byId = new Map(surahs.map((s) => [s.id, s]));

const API_INFO = {
  name: 'Shahat Quran API',
  version: '1.0.0',
  description: 'Quran recitations of Sheikh Al-Shahat Muhammad Anwar (Hafs an Asim)',
  reciter,
  endpoints: {
    reciter: 'GET /api/v1/reciter',
    surahs: 'GET /api/v1/surahs',
    surah: 'GET /api/v1/surahs/:id',
    audioRedirect: 'GET /api/v1/surahs/:id/audio (?source=archive|canonical)',
  },
};

function sendJSON(res, status, obj, maxAge = 3600) {
  const body = JSON.stringify(obj);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Cache-Control': `public, max-age=${maxAge}`,
  });
  res.end(body);
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  const p = url.pathname.replace(/\/+$/, '') || '/';

  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Max-Age': '86400',
    });
    return res.end();
  }
  if (req.method !== 'GET') return sendJSON(res, 405, { error: 'Method not allowed' }, 0);

  if (p === '/' || p === '/api/v1') return sendJSON(res, 200, API_INFO, 86400);
  if (p === '/health') return sendJSON(res, 200, { ok: true, time: new Date().toISOString() }, 0);
  if (p === '/api/v1/reciter') return sendJSON(res, 200, { reciter }, 86400);
  if (p === '/api/v1/surahs') return sendJSON(res, 200, { total: surahs.length, reciter, surahs });

  const m = p.match(/^\/api\/v1\/surahs\/(\d+)(\/audio)?$/);
  if (m) {
    const surah = byId.get(Number(m[1]));
    if (!surah) return sendJSON(res, 404, { error: `Surah not found: ${m[1]} (valid range 1-114)` }, 0);

    if (m[2] === '/audio') {
      const src = url.searchParams.get('source');
      const target =
        src === 'archive' ? surah.audio.fallbacks[0]
        : src === 'canonical' ? surah.audio.fallbacks[1]
        : surah.audio.primary;
      res.writeHead(302, { Location: target, 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'public, max-age=3600' });
      return res.end();
    }
    return sendJSON(res, 200, { surah }, 86400);
  }

  return sendJSON(res, 404, { error: `Route not found: ${req.method} ${p}` }, 0);
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`Shahat Quran API listening on http://localhost:${PORT}`));
