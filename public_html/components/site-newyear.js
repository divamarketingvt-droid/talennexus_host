/* =====================================================================
   site-newyear.js — New Year theme for the whole site
   - Gold, blue and silver confetti falling over every page
   - A small badge next to the logo: the old year rolls away, the new one rolls in
   - Fireworks bursting behind the top section of every page (desktop)
   - A small "Happy New Year" greeting card, shown once per visit

   Loaded by components/site-header.js for 3 days: 31 December, 1 and 2 January.
   To turn it off early, set ENABLED to false below.
   ===================================================================== */
(function () {
  'use strict';

  var ENABLED = true;
  if (!ENABLED || window.__siteNewYear) return;
  window.__siteNewYear = true;

  var now = new Date();
  // On 31 December we are welcoming next year; in January it is this year
  var YEAR = now.getMonth() === 11 ? now.getFullYear() + 1 : now.getFullYear();

  var reduceMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var COLORS = ['#f5c542', '#e0a526', '#ffe08a', '#4a90d9', '#1e3a5f', '#c9d3df', '#6fa8e3'];
  // bright colours only for fireworks, so they never look like dark specks
  var FX_COLORS = ['#f5c542', '#ffd45c', '#4a90d9', '#6fa8e3', '#c9d3df'];

  var CSS = '' +
    /* ---- falling confetti ---- */
    '#site-confetti{position:fixed;inset:0;pointer-events:none;z-index:1029;overflow:hidden}' +
    '#site-confetti i{position:absolute;top:-30px;display:block;border-radius:2px;opacity:.9;' +
      'animation:nyFall linear infinite}' +
    '#site-confetti i b{display:block;width:100%;height:100%;border-radius:inherit;background:inherit;' +
      'animation:nyFlip ease-in-out infinite alternate}' +
    '@keyframes nyFall{from{transform:translate(0,0) rotate(0)}' +
      'to{transform:translate(var(--drift,0),calc(100vh + 60px)) rotate(var(--spin,360deg))}}' +
    '@keyframes nyFlip{from{transform:rotateX(0)}to{transform:rotateX(180deg)}}' +

    /* ---- year badge next to the logo ---- */
    '.ny-badge{display:inline-flex;flex-direction:column;align-items:center;justify-content:center;flex-shrink:0;' +
      'margin-left:2px;padding:5px 14px 6px;border-radius:12px;line-height:1;font-family:Poppins,Inter,sans-serif;' +
      'background:linear-gradient(135deg,#fff8e1,#ffe9a8);border:1px solid #f1cf6b;' +
      'box-shadow:0 3px 10px rgba(224,165,38,.25);pointer-events:none;user-select:none}' +
    '.ny-badge small{font-size:9.5px;font-weight:600;letter-spacing:.6px;text-transform:uppercase;color:#a8780f;margin-bottom:3px}' +
    '.ny-badge .ny-num{display:flex;font-size:20px;font-weight:800;color:#1e3a5f;letter-spacing:.5px}' +
    '.ny-badge .ny-roll{display:inline-block;height:1em;overflow:hidden;position:relative}' +
    '.ny-badge .ny-roll span{display:block;height:1em;line-height:1;animation:nyRoll 6s ease-in-out infinite}' +
    '.ny-badge .ny-roll .ny-new{color:#2f6fb5}' +
    /* hold the old digit, roll up to the new one, hold it, then start again */
    '@keyframes nyRoll{0%,22%{transform:translateY(0)}32%,92%{transform:translateY(-100%)}100%{transform:translateY(0)}}' +
    '@media (max-width:1199.98px){.ny-badge{margin-right:auto;margin-left:6px;padding:4px 10px 5px}' +
      '.ny-badge small{font-size:8px}.ny-badge .ny-num{font-size:16px}}' +
    '@media (max-width:360px){.ny-badge{display:none}}' +
    '@media (prefers-reduced-motion:reduce){.ny-badge .ny-roll span{animation:none;transform:translateY(-100%)}}' +

    /* ---- fireworks behind the top section ---- */
    '.ny-host{isolation:isolate}' +
    '.ny-fx{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:-1}' +
    '@media (max-width:991.98px){.ny-fx{display:none}}' +

    /* ---- greeting card ---- */
    '#ny-greet{position:fixed;left:20px;bottom:20px;z-index:1040;max-width:320px;display:flex;gap:14px;' +
      'align-items:center;padding:16px 42px 16px 16px;border-radius:16px;color:#fff;' +
      'background:linear-gradient(135deg,#1e3a5f 0%,#2f6fb5 100%);' +
      'box-shadow:0 15px 40px rgba(30,58,95,.35);font-family:Inter,sans-serif;' +
      'transform:translateY(20px);opacity:0;transition:opacity .5s ease,transform .5s ease}' +
    '#ny-greet.show{transform:none;opacity:1}' +
    '#ny-greet .ny-year{flex-shrink:0;width:62px;height:62px;border-radius:14px;display:flex;align-items:center;' +
      'justify-content:center;font-weight:800;font-size:19px;color:#1e3a5f;' +
      'background:linear-gradient(135deg,#ffe08a,#f5c542 55%,#e0a526)}' +
    '#ny-greet strong{display:block;font-size:16px;margin-bottom:3px}' +
    '#ny-greet span{font-size:13.5px;line-height:1.45;opacity:.9}' +
    '#ny-greet button{position:absolute;top:8px;right:8px;width:28px;height:28px;border:0;border-radius:50%;' +
      'background:rgba(255,255,255,.15);color:#fff;font-size:18px;line-height:1;cursor:pointer}' +
    '#ny-greet button:hover{background:rgba(255,255,255,.3)}' +
    '@media (max-width:576px){#ny-greet{left:12px;right:88px;bottom:14px;max-width:none}}' +
    '@media (prefers-reduced-motion:reduce){#ny-greet{transition:none}}';

  function addStyles() {
    var s = document.createElement('style');
    s.id = 'site-newyear-styles';
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  /* Confetti falling across the full width of the page */
  function addConfetti() {
    if (reduceMotion || document.getElementById('site-confetti')) return;
    var box = document.createElement('div');
    box.id = 'site-confetti';
    box.setAttribute('aria-hidden', 'true');
    var n = window.innerWidth < 768 ? 18 : 40;
    for (var i = 0; i < n; i++) {
      var c = document.createElement('i');
      var w = 7 + Math.random() * 6;
      c.style.width = w + 'px';
      c.style.height = (Math.random() < 0.3 ? w : w * 0.45) + 'px';
      if (Math.random() < 0.25) c.style.borderRadius = '50%';
      c.style.background = COLORS[i % COLORS.length];
      c.style.left = ((i + Math.random()) / n * 100) + '%';
      c.style.setProperty('--drift', (Math.random() * 80 - 40) + 'px');
      c.style.setProperty('--spin', (Math.random() < 0.5 ? '-' : '') + (300 + Math.random() * 360) + 'deg');
      c.style.animationDuration = (9 + Math.random() * 8) + 's';
      c.style.animationDelay = (-Math.random() * 17) + 's';
      var b = document.createElement('b');
      b.style.animationDuration = (0.6 + Math.random() * 0.9) + 's';
      c.appendChild(b);
      box.appendChild(c);
    }
    document.body.appendChild(box);
  }

  /* The page's main heading (h1), skipping the site header */
  function mainHeading() {
    var all = document.querySelectorAll('h1');
    for (var i = 0; i < all.length; i++) {
      if (!all[i].closest('site-header, nav, .form-preloader')) return all[i];
    }
    return null;
  }

  /* Year badge next to the logo: "2026" rolls up and away, "2027" rolls in */
  function addBadge() {
    var brand = document.querySelector('site-header .navbar-brand');
    if (!brand || document.querySelector('.ny-badge')) return;
    var oldY = String(YEAR - 1), newY = String(YEAR);
    // the digits the two years share stay still; only the rest rolls
    var i = 0;
    while (i < newY.length - 1 && oldY[i] === newY[i]) i++;
    var b = document.createElement('div');
    b.className = 'ny-badge';
    b.setAttribute('role', 'img');
    b.setAttribute('aria-label', 'Happy New Year ' + newY);
    b.innerHTML = '<small>Happy New Year</small>' +
      '<span class="ny-num" aria-hidden="true">' + newY.slice(0, i) +
      '<span class="ny-roll"><span>' + oldY.slice(i) + '</span><span class="ny-new">' + newY.slice(i) + '</span></span></span>';
    brand.parentNode.insertBefore(b, brand.nextSibling);
  }

  /* Fireworks drawn on a canvas behind the top section's content */
  function addFireworks() {
    if (reduceMotion || window.innerWidth < 992) return;
    var h1 = mainHeading();
    if (!h1) return;
    var hero = h1.closest('section') || h1.closest('header, main > div') || h1.parentElement;
    if (!hero || hero === document.body || hero.querySelector('.ny-fx')) return;
    if (getComputedStyle(hero).position === 'static') hero.style.position = 'relative';
    hero.classList.add('ny-host');

    var cv = document.createElement('canvas');
    cv.className = 'ny-fx';
    cv.setAttribute('aria-hidden', 'true');
    hero.insertBefore(cv, hero.firstChild);
    var ctx = cv.getContext('2d');
    var W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    function size() {
      W = hero.clientWidth; H = hero.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    size();
    window.addEventListener('resize', size);

    var rockets = [], sparks = [], last = 0, nextLaunch = 600, visible = true;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }).observe(hero);
    }

    function launch() {
      // burst on the right side only, away from the heading and text
      var side = 0.66 + Math.random() * 0.3;
      rockets.push({
        x: W * side, y: H, ty: H * (0.15 + Math.random() * 0.3),
        vy: -(H * 0.0016 + 0.5), color: FX_COLORS[Math.floor(Math.random() * FX_COLORS.length)]
      });
    }
    function burst(r) {
      var count = 64;
      for (var i = 0; i < count; i++) {
        var a = (Math.PI * 2 * i) / count, sp = 2.2 + Math.random() * 2.6;
        sparks.push({ x: r.x, y: r.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 1,
          color: Math.random() < 0.3 ? '#ffe08a' : r.color });
      }
    }
    function frame(t) {
      requestAnimationFrame(frame);
      if (!visible || document.hidden) { last = t; return; }
      var dt = Math.min((t - last) / 16.7, 3); last = t;
      nextLaunch -= dt * 16.7;
      if (nextLaunch <= 0) { launch(); nextLaunch = 1000 + Math.random() * 1100; }
      ctx.clearRect(0, 0, W, H);
      for (var i = rockets.length - 1; i >= 0; i--) {
        var r = rockets[i];
        r.y += r.vy * dt * 4;
        ctx.fillStyle = r.color;
        ctx.globalAlpha = 0.8;
        ctx.fillRect(r.x - 1, r.y, 2, 10);
        if (r.y <= r.ty) { burst(r); rockets.splice(i, 1); }
      }
      for (var j = sparks.length - 1; j >= 0; j--) {
        var s = sparks[j];
        s.x += s.vx * dt; s.y += s.vy * dt;
        s.vx *= 0.985; s.vy = s.vy * 0.985 + 0.03 * dt;
        s.life -= 0.010 * dt;
        if (s.life <= 0) { sparks.splice(j, 1); continue; }
        ctx.globalAlpha = Math.min(1, Math.max(s.life, 0) * 1.1);
        ctx.fillStyle = s.color;
        ctx.beginPath(); ctx.arc(s.x, s.y, 3, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    requestAnimationFrame(frame);
  }

  /* Greeting card, bottom-left, shown once per visit */
  function addGreeting() {
    try { if (sessionStorage.getItem('nyGreetClosed')) return; } catch (e) {}
    var g = document.createElement('div');
    g.id = 'ny-greet';
    g.setAttribute('role', 'status');
    g.innerHTML =
      '<div class="ny-year">' + YEAR + '</div>' +
      '<div><strong>Happy New Year ' + YEAR + '!</strong>' +
      '<span>Wishing you a year of great hires and new opportunities. – Team Talennexus</span></div>' +
      '<button type="button" aria-label="Close greeting">&times;</button>';
    document.body.appendChild(g);
    function close() {
      g.classList.remove('show');
      try { sessionStorage.setItem('nyGreetClosed', '1'); } catch (e) {}
      setTimeout(function () { if (g.parentNode) g.parentNode.removeChild(g); }, 500);
    }
    g.querySelector('button').addEventListener('click', close);
    setTimeout(function () { g.classList.add('show'); }, 1200);
    setTimeout(close, 12000);   // hides itself after a few seconds
  }

  function init() {
    addStyles();
    addConfetti();
    addBadge();
    addFireworks();
    addGreeting();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
