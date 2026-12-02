(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;

  /* ---------- products (from malasfruit.com) ---------- */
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
  const inr = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
  const track = $('#track');
  track.innerHTML = groups.map(g => `
    <div class="group-label" data-group-start="${g.id}"><b>${g.label}</b><span>${g.note}</span></div>
    ${g.items.map(it => `
      <article class="card" data-group="${g.id}">
        <div class="pic"><span class="badge ${g.id}">${g.badge}</span>
          <img src="img/${it.img}-cut.png" alt="Malas ${it.n}, ${it.s}" loading="lazy" width="600" height="600"></div>
        <h3>${it.n}</h3><p class="size">${it.s}</p>
        <div class="row"><span class="price">${inr.format(it.p)}</span><button class="add" type="button" aria-label="Add ${it.n} to cart">Add to cart</button></div>
      </article>`).join('')}`).join('');

  /* ---------- range explorer (categories from the malasfruit.com menu) ---------- */
  const cats = [
    { n: 'Jams & spreads', t: 'Fruit jams, high-fruit jams and zero-added-sugar jams.', img: ['jam-jamun'], wash: '#f6d3dc' },
    { n: 'Crushes', t: 'Fruit crushes, the Royal Collection and whole fruit crushes.', img: ['crush-mango-whole'], wash: '#ffe7a6', dark: 1, deep: '#c25400' },
    { n: 'Syrups & concentrates', t: 'Cordials, fruit syrups, herbal syrups and mocktail mixes.', img: ['syrup-khus'], wash: '#dff0d0', parch: 1 },
    { n: 'Squashes', t: 'Fruit squashes to dilute and pour.', img: ['squash-mango'], wash: '#ffe4a3' },
    { n: 'Bakery', t: 'Fruit fillings, glaze gels, pastes and sauces.', img: ['filling-blueberry'], wash: '#d6ddf7', parch: 1 },
    { n: 'Confectionery', t: 'Frumelt, Mellojels, Froogle and Fruit Stone.', img: ['frumelt-mango'], wash: '#fff0b3' },
    { n: 'Food services', t: 'Honey, ketchup and fruit pulp.', img: ['pulp-mango'], wash: '#ffdcb5', dark: 1, deep: '#b3122c' },
    { n: 'Combos & gifts', t: 'Combos, festival offers and gift packaging.', img: ['jam-pineapple', 'jam-highfruit'], wash: '#e2f1c2', parch: 1 },
  ];
  $('#tiles').innerHTML = cats.map((c, i) => `
    <article class="tile${c.dark ? ' dark' : ''}${c.parch ? ' parch' : ''}" style="--wash:${c.dark ? c.deep : c.wash};${c.dark ? '--wash-ink:#fff8ef' : ''}">
      <span class="count">0${i + 1}</span>
      <h3>${c.n}</h3><p>${c.t}</p>
      <div class="ctas"><a class="pill" href="#trending">Shop ${c.n.split(' ')[0].toLowerCase()}</a><a class="pill line" href="#recipes">Recipes</a></div>
      <div class="shot">${c.img.map(s => `<img src="img/${s}-cut.png" alt="" loading="lazy" width="600" height="600">`).join('')}</div>
    </article>`).join('');

  /* ---------- hero video: pause button, rests under reduced motion ---------- */
  const hv = $('#heroVideo'), vt = $('#vidToggle');
  const setVid = play => {
    play ? hv.play().catch(() => {}) : hv.pause();
    vt.setAttribute('aria-pressed', String(!play));
    vt.setAttribute('aria-label', play ? 'Pause background video' : 'Play background video');
    vt.firstElementChild.className = play ? 'i-pause-fill' : 'i-play-fill';
  };
  if (reduce) { hv.removeAttribute('autoplay'); setVid(false); }
  vt.addEventListener('click', () => setVid(hv.paused));
  new IntersectionObserver(([e]) => { if (!vt.getAttribute('aria-pressed') || vt.getAttribute('aria-pressed') === 'false') e.isIntersecting ? hv.play().catch(() => {}) : hv.pause(); }).observe(hv);

  /* ---------- smooth scroll ---------- */
  let lenis = null;
  if (!reduce && window.Lenis) {
    lenis = new Lenis({ lerp: .09, smoothWheel: true });
    const loop = t => { lenis.raf(t); requestAnimationFrame(loop); };
    requestAnimationFrame(loop);
  }
  const scrollTo = y => lenis ? lenis.scrollTo(y, { duration: 1.4 }) : scrollTo2(y);
  const scrollTo2 = y => window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const id = a.getAttribute('href'); const el = id.length > 1 && $(id);
    if (!el) return; e.preventDefault(); closeMenu();
    scrollTo(el.getBoundingClientRect().top + scrollY - (id === '#home' ? 0 : 0));
  }));

  /* ---------- load + reveals ---------- */
  addEventListener('load', () => requestAnimationFrame(() => {
    root.classList.add('loaded');
    $('.hero [data-lines]').classList.add('in');
    setTimeout(() => root.classList.add('jar-live'), 1800);
  }));
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: .25 });
  $$('[data-lines], .reveal').forEach(el => { if (!el.closest('.hero')) io.observe(el); });
  // a fully clipped element never reports as visible, so watch its unclipped parent instead
  const io2 = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.querySelectorAll(':scope > [data-unmask]').forEach(x => x.classList.add('in')); io2.unobserve(e.target); }
  }), { threshold: .2 });
  [...new Set($$('[data-unmask]').map(el => el.parentElement))].forEach(p => io2.observe(p));

  /* ---------- jar tilts toward the cursor ---------- */
  const jar = $('#jar'), m = window.jamMouse || { tx: 0, ty: 0 };
  let jx = 0, jy = 0;
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { m.tx = e.clientX / innerWidth * 2 - 1; m.ty = e.clientY / innerHeight * 2 - 1; } }, { passive: true });
  const tilt = now => {
    if (root.classList.contains('jar-live') && !reduce) {
      const auto = matchMedia('(hover: none)').matches ? Math.sin(now / 1400) * .5 : 0;
      jx += ((m.tx + auto) - jx) * .08; jy += (m.ty - jy) * .08;
      jar.style.transform = `translate3d(${jx * 18}px, ${jy * 12 + Math.sin(now / 900) * 6}px, 0) rotateY(${jx * 16}deg) rotateX(${-jy * 10}deg) rotateZ(${jx * -3}deg)`;
    } else if (root.classList.contains('loaded')) jar.style.transform = 'none';
    requestAnimationFrame(tilt);
  };
  requestAnimationFrame(tilt);
  const s = document.createElement('style');
  s.textContent = '.jar-live .hero-jar img{transition:opacity .3s}';
  document.head.appendChild(s);

  /* ---------- nav: solid after hero, hides on scroll down ---------- */
  const nav = $('#nav'); let lastY = 0;
  const dots = $$('.dots a'), secs = dots.map(d => $(d.getAttribute('href')));

  /* ---------- pinned product track ---------- */
  const pin = $('#trending'), sticky = $('.pin-sticky', pin), bar = $('#progress');
  const tabs = $$('.tabs button');
  let overflow = 0;
  const sizePin = () => {
    overflow = Math.max(0, track.scrollWidth - innerWidth + 40);
    pin.style.height = `${innerHeight + overflow * 1.1}px`;
    measureGroups();
  };
  let gx = {};
  const measureGroups = () => { const pl = parseFloat(getComputedStyle(track).paddingLeft); groups.forEach(g => { gx[g.id] = $(`[data-group-start="${g.id}"]`, track).offsetLeft - pl; }); };
  const groupX = id => gx[id] ?? 0;
  const onScroll = () => {
    const y = scrollY;
    nav.classList.toggle('solid', y > innerHeight * .6);
    nav.classList.toggle('hide', y > lastY && y > innerHeight && !pinActive());
    lastY = y;
    // dots
    let cur = 0; secs.forEach((sec, i) => { if (sec.getBoundingClientRect().top < innerHeight * .5) cur = i; });
    dots.forEach((d, i) => d.classList.toggle('on', i === cur));
    const tr = $('#tiles').getBoundingClientRect();
    $('.dots').classList.toggle('away', $('.offer').getBoundingClientRect().top < innerHeight * .7 || (tr.top < innerHeight * .6 && tr.bottom > innerHeight * .4) || pinActive());
    // pin
    const r = pin.getBoundingClientRect();
    const span = pin.offsetHeight - innerHeight;
    const p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
    track.style.transform = `translate3d(${-p * overflow}px,0,0)`;
    bar.style.transform = `scaleX(${p})`;
    const x = p * overflow + innerWidth * .35;
    let active = groups[0].id; groups.forEach(g => { if (groupX(g.id) <= x) active = g.id; });
    tabs.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.group === active)));
  };
  const pinActive = () => { const r = pin.getBoundingClientRect(); return r.top <= 0 && r.bottom >= innerHeight; };
  tabs.forEach(b => b.addEventListener('click', () => {
    const span = pin.offsetHeight - innerHeight;
    const p = overflow ? Math.min(1, groupX(b.dataset.group) / overflow) : 0;
    scrollTo(pin.offsetTop + p * span + 2);
  }));
  // arrow keys on tabs
  $('.tabs').addEventListener('keydown', e => {
    const i = tabs.indexOf(document.activeElement); if (i < 0) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { const n = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length]; n.focus(); n.click(); }
  });
  if (lenis) lenis.on('scroll', onScroll); else addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', () => { sizePin(); onScroll(); });
  addEventListener('load', () => { sizePin(); onScroll(); });
  sizePin(); onScroll();

  /* ---------- cart ---------- */
  let count = 0; const cart = $('.cart'), cc = $('#cartCount');
  track.addEventListener('click', e => {
    const b = e.target.closest('.add'); if (!b) return;
    cc.textContent = ++count; cart.setAttribute('aria-label', `Cart, ${count} item${count > 1 ? 's' : ''}`);
    cart.classList.remove('bump'); void cart.offsetWidth; cart.classList.add('bump');
    b.textContent = 'Added'; setTimeout(() => (b.textContent = 'Add to cart'), 1400);
    $('#announce').textContent = `${b.closest('.card').querySelector('h3').textContent} added. Cart has ${count} item${count > 1 ? 's' : ''}.`;
  });

  /* ---------- mobile menu ---------- */
  const menuBtn = $('.menu'), menu = $('#mobileMenu');
  function closeMenu() { menu.hidden = true; menuBtn.setAttribute('aria-expanded', 'false'); menuBtn.setAttribute('aria-label', 'Open menu'); lenis && lenis.start(); }
  menuBtn.addEventListener('click', () => {
    const open = menu.hidden; menu.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open)); menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.classList.add('solid'); lenis && (open ? lenis.stop() : lenis.start());
  });

  /* ---------- video modal ---------- */
  const modal = $('#videoModal'), frame = $('.frame', modal);
  $('[data-video]').addEventListener('click', e => {
    const id = e.currentTarget.dataset.video;
    frame.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0" title="Malas story video" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
    modal.hidden = false; lenis && lenis.stop(); $('.close', modal).focus();
  });
  const closeModal = () => { modal.hidden = true; frame.innerHTML = ''; lenis && lenis.start(); $('[data-video]').focus(); };
  $('.close', modal).addEventListener('click', closeModal);
  modal.addEventListener('keydown', e => { if (e.key === 'Tab') { e.preventDefault(); const f = $('iframe', modal); (document.activeElement === f || !f ? $('.close', modal) : f).focus(); } });
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !modal.hidden) closeModal(); if (e.key === 'Escape' && !menu.hidden) closeMenu(); });
})();
