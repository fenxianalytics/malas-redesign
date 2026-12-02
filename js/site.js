/* Malas × Lando "Fruitful Journey": motion per DESIGN.md */
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  /* ---------- data ---------- */
  const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
  const groups = [
    { id: 'new', label: 'New launch', note: 'Just out of the kitchen', badge: 'New', items: [
      { n: 'Tangy Twins Crush', s: '750 ml PET bottle', p: 200, img: 'crush-tangy' },
      { n: 'The Golden Crush', s: '750 ml PET bottle', p: 200, img: 'crush-golden' } ] },
    { id: 'featured', label: 'Featured', note: 'Our glass-jar jams', badge: 'Featured', items: [
      { n: 'Mixed Fruit Jam', s: '500 g glass jar', p: 160, img: 'jam-mixedfruit' },
      { n: 'Mango Jam', s: '500 g glass jar', p: 150, img: 'jam-mango' },
      { n: 'Strawberry Whole Jam', s: '500 g glass jar', p: 150, img: 'jam-strawberry' },
      { n: 'Mixed Berry Jam', s: '500 g glass jar', p: 175, img: 'jam-mixedberry' } ] },
    { id: 'best', label: 'Best sellers', note: 'What everyone reorders', badge: 'Bestseller', items: [
      { n: 'Orange Syrup', s: '750 ml PET bottle', p: 180, img: 'syrup-orange' },
      { n: 'Blueberry Filling', s: '1 kg bucket', p: 500, img: 'filling-blueberry' },
      { n: 'Kala Khatta Syrup', s: '750 ml PET bottle', p: 180, img: 'syrup-kalakhatta' },
      { n: 'Mocha Sauce', s: '1 L PET bottle', p: 330, img: 'sauce-mocha' } ] },
  ];
  // hall of fame: categories from the malasfruit.com menu; years from the Our Journey timeline where it gives one
  const hall = [
    { n: 'Jams & spreads', tag: '1958', sub: 'Fruit, high-fruit and zero-added-sugar jams', img: 'jam-jamun' },
    { n: 'Syrups', tag: '1965', sub: 'Cordials, fruit and herbal syrups', img: 'syrup-khus' },
    { n: 'Crushes', tag: '1989', sub: "India's first crush category", img: 'crush-mango-whole' },
    { n: 'Squashes', tag: 'Summer', sub: 'Dilute, pour, repeat', img: 'squash-mango' },
    { n: 'Bakery', tag: 'Kitchens', sub: 'Fillings, glaze gels, pastes, sauces', img: 'filling-blueberry' },
    { n: 'Confectionery', tag: 'Sweets', sub: 'Frumelt, Mellojels, Froogle, Fruit Stone', img: 'frumelt-mango' },
    { n: 'Food services', tag: 'Bulk', sub: 'Honey, ketchup and fruit pulp', img: 'pulp-mango' },
    { n: 'Combos & gifts', tag: 'Gifts', sub: 'Festival offers and gift packs', img: 'jam-pineapple' },
  ];
  // campaign banners from malasfruit.com, labelled with their own taglines
  const camps = [
    ['banner02', 'Pluck & Play'], ['banner04', 'Jamm Good!'], ['banner03', 'Stir the Still Life'], ['banner05', 'Fruitilicious Always!'],
    ['banner06', 'Goodness of Fruit'], ['banner07', 'Berry Good!'], ['banner01', 'For your heartmade creations'], ['banner08', 'Life is Beautiful!'],
  ];

  /* ---------- render ---------- */
  const track = $('#track');
  track.innerHTML = groups.map(g => `
    <div class="group-label" data-group-start="${g.id}"><b>${g.label}</b><span>${g.note}</span></div>
    ${g.items.map(it => `
      <article class="card">
        <div class="pic"><span class="badge ${g.id}">${g.badge}</span><img src="img/${it.img}-cut.png" alt="Malas ${it.n}, ${it.s}" loading="lazy" width="600" height="600"></div>
        <h3>${it.n}</h3><p class="size">${it.s}</p>
        <div class="row"><span class="price">${inr.format(it.p)}</span><button class="add" type="button" aria-label="Add ${it.n} to cart">Add to cart</button></div>
      </article>`).join('')}`).join('');
  $('#hallGrid').innerHTML = hall.map(h => `
    <a class="notch" href="#trending">
      <div class="shot"><img src="img/${h.img}-cut.png" alt="" loading="lazy" width="600" height="600"></div>
      <div class="row"><span>${h.n}</span><b>${h.tag}</b></div><p class="sub">${h.sub}</p>
    </a>`).join('');
  const reelHTML = list => [...list, ...list].map(([f, t]) => `
    <figure class="camp"><figcaption class="label">${t}</figcaption><div style="overflow:hidden"><img src="img/web/${f}.jpg" alt="Malas campaign artwork: ${t}" loading="lazy" width="1280" height="720"></div></figure>`).join('');
  $('#reelA').innerHTML = reelHTML(camps.slice(0, 4));
  $('#reelB').innerHTML = reelHTML(camps.slice(4));

  // statement: split into words for word-light
  $$('[data-words]').forEach(el => {
    const walk = n => [...n.childNodes].forEach(c => {
      if (c.nodeType === 3) {
        const frag = document.createDocumentFragment();
        c.textContent.split(/(\s+)/).forEach(t => { if (!t) return; if (/^\s+$/.test(t)) frag.append(t); else { const s = document.createElement('span'); s.className = 'w'; s.textContent = t; frag.append(s); } });
        c.replaceWith(frag);
      } else if (c.nodeType === 1) { if (c.tagName === 'EM') c.classList.add('w'); else walk(c); }
    });
    walk(el);
  });

  /* ---------- preloader: 1945 → today, then lime wipe ---------- */
  const pre = $('#preloader');
  let seen = false; try { seen = sessionStorage.getItem('malas-pre') === '1'; sessionStorage.setItem('malas-pre', '1'); } catch (e) {}
  const start = () => { root.classList.add('loaded'); $('.hero [data-lines]').classList.add('in'); setTimeout(() => root.classList.add('jar-live'), 1900); };
  if (reduce || seen) { root.classList.add('preloaded'); addEventListener('load', start); if (document.readyState === 'complete') start(); }
  else {
    const out = $('#preCount'), years = [1945, 1952, 1958, 1961, 1965, 1970, 1980, 1989, 1995, new Date().getFullYear()];
    let i = 0;
    const tick = setInterval(() => { out.textContent = years[Math.min(++i, years.length - 1)]; if (i >= years.length - 1) { clearInterval(tick); finish(); } }, 110);
    const finish = () => setTimeout(() => { pre.classList.add('out'); setTimeout(() => { pre.classList.add('gone'); start(); setTimeout(() => root.classList.add('preloaded'), 900); }, 550); }, 250);
  }

  /* ---------- smooth scroll ---------- */
  let lenis = null;
  if (!reduce && window.Lenis) { lenis = new Lenis({ lerp: .085 }); const loop = t => { lenis.raf(t); requestAnimationFrame(loop); }; requestAnimationFrame(loop); }
  const goTo = y => lenis ? lenis.scrollTo(y, { duration: 1.4 }) : window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const el = a.getAttribute('href').length > 1 && $(a.getAttribute('href')); if (!el) return;
    e.preventDefault(); closeMenu(); goTo(el.getBoundingClientRect().top + scrollY);
  }));

  /* ---------- line-rise ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .3 });
  $$('[data-lines]').forEach(el => { if (!el.closest('.hero')) io.observe(el); });

  /* ---------- measurements (on resize only) ---------- */
  const sections = $$('main>section[data-ground], footer[data-ground]');
  const pin = $('#trending'), bar = $('#progress'), tabs = $$('.tabs button');
  const note = $('#note'), mqA = $('.mq-a>div'), mqB = $('.mq-b>div'), scribble = $$('.scribble path');
  const bleed = $('#bleed'), bleedFrame = $('.bleed-frame');
  const depthEls = $$('[data-depth]');
  const words = $$('[data-words] .w');
  let M = {};
  const measure = () => {
    const y = scrollY, H = innerHeight;
    M.secs = sections.map(s => { const r = s.getBoundingClientRect(); return { g: s.dataset.ground, top: r.top + y, bottom: r.bottom + y }; });
    M.overflow = Math.max(0, track.scrollWidth - innerWidth + 40);
    pin.style.height = `${H + M.overflow * 1.1}px`;
    const pl = parseFloat(getComputedStyle(track).paddingLeft);
    M.gx = Object.fromEntries(groups.map(g => [g.id, $(`[data-group-start="${g.id}"]`, track).offsetLeft - pl]));
    M.pinTop = pin.getBoundingClientRect().top + y; M.pinSpan = pin.offsetHeight - H;
    const nr = note.getBoundingClientRect(); M.note = { top: nr.top + y, h: nr.height };
    const br = bleed.getBoundingClientRect(); M.bleed = { top: br.top + y, h: bleed.offsetHeight };
    M.depth = depthEls.map(el => { el.style.transform = ''; const r = el.getBoundingClientRect(); return { el, c: r.top + y + r.height / 2, k: innerWidth < 820 ? 0 : parseFloat(el.dataset.depth) - 1 }; });
    M.words = words.map(w => { const r = w.getBoundingClientRect(); return r.top + y + r.height / 2; });
    M.mqW = mqA.scrollWidth / 2;
  };

  /* ---------- the scroll frame ---------- */
  const nav = $('#nav'); let lastY = 0, ground = '';
  const frame = () => {
    const y = scrollY, H = innerHeight, mid = y + H * .5;
    // ground-morph
    const cur = M.secs.find(s => mid >= s.top && mid < s.bottom) || M.secs[0];
    if (cur && cur.g !== ground) { ground = cur.g; root.dataset.g = ground; }
    // nav
    nav.classList.toggle('solid', y > H * .8);
    const inPin = y >= M.pinTop && y <= M.pinTop + M.pinSpan;
    nav.classList.toggle('hide', y > lastY + 2 && y > H && !inPin);
    if (y < lastY - 2) nav.classList.remove('hide');
    lastY = y;
    if (reduce) return;
    // marquee drifts with scroll, opposite ways; scribble draws across the section
    const np = clamp((y + H - M.note.top) / (M.note.h + H));
    mqA.style.transform = `translate3d(${-np * M.mqW}px,0,0)`;
    mqB.style.transform = `translate3d(${(np - 1) * M.mqW}px,0,0)`;
    const draw = clamp((y + H * .75 - M.note.top) / (M.note.h * .7));
    scribble.forEach((p, i) => p.style.strokeDashoffset = 1 - clamp(draw * 1.6 - i * .2));
    // word-light
    words.forEach((w, i) => w.classList.toggle('lit', M.words[i] < y + H * .62));
    // depth-scroll
    M.depth.forEach(d => { d.el.style.transform = `translate3d(0,${(mid - d.c) * -d.k}px,0)`; });
    // clip-grow
    const bp = clamp((y - M.bleed.top + H * .6) / (M.bleed.h - H * .2));
    bleedFrame.style.setProperty('--ci', `${(1 - bp) * 12}%`);
    bleedFrame.style.setProperty('--cr', `${(1 - bp) * 24}px`);
    bleedFrame.style.setProperty('--cs', 1.15 - bp * .15);
    // pinned rail
    const p = M.pinSpan > 0 ? clamp((y - M.pinTop) / M.pinSpan) : 0;
    track.style.transform = `translate3d(${-p * M.overflow}px,0,0)`;
    bar.style.transform = `scaleX(${p})`;
    const x = p * M.overflow + innerWidth * .35;
    let active = groups[0].id; groups.forEach(g => { if (M.gx[g.id] <= x) active = g.id; });
    tabs.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.group === active)));
  };
  tabs.forEach(b => b.addEventListener('click', () => goTo(M.pinTop + (M.overflow ? clamp(M.gx[b.dataset.group] / M.overflow) : 0) * M.pinSpan + 2)));

  const refresh = () => { measure(); frame(); };
  if (lenis) lenis.on('scroll', frame); else addEventListener('scroll', frame, { passive: true });
  addEventListener('resize', refresh);
  addEventListener('load', refresh);
  document.fonts && document.fonts.ready.then(refresh);
  refresh();

  /* ---------- jar follows the cursor ---------- */
  const jar = $('#jar'); let mx = 0, my = 0, jx = 0, jy = 0;
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { mx = e.clientX / innerWidth * 2 - 1; my = e.clientY / innerHeight * 2 - 1; } }, { passive: true });
  const tilt = now => {
    if (root.classList.contains('jar-live') && !reduce && scrollY < innerHeight) {
      jx += (mx - jx) * .08; jy += (my - jy) * .08;
      jar.style.transform = `translate3d(${jx * 18}px,${jy * 12 + Math.sin(now / 900) * 6}px,0) rotateY(${jx * 16}deg) rotateX(${-jy * 10}deg) rotateZ(${jx * -3}deg)`;
    }
    requestAnimationFrame(tilt);
  };
  requestAnimationFrame(tilt);

  /* ---------- hero video ---------- */
  const hv = $('#heroVideo'), vt = $('#vidToggle'); let userPaused = false;
  const setVid = play => { play ? hv.play().catch(() => {}) : hv.pause(); vt.setAttribute('aria-pressed', String(!play)); vt.setAttribute('aria-label', play ? 'Pause background video' : 'Play background video'); vt.firstElementChild.className = play ? 'i-pause-fill' : 'i-play-fill'; };
  if (reduce) { userPaused = true; setVid(false); }
  vt.addEventListener('click', () => { userPaused = !hv.paused; setVid(hv.paused); });
  new IntersectionObserver(([e]) => { if (!userPaused) e.isIntersecting ? hv.play().catch(() => {}) : hv.pause(); }).observe(hv);

  /* ---------- cart ---------- */
  let count = 0; const cart = $('.cart'), cc = $('#cartCount');
  track.addEventListener('click', e => {
    const b = e.target.closest('.add'); if (!b) return;
    cc.textContent = ++count; cart.setAttribute('aria-label', `Cart, ${count} item${count > 1 ? 's' : ''}`);
    cart.classList.remove('bump'); void cart.offsetWidth; cart.classList.add('bump');
    b.textContent = 'Added'; setTimeout(() => (b.textContent = 'Add to cart'), 1400);
    $('#announce').textContent = `${b.closest('.card').querySelector('h3').textContent} added. Cart has ${count} item${count > 1 ? 's' : ''}.`;
  });

  /* ---------- menu ---------- */
  const menuBtn = $('.menu'), menu = $('#mobileMenu');
  function closeMenu() { menu.hidden = true; menuBtn.setAttribute('aria-expanded', 'false'); menuBtn.setAttribute('aria-label', 'Open menu'); lenis && lenis.start(); }
  menuBtn.addEventListener('click', () => { const open = menu.hidden; menu.hidden = !open; menuBtn.setAttribute('aria-expanded', String(open)); menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); lenis && (open ? lenis.stop() : lenis.start()); });

  /* ---------- video modal ---------- */
  const modal = $('#videoModal'), mframe = $('.frame', modal); let opener = null;
  $$('[data-video]').forEach(b => b.addEventListener('click', () => {
    opener = b;
    mframe.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${b.dataset.video}?autoplay=1&rel=0" title="Malas story video" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
    modal.hidden = false; lenis && lenis.stop(); $('.close', modal).focus();
  }));
  const closeModal = () => { modal.hidden = true; mframe.innerHTML = ''; lenis && lenis.start(); opener && opener.focus(); };
  $('.close', modal).addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  modal.addEventListener('keydown', e => { if (e.key === 'Tab') { e.preventDefault(); const f = $('iframe', modal); (document.activeElement === f || !f ? $('.close', modal) : f).focus(); } });
  addEventListener('keydown', e => { if (e.key === 'Escape') { if (!modal.hidden) closeModal(); if (!menu.hidden) closeMenu(); } });
})();
