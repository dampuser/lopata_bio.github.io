/* ============================================================
   script.js — логика био-страницы
   Данные берутся из data.js (объекты BIO и PAGE).
   ============================================================ */
(function(){
  'use strict';

  const $  = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

  /* ---------- Иконки ---------- */
  const ICONS = {
    discord: '<path d="M20.317 4.369a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.291a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>',
    github:  '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
    heart:   '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
    gamepad: '<line x1="6" x2="10" y1="11" y2="11"/><line x1="8" x2="8" y1="9" y2="13"/><line x1="15" x2="15.01" y1="12" y2="12"/><line x1="18" x2="18.01" y1="10" y2="10"/><path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z"/>'
  };
  const icon = (name, cls) =>
    `<svg class="${cls || ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" ` +
    `stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ''}</svg>`;

  /* ---------- Заголовок и мета ---------- */
  function applyMeta(){
    document.title = PAGE.title;
    const setMeta = (sel, val) => { const el = $(sel); if (el && val != null) el.setAttribute('content', val); };
    setMeta('meta[name="description"]', PAGE.description);
    setMeta('meta[name="theme-color"]', PAGE.themeColor);
    setMeta('meta[property="og:title"]', PAGE.title);
    setMeta('meta[property="og:description"]', PAGE.description);
    setMeta('meta[property="og:image"]', PAGE.ogImage);
    setMeta('meta[property="og:url"]', PAGE.ogUrl);
  }

  /* ---------- Данные на страницу ---------- */
  function render(){
    $$('[data-bio]').forEach(el => {
      const key = el.dataset.bio;
      if (BIO[key] != null) el.textContent = BIO[key];
    });

    const avatar = $('#avatar');
    if (avatar && BIO.avatar) avatar.src = BIO.avatar;

    const nick = $('#nickname');
    nick.textContent = BIO.nickname;
    nick.dataset.text = BIO.nickname;

    $('#bio').textContent = BIO.bio;

    $('#chips').innerHTML = (BIO.chips || []).map(c => `<span class="chip">${c}</span>`).join('');

    renderPresence();

    $('#links').innerHTML = (BIO.links || []).map(l => `
      <a class="link ${l.tone === 'neutral' ? 'neutral' : ''}" href="${l.href}"
         ${l.href.indexOf('http') === 0 ? 'target="_blank" rel="noopener"' : ''}>
        ${icon(l.icon)}${l.label}
      </a>`).join('');

    $('#footer').textContent = BIO.footer;

    /* просмотры — счётчик в localStorage (у каждого свой) */
    const base = BIO.views || 0;
    let views = 0;
    try{ views = parseInt(localStorage.getItem('lopata-views') || '0', 10) || 0; }catch(e){}
    views += 1;
    try{ localStorage.setItem('lopata-views', String(views)); }catch(e){}
    $('#views').textContent = base + views;
  }

  /* ---------- Карточка Discord-присутствия ---------- */
  function renderPresence(){
    const s = BIO.status;
    const box = $('#presence');
    if (!s || !box) return;

    box.innerHTML = `
      <div class="p-avatar-wrap">
        <img class="p-avatar" src="${s.avatar}" alt="${s.name}">
        ${s.online ? '<span class="p-online" title="online"></span>' : ''}
      </div>
      <div class="p-main">
        <div class="p-name">${s.name}</div>
        <div class="p-status">${icon('gamepad')}${s.state}</div>
        ${s.detail ? `<div class="p-custom">${s.detail}</div>` : ''}
      </div>
      <button class="like-btn" id="like-btn" type="button" aria-label="Поставить лайк">
        ${icon('heart')}<span id="like-count">${s.likes || 0}</span>
      </button>`;

    const btn = $('#like-btn');
    const countEl = $('#like-count');
    let liked = false;
    let count = s.likes || 0;
    try{
      liked = localStorage.getItem('lopata-liked') === '1';
    }catch(e){}

    const paint = () => {
      btn.classList.toggle('liked', liked);
      countEl.textContent = count;
    };
    paint();

    btn.addEventListener('click', () => {
      liked = !liked;
      count = (s.likes || 0) + (liked ? 1 : 0);
      try{ localStorage.setItem('lopata-liked', liked ? '1' : '0'); }catch(e){}
      paint();
      btn.classList.remove('bump');
      void btn.offsetWidth;
      btn.classList.add('bump');
    });
  }

  /* ---------- Снежинки ---------- */
  function spawnSnow(){
    const box = $('#snow');
    if (!box) return;
    const chars = ['❅', '❆', '✦', '✧', '❉'];
    const n = window.matchMedia('(max-width: 520px)').matches ? 18 : 30;
    for (let i = 0; i < n; i++){
      const el = document.createElement('span');
      el.className = 'snowflake';
      el.textContent = chars[Math.floor(Math.random() * chars.length)];
      el.style.left = (Math.random() * 100) + 'vw';
      el.style.top = (Math.random() * 110) + 'vh';
      el.style.fontSize = (8 + Math.random() * 12) + 'px';
      el.style.animationDuration = (10 + Math.random() * 16) + 's';
      el.style.animationDelay = (-Math.random() * 20) + 's';
      el.style.opacity = (0.2 + Math.random() * 0.4).toFixed(2);
      box.appendChild(el);
    }
  }

  /* ---------- Музыкальный плеер ---------- */
  function initMusic(){
    const cfg = BIO.music;
    if (!cfg || !cfg.tracks || !cfg.tracks.length) return;

    const audio   = $('#p-audio');
    const player  = $('#player');
    const cover   = $('#p-cover');
    const titleEl = $('#p-title');
    const curEl   = $('#p-cur');
    const durEl   = $('#p-dur');
    const seek    = $('#p-seek');
    const playBtn = $('#p-play');
    const nextBtn = $('#p-next');
    const soundBtn = $('#sound-btn');

    let idx = 0;
    let lastVol = cfg.volume != null ? cfg.volume : 0.6;

    const fmt = s => {
      if (!isFinite(s) || s < 0) s = 0;
      const m = Math.floor(s / 60);
      const sec = Math.floor(s % 60);
      return m + ':' + String(sec).padStart(2, '0');
    };

    function load(i, autoplay){
      idx = ((i % cfg.tracks.length) + cfg.tracks.length) % cfg.tracks.length;
      const t = cfg.tracks[idx];
      audio.src = t.src;
      titleEl.textContent = t.title;
      if (cover) cover.src = t.cover || BIO.avatar;
      curEl.textContent = '0:00';
      durEl.textContent = '0:00';
      seek.value = 0;
      seek.style.setProperty('--seek', '0%');
      try{ audio.load(); }catch(e){}
      if (autoplay) play();
    }

    function play(){
      const p = audio.play();
      if (p && p.catch) p.catch(() => {});
    }

    function updatePlayState(){
      const playing = !audio.paused && !audio.ended;
      const muted = audio.muted || audio.volume === 0;
      player.classList.toggle('playing', playing);
      playBtn.setAttribute('aria-label', playing ? 'Пауза' : 'Играть');
      soundBtn.classList.toggle('muted', muted);
      soundBtn.setAttribute('aria-label', muted ? 'Включить звук' : 'Выключить звук');
    }

    audio.volume = Math.min(1, Math.max(0, cfg.volume != null ? cfg.volume : 0.6));

    audio.addEventListener('loadedmetadata', () => {
      durEl.textContent = fmt(audio.duration);
    });
    audio.addEventListener('timeupdate', () => {
      curEl.textContent = fmt(audio.currentTime);
      const pct = audio.duration ? (audio.currentTime / audio.duration) * 100 : 0;
      seek.value = Math.round(pct * 10);
      seek.style.setProperty('--seek', pct + '%');
    });
    audio.addEventListener('play', updatePlayState);
    audio.addEventListener('pause', updatePlayState);
    audio.addEventListener('volumechange', updatePlayState);
    audio.addEventListener('ended', () => {
      if (cfg.tracks.length > 1) load(idx + 1, true);
      else { load(idx, false); }
      updatePlayState();
    });

    playBtn.addEventListener('click', () => {
      if (audio.paused) play(); else audio.pause();
    });
    nextBtn.addEventListener('click', () => load(idx + 1, true));

    seek.addEventListener('input', () => {
      if (!audio.duration) return;
      const pct = seek.value / 10;
      audio.currentTime = (pct / 100) * audio.duration;
      seek.style.setProperty('--seek', pct + '%');
    });

    soundBtn.addEventListener('click', () => {
      if (audio.muted || audio.volume === 0){
        audio.muted = false;
        if (audio.volume === 0) audio.volume = lastVol || 0.6;
        if (audio.paused) play();
      } else {
        lastVol = audio.volume;
        audio.muted = true;
      }
      updatePlayState();
    });

    load(0, false);
    updatePlayState();
  }

  /* ---------- Экран входа ---------- */
  function initGate(){
    const gate = $('#gate');
    if (!gate) return;

    const cfg = BIO.entry || {};
    if (cfg.enabled === false){ gate.remove(); return; }

    const textEl = gate.querySelector('.gate-text');
    const hintEl = gate.querySelector('.gate-hint');
    if (textEl && cfg.text) textEl.textContent = cfg.text;
    if (hintEl && cfg.hint) hintEl.textContent = cfg.hint;

    gate.hidden = false;

    let done = false;
    function enter(){
      if (done) return;
      done = true;

      gate.classList.add('closing');
      setTimeout(() => { gate.hidden = true; }, 600);

      const audio = $('#p-audio');
      if (!audio) return;
      const vol = (BIO.music && BIO.music.volume != null) ? BIO.music.volume : 0.6;
      audio.muted = false;
      if (audio.volume === 0) audio.volume = vol;
      const p = audio.play();
      if (p && p.catch) p.catch(() => {});

      gate.tabIndex = -1;
      try{ gate.blur(); }catch(e){}
    }

    gate.addEventListener('click', enter);
    gate.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar'){
        e.preventDefault();
        enter();
      }
    });

    try{ gate.focus({ preventScroll: true }); }catch(e){}
  }

  /* ---------- Запуск ---------- */
  function boot(){
    applyMeta();
    render();
    initMusic();
    initGate();
    spawnSnow();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
