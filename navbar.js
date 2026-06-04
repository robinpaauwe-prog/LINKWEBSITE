/**
 * LINK — Tubelight Navbar (shared component)
 * Injects CSS, HTML en indicator-logica op elke pagina.
 * Detecteert automatisch de actieve pagina via window.location.
 */
(function () {
  'use strict';

  /* ── Actieve pagina detecteren ── */
  var fname = window.location.pathname.split('/').pop() || 'index.html';
  if (!fname) fname = 'index.html';
  var PAGE_MAP = {
    'index.html': 'home',
    'flow.html':     'flow',
    'guardian.html': 'guardian',
    'about.html':    'over'
  };
  var ACTIVE = PAGE_MAP[fname] || 'home';

  /* ── SVG icon-paden ── */
  var ICONS = {
    home:     '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
    hoe:      '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    flow:     '<path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2"/><path d="M9.6 4.6A2 2 0 1 1 11 8H2"/><path d="M12.6 19.4A2 2 0 1 0 14 16H2"/>',
    guardian: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    over:     '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>'
  };

  /* ── Nav-items definitie ── */
  var ITEMS = [
    { tab: 'home',     href: 'index.html',     icon: ICONS.home,     label: 'Home' },
    { tab: 'hoe',      href: 'index.html#hoe', icon: ICONS.hoe,      label: 'Hoe het werkt' },
    { tab: 'flow',     href: 'flow.html',      icon: ICONS.flow,     label: 'Link Flow' },
    { tab: 'guardian', href: 'guardian.html',  icon: ICONS.guardian, label: 'LINK Guardian' },
    { tab: 'over',     href: 'about.html',     icon: ICONS.over,     label: 'Over ons' }
  ];

  /* ── CSS injecteren (één keer per pagina) ── */
  if (!document.getElementById('tl-navbar-css')) {
    var styleEl = document.createElement('style');
    styleEl.id  = 'tl-navbar-css';
    styleEl.textContent = [
      '.nav{position:fixed;top:0;left:0;right:0;z-index:1000;height:68px;display:flex;align-items:center;justify-content:space-between;padding:0 var(--margin,48px) 0 20px;background:rgba(13,13,13,.85);backdrop-filter:blur(18px);border-bottom:1px solid rgba(255,255,255,.07);transition:box-shadow .3s;}',
      '.nav-logo img{height:36px;width:auto;}',
      '.tl-pill{position:absolute;left:50%;transform:translateX(-50%);display:flex;align-items:center;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1);border-radius:100px;padding:4px;gap:0;overflow:visible;}',
      '.tl-item{position:relative;display:flex;align-items:center;justify-content:center;gap:.42rem;padding:.42rem .85rem;border-radius:100px;font-size:.80rem;font-weight:600;color:rgba(255,255,255,.48);text-decoration:none;transition:color .2s;cursor:pointer;z-index:1;white-space:nowrap;font-family:\'Montserrat\',Arial,sans-serif;letter-spacing:.01em;}',
      '.tl-item:hover{color:rgba(255,255,255,.88);}',
      '.tl-item.active{color:#fff;}',
      '.tl-icon{width:15px;height:15px;stroke:currentColor;fill:none;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;flex-shrink:0;}',
      '.tl-label{display:none;}',
      '#tl-indicator{position:absolute;top:4px;height:calc(100% - 8px);background:rgba(255,106,0,.10);border:1px solid rgba(255,106,0,.20);border-radius:100px;pointer-events:none;z-index:0;overflow:visible;transition:left .45s cubic-bezier(.34,1.56,.64,1),width .45s cubic-bezier(.34,1.56,.64,1);}',
      '.tl-lamp-bar{position:absolute;top:-4px;left:50%;transform:translateX(-50%);width:28px;height:3px;background:#FF6A00;border-radius:0 0 3px 3px;}',
      '.tl-lamp-glow{position:absolute;top:-14px;left:50%;transform:translateX(-50%);width:70px;height:20px;background:radial-gradient(ellipse 55% 90% at 50% 0%,rgba(255,106,0,.52),transparent);pointer-events:none;}',
      '.nav-cta{background:#FF6A00;color:#fff;font-weight:700;padding:.45rem 1.1rem;border-radius:100px;font-size:.82rem;letter-spacing:.02em;transition:background .2s,transform .2s;font-family:\'Montserrat\',Arial,sans-serif;text-decoration:none;white-space:nowrap;}',
      '.nav-cta:hover{background:#E05800;transform:translateY(-1px);}',
      '@media(min-width:860px){.tl-label{display:inline;}}',
      '@media(max-width:860px){.tl-item{padding:.42rem .72rem;}}',
      '@media(max-width:640px){.nav{padding:0 1rem;}.tl-item{padding:.42rem .6rem;}.nav-cta{display:none;}}'
    ].join('');
    document.head.appendChild(styleEl);
  }

  /* ── Nav HTML bouwen ── */
  function makeItem(item) {
    var active = item.tab === ACTIVE;
    return '<a href="' + item.href + '" class="tl-item' + (active ? ' active' : '') + '" data-tab="' + item.tab + '">' +
      '<svg class="tl-icon" viewBox="0 0 24 24">' + item.icon + '</svg>' +
      '<span class="tl-label">' + item.label + '</span>' +
      '</a>';
  }

  var navHTML =
    '<div class="nav-logo">' +
      '<a href="index.html"><img src="LOGO LINK PNG.png" alt="LINK" loading="lazy"/></a>' +
    '</div>' +
    '<div class="tl-pill" id="tl-pill">' +
      '<div id="tl-indicator"><div class="tl-lamp-bar"></div><div class="tl-lamp-glow"></div></div>' +
      ITEMS.map(makeItem).join('') +
    '</div>' +
    '<a href="index.html#aanmelden" class="nav-cta">Vroegboeking</a>';

  /* ── Nav-element vullen ── */
  function injectNav() {
    var nav = document.getElementById('nav');
    if (nav) nav.innerHTML = navHTML;
  }

  /* ── Sliding indicator logica ── */
  function runIndicator() {
    var pill      = document.getElementById('tl-pill');
    var indicator = document.getElementById('tl-indicator');
    var items     = document.querySelectorAll('.tl-item');
    if (!pill || !indicator || !items.length) return;

    function moveTo(item) {
      var pr = pill.getBoundingClientRect();
      var ir = item.getBoundingClientRect();
      indicator.style.left  = (ir.left - pr.left - 4) + 'px';
      indicator.style.width = ir.width + 'px';
    }

    /* Initialiseer zonder animatie */
    var active = pill.querySelector('.tl-item.active');
    if (active) {
      indicator.style.transition = 'none';
      requestAnimationFrame(function () {
        moveTo(active);
        requestAnimationFrame(function () {
          indicator.style.transition =
            'left .45s cubic-bezier(.34,1.56,.64,1),width .45s cubic-bezier(.34,1.56,.64,1)';
        });
      });
    }

    /* Klik → verschuif indicator */
    items.forEach(function (item) {
      item.addEventListener('click', function () {
        items.forEach(function (i) { i.classList.remove('active'); });
        item.classList.add('active');
        moveTo(item);
      });
    });

    /* Herpositioneer na resize */
    window.addEventListener('resize', function () {
      var cur = pill.querySelector('.tl-item.active');
      if (cur) {
        indicator.style.transition = 'none';
        moveTo(cur);
        requestAnimationFrame(function () {
          indicator.style.transition =
            'left .45s cubic-bezier(.34,1.56,.64,1),width .45s cubic-bezier(.34,1.56,.64,1)';
        });
      }
    });
  }

  /* ── Scroll-schaduw ── */
  function runScrollShadow() {
    var nav = document.getElementById('nav');
    if (!nav) return;
    window.addEventListener('scroll', function () {
      nav.style.boxShadow = window.scrollY > 30
        ? '0 2px 30px rgba(0,0,0,.55)'
        : 'none';
    }, { passive: true });
  }

  /* ── Initialiseer wanneer DOM gereed is ── */
  function init() {
    injectNav();
    runIndicator();
    runScrollShadow();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
