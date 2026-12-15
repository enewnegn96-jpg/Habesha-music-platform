module.exports = async function syncCloudinary(db) {
  const cloud = process.env.CLOUDINARY_CLOUD_NAME;
  const key = process.env.CLOUDINARY_API_KEY;
  const secret = process.env.CLOUDINARY_API_SECRET;
  if (!cloud || !key || !secret) return;

  const auth = Buffer.from(`${key}:${secret}`).toString('base64');
  const insert = db.prepare(`
    INSERT OR IGNORE INTO songs (
      title, artist_name, category_id, provider, kind,
      external_id, external_url, embed_url, thumbnail_url,
      rights_confirmed, status, published, created_by
    ) VALUES (
      @title, @artist_name,
      (SELECT id FROM categories WHERE slug = @cat),
      'audio', 'track',
      @external_id, @url, @url, NULL,
      1, 'approved', 1, 'cloudinary'
    )
  `);

  async function runOnce() {
    try {
      let cursor = '';
      let total = 0;
      do {
        const qs = cursor ? `&next_cursor=${encodeURIComponent(cursor)}` : '';
        const res = await fetch(
          `https://api.cloudinary.com/v1_1/${cloud}/resources/video?max_results=100${qs}`,
          { headers: { Authorization: `Basic ${auth}` } }
        );
        if (!res.ok) {
          console.error('Cloudinary sync error:', res.status, await res.text());
          return;
        }
        const data = await res.json();
        const items = Array.isArray(data.resources) ? data.resources : [];
        const tx = db.transaction(() => {
          for (const r of items) {
            const rawName = (r.display_name || r.public_id || 'Track').split('/').pop();
            const clean = rawName.replace(/[_-]+/g, ' ').trim();
            insert.run({
              title: clean.slice(0, 150) || 'Audio Track',
              artist_name: 'Habesha Music',
              cat: 'ethiopian',
              external_id: String(r.public_id),
              url: r.secure_url
            });
            total++;
          }
        });
        tx();
        cursor = data.next_cursor || '';
      } while (cursor);
      console.log(`Cloudinary sync complete: ${total} tracks checked.`);
    } catch (err) {
      console.error('Cloudinary sync failed:', err.message);
    }
  }

  await runOnce();
  setInterval(runOnce, 10 * 60 * 1000);
};
