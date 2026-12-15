# HABESHA MUSIC & AFROBEAT — Deployment Guide

Feel the Rhythm. Live the Culture.

This package contains the website (`public/`) and its API server (`server.js`), which together make one deployable web service.

## What is in this package

| File | Purpose |
|---|---|
| `server.js` | Express server: serves the website and the API, connects to the database |
| `schema.sql` | Database structure; runs automatically on startup and seeds the 8 categories |
| `public/index.html` | The website (your black and gold design) |
| `public/app.js` | Connects the website to the API: library, YouTube search, admin saves |
| `package.json` | Dependencies and the `npm start` script |
| `.env.example` | Template for settings. **Copy it to `.env` only on your own computer or server. Never upload `.env`.** |

## Required settings (environment variables)

Set these in Render's **Environment** tab. Do not put them in any file you upload or share.

| Name | Required | What it is |
|---|---|---|
| `ADMIN_TOKEN` | Yes | A random string, at least 32 characters. Used to log in to the admin panel. |
| `YOUTUBE_API_KEY` | For search | Your YouTube Data API v3 key. Keep it secret. |
| `DB_FILE` | Yes on Render | Database file path on the persistent disk, for example `/var/data/habesha.db` |
| `YT_DAILY_UNITS` | No | Daily YouTube search budget. Default `9000` (the free quota is 10,000 units/day; each search costs 100). |
| `PORT` | No | Set automatically by Render. |

Generate an admin token on any computer with Node.js:

    node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

## Deploying on Render

1. **Put the project on GitHub.** Create a new repository and upload the contents of this folder (`server.js`, `schema.sql`, `package.json`, `public/`, `README.md`, `.gitignore`). Do not upload `.env`.
2. **Create a Web Service.** In Render, choose *New → Web Service*, connect the repository, and use:
   - **Runtime:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Health Check Path:** `/api/categories`
3. **Add a persistent disk** (Render's *Disks* section, paid plans only). Mount path: `/var/data`. Without a disk the database is erased on every redeploy, and the library empties.
4. **Set environment variables** (see the table above): `ADMIN_TOKEN`, `YOUTUBE_API_KEY`, `DB_FILE=/var/data/habesha.db`.
5. **Deploy.** Render gives you an `https://…onrender.com` address. You can add your own domain under *Settings → Custom Domains*.

## Testing after deployment

Replace `YOUR-SITE` with your Render address.

1. **Website loads:** open `https://YOUR-SITE/` in a browser. You should see the black and gold design with the category cards.
2. **Categories API:** `https://YOUR-SITE/api/categories` should return JSON with the 8 categories and counts.
3. **Search:** type a song name in the search box and press Enter. Results with thumbnails should appear. If you see "Search is not configured yet," `YOUTUBE_API_KEY` is missing or wrong.
4. **Play:** tap **Play** on a result. The official YouTube player should open. Some videos are blocked from embedding by their uploader.
5. **Admin:** tap **Admin**, paste your `ADMIN_TOKEN`, pick a category on a result, and tap **Save**. The category count should go up.
6. **Persistence:** reload the page. The saved song should still be there.
7. **Unknown API address:** `https://YOUR-SITE/api/does-not-exist` should return `{"error":"Not found"}`.

## Admin API (advanced)

Send requests with the header `Authorization: Bearer YOUR_ADMIN_TOKEN`.

- `POST /api/admin/songs` — add one link. Body: `{"title","artist","category","url","rights_confirmed":true}`. Categories: `ethiopian`, `habesha`, `afrobeat`, `amapiano`, `hiphop`, `gospel`, `international`, `trending`.
- `POST /api/admin/import` — add up to 100 links at once. Body: `{"urls":[…],"category","artist","rights_confirmed":true}`.
- `PATCH /api/admin/songs/:id` — change title, artist, category, or publish state (`published: true/false`).
- `DELETE /api/admin/songs/:id` — remove a song.
- `GET /api/admin/songs` — list all songs, including unpublished ones.

## Rules for the music

- Only add links to **official** YouTube and Spotify pages, or to audio files you have written permission to stream.
- Each submission requires `rights_confirmed: true`, meaning you have authorization.
- Do not scrape, download, or rehost copyrighted music.

## Known limits

- The admin login is a single shared token, not a user account system. Add real accounts before opening admin access to others.
- Search results are cached for 6 hours and limited to 20 searches per visitor per minute to protect your YouTube quota.
- Spotify works through pasted links. Spotify search is not included.
- Video playback depends on each uploader allowing embedding.

## Running on your own computer (optional)

    npm install
    cp .env.example .env      # then edit .env and fill in your own values
    npm start

Then open http://localhost:3000.
