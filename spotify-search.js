module.exports = function mountSpotifySearch(app) {
  let token = '';
  let expiresAt = 0;

  async function getToken() {
    if (token && Date.now() < expiresAt - 30000) return token;
    const id = process.env.SPOTIFY_CLIENT_ID;
    const secret = process.env.SPOTIFY_CLIENT_SECRET;
    if (!id || !secret) return null;

    const auth = Buffer.from(`${id}:${secret}`).toString('base64');
    const res = await fetch('https://accounts.spotify.com/api/token', {
      method: 'POST',
      headers: {
        Authorization: `Basic ${auth}`,
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: 'grant_type=client_credentials'
    });
    if (!res.ok) throw new Error('Spotify token error: ' + res.status);
    const data = await res.json();
    token = data.access_token;
    expiresAt = Date.now() + (data.expires_in || 3600) * 1000;
    return token;
  }

  app.get('/api/spotify/search', async (req, res) => {
    const q = String(req.query.q || '').trim();
    if (!q) return res.json({ items: [] });
    try {
      const tk = await getToken();
      if (!tk) return res.status(503).json({ error: 'Spotify search is not configured.' });
      const r = await fetch(
        `https://api.spotify.com/v1/search?type=track&limit=10&q=${encodeURIComponent(q)}`,
        { headers: { Authorization: `Bearer ${tk}` } }
      );
      if (!r.ok) return res.status(r.status).json({ error: 'Spotify search failed.' });
      const data = await r.json();
      const tracks = (data.tracks && data.tracks.items) || [];
      const items = tracks.map(t => ({
        id: t.id,
        title: t.name,
        artist: (t.artists || []).map(a => a.name).join(', '),
        album: t.album && t.album.name,
        thumb: (t.album && t.album.images && t.album.images[0] && t.album.images[0].url) || null,
        url: `https://open.spotify.com/track/${t.id}`,
        embed: `https://open.spotify.com/embed/track/${t.id}`
      }));
      res.json({ items });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
};
