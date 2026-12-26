// /* =====================================================================
//    site-snow.js — Christmas theme for the whole site
//    - Snow falling straight down over every page
//    - Santa cap on the first word of every page's main heading (h1)
//    - Blue and silver ornaments hanging in the top section of every page

//    Shows only from 1 December to 6 January; outside those dates it
//    does nothing. To turn it off early, remove the <script> tag for
//    this file from the pages (or set ENABLED to false below).
//    ===================================================================== */
// (function () {
//   'use strict';

//   var ENABLED = true;

//   function isSeason() {
//     var d = new Date(), m = d.getMonth();
//     return m === 11 || (m === 0 && d.getDate() <= 6);
//   }
//   if (!ENABLED || !isSeason()) return;

//   var reduceMotion = window.matchMedia &&
//     window.matchMedia('(prefers-reduced-motion: reduce)').matches;

//   var CSS = '' +
//     /* ---- falling snow ---- */
//     '#site-snow{position:fixed;inset:0;pointer-events:none;z-index:1029;overflow:hidden}' +
//     '#site-snow span{position:absolute;top:-50px;color:#9fbde8;line-height:1;opacity:.85;' +
//       'text-shadow:0 0 2px rgba(255,255,255,.9);animation:siteSnowFall linear infinite}' +
//     '@keyframes siteSnowFall{from{transform:translateY(0)}to{transform:translateY(calc(100vh + 60px))}}' +

//     /* ---- Santa cap on the home heading ---- */
//     'xmas-cap{position:relative;display:inline-block}' +
//     '.xmas-hat{position:absolute;left:-.22em;top:-.5em;width:1.05em;height:auto;transform:rotate(-18deg);' +
//       'pointer-events:none;filter:drop-shadow(0 2px 2px rgba(0,0,0,.15))}' +

//     /* ---- hanging ornaments in the home hero ---- */
//     /* decorations sit above the section background but behind its content */
//     '.xmas-host{isolation:isolate}' +
//     '.xmas-decor{position:absolute;inset:0;pointer-events:none;z-index:-1;overflow:hidden}' +
//     '.xmas-decor .ornament{position:absolute;top:0;display:flex;flex-direction:column;align-items:center;' +
//       'transform-origin:top center;animation:xmasSwing 4s ease-in-out infinite}' +
//     '.xmas-decor .ornament:nth-child(2){animation-delay:-1.5s;animation-duration:5s}' +
//     '.xmas-decor .string{width:1.5px;background:#8fa8cf}' +
//     '.xmas-decor .cap{width:12px;height:8px;background:linear-gradient(#e8e8e8,#a5a5a5);border-radius:2px 2px 0 0}' +
//     '.xmas-decor .ball{border-radius:50%;margin-top:-1px}' +
//     '.xmas-decor .ball.blue{width:40px;height:40px;background:radial-gradient(circle at 32% 30%,#6fa0ff 0%,#1a4fc4 40%,#0b2a78 100%)}' +
//     '.xmas-decor .ball.silver{width:44px;height:44px;background:radial-gradient(circle at 32% 30%,#fff 0%,#d9dde3 40%,#9aa1ab 100%)}' +
//     '@keyframes xmasSwing{0%,100%{transform:rotate(3deg)}50%{transform:rotate(-3deg)}}' +
//     '@media (max-width:991.98px){.xmas-decor .ornament{display:none}}' +
//     '@media (prefers-reduced-motion:reduce){.xmas-decor .ornament{animation:none}}';

//   var HAT =
//     '<svg class="xmas-hat" viewBox="0 0 64 52" aria-hidden="true" focusable="false">' +
//     '<path d="M14 40 C14 22 24 8 40 6 C50 5 58 12 60 22 C54 17 47 17 44 22 C49 28 52 34 54 40 Z" fill="#d62828"/>' +
//     '<path d="M20 38 C22 26 30 14 40 10" stroke="#ff6b6b" stroke-width="3" fill="none" stroke-linecap="round" opacity=".55"/>' +
//     '<rect x="8" y="36" width="52" height="12" rx="6" fill="#fff" stroke="#e5e7eb" stroke-width="1"/>' +
//     '<circle cx="58" cy="24" r="6" fill="#fff" stroke="#e5e7eb" stroke-width="1"/>' +
//     '</svg>';

//   function addStyles() {
//     var s = document.createElement('style');
//     s.id = 'site-snow-styles';
//     s.textContent = CSS;
//     document.head.appendChild(s);
//   }

//   /* Snow falling straight down across the full width of the page */
//   function addSnow() {
//     if (reduceMotion || document.getElementById('site-snow')) return;
//     var box = document.createElement('div');
//     box.id = 'site-snow';
//     box.setAttribute('aria-hidden', 'true');
//     var n = window.innerWidth < 768 ? 16 : 34;
//     for (var i = 0; i < n; i++) {
//       var f = document.createElement('span');
//       f.textContent = '\u2744';
//       // spread evenly across the width, with a little randomness
//       f.style.left = ((i + Math.random()) / n * 100) + '%';
//       f.style.fontSize = (22 + Math.random() * 12) + 'px';
//       f.style.animationDuration = (10 + Math.random() * 8) + 's';
//       f.style.animationDelay = (-Math.random() * 18) + 's';
//       box.appendChild(f);
//     }
//     document.body.appendChild(box);
//   }

//   /* The page's main heading (h1), skipping the site header */
//   function mainHeading() {
//     var all = document.querySelectorAll('h1');
//     for (var i = 0; i < all.length; i++) {
//       if (!all[i].closest('site-header, nav, .form-preloader')) return all[i];
//     }
//     return null;
//   }

//   /* Santa cap on the first word of the main heading, on every page */
//   function addCap() {
//     var h1 = mainHeading();
//     if (!h1 || h1.querySelector('xmas-cap')) return;
//     // first text node in the heading that has a real word in it
//     var walker = document.createTreeWalker(h1, NodeFilter.SHOW_TEXT, {
//       acceptNode: function (n) { return /\S/.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP; }
//     });
//     var node = walker.nextNode();
//     if (!node) return;
//     var m = node.nodeValue.match(/^(\s*)(\S+)([\s\S]*)$/);
//     if (!m) return;
//     var word = document.createElement('xmas-cap');
//     word.innerHTML = HAT;
//     word.appendChild(document.createTextNode(m[2]));
//     var frag = document.createDocumentFragment();
//     if (m[1]) frag.appendChild(document.createTextNode(m[1]));
//     frag.appendChild(word);
//     if (m[3]) frag.appendChild(document.createTextNode(m[3]));
//     node.parentNode.replaceChild(frag, node);
//   }

//   /* Ornaments hanging in the top-right of each page's top section */
//   function addOrnaments() {
//     var h1 = mainHeading();
//     if (!h1) return;
//     // the whole top section that holds the heading (not just its text column)
//     var hero = h1.closest('section') || h1.closest('header, main > div') || h1.parentElement;
//     if (!hero || hero === document.body || hero.querySelector('.xmas-decor')) return;
//     if (getComputedStyle(hero).position === 'static') hero.style.position = 'relative';
//     hero.classList.add('xmas-host');
//     var d = document.createElement('div');
//     d.className = 'xmas-decor';
//     d.setAttribute('aria-hidden', 'true');
//     d.innerHTML =
//       '<span class="ornament" style="right:6.5%"><span class="string" style="height:110px"></span><span class="cap"></span><span class="ball blue"></span></span>' +
//       '<span class="ornament" style="right:3%"><span class="string" style="height:160px"></span><span class="cap"></span><span class="ball silver"></span></span>';
//     hero.insertBefore(d, hero.firstChild);
//   }

//   function init() {
//     addStyles();
//     addSnow();
//     addCap();
//     addOrnaments();
//   }

//   if (document.readyState === 'loading') {
//     document.addEventListener('DOMContentLoaded', init);
//   } else {
//     init();
//   }
// })();
