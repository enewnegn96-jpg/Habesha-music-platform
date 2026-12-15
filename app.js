/* HABESHA MUSIC & AFROBEAT — connects the page to the backend API.
   Loaded after the main page script, so it can use its functions and variables.
   Works on the same domain as the server (/api/...). The server holds all secrets. */
(function () {
  "use strict";

  /* ---------- Category names: the server uses slugs, the page uses short keys ---------- */
  const SLUG_TO_PAGE = { ethiopian: "ethio", international: "intl", trending: "trend" };
  const PAGE_TO_SLUG = { ethio: "ethiopian", intl: "international", trend: "trending" };
  const toPage = slug => SLUG_TO_PAGE[slug] || slug;
  const toSlug = key => PAGE_TO_SLUG[key] || key;

  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Turn a server row into the page's item shape ---------- */
  function toItem(r) {
    const type = r.provider === "youtube" ? "youtube" : r.provider === "spotify" ? "spotify" : "audio";
    return {
      id: "s" + r.id,
      title: r.title,
      artist: r.artist,
      album: undefined,
      cat: toPage(r.category),
      type,
      sk: r.kind,
      src: r.embed_url,
      open: r.external_url,
      thumb: r.thumbnail_url || null,
      trend: false,
      server: true
    };
  }

  /* ---------- Connection state and admin token (this browser tab only) ---------- */
  let online = false;
  const tokenGet = () => { try { return sessionStorage.getItem("hm_admin_token") || ""; } catch { return ""; } };
  const tokenSet = v => { try { v ? sessionStorage.setItem("hm_admin_token", v) : sessionStorage.removeItem("hm_admin_token"); } catch {} };

  async function api(path, opts = {}) {
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 12000);
    try {
      const r = await fetch(path, { ...opts, signal: ctl.signal, headers: { "Content-Type": "application/json", ...(opts.headers || {}) } });
      let body = null;
      try { body = await r.json(); } catch {}
      return { ok: r.ok, status: r.status, body };
    } catch {
      return { ok: false, status: 0, body: { error: "Could not reach the server." } };
    } finally {
      clearTimeout(timer);
    }
  }

  /* ---------- Load approved, published songs from the server ---------- */
  async function loadLibrary() {
    const r = await api("/api/songs");
    if (!r.ok || !Array.isArray(r.body)) { online = false; return; }
    online = true;
    catalog = r.body.map(toItem);
    render();
  }

  /* ---------- Search status ---------- */
  const statusEl = () => document.getElementById("ytStatus");
  function setStatus(msg, isErr) {
    const s = statusEl();
    s.textContent = msg || "";
    s.classList.toggle("err", !!isErr);
  }

  /* ---------- YouTube search ---------- */
  let found = [];
  let lastQuery = "";
  let searchTimer = null;

  async function searchYouTube(q) {
    q = (q || "").trim();
    if (q.length < 2) { found = []; renderResults(); setStatus(""); return; }
    if (q === lastQuery && found.length) return;
    lastQuery = q;
    setStatus("Searching YouTube…");
    const r = await api(`/api/youtube/search?q=${encodeURIComponent(q)}`);
    if (q !== lastQuery) return; // a newer search has started
    if (!r.ok) {
      found = [];
      renderResults();
      const msg = r.body && r.body.error ? r.body.error : "Search failed. Please try again.";
      setStatus(msg, true);
      return;
    }
    found = r.body.results || [];
    renderResults();
    setStatus(found.length ? `${found.length} result(s)${r.body.cached ? " · from cache" : ""}` : "No music results for this search.");
  }

  function renderResults() {
    const box = document.getElementById("ytResults");
    if (!found.length) { box.innerHTML = ""; return; }
    const isAdmin = !!tokenGet();
    box.innerHTML = found.map((x, i) => `
      <article class="yt-card">
        <div class="thumb">${x.thumbnail_url ? `<img src="${esc(x.thumbnail_url)}" alt="" loading="lazy" onerror="this.remove()">` : ""}</div>
        <b>${esc(x.title)}</b>
        <span>${esc(x.channel || "YouTube")}${x.type === "playlist" ? " · Playlist" : " · Video"}</span>
        <div class="acts">
          <button class="btn btn-gold" type="button" data-yt-play="${i}" aria-label="Play ${esc(x.title)}">▶ Play</button>
          ${isAdmin ? `<select data-yt-cat="${i}" aria-label="Category for ${esc(x.title)}">${categoryOptions()}</select>
          <button class="btn btn-line" type="button" data-yt-save="${i}">Save</button>` : ""}
        </div>
      </article>`).join("");
  }

  function categoryOptions() {
    return CATS.map(c => `<option value="${toSlug(c.k)}">${esc(c.en)}</option>`).join("");
  }

  /* Play a search result in the official YouTube player (opens the existing embed dialog) */
  function playResult(i) {
    const x = found[i];
    if (!x) return;
    openEmbed({ type: "youtube", sk: x.type === "playlist" ? "playlist" : "video", title: x.title, artist: x.channel || "YouTube", src: x.embed_url, open: x.external_url });
  }

  /* ---------- Admin: save to the server ---------- */
  async function postSong(body) {
    const token = tokenGet();
    if (!token) return { ok: false, body: { error: "Enter the admin token first." } };
    return api("/api/admin/songs", { method: "POST", body: JSON.stringify(body), headers: { Authorization: "Bearer " + token } });
  }

  async function afterSave(r, okMessage) {
    if (r.ok) { toast(okMessage); await loadLibrary(); return true; }
    const msg = r.status === 401 ? "Admin token is wrong." : (r.body && r.body.error) || "Could not save.";
    toast(msg);
    return false;
  }

  /* Called by the page's admin form. Returns true when it handled the submission. */
  function adminSubmit() {
    const token = document.getElementById("aToken");
    if (token && token.value.trim()) tokenSet(token.value.trim());
    if (!tokenGet()) return false; // no token: the page keeps its local preview behaviour
    const err = document.getElementById("aErr");
    const title = document.getElementById("aTitle").value.trim();
    const artist = document.getElementById("aArtist").value.trim();
    const url = document.getElementById("aUrl").value.trim();
    const rights = document.getElementById("aRights").checked;
    if (title.length < 2 || artist.length < 2) { err.textContent = "Please fill in the title and artist."; return true; }
    if (!rights) { err.textContent = "Please confirm you have authorization."; return true; }
    err.style.color = "";
    err.textContent = "Saving…";
    postSong({
      title, artist, url, rights_confirmed: true,
      category: toSlug(document.getElementById("aCat").value),
      thumbnail_url: null
    }).then(async r => {
      if (await afterSave(r, "Saved to the library.")) {
        document.getElementById("admForm").reset();
        document.getElementById("aRights").checked = false;
        err.textContent = "";
      } else {
        err.textContent = (r.body && r.body.error) || "Could not save.";
      }
    });
    return true;
  }

  /* Save a search result straight into a category */
  async function saveResult(i) {
    const x = found[i];
    const sel = document.querySelector(`[data-yt-cat="${i}"]`);
    if (!x || !sel) return;
    const r = await postSong({
      title: x.title,
      artist: x.channel || "YouTube",
      url: x.external_url,
      rights_confirmed: true,
      category: sel.value,
      thumbnail_url: x.thumbnail_url || null
    });
    await afterSave(r, `Saved “${x.title}”.`);
  }

  /* ---------- Wire the search box and results ---------- */
  function wireSearch() {
    const box = document.getElementById("q");
    box.addEventListener("input", () => {
      clearTimeout(searchTimer);
      const q = box.value.trim();
      searchTimer = setTimeout(() => searchYouTube(q), 700);
    });
    box.addEventListener("keydown", e => {
      if (e.key === "Enter") { e.preventDefault(); clearTimeout(searchTimer); searchYouTube(box.value); }
    });
    document.getElementById("ytResults").addEventListener("click", e => {
      const p = e.target.closest("[data-yt-play]");
      if (p) return playResult(Number(p.dataset.ytPlay));
      const s = e.target.closest("[data-yt-save]");
      if (s) return saveResult(Number(s.dataset.ytSave));
    });
    const tokenField = document.getElementById("aToken");
    if (tokenField) {
      tokenField.value = tokenGet();
      tokenField.addEventListener("change", () => { tokenSet(tokenField.value.trim()); renderResults(); });
    }
    document.getElementById("adminBtn").addEventListener("click", () => {
      const t = document.getElementById("aToken");
      if (t) t.value = tokenGet();
    });
  }

  /* Expose the connector to the page's admin form */
  window.HM_SERVER = { adminSubmit, isOnline: () => online };

  wireSearch();
  loadLibrary();
})();
