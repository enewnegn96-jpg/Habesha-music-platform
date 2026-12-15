<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>HABESHA MUSIC & AFROBEAT — Feel the Rhythm. Live the Culture.</title>
<meta name="description" content="Browse and play Ethiopian, Habesha, African and international music through official Spotify and YouTube players and authorized audio files.">
<meta name="claude:search" content="HABESHA MUSIC & AFROBEAT music website. Plays official Spotify embeds and YouTube videos, plus authorized audio files in a persistent mini-player. Categories for Ethiopian, Habesha, Afrobeat, Amapiano, African hip-hop, gospel, international and trending music. English and Amharic. Admins add approved links.">
<meta name="theme-color" content="#07060b">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700&family=Inter:wght@400;500;600&family=Noto+Sans+Ethiopic:wght@400;500;600;700&display=swap" rel="stylesheet">
<script>document.documentElement.classList.add("js");</script>
<style>
:root{--bg:#07060b;--bg2:#0e0c16;--card:#14111f;--line:rgba(255,255,255,.08);--txt:#f6f2e8;--mute:#a39db8;--gold:#d4af37;--gold2:#f0d77a;--purple:#8b5cf6;--blue:#00b3ff;--grad:linear-gradient(120deg,var(--gold),var(--purple) 60%,var(--blue));--head:"Cinzel",Georgia,serif;--sans:"Inter",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;--max:1240px}
:lang(am){--head:"Noto Sans Ethiopic",Georgia,serif;--sans:"Noto Sans Ethiopic","Inter",system-ui,sans-serif}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth;scroll-padding-top:90px}
body{background:var(--bg);color:var(--txt);font:400 15px/1.55 var(--sans);padding-bottom:96px;overflow-x:hidden}
img,svg{display:block;max-width:100%}
a{color:inherit;text-decoration:none}
button,input,select,textarea{font:inherit;color:inherit}
button{cursor:pointer;background:none;border:0}
:focus-visible{outline:2px solid var(--gold);outline-offset:2px}
h1,h2,h3{font-family:var(--head);font-weight:700;line-height:1.15}
h2{font-size:clamp(1.35rem,3vw,1.9rem);color:var(--gold2);margin-bottom:1rem}
.wrap{width:min(var(--max),100% - 2rem);margin-inline:auto}
section{padding:2.8rem 0}
.sr{position:absolute;left:-9999px}
.muted{color:var(--mute);font-size:.9rem}
.sec{display:flex;justify-content:space-between;align-items:end;gap:1rem;margin-bottom:1rem}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:.5rem;padding:.7rem 1.2rem;border-radius:999px;font-weight:600;font-size:.9rem;border:1px solid transparent;transition:transform .2s,background .2s,border-color .2s}
.btn:hover{transform:translateY(-1px)}
.btn-gold{background:var(--gold);color:#0b0a06}
.btn-gold:hover{background:var(--gold2)}
.btn-line{border-color:rgba(212,175,55,.5);color:var(--gold2)}
.btn-line:hover{background:rgba(212,175,55,.1)}
.icon{width:36px;height:36px;border-radius:50%;display:grid;place-items:center;color:var(--mute);transition:color .2s,transform .2s;flex:none}
.icon:hover{color:var(--txt);transform:scale(1.08)}
.icon.on{color:var(--gold2)}
.icon svg{width:18px;height:18px}
.disc{width:44px;height:44px;border-radius:50%;background:var(--gold);color:#0b0a06;display:grid;place-items:center;flex:none;box-shadow:0 8px 22px -8px rgba(212,175,55,.8);transition:transform .25s}
.disc:hover{transform:scale(1.08)}
.disc svg{width:17px;height:17px;margin-left:2px}

/* Header */
.top{position:sticky;top:0;z-index:50;background:rgba(7,6,11,.85);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border-bottom:1px solid var(--line);padding-top:env(safe-area-inset-top,0px)}
.topin{display:flex;align-items:center;gap:1rem;height:70px}
.logo{display:flex;flex-direction:column;line-height:1.05;white-space:nowrap}
.logo b{font-family:var(--head);font-size:1rem;background:var(--grad);-webkit-background-clip:text;background-clip:text;color:transparent}
.logo small{font-size:.6rem;letter-spacing:.2em;color:var(--mute);font-weight:600;margin-top:2px}
.nav{display:flex;gap:1.1rem;margin-left:auto}
.nav a{font-size:.86rem;color:var(--mute);font-weight:500}
.nav a:hover{color:var(--gold2)}
.search{position:relative;flex:0 1 230px;display:flex;align-items:center}
.search svg{position:absolute;left:12px;width:16px;height:16px;color:var(--mute)}
.search input{width:100%;padding:.55rem .9rem .55rem 2.2rem;border-radius:999px;border:1px solid var(--line);background:var(--bg2);font-size:.88rem}
.search input:focus{outline:none;border-color:var(--gold);box-shadow:0 0 0 3px rgba(212,175,55,.15)}
.tools{display:flex;gap:.45rem;align-items:center}
.pill{height:36px;padding:0 .85rem;border-radius:999px;border:1px solid var(--line);background:var(--bg2);font-size:.84rem;font-weight:600;white-space:nowrap}
.pill:hover{border-color:var(--gold)}
.menu-b{display:none}

/* Hero */
.hero{position:relative;padding:3.2rem 0 2.6rem;overflow:hidden;border-bottom:1px solid var(--line)}
.hero::before{content:"";position:absolute;inset:-20%;background:radial-gradient(38% 50% at 15% 25%,rgba(212,175,55,.3),transparent 70%),radial-gradient(40% 50% at 85% 15%,rgba(139,92,246,.4),transparent 70%),radial-gradient(35% 45% at 60% 95%,rgba(0,179,255,.3),transparent 70%);filter:blur(28px);animation:drift 16s ease-in-out infinite alternate}
@keyframes drift{to{transform:translate3d(-3%,2%,0) scale(1.05)}}
.hero-in{position:relative}
.tagline{font-size:clamp(2.1rem,6vw,4.2rem);line-height:1.05;max-width:16ch}
.tagline em{font-style:normal;background:var(--grad);-webkit-background-clip:text;background-clip:text;color:transparent}
.hero p{color:#d9d3e8;margin:1rem 0 1.4rem;max-width:56ch}
.cta{display:flex;gap:.6rem;flex-wrap:wrap}

/* Artwork and cards */
.art{position:relative;aspect-ratio:1;border-radius:14px;overflow:hidden;display:grid;place-items:center;font-family:var(--head);font-weight:700;font-size:1.8rem;color:rgba(255,255,255,.92);background:linear-gradient(135deg,hsl(var(--h1) 80% 56%),hsl(var(--h2) 85% 36%));box-shadow:0 12px 26px -14px rgba(0,0,0,.9);transition:transform .35s,box-shadow .35s}
.art::after{content:"";position:absolute;inset:0;background:radial-gradient(circle at 30% 20%,rgba(255,255,255,.3),transparent 55%)}
.art img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.card{position:relative;border-radius:14px;padding:.5rem;transition:background .3s}
.card:hover{background:rgba(255,255,255,.03)}
.card:hover .art{transform:translateY(-3px);box-shadow:0 20px 38px -16px rgba(212,175,55,.45)}
.card b{display:block;margin-top:.6rem;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.card span{display:block;color:var(--mute);font-size:.82rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.card .disc{position:absolute;right:.8rem;top:calc(.5rem + (100% - 1rem) * .72);opacity:0;transform:translateY(8px);transition:all .3s}
.card:hover .disc,.card:focus-within .disc{opacity:1;transform:none}
.card .open{all:unset;cursor:pointer;display:block;width:100%}
.card.person{text-align:center}
.card.person .art{border-radius:50%;font-size:1.5rem}
.rail{display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:1rem}
.cats{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:.8rem}
.cat{position:relative;overflow:hidden;border-radius:16px;padding:1.2rem;min-height:104px;display:flex;flex-direction:column;justify-content:flex-end;text-align:left;border:1px solid var(--line);transition:transform .3s,border-color .3s}
.cat::before{content:"";position:absolute;inset:0;background:linear-gradient(135deg,hsl(var(--h1) 75% 48% / .92),hsl(var(--h2) 80% 28% / .92))}
.cat:hover{transform:translateY(-3px);border-color:var(--gold)}
.cat>*{position:relative}
.cat b{font-family:var(--head);font-size:1rem;line-height:1.2}
.cat small{font-size:.76rem;opacity:.85}

/* Track rows */
.rowlist{display:grid;gap:.15rem}
.row{display:grid;grid-template-columns:44px minmax(0,1fr) auto auto;gap:.8rem;align-items:center;padding:.4rem .6rem;border-radius:12px;transition:background .2s}
.row:hover{background:rgba(255,255,255,.05)}
.row .art{width:48px;height:48px;font-size:.9rem;border-radius:8px;aspect-ratio:auto}
.row .rplay{width:36px;height:36px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.07)}
.row .rplay:hover{background:var(--gold);color:#0b0a06}
.row .rplay svg{width:14px;height:14px}
.row.now .meta b{color:var(--gold2)}
.meta{min-width:0}
.meta b{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:600}
.meta span{display:block;color:var(--mute);font-size:.82rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tag{font-size:.7rem;font-weight:700;letter-spacing:.04em;padding:.2rem .5rem;border-radius:999px;border:1px solid var(--line);color:var(--mute);white-space:nowrap}
.tag.sp{color:#1ed760;border-color:rgba(30,215,96,.4)}
.tag.yt{color:#ff5a5a;border-color:rgba(255,90,90,.4)}
.tag.au{color:var(--gold2);border-color:rgba(212,175,55,.4)}
.empty{color:var(--mute);padding:.6rem 0}
.two{display:grid;grid-template-columns:1fr 1fr;gap:2.2rem}
.chips{display:flex;flex-wrap:wrap;gap:.45rem;margin-bottom:1rem}
.chip{padding:.45rem .9rem;border-radius:999px;border:1px solid var(--line);background:var(--bg2);font-size:.84rem;font-weight:500}
.chip:hover{border-color:var(--gold)}
.chip[aria-pressed="true"]{background:var(--gold);border-color:var(--gold);color:#0b0a06;font-weight:600}
.notice{border-left:3px solid var(--gold);background:rgba(212,175,55,.07);padding:.8rem 1rem;border-radius:8px;color:#e9e4d6;font-size:.9rem;margin-bottom:1rem}

/* Mini-player (authorized audio files) */
.mini{position:fixed;left:0;right:0;bottom:0;z-index:60;background:rgba(12,10,20,.96);backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);border-top:1px solid var(--line);padding:.55rem 1rem calc(.55rem + env(safe-area-inset-bottom,0px))}
.mini-in{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2fr) minmax(0,1fr);gap:1rem;align-items:center;max-width:var(--max);margin:auto}
.mini-now{display:flex;gap:.7rem;align-items:center;min-width:0}
.mini-now .art{width:46px;height:46px;font-size:.85rem;flex:none;aspect-ratio:auto;border-radius:8px}
.mini-now .meta span{font-size:.78rem}
.mctrl{display:flex;flex-direction:column;align-items:center;gap:.25rem;min-width:0}
.mbtns{display:flex;align-items:center;gap:.9rem}
.mbtns .icon{width:36px;height:36px}
.mbtns .big{width:44px;height:44px;background:var(--gold);color:#0b0a06}
.mbtns .icon:disabled{opacity:.35;cursor:default;transform:none}
.bar{display:flex;align-items:center;gap:.5rem;width:100%;max-width:520px;font-size:.72rem;color:var(--mute);font-variant-numeric:tabular-nums}
input[type=range]{-webkit-appearance:none;appearance:none;background:transparent;width:100%}
input[type=range]::-webkit-slider-runnable-track{height:4px;background:rgba(255,255,255,.14);border-radius:999px}
input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:14px;height:14px;border-radius:50%;background:var(--gold);margin-top:-5px}
input[type=range]::-moz-range-track{height:4px;background:rgba(255,255,255,.14);border-radius:999px}
input[type=range]::-moz-range-thumb{width:14px;height:14px;border-radius:50%;background:var(--gold);border:0}
.vol{display:flex;align-items:center;gap:.5rem;justify-content:flex-end;color:var(--mute)}
.vol svg{width:18px;height:18px;flex:none}
.vol input{width:110px}

/* Dialogs */
dialog{border:1px solid var(--line);border-radius:20px;background:var(--bg2);color:var(--txt);width:min(720px,calc(100% - 1.5rem));max-height:88vh;padding:0;box-shadow:0 40px 90px -20px rgba(0,0,0,.85)}
dialog::backdrop{background:rgba(3,2,6,.72);backdrop-filter:blur(4px)}
.dbody{padding:1.5rem;overflow:auto;max-height:88vh}
.x{position:absolute;right:12px;top:12px;width:36px;height:36px;border-radius:50%;background:rgba(0,0,0,.55);display:grid;place-items:center;z-index:2}
.embed{position:relative;width:100%;border-radius:14px;overflow:hidden;background:#000}
.embed.yt{aspect-ratio:16/9}
.embed iframe{width:100%;height:100%;border:0;display:block}
.embed.sp iframe{height:352px}
.embed.sp.track iframe{height:152px}
.fm{display:grid;gap:.6rem;margin-bottom:1rem}
.fm label{font-size:.85rem;color:var(--mute)}
.fm input,.fm select{padding:.7rem .85rem;border-radius:10px;border:1px solid var(--line);background:var(--bg)}
.fm input:focus,.fm select:focus{outline:none;border-color:var(--gold)}
.fm .check{display:flex;gap:.6rem;align-items:flex-start;color:#e9e4d6;font-size:.86rem}
.fm .check input{margin-top:.25rem;accent-color:var(--gold)}
.err{color:#f08a7e;font-size:.84rem;min-height:1em}
.adm-list{list-style:none;display:grid;gap:.4rem;margin-top:.6rem}
.adm-list li{display:flex;justify-content:space-between;gap:.6rem;align-items:center;padding:.55rem .8rem;border-radius:10px;background:var(--bg);font-size:.88rem}

#toast{position:fixed;left:50%;bottom:110px;transform:translate(-50%,16px);background:var(--card);border:1px solid rgba(212,175,55,.4);padding:.7rem 1.1rem;border-radius:999px;font-size:.86rem;opacity:0;pointer-events:none;transition:all .35s;z-index:80;max-width:92vw;text-align:center;box-shadow:0 14px 40px -12px rgba(0,0,0,.8)}
#toast.show{opacity:1;transform:translate(-50%,0)}

.js .rv{opacity:0;transform:translateY(16px);transition:opacity .8s ease,transform .8s cubic-bezier(.2,.7,.2,1)}
.rv.in{opacity:1;transform:none}

@media (max-width:1040px){
  .nav{display:none}
  .nav.open{display:flex;position:absolute;top:70px;left:0;right:0;flex-direction:column;gap:0;background:var(--bg2);border-bottom:1px solid var(--line);padding:.2rem 1rem .8rem;margin:0}
  .nav.open a{padding:.8rem 0;border-bottom:1px solid var(--line);font-size:.96rem}
  .menu-b{display:inline-grid;place-items:center;width:36px;height:36px;border-radius:10px;border:1px solid var(--line)}
  .menu-b svg{width:18px;height:18px}
  .two{grid-template-columns:1fr}
  .search{flex:1}
  .mini-in{grid-template-columns:1fr auto}
  .mctrl{grid-column:1/-1;order:3}
  .vol{display:none}
}
@media (max-width:640px){
  .logo small{display:none}
  .topin{gap:.5rem}
  .search{flex:0 1 130px}
  .btnAdmin{padding:0 .6rem}
  .row{grid-template-columns:44px minmax(0,1fr) auto}
  .row .tag{display:none}
  .row .rplay{display:none}
  .mini-now .meta span{display:none}
  .mini-now .art{display:none}
  .mini{padding:.4rem .7rem calc(.4rem + env(safe-area-inset-bottom,0px))}
  .mctrl .bar{font-size:.68rem}
}
@media (prefers-reduced-motion:reduce){
  *,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}
  .js .rv{opacity:1;transform:none}
}
.ytwrap{margin-bottom:1.4rem}
.ytstatus{color:var(--mute);font-size:.9rem;min-height:1.2em;margin-bottom:.6rem}
.ytstatus.err{color:#f08a7e}
.yt-card{position:relative;background:var(--card);border:1px solid var(--line);border-radius:14px;padding:.6rem;display:flex;flex-direction:column;gap:.5rem}
.yt-card .thumb{position:relative;aspect-ratio:16/9;border-radius:10px;overflow:hidden;background:#111}
.yt-card .thumb img{width:100%;height:100%;object-fit:cover;display:block}
.yt-card b{font-size:.92rem;line-height:1.3;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
.yt-card span{color:var(--mute);font-size:.82rem}
.yt-card .acts{display:flex;gap:.5rem;align-items:center;flex-wrap:wrap}
.yt-card select{flex:1;min-width:120px;padding:.45rem .6rem;border-radius:8px;border:1px solid var(--line);background:var(--bg)}
.yt-card .btn{padding:.45rem .9rem;font-size:.82rem}
</style>
</head>
<body>
<header class="top">
  <div class="wrap topin">
    <a class="logo" href="#home" aria-label="HABESHA MUSIC & AFROBEAT home"><b>HABESHA MUSIC</b><small>&amp; AFROBEAT</small></a>
    <nav class="nav" id="nav" aria-label="Primary">
      <a href="#categories" data-i="n_cat">Categories</a><a href="#library" data-i="n_lib">Library</a><a href="#artists" data-i="n_art">Artists</a><a href="#albums" data-i="n_alb">Albums</a><a href="#playlists" data-i="n_pl">Playlists</a><a href="#videos" data-i="n_vid">Videos</a><a href="#favorites" data-i="n_fav">Favorites</a>
    </nav>
    <div class="tools">
      <label class="search"><span class="sr" data-i="search">Search</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
        <input id="q" type="search" autocomplete="off" placeholder="Search">
      </label>
      <button class="pill" id="langBtn" type="button" lang="am" aria-label="Change language">አማ</button>
      <button class="pill" id="authBtn" type="button" data-i="signin">Sign in</button>
      <button class="pill btnAdmin" id="adminBtn" type="button" data-i="admin">Admin</button>
      <button class="icon menu-b" id="menuBtn" aria-label="Open menu" aria-expanded="false" aria-controls="nav" type="button"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
    </div>
  </div>
</header>

<main>
  <section class="hero" id="home" style="padding-top:3rem">
    <div class="wrap hero-in rv">
      <h1 class="tagline">Feel the Rhythm. <em>Live the Culture.</em></h1>
      <p data-i="hero_p">Ethiopian, Habesha, African and international music through official Spotify and YouTube players, plus authorized audio files.</p>
      <div class="cta">
        <a class="btn btn-gold" href="#library" data-i="browse">Browse music</a>
        <a class="btn btn-line" href="#categories" data-i="by_cat">By category</a>
      </div>
    </div>
  </section>

  <section id="categories"><div class="wrap">
    <div class="sec rv"><h2 data-i="cats_h">Categories</h2></div>
    <div class="cats rv" id="catGrid"></div>
  </div></section>

  <section id="library"><div class="wrap">
    <div class="sec rv"><h2 data-i="lib_h">Music library</h2></div>
    <div class="chips rv" id="libChips" role="group" aria-label="Filter by category"></div>
    <div class="ytwrap rv" id="ytWrap"><div class="ytstatus" id="ytStatus" role="status" aria-live="polite"></div><div class="rail" id="ytResults"></div></div>
    <div class="rowlist rv" id="libRows"></div>
  </div></section>

  <section id="artists"><div class="wrap">
    <div class="sec rv"><h2 data-i="art_h">Artists</h2></div>
    <div class="rail rv" id="artRail"></div>
  </div></section>

  <section id="albums"><div class="wrap">
    <div class="sec rv"><h2 data-i="alb_h">Albums</h2></div>
    <div class="rail rv" id="albRail"></div>
  </div></section>

  <section id="playlists"><div class="wrap">
    <div class="sec rv"><h2 data-i="pl_h">Playlists</h2></div>
    <div class="rail rv" id="plRail"></div>
  </div></section>

  <section id="videos"><div class="wrap">
    <div class="sec rv"><h2 data-i="vid_h">Music videos</h2></div>
    <div class="rail rv" id="vidRail" style="grid-template-columns:repeat(auto-fill,minmax(230px,1fr))"></div>
  </div></section>

  <section id="favorites"><div class="wrap">
    <div class="sec rv"><h2 data-i="fav_h">Your favorites</h2></div>
    <div class="rowlist rv" id="favRows"></div>
  </div></section>
</main>

<footer style="border-top:1px solid var(--line);padding:1.8rem 0 2.4rem;color:var(--mute);font-size:.82rem">
  <div class="wrap" data-i="foot">Music is played through official Spotify and YouTube embeds or from audio files whose owners have authorized streaming. Only links approved by an administrator appear on this site. Artwork shown is generated, not official cover art.</div>
</footer>

<!-- Persistent mini-player: authorized audio files only -->
<div class="mini" id="mini" role="region" aria-label="Audio player">
  <audio id="au" preload="none"></audio>
  <div class="mini-in">
    <div class="mini-now">
      <div class="art" id="mArt" aria-hidden="true">♪</div>
      <div class="meta"><b id="mTitle">—</b><span id="mArtist" data-i="mini_idle">Choose an authorized audio track</span></div>
    </div>
    <div class="mctrl">
      <div class="mbtns">
        <button class="icon" id="mPrev" aria-label="Previous track" type="button" disabled><svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 6h2v12H6zM9.5 12L18 6v12z"/></svg></button>
        <button class="icon big" id="mPlay" aria-label="Play" type="button" disabled><svg viewBox="0 0 24 24" fill="currentColor" width="17" height="17" id="mIco"><path d="M8 5v14l11-7z"/></svg></button>
        <button class="icon" id="mNext" aria-label="Next track" type="button" disabled><svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 6h2v12h-2zM6 6l8.5 6L6 18z"/></svg></button>
      </div>
      <div class="bar">
        <span id="tNow">0:00</span>
        <input id="mSeek" type="range" min="0" max="100" step="0.1" value="0" aria-label="Seek" disabled>
        <span id="tEnd">0:00</span>
      </div>
    </div>
    <div class="vol">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 9v6h4l5 4V5L8 9z"/></svg>
      <label class="sr" for="mVol" data-i="vol">Volume</label>
      <input id="mVol" type="range" min="0" max="1" step="0.01" value="0.8">
    </div>
  </div>
</div>

<!-- Official embed dialog (Spotify / YouTube) -->
<dialog id="embDlg" aria-labelledby="edT">
  <button class="x" id="edX" aria-label="Close" type="button">✕</button>
  <div class="dbody" style="padding-top:3.4rem">
    <h2 id="edT" style="font-size:1.25rem;margin-bottom:.2rem"></h2>
    <p class="muted" id="edSub" style="margin-bottom:1rem"></p>
    <div id="edFrame"></div>
    <p class="muted" style="margin-top:.9rem" id="edOpen"></p>
  </div>
</dialog>

<!-- Artist dialog -->
<dialog id="artDlg" aria-labelledby="adT">
  <button class="x" id="adX" aria-label="Close" type="button">✕</button>
  <div class="dbody" style="padding-top:3.4rem">
    <h2 id="adT"></h2>
    <p class="muted" id="adSub" style="margin-bottom:1rem"></p>
    <div class="rowlist" id="adRows"></div>
  </div>
</dialog>

<!-- Demo sign-in -->
<dialog id="signDlg" aria-labelledby="sgT" style="width:min(440px,calc(100% - 1.5rem))">
  <button class="x" id="sgX" aria-label="Close" type="button">✕</button>
  <div class="dbody" style="padding-top:3.4rem">
    <h2 id="sgT" style="font-size:1.25rem" data-i="signin">Sign in</h2>
    <div class="notice" data-i="demo_note">Demo only. Enter a display name. No password is collected. Real accounts need a secure server, password hashing and verified email.</div>
    <form class="fm" id="signForm">
      <label for="sgName" data-i="name">Display name</label>
      <input id="sgName" maxlength="40" required>
      <button class="btn btn-gold" type="submit" data-i="continue">Continue</button>
    </form>
    <button class="btn btn-line" id="signOut" type="button" style="display:none" data-i="signout">Sign out</button>
  </div>
</dialog>

<!-- Admin: add approved links (preview; stored in this browser only) -->
<dialog id="admDlg" aria-labelledby="amT" style="width:min(720px,calc(100% - 1.5rem))">
  <button class="x" id="amX" aria-label="Close" type="button">✕</button>
  <div class="dbody" style="padding-top:3.4rem">
    <h2 id="amT" style="font-size:1.25rem" data-i="admin">Admin</h2>
    <div class="notice" data-i="adm_note">Preview only. Real administration needs server-side login, role checks and an audit trail. With the admin token entered, links are saved to the server. Without it, they stay in this browser only.</div>
    <div class="fm"><label for="aToken">Admin token (required when the site is connected to the server)</label><input id="aToken" type="password" autocomplete="off" placeholder="Paste admin token"></div>
    <form class="fm" id="admForm" novalidate>
      <label for="aTitle" data-i="f_title">Title</label>
      <input id="aTitle" maxlength="120" required>
      <label for="aArtist" data-i="f_artist">Artist</label>
      <input id="aArtist" maxlength="80" required>
      <label for="aAlbum" data-i="f_album">Album (optional)</label>
      <input id="aAlbum" maxlength="120">
      <label for="aCat" data-i="f_cat">Category</label>
      <select id="aCat"></select>
      <label for="aKind" data-i="f_kind">Type</label>
      <select id="aKind">
        <option value="track" data-i="k_track">Song</option>
        <option value="video" data-i="k_video">Music video</option>
        <option value="album" data-i="k_album">Album (Spotify)</option>
        <option value="playlist" data-i="k_pl">Playlist (Spotify or YouTube)</option>
        <option value="artist">Artist (Spotify)</option>
      </select>
      <label for="aUrl" data-i="f_url">Approved link (Spotify, YouTube, or an authorized .mp3 / .m4a / .ogg / .wav file)</label>
      <input id="aUrl" type="url" placeholder="https://" required>
      <label class="check"><input type="checkbox" id="aRights"><span data-i="rights">I confirm this artist or rights holder has authorized this content to be streamed on this site.</span></label>
      <div class="err" id="aErr"></div>
      <button class="btn btn-gold" type="submit" data-i="add_link">Add approved link</button>
    </form>
    <h3 style="font-size:.98rem;margin:.6rem 0 .2rem" data-i="current">Current links</h3>
    <ul class="adm-list" id="admList"></ul>
  </div>
</dialog>

<div id="toast" role="status" aria-live="polite"></div>

<script>
/* ===== CATEGORIES AND UI TEXT ===== */
const CATS = [
  { k:"ethio", en:"Ethiopian Music", am:"የኢትዮጵያ ሙዚቃ", h:[265,205] },
  { k:"habesha", en:"Habesha Music", am:"የሀበሻ ሙዚቃ", h:[30,280] },
  { k:"afrobeat", en:"Afrobeat", am:"አፍሮቢት", h:[320,35] },
  { k:"amapiano", en:"Amapiano", am:"አማፒያኖ", h:[190,300] },
  { k:"hiphop", en:"African Hip-Hop", am:"የአፍሪካ ሂፕ-ሆፕ", h:[0,50] },
  { k:"gospel", en:"Gospel Music", am:"ወንጌላዊ ሙዚቃ", h:[45,120] },
  { k:"intl", en:"International Music", am:"ዓለም አቀፍ ሙዚቃ", h:[220,260] },
  { k:"trend", en:"Trending Music", am:"ወቅታዊ ሙዚቃ", h:[300,190] }
];
const T = {
  en: { n_cat:"Categories", n_lib:"Library", n_art:"Artists", n_alb:"Albums", n_pl:"Playlists", n_vid:"Videos", n_fav:"Favorites", search:"Search", signin:"Sign in", signout:"Sign out", admin:"Admin", hero_p:"Ethiopian, Habesha, African and international music through official Spotify and YouTube players, plus authorized audio files.", browse:"Browse music", by_cat:"By category", cats_h:"Categories", lib_h:"Music library", art_h:"Artists", alb_h:"Albums", pl_h:"Playlists", vid_h:"Music videos", fav_h:"Your favorites", all:"All", none:"No approved music here yet.", fav_none:"Tap ♥ on a track to save it here.", mini_idle:"Choose an authorized audio track", vol:"Volume", name:"Display name", continue:"Continue", demo_note:"Demo only. Enter a display name. No password is collected. Real accounts need a secure server, password hashing and verified email.", adm_note:"Preview only. Real administration needs server-side login, role checks and an audit trail. With the admin token entered, links are saved to the server. Without it, they stay in this browser only.", f_title:"Title", f_artist:"Artist", f_album:"Album (optional)", f_cat:"Category", f_kind:"Type", k_track:"Song", k_video:"Music video", k_album:"Album (Spotify)", k_pl:"Playlist (Spotify or YouTube)", f_url:"Approved link (Spotify, YouTube, or an authorized .mp3 / .m4a / .ogg / .wav file)", rights:"I confirm this artist or rights holder has authorized this content to be streamed on this site.", add_link:"Add approved link", current:"Current links", remove:"Remove", open_off:"Open on official site", foot:"Music is played through official Spotify and YouTube embeds or from audio files whose owners have authorized streaming. Only links approved by an administrator appear on this site. Artwork shown is generated, not official cover art.", ok_add:"Approved link added.", ok_rm:"Link removed.", ok_sign:"Signed in as", ok_out:"Signed out.", need_rights:"Please confirm you have authorization.", bad_url:"This link is not a supported Spotify, YouTube or authorized audio link.", bad_kind:"That type does not match the link.", need_title:"Please fill in the title and artist.", need_cat:"Choose a category.", min2:"Use at least two characters.", no_audio:"Audio could not start. Check the file link and permissions.", fav_on:"Saved to favorites.", fav_off:"Removed from favorites.", on_spotify:"Spotify", on_yt:"YouTube", on_audio:"Audio" },
  am: { n_cat:"ምድቦች", n_lib:"ቤተ-መጽሐፍት", n_art:"አርቲስቶች", n_alb:"አልበሞች", n_pl:"የአጫዋች ዝርዝሮች", n_vid:"ቪዲዮዎች", n_fav:"ተወዳጆች", search:"ፈልግ", signin:"ይግቡ", signout:"ይውጡ", admin:"አስተዳዳሪ", hero_p:"የኢትዮጵያ፣ የሀበሻ፣ የአፍሪካ እና የዓለም አቀፍ ሙዚቃ በኦፊሴላዊ የSpotify እና YouTube ማጫወቻዎች፣ እንዲሁም ፈቃድ ባላቸው የኦዲዮ ፋይሎች።", browse:"ሙዚቃ ያስሱ", by_cat:"በምድብ", cats_h:"ምድቦች", lib_h:"የሙዚቃ ቤተ-መጽሐፍት", art_h:"አርቲስቶች", alb_h:"አልበሞች", pl_h:"የአጫዋች ዝርዝሮች", vid_h:"የሙዚቃ ቪዲዮዎች", fav_h:"ተወዳጆችዎ", all:"ሁሉም", none:"እስካሁን የጸደቀ ሙዚቃ የለም።", fav_none:"ለማስቀመጥ በትራክ ላይ ♥ ይጫኑ።", mini_idle:"ፈቃድ ያለው የኦዲዮ ትራክ ይምረጡ", vol:"ድምጽ", name:"የማሳያ ስም", continue:"ቀጥል", demo_note:"ለሙከራ ብቻ። የማሳያ ስም ያስገቡ። የይለፍ ቃል አይሰበሰብም።", adm_note:"ለቅድመ-እይታ ብቻ። እውነተኛ አስተዳደር በአገልጋይ መግቢያ እና ሚና ቁጥጥር ያስፈልገዋል። ከታች ያሉት አገናኞች በዚህ አሳሽ ብቻ ይቀመጣሉ።", f_title:"ርዕስ", f_artist:"አርቲስት", f_album:"አልበም (ከተፈለገ)", f_cat:"ምድብ", f_kind:"ዓይነት", k_track:"ዘፈን", k_video:"የሙዚቃ ቪዲዮ", k_album:"አልበም (Spotify)", k_pl:"የአጫዋች ዝርዝር (Spotify)", f_url:"የጸደቀ አገናኝ (Spotify፣ YouTube ወይም ፈቃድ ያለው .mp3 / .m4a / .ogg / .wav ፋይል)", rights:"ይህ ይዘት በዚህ ድረ-ገጽ ላይ እንዲለቀቅ ባለመብቱ ፈቃድ እንደሰጠ አረጋግጣለሁ።", add_link:"የጸደቀ አገናኝ ጨምር", current:"አሁን ያሉ አገናኞች", remove:"ሰርዝ", open_off:"በኦፊሴላዊ ድረ-ገጽ ክፈት", foot:"ሙዚቃ በኦፊሴላዊ የSpotify እና YouTube ማካተቻዎች ወይም ባለቤቶቹ ፈቃድ በሰጡባቸው የኦዲዮ ፋይሎች ይጫወታል።", ok_add:"የጸደቀ አገናኝ ተጨምሯል።", ok_rm:"አገናኙ ተወግዷል።", ok_sign:"በመግባት ላይ፦", ok_out:"ወጥተዋል።", need_rights:"እባክዎ ፈቃድ እንዳለዎት ያረጋግጡ።", bad_url:"ይህ አገናኝ የሚደገፍ Spotify፣ YouTube ወይም ፈቃድ ያለው የኦዲዮ አገናኝ አይደለም።", bad_kind:"ይህ ዓይነት ከአገናኙ ጋር አይዛመድም።", need_title:"እባክዎ ርዕሱንና አርቲስቱን ይሙሉ።", need_cat:"ምድብ ይምረጡ።", min2:"ቢያንስ ሁለት ፊደላት ይጠቀሙ።", no_audio:"ኦዲዮው መጀመር አልቻለም። የፋይሉን አገናኝ እና ፈቃድ ያረጋግጡ።", fav_on:"ወደ ተወዳጆች ተቀምጧል።", fav_off:"ከተወዳጆች ተወግዷል።", on_spotify:"Spotify", on_yt:"YouTube", on_audio:"ኦዲዮ" }
};
const L = () => T[lang];
let lang = store();
function store(){ try { return localStorage.getItem("hm2_lang") || "en"; } catch { return "en"; } }
function save(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
function load(k, d){ try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch { return d; } }

/* ===== DATA: only administrator-approved links. Starts empty; nothing is pre-filled. ===== */
let catalog = load("hm2_catalog", []);
let fav = new Set(load("hm2_fav", []));
let user = load("hm2_user", null);
let libCat = "all", libQ = "", curId = null;

/* ===== HELPERS ===== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmt = s => isFinite(s) && s >= 0 ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}` : "0:00";
const catOf = k => CATS.find(c => c.k === k) || CATS[0];
const catName = k => lang === "am" ? catOf(k).am : catOf(k).en;
const hue = h => `--h1:${h[0]};--h2:${h[1]}`;
const cover = (it, cls = "") => `<div class="art ${cls}" style="${hue(catOf(it.cat).h)}" aria-hidden="true">${it.thumb ? `<img src="${esc(it.thumb)}" alt="" loading="lazy" onerror="this.remove()" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">` : esc((it.title || "?")[0])}</div>`;
const PLAY = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>`;
const HEART = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z"/></svg>`;
const srcTag = it => `<span class="tag ${it.type === "spotify" ? "sp" : it.type === "youtube" ? "yt" : "au"}">${it.type === "spotify" ? L().on_spotify : it.type === "youtube" ? L().on_yt : L().on_audio}</span>`;
const byId = id => catalog.find(x => x.id === id);

/* ===== LINK VALIDATION: official embed formats only ===== */
const SP_RE = /^\/(track|album|playlist|episode|artist)\/([A-Za-z0-9]{22})$/;
const YT_RE = /^[A-Za-z0-9_-]{11}$/;
const AU_RE = /\.(mp3|m4a|ogg|wav)$/i;
function parseLink(raw) {
  let u; try { u = new URL(raw.trim()); } catch { return null; }
  if (u.protocol !== "https:") return null;
  const host = u.hostname.replace(/^www\./, "");
  if (host === "open.spotify.com") {
    const m = u.pathname.match(SP_RE); if (!m) return null;
    return { type: "spotify", sk: m[1], src: `https://open.spotify.com/embed/${m[1]}/${m[2]}`, open: `https://open.spotify.com/${m[1]}/${m[2]}` };
  }
  if (host === "youtube.com" || host === "m.youtube.com" || host === "youtu.be") {
    const list = u.searchParams.get("list");
    if (list && /^[A-Za-z0-9_-]{13,64}$/.test(list) && !u.searchParams.get("v") && host !== "youtu.be")
      return { type: "youtube", sk: "playlist", src: `https://www.youtube.com/embed/videoseries?list=${list}`, open: `https://www.youtube.com/playlist?list=${list}` };
    let id = null;
    if (host === "youtu.be") id = u.pathname.slice(1);
    else if (u.pathname === "/watch") id = u.searchParams.get("v");
    else if (u.pathname.startsWith("/embed/")) id = u.pathname.split("/")[2];
    if (!id || !YT_RE.test(id)) return null;
    return { type: "youtube", src: `https://www.youtube.com/embed/${id}`, open: `https://www.youtube.com/watch?v=${id}` };
  }
  if (AU_RE.test(u.pathname)) return { type: "audio", src: u.href, open: u.href };
  return null;
}

/* ===== RENDER ===== */
function render() {
  document.documentElement.lang = lang === "am" ? "am" : "en";
  $$("[data-i]").forEach(el => { const v = L()[el.dataset.i]; if (v !== undefined) el.innerHTML = v; });
  $("#langBtn").textContent = lang === "am" ? "EN" : "አማ";
  $("#langBtn").setAttribute("lang", lang === "am" ? "en" : "am");
  $("#q").placeholder = lang === "am" ? "ፈልግ" : "Search";
  $("#authBtn").textContent = user ? user.name : L().signin;
  $("#aCat").innerHTML = CATS.map(c => `<option value="${c.k}">${esc(catName(c.k))}</option>`).join("");
  const counts = k => k === "all" ? catalog.length : k === "trend" ? catalog.filter(x => x.trend).length : catalog.filter(x => x.cat === k).length;
  $("#catGrid").innerHTML = CATS.map(c => `<button class="cat" style="${hue(c.h)}" data-cat="${c.k}" type="button"><b>${esc(catName(c.k))}</b><small>${counts(c.k)}</small></button>`).join("");
  $("#libChips").innerHTML = [["all", L().all], ...CATS.map(c => [c.k, catName(c.k)])].map(([k, n]) => `<button class="chip" data-lib="${k}" aria-pressed="${libCat === k}" type="button">${esc(n)}</button>`).join("");
  renderLibrary();
  const artists = [...new Set(catalog.map(x => x.artist))];
  $("#artRail").innerHTML = artists.map(a => { const first = catalog.find(x => x.artist === a); return `<article class="card person"><button class="open" data-artist="${esc(a)}" aria-label="${esc(a)}">${cover(first)}<b>${esc(a)}</b><span>${catalog.filter(x => x.artist === a).length}</span></button></article>`; }).join("") || `<p class="empty">${L().none}</p>`;
  const albums = catalog.filter(x => x.type === "spotify" && x.sk === "album");
  $("#albRail").innerHTML = albums.map(x => card(x)).join("") || `<p class="empty">${L().none}</p>`;
  const pls = catalog.filter(x => x.sk === "playlist");
  $("#plRail").innerHTML = pls.map(x => card(x)).join("") || `<p class="empty">${L().none}</p>`;
  const vids = catalog.filter(x => x.type === "youtube" && x.sk !== "playlist");
  $("#vidRail").innerHTML = vids.map(x => card(x, true)).join("") || `<p class="empty">${L().none}</p>`;
  $("#favRows").innerHTML = [...fav].map(byId).filter(Boolean).map(x => rowHtml(x)).join("") || `<p class="empty">${L().fav_none}</p>`;
  renderNow();
}
function card(it, wide = false) {
  return `<article class="card">${wide ? `<div class="art" style="${hue(catOf(it.cat).h)};aspect-ratio:16/9" aria-hidden="true">${esc(it.title[0])}</div>` : cover(it)}
    <button class="open" data-play="${it.id}" aria-label="${esc(it.title)}"><b>${esc(it.title)}</b><span>${esc(it.artist)}</span></button>
    <span class="disc" style="pointer-events:none" aria-hidden="true">${PLAY}</span></article>`;
}
function rowHtml(it) {
  const on = fav.has(it.id), now = curId === it.id ? " now" : "";
  return `<div class="row${now}">
    ${cover(it)}
    <div class="meta"><b>${esc(it.title)}</b><span>${esc(it.artist)}${it.album ? " · " + esc(it.album) : ""}</span></div>
    <div style="display:flex;align-items:center;gap:.4rem">${srcTag(it)}<button class="rplay" data-play="${it.id}" aria-label="Play ${esc(it.title)}" type="button" style="width:36px;height:36px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.07)">${PLAY}</button></div>
    <button class="icon ${on ? "on" : ""}" data-fav="${it.id}" aria-label="${on ? "Remove from favorites" : "Add to favorites"}" aria-pressed="${on}" type="button">${HEART}</button>
  </div>`;
}
function renderLibrary() {
  const q = libQ.trim().toLowerCase();
  const list = catalog.filter(x => (libCat === "all" || (libCat === "trend" ? x.trend : x.cat === libCat)) &&
    (!q || (x.title + " " + x.artist + " " + (x.album || "")).toLowerCase().includes(q)));
  $("#libRows").innerHTML = list.map(rowHtml).join("") || `<p class="empty">${L().none}</p>`;
}
function renderNow() {
  $$(".row").forEach(r => r.classList.toggle("now", !!curId && !!r.querySelector(`[data-play="${curId}"]`)));
}

/* ===== FAVORITES ===== */
function toggleFav(id) {
  fav.has(id) ? fav.delete(id) : fav.add(id);
  save("hm2_fav", [...fav]);
  toast(fav.has(id) ? L().fav_on : L().fav_off);
  render();
}

/* ===== PLAYBACK: official embeds open in their own player; authorized audio uses the mini-player ===== */
function openEmbed(it) {
  const isSp = it.type === "spotify";
  const cls = isSp ? `embed sp ${it.sk === "track" || it.sk === "episode" ? "track" : ""}` : "embed yt";
  const h = isSp ? (it.sk === "track" || it.sk === "episode" ? 152 : 352) : 0;
  $("#edT").textContent = it.title;
  $("#edSub").textContent = `${it.artist}${it.album ? " · " + it.album : ""}`;
  $("#edFrame").innerHTML = `<div class="${cls}">${isSp
    ? `<iframe src="${esc(it.src)}" title="${esc(it.title)} on Spotify" width="100%" height="${h}" loading="lazy" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" style="border:0"></iframe>`
    : `<iframe src="${esc(it.src)}" title="${esc(it.title)} on YouTube" loading="lazy" allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`}</div>`;
  $("#edOpen").innerHTML = `<a href="${esc(it.open)}" target="_blank" rel="noopener" style="color:var(--gold2);border-bottom:1px solid var(--gold)">${L().open_off} →</a>`;
  $("#embDlg").showModal();
}
$("#edX").addEventListener("click", () => $("#embDlg").close());
$("#embDlg").addEventListener("close", () => { $("#edFrame").innerHTML = ""; });
$("#embDlg").addEventListener("click", e => { if (e.target.id === "embDlg") e.target.close(); });

const au = $("#au");
const audioQueue = () => catalog.filter(x => x.type === "audio");
function playAudio(id) {
  const it = byId(id); if (!it) return;
  curId = id;
  au.src = it.src;
  $("#mTitle").textContent = it.title;
  $("#mArtist").textContent = `${it.artist}${it.album ? " · " + it.album : ""}`;
  $("#mArt").outerHTML = `<div class="art" id="mArt" style="${hue(catOf(it.cat).h)}" aria-hidden="true">${esc(it.title[0])}</div>`;
  setMiniEnabled(true);
  au.play().catch(() => toast(L().no_audio));
  render();
}
function setMiniEnabled(on) {
  $$("#mini button, #mSeek").forEach(b => b.disabled = !on);
}
function neighbour(dir) {
  const q = audioQueue(); if (!q.length) return;
  const i = q.findIndex(x => x.id === curId);
  const n = q[(i + dir + q.length) % q.length];
  playAudio(n.id);
}
au.addEventListener("play", () => { $("#mIco").innerHTML = `<path d="M6 5h4v14H6zM14 5h4v14h-4z"/>`; $("#mPlay").setAttribute("aria-label", "Pause"); });
au.addEventListener("pause", () => { $("#mIco").innerHTML = `<path d="M8 5v14l11-7z"/>`; $("#mPlay").setAttribute("aria-label", "Play"); });
au.addEventListener("ended", () => neighbour(1));
au.addEventListener("loadedmetadata", () => { $("#tEnd").textContent = fmt(au.duration); $("#mSeek").max = 100; });
au.addEventListener("timeupdate", () => {
  $("#tNow").textContent = fmt(au.currentTime);
  if (isFinite(au.duration) && au.duration > 0) $("#mSeek").value = (au.currentTime / au.duration) * 100;
});
$("#mPlay").addEventListener("click", () => au.paused ? au.play().catch(() => toast(L().no_audio)) : au.pause());
$("#mPrev").addEventListener("click", () => neighbour(-1));
$("#mNext").addEventListener("click", () => neighbour(1));
$("#mSeek").addEventListener("input", e => { if (isFinite(au.duration)) au.currentTime = (e.target.value / 100) * au.duration; });
$("#mVol").addEventListener("input", e => { au.volume = +e.target.value; });
au.volume = 0.8;

function play(id) {
  const it = byId(id); if (!it) return;
  if (it.type === "audio") return playAudio(id);
  curId = id; renderNow();
  openEmbed(it);
}

/* ===== ARTIST DIALOG ===== */
function openArtist(name) {
  const items = catalog.filter(x => x.artist === name);
  $("#adT").textContent = name;
  $("#adSub").textContent = `${items.length} approved item(s)`;
  $("#adRows").innerHTML = items.map(rowHtml).join("") || `<p class="empty">${L().none}</p>`;
  $("#artDlg").showModal();
}
$("#adX").addEventListener("click", () => $("#artDlg").close());
$("#artDlg").addEventListener("click", e => { if (e.target.id === "artDlg") e.target.close(); });

/* ===== DEMO SIGN-IN (display name only) ===== */
$("#authBtn").addEventListener("click", () => {
  $("#sgName").value = user ? user.name : "";
  $("#signOut").style.display = user ? "inline-flex" : "none";
  $("#signDlg").showModal();
});
$("#sgX").addEventListener("click", () => $("#signDlg").close());
$("#signDlg").addEventListener("click", e => { if (e.target.id === "signDlg") e.target.close(); });
$("#signForm").addEventListener("submit", e => {
  e.preventDefault();
  const n = $("#sgName").value.trim().slice(0, 40);
  if (n.length < 2) return toast(L().min2);
  user = { name: n }; save("hm2_user", user);
  $("#signDlg").close(); toast(`${L().ok_sign} ${n}`); render();
});
$("#signOut").addEventListener("click", () => { user = null; save("hm2_user", null); $("#signDlg").close(); toast(L().ok_out); render(); });

/* ===== ADMIN: approve links (validated; saved in this browser only) ===== */
function renderAdmin() {
  $("#admList").innerHTML = catalog.map(x => `<li><span><b>${esc(x.title)}</b> · ${esc(x.artist)} <span class="muted">${srcTag(x)}</span></span><button class="btn btn-line" data-rm="${x.id}" style="padding:.35rem .8rem;font-size:.8rem" type="button">${L().remove}</button></li>`).join("") || `<li class="muted">${L().none}</li>`;
}
$("#adminBtn").addEventListener("click", () => { renderAdmin(); $("#aErr").textContent = ""; $("#admDlg").showModal(); });
$("#amX").addEventListener("click", () => $("#admDlg").close());
$("#admDlg").addEventListener("click", e => { if (e.target.id === "admDlg") e.target.close(); });
$("#admForm").addEventListener("submit", e => {
  e.preventDefault();
  if (window.HM_SERVER && HM_SERVER.adminSubmit(e)) return;
  const err = $("#aErr"); err.textContent = ""; err.style.color = "";
  try {
  const title = $("#aTitle").value.trim(), artist = $("#aArtist").value.trim(), album = $("#aAlbum").value.trim();
  const cat = $("#aCat").value, kind = $("#aKind").value, url = $("#aUrl").value.trim();
  if (title.length < 2 || artist.length < 2) return err.textContent = L().need_title;
  if (!CATS.some(c => c.k === cat)) return err.textContent = L().need_cat;
  if (!$("#aRights").checked) return err.textContent = L().need_rights;
  const p = parseLink(url);
  if (!p) return err.textContent = L().bad_url;
  if (p.type === "spotify" && kind !== p.sk && !(kind === "track" && p.sk === "episode")) return err.textContent = L().bad_kind;
  if (p.type === "youtube" && p.sk === "playlist" && kind !== "playlist") return err.textContent = L().bad_kind;
  if (p.type === "youtube" && !p.sk && kind !== "video" && kind !== "track") return err.textContent = L().bad_kind;
  if (p.type === "spotify" && kind === "video") return err.textContent = L().bad_kind;
  const item = {
    id: "i" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    title, artist, album: album || undefined, cat, type: p.type,
    sk: p.sk || (kind === "video" ? "video" : kind === "track" ? "track" : kind), src: p.src, open: p.open,
    trend: false, added: new Date().toISOString().slice(0, 10)
  };
  if (p.type === "audio") item.sk = "track";
  catalog.unshift(item); save("hm2_catalog", catalog);
  e.target.reset(); $("#aRights").checked = false;
  toast(L().ok_add); renderAdmin(); render();
  err.style.color = "#9be39b"; err.textContent = L().ok_add;
  } catch (ex) { err.style.color = ""; err.textContent = "Could not save: " + ex.message; }
});
$("#admList").addEventListener("click", e => {
  const b = e.target.closest("[data-rm]"); if (!b) return;
  catalog = catalog.filter(x => x.id !== b.dataset.rm);
  if (curId === b.dataset.rm) { au.pause(); au.removeAttribute("src"); au.load(); setMiniEnabled(false); curId = null; }
  save("hm2_catalog", catalog); toast(L().ok_rm); renderAdmin(); render();
});

/* ===== GLOBAL CLICKS ===== */
document.addEventListener("click", e => {
  const t = e.target;
  const p = t.closest("[data-play]"); if (p) return play(p.dataset.play);
  const f = t.closest("[data-fav]"); if (f) return toggleFav(f.dataset.fav);
  const c = t.closest("[data-cat]"); if (c) { libCat = c.dataset.cat; render(); return $("#library").scrollIntoView({ behavior: "smooth" }); }
  const l = t.closest("[data-lib]"); if (l) { libCat = l.dataset.lib; render(); return; }
  const a = t.closest("[data-artist]"); if (a) return openArtist(a.dataset.artist);
});

/* ===== SEARCH, LANGUAGE, MENU ===== */
$("#q").addEventListener("input", e => {
  libQ = e.target.value; renderLibrary();
  if (libQ.trim()) $("#library").scrollIntoView({ behavior: "smooth" });
});
$("#langBtn").addEventListener("click", () => { lang = lang === "en" ? "am" : "en"; try { localStorage.setItem("hm2_lang", lang); } catch {} render(); });
const nav = $("#nav");
$("#menuBtn").addEventListener("click", () => { const o = !nav.classList.contains("open"); nav.classList.toggle("open", o); $("#menuBtn").setAttribute("aria-expanded", String(o)); });
nav.addEventListener("click", e => { if (e.target.tagName === "A") { nav.classList.remove("open"); $("#menuBtn").setAttribute("aria-expanded", "false"); } });

/* Toast */
let tt;
function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(tt); tt = setTimeout(() => t.classList.remove("show"), 2600); }

/* Reveal */
const io = new IntersectionObserver((es, o) => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); o.unobserve(en.target); } }), { threshold: 0.1 });
$$(".rv").forEach(el => io.observe(el));
requestAnimationFrame(() => $$(".hero .rv").forEach(el => el.classList.add("in")));

render();
</script>
<script src="/app.js"></script>
</body>
</html>
