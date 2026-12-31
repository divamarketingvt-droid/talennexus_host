/* =====================================================================
   site-newyear.js — New Year theme for the whole site
   - A small badge next to the logo: the old year rolls away, the new one rolls in
   - Gold and blue balloons rising in the top section of every page (desktop)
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

  var CSS = '' +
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

    /* ---- balloons behind the top section ---- */
    '.ny-host{isolation:isolate}' +
    '.ny-fx{position:absolute;inset:0;pointer-events:none;z-index:-1;overflow:hidden}' +
    '.ny-balloon{position:absolute;bottom:-160px;animation:nyRise linear infinite}' +
    '.ny-balloon .ny-ball{display:block;width:var(--w);height:calc(var(--w) * 1.2);border-radius:50% 50% 48% 48%;' +
      'background:radial-gradient(circle at 32% 28%,rgba(255,255,255,.75) 0 8%,transparent 22%),var(--c);' +
      'box-shadow:inset -6px -8px 14px rgba(0,0,0,.12);animation:nySway 4s ease-in-out infinite alternate;' +
      'transform-origin:50% 100%;position:relative}' +
    '.ny-balloon .ny-ball::after{content:"";position:absolute;left:50%;bottom:-6px;width:10px;height:8px;' +
      'transform:translateX(-50%);background:var(--c);clip-path:polygon(50% 0,100% 100%,0 100%)}' +
    '.ny-balloon .ny-string{display:block;width:1.5px;height:70px;margin:6px auto 0;' +
      'background:linear-gradient(rgba(30,58,95,.45),rgba(30,58,95,0))}' +
    '@keyframes nyRise{from{transform:translateY(0)}to{transform:translateY(calc(-1 * var(--h) - 320px))}}' +
    '@keyframes nySway{from{transform:rotate(-5deg)}to{transform:rotate(5deg)}}' +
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

  /* Balloons rising behind the top section's content */
  function addBalloons() {
    if (reduceMotion || window.innerWidth < 992) return;
    var h1 = mainHeading();
    if (!h1) return;
    var hero = h1.closest('section') || h1.closest('header, main > div') || h1.parentElement;
    if (!hero || hero === document.body || hero.querySelector('.ny-fx')) return;
    if (getComputedStyle(hero).position === 'static') hero.style.position = 'relative';
    hero.classList.add('ny-host');

    var fx = document.createElement('div');
    fx.className = 'ny-fx';
    fx.setAttribute('aria-hidden', 'true');
    fx.style.setProperty('--h', hero.clientHeight + 'px');
    window.addEventListener('resize', function () { fx.style.setProperty('--h', hero.clientHeight + 'px'); });

    // balloons on the right side only, away from the heading and text
    var balloons = [
      { x: 68, w: 46, c: '#f5c542', d: 16, delay: 0 },
      { x: 76, w: 38, c: '#4a90d9', d: 19, delay: -7 },
      { x: 84, w: 52, c: '#e0a526', d: 17, delay: -12 },
      { x: 91, w: 40, c: '#6fa8e3', d: 21, delay: -3 },
      { x: 96, w: 34, c: '#ffd45c', d: 18, delay: -10 }
    ];
    balloons.forEach(function (b) {
      var el = document.createElement('span');
      el.className = 'ny-balloon';
      el.style.left = b.x + '%';
      el.style.setProperty('--w', b.w + 'px');
      el.style.setProperty('--c', b.c);
      el.style.animationDuration = b.d + 's';
      el.style.animationDelay = b.delay + 's';
      el.innerHTML = '<span class="ny-ball"></span><span class="ny-string"></span>';
      fx.appendChild(el);
    });

    hero.insertBefore(fx, hero.firstChild);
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
    addBadge();
    addBalloons();
    addGreeting();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
