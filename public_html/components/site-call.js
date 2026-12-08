/* =====================================================================
   Talennexus — floating "Call Us" button component
   ---------------------------------------------------------------------
   Usage (in every page, inside <head>):
     <script src="components/site-call.js"></script>     (root pages)
     <script src="../components/site-call.js"></script>  (sub-folder pages)

   The button adds itself to the page — no extra HTML needed.
   Clicking it opens the phone dialer with the number below.
   To change the number or position, edit CALL below — every page updates.
   ===================================================================== */
(function () {
  'use strict';

  var CALL = {
    number: '+919952978818',          // used in tel: link (no spaces)
    display: '+91 995 297 8818',      // shown in the label
    label: 'Call Us',
    side: 'right',                    // 'left' or 'right'
    // Distance from the bottom/side of the screen. The Call button sits in
    // the bottom corner; the page's back-to-top arrow is stacked above it.
    bottom: 32, offset: 30,           // desktop (px)
    bottomMobile: 26, offsetMobile: 20 // phones (px)
  };

  var CSS = `
    site-call { position: fixed; bottom: ${CALL.bottom}px; ${CALL.side}: ${CALL.offset}px; z-index: 9990; display: block; }
    site-call a {
      display: flex; align-items: center; gap: 10px; text-decoration: none;
      font: 600 15px 'Inter', sans-serif; color: #fff;
    }
    site-call .call-btn {
      position: relative; width: 58px; height: 58px; border-radius: 50%; flex-shrink: 0;
      display: flex; align-items: center; justify-content: center;
      background: linear-gradient(135deg, #15803d 0%, #22c55e 100%);
      box-shadow: 0 0 0 3px #fff, 0 8px 24px rgba(21, 128, 61, .35);
      transition: transform .25s ease, box-shadow .25s ease;
    }
    site-call .call-btn svg { width: 26px; height: 26px; fill: #fff; position: relative; z-index: 1; }
    site-call .call-btn::before {
      content: ''; position: absolute; inset: 0; border-radius: 50%;
      background: #22c55e; opacity: .5; animation: siteCallPulse 2s ease-out infinite;
    }
    site-call .call-label {
      background: #14355d; padding: 9px 16px; border-radius: 50px; white-space: nowrap;
      box-shadow: 0 8px 24px rgba(30, 58, 95, .25);
      opacity: 0; transform: translateX(${CALL.side === 'left' ? '-8px' : '8px'}); pointer-events: none;
      transition: opacity .25s ease, transform .25s ease;
    }
    site-call a:hover .call-btn, site-call a:focus-visible .call-btn { transform: scale(1.08); box-shadow: 0 0 0 3px #fff, 0 12px 30px rgba(21, 128, 61, .45); }
    site-call a:hover .call-label, site-call a:focus-visible .call-label { opacity: 1; transform: none; }
    site-call a:focus-visible { outline: none; }
    site-call a:focus-visible .call-btn { outline: 3px solid #9cc6f2; outline-offset: 3px; }
    @keyframes siteCallPulse { 0% { transform: scale(1); opacity: .5; } 100% { transform: scale(1.6); opacity: 0; } }
    @media (prefers-reduced-motion: reduce) { site-call .call-btn::before { animation: none; } }
    @media (max-width: 575.98px) {
      site-call { bottom: ${CALL.bottomMobile}px; ${CALL.side}: ${CALL.offsetMobile}px; }
      site-call .call-btn { width: 54px; height: 54px; }
      site-call .call-label { display: none; }
    }
    /* Stack the page's back-to-top arrow (50px) centred above the Call button */
    .back-to-top { bottom: ${CALL.bottom + 58 + 14}px !important; ${CALL.side}: ${CALL.offset + 4}px !important; }
    @media (max-width: 575.98px) {
      .back-to-top { bottom: ${CALL.bottomMobile + 54 + 12}px !important; ${CALL.side}: ${CALL.offsetMobile + 2}px !important; }
    }
    @media print { site-call { display: none; } }
  `;

  var PHONE_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1.02l-2.2 2.2z"/></svg>';

  class SiteCall extends HTMLElement {
    connectedCallback() {
      if (this._ready) return;
      this._ready = true;
      var labelFirst = CALL.side === 'right';
      var label = '<span class="call-label">' + CALL.label + ': ' + CALL.display + '</span>';
      var btn = '<span class="call-btn">' + PHONE_ICON + '</span>';
      this.innerHTML = '<a href="tel:' + CALL.number + '" aria-label="' + CALL.label + ' ' + CALL.display + '">' +
        (labelFirst ? label + btn : btn + label) + '</a>';

      // Send a click event to Google Tag Manager (for call tracking)
      this.querySelector('a').addEventListener('click', function () {
        window.dataLayer = window.dataLayer || [];
        window.dataLayer.push({ event: 'click_to_call', phone_number: CALL.number });
      });
    }
  }

  if (!customElements.get('site-call')) customElements.define('site-call', SiteCall);

  function mount() {
    if (!document.getElementById('site-call-styles')) {
      var style = document.createElement('style');
      style.id = 'site-call-styles';
      style.textContent = CSS;
      document.head.appendChild(style);
    }
    if (!document.querySelector('site-call')) document.body.appendChild(document.createElement('site-call'));
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
