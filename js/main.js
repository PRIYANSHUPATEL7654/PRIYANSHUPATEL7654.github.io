/* =========================================================
   Portfolio interactions
   ========================================================= */
(function () {
  'use strict';
  const D = window.PORTFOLIO;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const root = document.documentElement;
  root.classList.add('js');

  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(pointer: fine)').matches;
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const store = {
    get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  const ICONS = {
    code: '<path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    flask: '<path d="M9 3h6M10 3v6L4.5 18.5A2 2 0 0 0 6.2 21.5h11.6a2 2 0 0 0 1.7-3L14 9V3M7 15h10"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
    db: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    tool: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
    pin: '<path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
    gh: '<path class="fill" d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.4 1.1 2.9.8.1-.6.4-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.3 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2z"/>',
    li: '<path class="fill" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.2c0-1.2 0-2.9-1.8-2.9s-2 1.4-2 2.8V21h-4z"/>',
    ext: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>'
  };
  const icon = (n, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg>`;

  /* ---------- Toast ---------- */
  let toastT;
  function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2200);
  }
  async function copy(text, label) {
    try { await navigator.clipboard.writeText(text); toast(`${label} copied to clipboard`); }
    catch (e) { toast(`Copy failed — ${text}`); }
  }

  /* ---------- Render content ---------- */
  function renderAll() {
    $('#hero-intro').textContent = D.intro;
    $('#hero-github').href = D.github;
    $('#hero-linkedin').href = D.linkedin;
    $('#hero-email').href = 'mailto:' + D.email;
    $('#cv-btn').href = D.resume;

    $('#about-text').innerHTML = D.about.map(p => `<p>${esc(p)}</p>`).join('') +
      `<div><h3 class="mini-title">Languages spoken</h3><div class="lang">${D.languages.map(l => `<span class="chip">${esc(l)}</span>`).join('')}</div></div>`;

    $('#stats').innerHTML = D.stats.map((s, i) =>
      `<li class="stat glass spot reveal" style="--d:${i * 0.08}s"><b data-count="${s.value}" data-dec="${s.decimals}" data-suffix="${esc(s.suffix)}">${s.value.toFixed(s.decimals)}${esc(s.suffix)}</b><span>${esc(s.label)}</span></li>`).join('');

    $('#facts').innerHTML = [
      ['Based in', D.location],
      ['Degree', 'B.Tech, CSE — 2025'],
      ['Focus', 'AI apps, ML, RAG, agents'],
      ['Training', 'Data Science & AI, TOPS']
    ].map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('');

    $('#skills-grid').innerHTML = D.skills.map((s, i) => `
      <article class="skill-card glass spot tilt reveal" style="--d:${(i % 3) * 0.08}s">
        <div class="skill-head"><span class="skill-icon">${icon(s.icon)}</span>
          <h3>${esc(s.group)}<small>${s.items.length} skills</small></h3></div>
        <ul class="chips">${s.items.map(x => `<li class="chip">${esc(x)}</li>`).join('')}</ul>
      </article>`).join('');

    const all = D.skills.flatMap(s => s.items);
    const half = all.map(x => `<span>${esc(x)}</span>`).join('');
    $('#marquee').innerHTML = half + half;

    renderProjects();
    renderTimeline('#edu-list', D.education);
    renderTimeline('#train-list', D.training);

    $('#contact-list').innerHTML = [
      { ic: 'mail', label: 'Email', text: 'Send me an email', href: 'mailto:' + D.email, copy: D.email },
      { ic: 'phone', label: 'Phone', text: 'Call me', href: 'tel:' + D.phone.replace(/\s/g, ''), copy: D.phone },
      { ic: 'pin', label: 'Location', text: D.location },
      { ic: 'li', label: 'LinkedIn', text: 'View LinkedIn profile', href: D.linkedin, ext: true },
      { ic: 'gh', label: 'GitHub', text: 'View GitHub profile', href: D.github, ext: true }
    ].map(c => `<li class="c-row"><span class="c-icon">${icon(c.ic)}</span>
        <div class="c-text"><small>${c.label}</small>${c.href
          ? `<a href="${esc(c.href)}"${c.ext ? ' target="_blank" rel="noopener"' : ''}>${esc(c.text)}${c.ext ? '<span class="sr-only"> (opens in a new tab)</span>' : ''}</a>`
          : `<span>${esc(c.text)}</span>`}</div>
        ${c.copy ? `<button class="copy-btn" type="button" data-copy="${esc(c.copy)}" data-label="${c.label}" aria-label="Copy ${c.label.toLowerCase()}">Copy</button>` : ''}
      </li>`).join('');

    $('#footer-copy').textContent = `© ${new Date().getFullYear()} ${D.fullName}. All rights reserved.`;
  }

  function renderTimeline(sel, items) {
    $(sel).innerHTML = items.map((x, i) => `
      <li class="t-item glass spot reveal" style="--d:${i * 0.08}s">
        <div class="t-top"><span class="t-period">${esc(x.period)}</span><span class="t-type">${esc(x.type)}</span></div>
        <h4>${esc(x.title)}</h4><p>${esc(x.place)}</p><p class="t-detail">${esc(x.detail)}</p>
      </li>`).join('');
  }

  /* ---------- Projects + filters ---------- */
  let filter = 'All';
  function renderProjects() {
    const cats = ['All', ...new Set(D.projects.flatMap(p => p.categories))];
    $('#filters').innerHTML = cats.map(c => {
      const n = c === 'All' ? D.projects.length : D.projects.filter(p => p.categories.includes(c)).length;
      return `<button class="filter-btn" type="button" data-filter="${esc(c)}" aria-pressed="${c === filter}">${esc(c)}<span class="count">${n}</span></button>`;
    }).join('');

    $('#projects-grid').innerHTML = D.projects.map((p, i) => `
      <article class="project glass spot tilt reveal" data-i="${i}" data-cats="${esc(p.categories.join('|'))}" style="--d:${(i % 2) * 0.1}s">
        <div class="project-cover"><canvas data-art="${i}" aria-hidden="true"></canvas>
          <span class="num">project_0${i + 1} /&gt;</span>
          ${p.live ? '<span class="badge"><i></i>Live</span>' : '<span class="badge">Android app</span>'}
        </div>
        <div class="project-body">
          <p class="project-cats">${esc(p.categories.join(' · '))}</p>
          <h3>${esc(p.title)}<small>${esc(p.subtitle)}</small></h3>
          <p>${esc(p.summary)}</p>
          <ul class="chips">${p.stack.slice(0, 6).map(s => `<li class="chip">${esc(s)}</li>`).join('')}${p.stack.length > 6 ? `<li class="chip">+${p.stack.length - 6}</li>` : ''}</ul>
          <div class="project-actions">
            <button class="link-btn" type="button" data-open="${i}" aria-haspopup="dialog">${icon('info')}Details<span class="sr-only"> about ${esc(p.title)}</span></button>
            ${p.live ? `<a class="link-btn" href="${esc(p.live)}" target="_blank" rel="noopener">${icon('ext')}Live demo<span class="sr-only"> of ${esc(p.title)} (opens in a new tab)</span></a>` : ''}
          </div>
        </div>
      </article>`).join('');
    $$('canvas[data-art]').forEach(c => drawArt(c, +c.dataset.art));
  }

  function applyFilter(c) {
    filter = c;
    $$('.filter-btn').forEach(b => b.setAttribute('aria-pressed', b.dataset.filter === c));
    let shown = 0;
    $$('.project').forEach(card => {
      const ok = c === 'All' || card.dataset.cats.split('|').includes(c);
      card.classList.toggle('hide', !ok);
      if (ok) { shown++; card.classList.add('in'); }
    });
    $('#filter-status').textContent = `Showing ${shown} project${shown === 1 ? '' : 's'}${c === 'All' ? '' : ' in ' + c}`;
  }

  /* Generative cover art for each project (no image files needed) */
  function drawArt(cv, i) {
    const r = cv.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
    const w = Math.max(300, r.width || 560), h = Math.max(160, r.height || 190);
    cv.width = w * dpr; cv.height = h * dpr;
    const g = cv.getContext('2d'); g.scale(dpr, dpr);
    // colours come from the active palette, so covers always match the theme
    const cs = getComputedStyle(root), v_ = n => cs.getPropertyValue(n).trim();
    const a1 = v_('--accent'), a2 = v_('--accent-2'), a3 = v_('--accent-3');
    const pal = [[a3, a1, a2], [a3, a2, a1], [a1, a3, a2], [a3, a1, a2]][i % 4];
    const bg = g.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#060606'); bg.addColorStop(.6, pal[0]); bg.addColorStop(1, pal[1]);
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    let seed = i * 9301 + 49297; const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    g.lineWidth = 1;
    if (i === 0) { // knowledge graph
      const pts = Array.from({ length: 34 }, () => [rnd() * w, rnd() * h]);
      pts.forEach((a, x) => pts.forEach((b, y) => { const d = Math.hypot(a[0] - b[0], a[1] - b[1]); if (x < y && d < 110) { g.globalAlpha = Math.max(0, .5 - d / 240); g.strokeStyle = pal[2]; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); g.globalAlpha = 1; } }));
      pts.forEach(p => { g.fillStyle = pal[2]; g.beginPath(); g.arc(p[0], p[1], 2 + rnd() * 2.5, 0, 7); g.fill(); });
    } else if (i === 1) { // chat bubbles / catalog grid
      for (let y = 18; y < h; y += 34) for (let x = 18; x < w; x += 54) { g.fillStyle = `rgba(255,255,255,${.04 + rnd() * .12})`; g.beginPath(); g.roundRect ? g.roundRect(x, y, 40, 22, 7) : g.rect(x, y, 40, 22); g.fill(); }
      g.fillStyle = pal[2]; g.globalAlpha = .85;
      [[w * .55, h * .3, 140], [w * .62, h * .55, 100]].forEach(([x, y, bw]) => { g.beginPath(); g.roundRect ? g.roundRect(x, y, bw, 30, 12) : g.rect(x, y, bw, 30); g.fill(); });
      g.globalAlpha = 1;
    } else if (i === 2) { // yield bars + leaf veins
      for (let k = 0; k < 18; k++) { const bh = 20 + rnd() * h * .6; g.globalAlpha = .3 + rnd() * .45; g.fillStyle = pal[2]; g.fillRect(16 + k * (w / 18), h - bh, w / 18 - 8, bh); g.globalAlpha = 1; }
      g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(w * .62, h * .85); g.quadraticCurveTo(w * .7, h * .2, w * .9, h * .12); g.stroke();
      for (let k = 1; k < 6; k++) { const t = k / 6, x = w * (.62 + .28 * t), y = h * (.85 - .73 * t); g.beginPath(); g.moveTo(x, y); g.lineTo(x - 30, y - 18); g.moveTo(x, y); g.lineTo(x + 18, y + 22); g.stroke(); }
    } else { // inventory boxes / dashboard
      for (let k = 0; k < 7; k++) { g.strokeStyle = `rgba(255,255,255,${.25 + rnd() * .4})`; const x = 20 + k * (w / 7.5), s = 30 + rnd() * 30; g.strokeRect(x, h * .55 - s / 2, s, s); }
      g.strokeStyle = pal[2]; g.lineWidth = 2.5; g.beginPath();
      for (let x = 0; x <= w; x += w / 12) { const y = h * .35 - Math.sin(x / 50) * 18 - x / w * 30; x ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
    }
    const v = g.createLinearGradient(0, 0, 0, h); v.addColorStop(.5, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,.55)');
    g.fillStyle = v; g.fillRect(0, 0, w, h);
  }

  /* ---------- Project modal ---------- */
  const modal = $('#project-modal');
  let lastFocus = null;
  function openProject(i) {
    const p = D.projects[i]; if (!p) return;
    lastFocus = document.activeElement;
    $('#modal-body').innerHTML = `
      <div class="modal-cover"><canvas id="modal-art" aria-hidden="true"></canvas>
        <button class="icon-btn modal-close" type="button" data-close aria-label="Close project details">${icon('close')}</button></div>
      <div class="modal-content">
        <p class="project-cats">project_0${i + 1} /&gt; ${esc(p.categories.join(' · '))}</p>
        <h3 id="modal-title">${esc(p.title)}<small>${esc(p.subtitle)}</small></h3>
        <p class="muted">${esc(p.summary)}</p>
        <h4>// highlights</h4>
        <ul class="modal-points">${p.points.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
        <h4>// tech stack</h4>
        <ul class="chips">${p.stack.map(s => `<li class="chip">${esc(s)}</li>`).join('')}</ul>
        <div class="project-actions">
          ${p.live ? `<a class="btn btn-primary" href="${esc(p.live)}" target="_blank" rel="noopener">Open live demo ${icon('ext')}<span class="sr-only"> (opens in a new tab)</span></a>` : '<p class="muted">Android application — demo available on request.</p>'}
          <button class="btn btn-ghost" type="button" data-close>Close</button>
        </div>
      </div>`;
    modal.showModal();
    drawArt($('#modal-art'), i);
    $('.modal-close', modal).focus();
  }
  modal.addEventListener('click', e => {
    if (e.target === modal || e.target.closest('[data-close]')) modal.close();
  });
  modal.addEventListener('close', () => { if (lastFocus) lastFocus.focus(); });

  /* ---------- Typing effect ---------- */
  function typing() {
    const el = $('#typed'); if (!el) return;
    if (reduceMotion) { el.textContent = D.roles[0]; return; }
    let ri = 0, ci = D.roles[0].length, del = true;
    const tick = () => {
      const w = D.roles[ri % D.roles.length];
      ci += del ? -1 : 1; el.textContent = w.slice(0, Math.max(0, ci));
      let t = del ? 32 : 70;
      if (!del && ci >= w.length) { del = true; t = 1900; }
      else if (del && ci <= 0) { del = false; ri++; t = 350; }
      setTimeout(tick, t);
    };
    setTimeout(tick, 2200);
  }

  /* ---------- Scroll: progress, header, active link, dimming ---------- */
  function onScroll() {
    const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    $('#progress').style.transform = `scaleX(${scrollY / max})`;
    $('#header').classList.toggle('scrolled', scrollY > 20);
    root.style.setProperty('--scroll-dim', Math.min(1, scrollY / innerHeight).toFixed(3));
  }
  const navLinks = $$('.nav-links a');
  const secObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      navLinks.forEach(a => {
        const on = a.getAttribute('href') === '#' + e.target.id;
        a.classList.toggle('active', on);
        on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });

  /* ---------- Reveal + counters ---------- */
  const revObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      $$('[data-count]', e.target).forEach(countUp);
      revObs.unobserve(e.target);
    });
  }, { threshold: 0.12 });
  function countUp(el) {
    const end = +el.dataset.count, dec = +el.dataset.dec, suf = el.dataset.suffix || '';
    if (reduceMotion) return;
    const t0 = performance.now(), dur = 1400;
    const step = now => {
      const k = Math.min(1, (now - t0) / dur), v = end * (1 - Math.pow(1 - k, 3));
      el.textContent = v.toFixed(dec) + suf;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ---------- Pointer effects (spotlight, tilt, magnetic, glow) ---------- */
  function pointerFx() {
    if (!finePointer) return;
    document.body.classList.add('has-pointer');
    const glow = $('.cursor-glow');
    addEventListener('pointermove', e => {
      glow.style.transform = `translate(${e.clientX - 260}px, ${e.clientY - 260}px)`;
      const card = e.target.closest('.spot');
      if (card) {
        const r = card.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
        card.style.setProperty('--mx', x + 'px'); card.style.setProperty('--my', y + 'px');
        if (!reduceMotion && card.classList.contains('tilt'))
          card.style.transform = `perspective(1000px) rotateY(${(x / r.width - .5) * 6}deg) rotateX(${(.5 - y / r.height) * 6}deg) translateY(-4px)`;
      }
      const m = e.target.closest('.magnetic');
      if (m && !reduceMotion) {
        const r = m.getBoundingClientRect();
        m.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .18}px, ${(e.clientY - r.top - r.height / 2) * .3}px)`;
      }
    }, { passive: true });
    addEventListener('pointerout', e => {
      const el = e.target.closest && e.target.closest('.tilt, .magnetic');
      if (el && !el.contains(e.relatedTarget)) el.style.transform = '';
    });
  }

  /* ---------- Theme ---------- */
  function setTheme(t, announce) {
    root.dataset.theme = t; store.set('pp-mode', t);
    const btn = $('#theme-toggle');
    btn.setAttribute('aria-label', t === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    $('meta[name="theme-color"]').content = getComputedStyle(root).getPropertyValue('--bg').trim();
    window.BG.setTheme(t === 'light');
    redrawArt();
    if (announce) toast(`${t === 'dark' ? 'Dark' : 'Light'} theme`);
  }
  function redrawArt() { $$('canvas[data-art]').forEach(c => drawArt(c, +c.dataset.art)); }

  const toggleTheme = () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', true);

  /* ---------- Motion (background video) toggle ---------- */
  function setMotion(play, announce) {
    const b = $('#motion-toggle');
    play ? window.BG.play() : window.BG.pause();
    b.setAttribute('aria-pressed', String(!play));
    const label = play ? 'Pause background animation' : 'Play background animation';
    b.setAttribute('aria-label', label); b.title = label;
    store.set('pp-motion', play ? 'on' : 'off');
    if (announce) toast(play ? 'Background playing' : 'Background paused');
  }
  const toggleMotion = () => setMotion(window.BG.isPaused(), true);

  /* ---------- Mobile menu ---------- */
  function menu(open) {
    $('#nav-links').classList.toggle('open', open);
    const b = $('#menu-btn'); b.setAttribute('aria-expanded', open); b.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  /* ---------- Contact form -> opens visitor's email app ---------- */
  function contactForm() {
    const f = $('#contact-form');
    const show = (id, inputId, msg) => { $('#' + id).textContent = msg; $('#' + inputId).setAttribute('aria-invalid', msg ? 'true' : 'false'); };
    f.addEventListener('submit', e => {
      e.preventDefault();
      const name = f.name.value.trim(), email = f.email.value.trim(), msg = f.message.value.trim(), kind = f.kind.value;
      let bad = null;
      show('e-name', 'f-name', name ? '' : 'Please enter your name.'); if (!name) bad = bad || 'f-name';
      const okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      show('e-email', 'f-email', okEmail ? '' : 'Please enter a valid email address.'); if (!okEmail) bad = bad || 'f-email';
      show('e-msg', 'f-msg', msg.length >= 10 ? '' : 'Please write at least 10 characters.'); if (msg.length < 10) bad = bad || 'f-msg';
      if (bad) { $('#' + bad).focus(); $('#form-note').textContent = 'Please fix the highlighted fields.'; return; }
      const subject = `${kind} — from ${name}`;
      const body = `${msg}\n\n— ${name}\n${email}`;
      location.href = `mailto:${D.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      $('#form-note').textContent = 'Opening your email app with the message ready to send…';
    });
    ['f-name', 'f-email', 'f-msg'].forEach(id => $('#' + id).setAttribute('aria-describedby', 'e-' + id.split('-')[1]));
  }

  /* ---------- Command palette ---------- */
  const cmd = $('#cmd');
  let cmdSel = 0, cmdItems = [];
  function commands() {
    const go = id => () => $('#' + id).scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
    return [
      ['Go to Home', 'section', go('home')], ['Go to About', 'section', go('about')], ['Go to Skills', 'section', go('skills')],
      ['Go to Projects', 'section', go('projects')], ['Go to Journey', 'section', go('journey')], ['Go to Contact', 'section', go('contact')],
      ...D.projects.map((p, i) => [`Open project: ${p.title}`, 'project', () => openProject(i)]),
      ['Download resume (PDF)', 'action', () => { const a = document.createElement('a'); a.href = D.resume; a.download = ''; a.click(); }],
      ['Copy email address', 'action', () => copy(D.email, 'Email')],
      ['Toggle light / dark theme', 'action', toggleTheme],
      ['Pause / play background', 'action', toggleMotion],
      ['Ask the portfolio assistant', 'action', () => chat(true)],
      ['Open GitHub profile', 'link', () => open(D.github, '_blank', 'noopener')],
      ['Open LinkedIn profile', 'link', () => open(D.linkedin, '_blank', 'noopener')]
    ];
  }
  function drawCmd() {
    const q = $('#cmd-input').value.toLowerCase().trim();
    cmdItems = commands().filter(c => c[0].toLowerCase().includes(q));
    cmdSel = Math.min(cmdSel, Math.max(0, cmdItems.length - 1));
    $('#cmd-list').innerHTML = cmdItems.length
      ? cmdItems.map((c, i) => `<li role="option" id="cmd-${i}" data-i="${i}" aria-selected="${i === cmdSel}">${esc(c[0])}<small>${c[1]}</small></li>`).join('')
      : '<li class="cmd-empty" role="presentation">No matching commands</li>';
    $('#cmd-input').setAttribute('aria-activedescendant', cmdItems.length ? 'cmd-' + cmdSel : '');
    const sel = $('#cmd-' + cmdSel); if (sel) sel.scrollIntoView({ block: 'nearest' });
  }
  function runCmd(i) { const c = cmdItems[i]; if (!c) return; cmd.close(); c[2](); }
  function openCmd() {
    if (cmd.open) return;
    if (modal.open) modal.close();
    $('#cmd-input').value = ''; cmdSel = 0; drawCmd(); cmd.showModal(); $('#cmd-input').focus();
  }
  $('#cmd-input').addEventListener('input', () => { cmdSel = 0; drawCmd(); });
  $('#cmd-input').addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); cmdSel = (cmdSel + 1) % Math.max(1, cmdItems.length); drawCmd(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); cmdSel = (cmdSel - 1 + cmdItems.length) % Math.max(1, cmdItems.length); drawCmd(); }
    else if (e.key === 'Enter') { e.preventDefault(); runCmd(cmdSel); }
  });
  $('#cmd-list').addEventListener('click', e => { const li = e.target.closest('li[data-i]'); if (li) runCmd(+li.dataset.i); });
  cmd.addEventListener('click', e => { if (e.target === cmd) cmd.close(); });

  /* ---------- Chat assistant (answers from portfolio data, runs in the browser) ---------- */
  const STOP = new Set('a an the is are was am do does did you your he his she her i me my of in on at to for with and or what which who how can tell about please any have has know it this that does priyanshu patel his him use used uses using'.split(' '));
  const words = t => (String(t).toLowerCase().match(/[a-z0-9+#.]+/g) || []).map(w => w.replace(/\.$/, ''));
  const INTENTS = [
    ['hello', /^\s*(hi+|hello|hey|namaste|kem cho)\b/i],
    ['contact', /contact|e-?mail|phone|mobile|number|reach|call|linkedin|github|connect/i],
    ['hire', /hire|available|availability|open to|job|opportunit|role|position/i],
    ['education', /education|degree|college|university|cgpa|gpa|school|study|studied|graduat/i],
    ['training', /training|course|certif|tops|aws/i],
    ['location', /where.*(live|based|from)|location|city/i],
    ['language', /languages? (do|does|spoken)|speak/i],
    ['resume', /resume|cv\b/i],
    ['projects', /^(show |list )?(all )?(your |his )?projects\??$|what (have|has) .*built|portfolio/i],
    ['skills', /^(what are )?(your |his )?(skills|tech stack|stack)\??$/i],
    ['about', /who (are|is)|about (you|him|yourself)|introduce|summary/i]
  ];
  function chunks() {
    return [
      ...D.projects.map(p => ({ key: `${p.title} ${p.subtitle} ${p.categories.join(' ')} ${p.stack.join(' ')}`, body: `${p.summary} ${p.points.join(' ')}`,
        text: `${p.title} — ${p.subtitle}\n${p.summary}\nStack: ${p.stack.join(', ')}${p.live ? `\n[Live demo](${p.live})` : ''}` })),
      ...D.skills.map(s => ({ key: `${s.group} ${s.items.join(' ')}`, body: '', text: `${s.group}: ${s.items.join(', ')}` })),
      ...[...D.education, ...D.training].map(x => ({ key: `${x.title} ${x.place}`, body: x.detail, text: `${x.title} — ${x.place} (${x.period}) ${x.detail}` }))
    ];
  }
  function retrieve(q) {
    const docs = chunks().map(c => ({ c, k: new Set(words(c.key)), b: new Set(words(c.body)) }));
    const terms = [...new Set(words(q))].filter(w => !STOP.has(w) && w.length > 1);
    return docs.map(d => ({
      c: d.c, n: terms.reduce((n, w) => {
        const df = docs.filter(x => x.k.has(w) || x.b.has(w)).length;
        return n + (df ? Math.log(1 + docs.length / df) * (d.k.has(w) ? 2 : d.b.has(w) ? 1 : 0) : 0);
      }, 0)
    })).filter(x => x.n > 1).sort((a, b) => b.n - a.n).slice(0, 3).map(x => x.c.text);
  }
  function answer(q) {
    const intent = (INTENTS.find(([, r]) => r.test(q)) || [])[0];
    const list = a => a.map(x => `• ${x.title} — ${x.place} (${x.period})${x.detail ? ', ' + x.detail : ''}`).join('\n');
    switch (intent) {
      case 'hello': return `Hello! I can tell you about Priyanshu's projects, skills, education or how to get in touch. What would you like to know?`;
      case 'contact': return `You can reach Priyanshu here:\n• [Email](mailto:${D.email})\n• [Phone](tel:${D.phone.replace(/\s/g, '')})\n• [LinkedIn](${D.linkedin})\n• [GitHub](${D.github})\n\nOr use the contact form at the bottom of the page.`;
      case 'hire': return `Yes — Priyanshu is open to opportunities as an AI-enabled software developer / AI-ML role, based in ${D.location}. [Send an email](mailto:${D.email}) to get in touch.`;
      case 'education': return list(D.education);
      case 'training': return list(D.training);
      case 'location': return `Priyanshu is based in ${D.location}.`;
      case 'language': return `Languages spoken: ${D.languages.join(', ')}.`;
      case 'resume': return `Here it is: [Download resume](${D.resume})`;
      case 'projects': return D.projects.map(p => `• ${p.title} — ${p.subtitle}`).join('\n') + '\n\nAsk about any of them for details.';
      case 'skills': return D.skills.map(s => `${s.group}: ${s.items.join(', ')}`).join('\n\n');
      case 'about': return D.about.join('\n\n');
    }
    const hits = retrieve(q);
    if (hits.length) return 'Here is what I found:\n\n' + hits.join('\n\n');
    return `I couldn't find that in this portfolio. Try asking about projects, skills, RAG, FastAPI or education — or [send an email](mailto:${D.email}).`;
  }
  function bubble(text, me) {
    const p = document.createElement('p'); p.className = 'msg' + (me ? ' me' : '');
    // [label](link) becomes a labelled link, so raw URLs/addresses are never shown
    const re = /\[([^\]]+)\]\(([^)\s]+)\)/g; let last = 0, m; const s = String(text);
    while ((m = re.exec(s))) {
      p.append(document.createTextNode(s.slice(last, m.index)));
      const href = m[2], ok = /^(https:|mailto:|tel:|assets\/)/.test(href);
      if (ok) {
        const a = document.createElement('a'); a.href = href; a.textContent = m[1];
        if (href.startsWith('https:')) { a.target = '_blank'; a.rel = 'noopener'; }
        if (href.startsWith('assets/')) a.download = '';
        p.append(a);
      } else p.append(document.createTextNode(m[1]));
      last = re.lastIndex;
    }
    p.append(document.createTextNode(s.slice(last)));
    $('#chat-log').append(p); $('#chat-log').scrollTop = 1e9;
  }
  function ask(q) {
    q = q.trim(); if (!q) return;
    bubble(q, true);
    setTimeout(() => bubble(answer(q)), reduceMotion ? 0 : 350);
  }
  function chat(open) {
    const c = $('#chat'), b = $('#chat-open');
    c.hidden = !open; b.setAttribute('aria-expanded', open);
    if (open) {
      if (!$('#chat-log').children.length) {
        bubble(`Hi! I'm Priyanshu's portfolio assistant. Ask me about projects, skills, education or contact details.`);
        $('#chat-chips').innerHTML = ['Projects', 'Skills', 'Which projects use RAG?', 'Education', 'How to contact?']
          .map(s => `<button type="button">${esc(s)}</button>`).join('');
      }
      $('#chat-input').focus();
    } else b.focus();
  }
  $('#chat-open').addEventListener('click', () => chat($('#chat').hidden));
  $('#chat-close').addEventListener('click', () => chat(false));
  $('#chat-form').addEventListener('submit', e => { e.preventDefault(); const i = $('#chat-input'); ask(i.value); i.value = ''; });
  $('#chat-chips').addEventListener('click', e => { if (e.target.tagName === 'BUTTON') ask(e.target.textContent); });

  /* ---------- Global events ---------- */
  document.addEventListener('click', e => {
    const f = e.target.closest('[data-filter]'); if (f) return applyFilter(f.dataset.filter);
    const o = e.target.closest('[data-open]'); if (o) return openProject(+o.dataset.open);
    const c = e.target.closest('[data-copy]'); if (c) return copy(c.dataset.copy, c.dataset.label);
    // whole project card is clickable (except its own links/buttons)
    const card = e.target.closest('.project');
    if (card && !e.target.closest('a, button')) return openProject(+card.dataset.i);
    if (e.target.closest('.nav-links a')) menu(false);
    if (!e.target.closest('#nav-links, #menu-btn') && $('#nav-links').classList.contains('open')) menu(false);
  });
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); cmd.open ? cmd.close() : openCmd(); }
    else if (e.key === '/' && !/INPUT|TEXTAREA/.test(document.activeElement.tagName) && !cmd.open) { e.preventDefault(); openCmd(); }
    else if (e.key === 'Escape') {
      if ($('#nav-links').classList.contains('open')) { menu(false); $('#menu-btn').focus(); }
      else if (!$('#chat').hidden && !modal.open && !cmd.open) chat(false);
    }
  });
  $('#menu-btn').addEventListener('click', () => menu(!$('#nav-links').classList.contains('open')));
  $('#theme-toggle').addEventListener('click', toggleTheme);
  $('#motion-toggle').addEventListener('click', toggleMotion);
  $('#cmd-open').addEventListener('click', openCmd);
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', () => { if (innerWidth > 820) menu(false); });

  /* ---------- Boot ---------- */
  renderAll();
  setTheme(root.dataset.theme || 'light');
  const savedMotion = store.get('pp-motion');
  if (reduceMotion && savedMotion !== 'on') setMotion(false); else if (savedMotion === 'off') setMotion(false); else setMotion(true);
  $$('main section[id]').forEach(s => secObs.observe(s));
  $$('.reveal').forEach(el => revObs.observe(el));
  onScroll(); typing(); pointerFx(); contactForm();

  const hideLoader = () => $('#loader').classList.add('done');
  if (document.readyState === 'complete') setTimeout(hideLoader, 300);
  else addEventListener('load', () => setTimeout(hideLoader, 300));
  setTimeout(hideLoader, 3000); // never block the page
})();
