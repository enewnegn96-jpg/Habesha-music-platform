// HABESHA MUSIC & AFROBEAT — API server
// Secrets come only from environment variables. Never put keys in frontend code.
'use strict';
require('dotenv').config();
const express = require('express');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const Database = require('better-sqlite3');

const PORT = process.env.PORT || 3000;
const ADMIN_TOKEN = process.env.ADMIN_TOKEN || '';          // long random string; replace with real login later
const YT_KEY = process.env.YOUTUBE_API_KEY || '';           // YouTube Data API v3 key (server-side only)
const DB_FILE = process.env.DB_FILE || path.join(__dirname, 'habesha.db');

if (!ADMIN_TOKEN || ADMIN_TOKEN.length < 32) {
  console.warn('WARNING: set ADMIN_TOKEN to a random value of at least 32 characters before using admin routes.');
}

const db = new Database(DB_FILE);
db.exec(fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf8'));

const app = express();
app.use(express.json({ limit: '200kb' }));
app.use(express.static(path.join(__dirname, 'public'), { maxAge: '1h' }));

/* ---------- Link parsing: official formats only ---------- */
const SP_RE = /^\/(track|album|playlist|artist)\/([A-Za-z0-9]{22})$/;
const YT_ID = /^[A-Za-z0-9_-]{11}$/;
const YT_LIST = /^[A-Za-z0-9_-]{13,64}$/;
const AUDIO_RE = /\.(mp3|m4a|ogg|wav)$/i;

function parseLink(raw) {
  let u;
  try { u = new URL(String(raw).trim()); } catch { return null; }
  if (u.protocol !== 'https:') return null;
  const host = u.hostname.replace(/^www\./, '');

  if (host === 'open.spotify.com') {
    const m = u.pathname.match(SP_RE);
    if (!m) return null;
    const [, kind, id] = m;
    return { provider: 'spotify', kind, external_id: id,
      external_url: `https://open.spotify.com/${kind}/${id}`,
      embed_url: `https://open.spotify.com/embed/${kind}/${id}` };
  }

  if (['youtube.com', 'm.youtube.com', 'youtu.be'].includes(host)) {
    const list = u.searchParams.get('list');
    if (list && YT_LIST.test(list) && !(u.searchParams.get('v') || host === 'youtu.be')) {
      return { provider: 'youtube', kind: 'playlist', external_id: list,
        external_url: `https://www.youtube.com/playlist?list=${list}`,
        embed_url: `https://www.youtube.com/embed/videoseries?list=${list}` };
    }
    let id = null;
    if (host === 'youtu.be') id = u.pathname.slice(1);
    else if (u.pathname === '/watch') id = u.searchParams.get('v');
    else if (u.pathname.startsWith('/embed/')) id = u.pathname.split('/')[2];
    if (!id || !YT_ID.test(id)) return null;
    return { provider: 'youtube', kind: 'video', external_id: id,
      external_url: `https://www.youtube.com/watch?v=${id}`,
      embed_url: `https://www.youtube.com/embed/${id}` };
  }

  if (AUDIO_RE.test(u.pathname)) {
    return { provider: 'audio', kind: 'track', external_id: null, external_url: u.href, embed_url: u.href };
  }
  return null;
}

/* ---------- Admin auth (token check; replace with real accounts before launch) ---------- */
function requireAdmin(req, res, next) {
  const h = req.headers.authorization || '';
  const given = h.startsWith('Bearer ') ? h.slice(7) : '';
  const ok = ADMIN_TOKEN.length >= 32 && given.length === ADMIN_TOKEN.length &&
    crypto.timingSafeEqual(Buffer.from(given), Buffer.from(ADMIN_TOKEN));
  if (!ok) return res.status(401).json({ error: 'Unauthorized' });
  next();
}

/* ---------- Public API: only approved AND published content ---------- */
app.get('/api/categories', (req, res) => {
  const rows = db.prepare(`
    SELECT c.slug, c.name_en, c.name_am, c.sort,
      (SELECT COUNT(*) FROM songs s WHERE s.category_id = c.id AND s.status='approved' AND s.published=1) AS count
    FROM categories c ORDER BY c.sort`).all();
  res.json(rows);
});

app.get('/api/songs', (req, res) => {
  const q = `%${String(req.query.q || '').trim()}%`;
  const cat = String(req.query.category || '');
  const rows = db.prepare(`
    SELECT s.id, s.title, s.artist_name AS artist, s.provider, s.kind, s.embed_url, s.external_url, s.thumbnail_url,
           c.slug AS category
    FROM songs s LEFT JOIN categories c ON c.id = s.category_id
    WHERE s.status='approved' AND s.published=1
      AND (? = '' OR c.slug = ?)
      AND (s.title LIKE ? OR s.artist_name LIKE ?)
    ORDER BY s.created_at DESC LIMIT 200`).all(cat, cat, q, q);
  res.json(rows);
});

/* ---------- YouTube Data API v3 search (key stays on the server) ----------
   Quota: each search.list call costs 100 units; the default daily quota is 10,000 units.
   We cache results, rate-limit visitors, and stop before exceeding a daily budget. */
const YT_CACHE = new Map();                                   // "type:query" -> { at, results }
const YT_TTL_MS = 6 * 60 * 60 * 1000;                         // cache results for 6 hours
const YT_UNIT_COST = 100;
const YT_DAILY_BUDGET = Number(process.env.YT_DAILY_UNITS || 9000);   // keep a margin under 10,000
let ytUnitsToday = 0;
let ytDay = new Date().toDateString();
const ipHits = new Map();                                      // ip -> { n, reset }

function visitorAllowed(ip) {
  const now = Date.now();
  const h = ipHits.get(ip) || { n: 0, reset: now + 60000 };
  if (now > h.reset) { h.n = 0; h.reset = now + 60000; }
  h.n += 1;
  ipHits.set(ip, h);
  return h.n <= 20;                                            // 20 searches per visitor per minute
}
function dailyBudgetAllows() {
  const today = new Date().toDateString();
  if (today !== ytDay) { ytDay = today; ytUnitsToday = 0; }
  return ytUnitsToday + YT_UNIT_COST <= YT_DAILY_BUDGET;
}

app.get('/api/youtube/search', async (req, res) => {
  if (!YT_KEY) return res.status(503).json({ error: 'Search is not configured yet. The administrator must set YOUTUBE_API_KEY.' });
  if (!visitorAllowed(req.ip)) return res.status(429).json({ error: 'Too many searches. Please wait a minute and try again.' });

  const q = String(req.query.q || '').trim().slice(0, 100);
  if (q.length < 2) return res.status(400).json({ error: 'Type at least 2 characters.' });
  const type = req.query.type === 'playlist' ? 'playlist' : 'video';

  const cacheKey = `${type}:${q.toLowerCase()}`;
  const hit = YT_CACHE.get(cacheKey);
  if (hit && Date.now() - hit.at < YT_TTL_MS) return res.json({ cached: true, results: hit.results });

  if (!dailyBudgetAllows()) return res.status(429).json({ error: 'Daily search limit reached. Please try again tomorrow.' });

  const params = { part: 'snippet', type, maxResults: '10', q, safeSearch: 'moderate', key: YT_KEY };
  if (type === 'video') { params.videoCategoryId = '10'; }     // 10 = Music category
  const url = new URL('https://www.googleapis.com/youtube/v3/search');
  url.search = new URLSearchParams(params).toString();

  let r;
  try {
    r = await fetch(url, { signal: AbortSignal.timeout(8000) });
  } catch {
    return res.status(502).json({ error: 'YouTube did not respond. Please try again.' });
  }
  ytUnitsToday += YT_UNIT_COST;                                // count the quota used
  if (r.status === 403 || r.status === 429) {
    return res.status(429).json({ error: 'YouTube search is temporarily unavailable (quota or key restriction).' });
  }
  if (!r.ok) return res.status(502).json({ error: 'YouTube search failed.' });

  const data = await r.json();
  const results = (data.items || []).map(i => {
    const id = type === 'playlist' ? i.id.playlistId : i.id.videoId;
    const thumbs = i.snippet.thumbnails || {};
    return {
      id,
      type,
      title: i.snippet.title,
      channel: i.snippet.channelTitle,
      thumbnail_url: (thumbs.medium || thumbs.default || {}).url || null,
      external_url: type === 'playlist'
        ? `https://www.youtube.com/playlist?list=${id}`
        : `https://www.youtube.com/watch?v=${id}`,
      embed_url: type === 'playlist'
        ? `https://www.youtube.com/embed/videoseries?list=${id}`
        : `https://www.youtube.com/embed/${id}`
    };
  }).filter(x => x.id);

  YT_CACHE.set(cacheKey, { at: Date.now(), results });
  res.json({ cached: false, results });
});

/* ---------- Admin: add, edit, publish/unpublish, delete, bulk import ---------- */
const insertSong = db.prepare(`
  INSERT INTO songs (title, artist_name, category_id, provider, kind, external_id, external_url, embed_url,
                     thumbnail_url, rights_confirmed, status, published, created_by)
  VALUES (@title, @artist_name, (SELECT id FROM categories WHERE slug=@category), @provider, @kind,
          @external_id, @external_url, @embed_url, @thumbnail_url, @rights_confirmed, 'approved', @published, @created_by)`);

function buildSong(body) {
  const title = String(body.title || '').trim().slice(0, 150);
  const artist = String(body.artist || '').trim().slice(0, 100);
  const category = String(body.category || '');
  const link = parseLink(body.url || '');
  if (title.length < 2 || artist.length < 2) return { error: 'Title and artist are required.' };
  if (!link) return { error: 'Not a supported Spotify, YouTube or authorized audio link.' };
  if (body.rights_confirmed !== true) return { error: 'Confirm you have authorization for this content.' };
  const cat = db.prepare('SELECT slug FROM categories WHERE slug=?').get(category);
  if (!cat) return { error: 'Choose a valid category.' };
  const thumb = /^https:\/\//.test(body.thumbnail_url || '') ? body.thumbnail_url : null;
  return { row: { title, artist_name: artist, category, ...link, kind: link.kind, thumbnail_url: thumb,
    rights_confirmed: 1, published: body.published === false ? 0 : 1, created_by: 'admin' } };
}

app.get('/api/admin/songs', requireAdmin, (req, res) => {
  res.json(db.prepare(`SELECT s.*, c.slug AS category FROM songs s LEFT JOIN categories c ON c.id=s.category_id ORDER BY s.created_at DESC`).all());
});

app.post('/api/admin/songs', requireAdmin, (req, res) => {
  const { error, row } = buildSong(req.body || {});
  if (error) return res.status(400).json({ error });
  const info = insertSong.run(row);
  res.status(201).json({ id: info.lastInsertRowid });
});

app.post('/api/admin/import', requireAdmin, (req, res) => {
  const lines = Array.isArray(req.body.urls) ? req.body.urls : [];
  if (lines.length > 100) return res.status(400).json({ error: 'Import at most 100 links at a time.' });
  const results = [];
  const tx = db.transaction(() => {
    for (const url of lines) {
      const link = parseLink(url);
      if (!link) { results.push({ url, ok: false, error: 'Unsupported link' }); continue; }
      const { error, row } = buildSong({ ...req.body, url, title: req.body.titlePrefix || link.external_id || 'Imported', artist: req.body.artist });
      if (error) { results.push({ url, ok: false, error }); continue; }
      insertSong.run(row);
      results.push({ url, ok: true });
    }
  });
  tx();
  res.json({ results });
});

app.patch('/api/admin/songs/:id', requireAdmin, (req, res) => {
  const b = req.body || {};
  const fields = {};
  if (typeof b.title === 'string') fields.title = b.title.trim().slice(0, 150);
  if (typeof b.artist === 'string') fields.artist_name = b.artist.trim().slice(0, 100);
  if (typeof b.published === 'boolean') fields.published = b.published ? 1 : 0;
  if (typeof b.category === 'string') {
    const cat = db.prepare('SELECT id FROM categories WHERE slug=?').get(b.category);
    if (!cat) return res.status(400).json({ error: 'Invalid category.' });
    fields.category_id = cat.id;
  }
  const keys = Object.keys(fields);
  if (!keys.length) return res.status(400).json({ error: 'Nothing to update.' });
  const set = keys.map(k => `${k}=@${k}`).join(', ');
  const info = db.prepare(`UPDATE songs SET ${set}, updated_at=datetime('now') WHERE id=@id`).run({ ...fields, id: req.params.id });
  if (!info.changes) return res.status(404).json({ error: 'Not found' });
  res.json({ ok: true });
});

app.delete('/api/admin/songs/:id', requireAdmin, (req, res) => {
  const info = db.prepare('DELETE FROM songs WHERE id=?').run(req.params.id);
  if (!info.changes) return res.status(404).json({ error: 'Not found' });
  res.json({ ok: true });
});
require('./spotify-search')(app);

/* ---------- Static site ---------- */
app.use('/api', (req, res) => res.status(404).json({ error: 'Not found' }));
app.get('*', (req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));

app.listen(PORT, () => console.log(`HABESHA MUSIC API listening on :${PORT}`));
require('./cloudinary-sync')(db);

