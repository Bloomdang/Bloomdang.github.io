/* ==========================================================================
   main.js - render nội dung từ data.js + hành vi giao diện
   (loader, header ẩn/hiện khi cuộn, tabs, menu mobile, slideshow ảnh, reveal)
   Khi chuyển sang ASP.NET MVC: phần render() có thể thay bằng Razor (@foreach),
   giữ nguyên phần hành vi (initHeader, initTabs, initMenu, initReveal...).
   ========================================================================== */
(function () {
  'use strict';

  var D = window.PORTFOLIO;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- icons ---------- */
  var feather = function (title, inner, cls, sw) {
    return '<svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (sw || 2) +
      '" stroke-linecap="round" stroke-linejoin="round" class="feather ' + (cls || '') + '"><title>' + title + '</title>' + inner + '</svg>';
  };
  var ICONS = {
    github: feather('GitHub', '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>'),
    facebook: feather('Facebook', '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>'),
    itch: '<svg xmlns="http://www.w3.org/2000/svg" role="img" viewBox="0 0 24 24" fill="currentColor"><title>itch.io</title><path d="M3.13 1.338C2.08 1.96.02 4.328 0 4.95v1.03c0 1.303 1.22 2.45 2.325 2.45 1.33 0 2.436-1.102 2.436-2.41 0 1.308 1.07 2.41 2.4 2.41 1.328 0 2.362-1.102 2.362-2.41 0 1.308 1.137 2.41 2.466 2.41h.024c1.33 0 2.466-1.102 2.466-2.41 0 1.308 1.034 2.41 2.363 2.41 1.33 0 2.4-1.102 2.4-2.41 0 1.308 1.106 2.41 2.435 2.41C22.78 8.43 24 7.282 24 5.98V4.95c-.02-.62-2.082-2.99-3.13-3.612-3.253-.114-5.508-.134-8.87-.133-3.362 0-7.945.053-8.87.133zm6.376 6.477a2.74 2.74 0 0 1-.468.602c-.5.49-1.19.795-1.947.795a2.786 2.786 0 0 1-1.95-.795c-.182-.178-.32-.37-.446-.59-.127.222-.303.412-.486.59a2.788 2.788 0 0 1-1.95.795c-.092 0-.187-.025-.264-.052-.107 1.113-.152 2.176-.168 2.95v.005l-.006 1.167c.02 2.334-.23 7.564 1.03 8.85 1.952.454 5.545.662 9.15.663 3.605 0 7.198-.21 9.15-.664 1.26-1.284 1.01-6.514 1.03-8.848l-.006-1.167v-.004c-.016-.775-.06-1.838-.168-2.95-.077.026-.172.052-.263.052a2.788 2.788 0 0 1-1.95-.795c-.184-.178-.36-.368-.486-.59-.127.22-.265.412-.447.59a2.786 2.786 0 0 1-1.95.794c-.76 0-1.446-.303-1.948-.793a2.74 2.74 0 0 1-.468-.602 2.738 2.738 0 0 1-.463.602 2.787 2.787 0 0 1-1.95.794h-.16a2.787 2.787 0 0 1-1.95-.793 2.738 2.738 0 0 1-.464-.602zm-2.004 2.59v.002c.795.002 1.5 0 2.373.953.687-.072 1.406-.108 2.125-.107.72 0 1.438.035 2.125.107.873-.953 1.578-.95 2.372-.953.376 0 1.876 0 2.92 2.934l1.123 4.028c.832 2.995-.266 3.068-1.636 3.07-2.03-.075-3.156-1.55-3.156-3.025-1.124.184-2.436.276-3.748.277-1.312 0-2.624-.093-3.748-.277 0 1.475-1.125 2.95-3.156 3.026-1.37-.004-2.468-.077-1.636-3.072l1.122-4.027c1.045-2.934 2.545-2.934 2.92-2.934zM12 12.714c-.002.002-2.14 1.964-2.523 2.662l1.4-.056v1.22c0 .056.56.033 1.123.007.562.026 1.124.05 1.124-.008v-1.22l1.4.055C14.138 14.677 12 12.713 12 12.713z"/></svg>',
    folder: feather('Folder', '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>', '', 1),
    external: feather('External Link', '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>'),
  };

  /* ---------- state ---------- */
  var lang = 'vi';
  try { lang = localStorage.getItem('lang') || 'vi'; } catch (e) {}
  if (!D.i18n[lang]) lang = 'vi';
  var first = true; // lần render đầu mới chạy animation reveal
  var slideTimers = [];

  var t = function (key) { return D.i18n[lang][key]; };
  var pick = function (obj) { return typeof obj === 'string' ? obj : obj[lang]; };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); };

  /* ---------- render ---------- */
  function renderStatic() {
    document.documentElement.lang = lang;
    $$('[data-i18n]').forEach(function (el) { el.innerHTML = t(el.getAttribute('data-i18n')); });
    $$('.lang-switch').forEach(function (b) {
      b.setAttribute('aria-label', t('langLabel'));
      $$('span[data-l]', b).forEach(function (s) { s.classList.toggle('on', s.getAttribute('data-l') === lang); });
    });
    $$('[data-email]').forEach(function (a) { a.href = 'mailto:' + D.email; if (a.hasAttribute('data-email-text')) a.textContent = D.email; });
    $('#skills').innerHTML = t('skills').map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('');
    $('#jobs-tabs').setAttribute('aria-label', t('jobsAria'));
    document.title = lang === 'vi' ? 'Đặng Thị Hồng Hoa - Lập trình game' : 'Đặng Thị Hồng Hoa - Game Developer';

    var social = D.social.map(function (s) {
      return '<li><a href="' + esc(s.url) + '" aria-label="' + esc(s.name) + '" target="_blank" rel="noreferrer">' + ICONS[s.icon] + '</a></li>';
    }).join('');
    $$('[data-social]').forEach(function (ul) { ul.innerHTML = social; });
  }

  function renderJobs() {
    var tabs = $('#jobs-tabs'), panels = $('#jobs-panels');
    var active = parseInt(tabs.getAttribute('data-active') || '0', 10);
    var th = '<div class="tab-highlight" style="--active:' + active + '"></div>';
    tabs.innerHTML = D.jobs.map(function (j, i) {
      return '<li role="presentation"><button class="tab-button' + (i === active ? ' active' : '') + '" role="tab" id="tab-' + i +
        '" aria-selected="' + (i === active) + '" aria-controls="panel-' + i + '" tabindex="' + (i === active ? 0 : -1) + '">' +
        '<span>' + esc(pick(j.tab)) + '</span></button></li>';
    }).join('') + th;
    panels.innerHTML = D.jobs.map(function (j, i) {
      return '<div class="tab-panel" role="tabpanel" id="panel-' + i + '" aria-labelledby="tab-' + i + '" tabindex="0"' + (i === active ? '' : ' hidden') + '>' +
        '<h3><span>' + esc(pick(j.title)) + '</span><span class="company"> <a href="' + esc(j.url) + '" target="_blank" rel="noreferrer" class="inline-link">' + esc(j.company) + '</a></span></h3>' +
        '<p class="range">' + esc(pick(j.range)) + '</p>' +
        '<ul class="fancy-list">' + j.bullets[lang].map(function (b) { return '<li>' + b + '</li>'; }).join('') + '</ul></div>';
    }).join('');
  }

  function linksHTML(p, cls) {
    var out = '';
    if (p.github) out += '<a href="' + esc(p.github) + '" aria-label="' + esc(t('linkGithub')) + '" target="_blank" rel="noreferrer">' + ICONS.github + '</a>';
    if (p.external) out += '<a href="' + esc(p.external) + '" aria-label="' + esc(t('linkExternal')) + '" class="external" target="_blank" rel="noreferrer">' + ICONS.external + '</a>';
    return out;
  }

  function renderFeatured() {
    slideTimers.forEach(clearInterval); slideTimers = [];
    var cls = 'reveal' + (first ? '' : ' in');
    $('#featured-list').innerHTML = D.featured.map(function (p, i) {
      var title = pick(p.title);
      var imgs = p.images.map(function (src, k) {
        return '<img src="images/' + src + '" alt="' + esc(title) + ' - ' + esc(t('shot')) + ' ' + (k + 1) + '" class="' + (k === 0 ? 'on' : '') + '">';
      }).join('');
      var dots = p.images.length > 1 ? '<div class="dots">' + p.images.map(function (_, k) {
        return '<button type="button" class="' + (k === 0 ? 'on' : '') + '" aria-label="' + esc(t('shot')) + ' ' + (k + 1) + '" data-k="' + k + '"></button>';
      }).join('') + '</div>' : '';
      var main = p.external || p.github || '';
      var titleHTML = main ? '<a href="' + esc(main) + '" target="_blank" rel="noreferrer">' + esc(title) + '</a>' : esc(title);
      return '<li class="project ' + cls + '" data-i="' + i + '">' +
        '<div class="project-content">' +
          '<p class="project-overline">' + esc(t('featuredLabel')) + ' · ' + esc(pick(p.label)) + '</p>' +
          '<h3 class="project-title">' + titleHTML + '</h3>' +
          '<div class="project-description"><p>' + pick(p.desc) + '</p>' + (p.role ? '<p class="project-role">' + esc(pick(p.role)) + '</p>' : '') + '</div>' +
          '<ul class="project-tech-list">' + p.tech.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
          '<div class="project-links">' + linksHTML(p) + '</div>' +
        '</div>' +
        '<div class="project-image"><div class="frame"><div class="shots">' + imgs + '</div></div>' + dots + '</div>' +
      '</li>';
    }).join('');
    initSlideshows();
    fitShots();
    if (first) observeReveal($$('#featured-list .reveal'));
  }

  function renderOther() {
    var cls = 'card reveal' + (first ? '' : ' in');
    $('#other-list').innerHTML = D.other.map(function (p) {
      var title = pick(p.title);
      return '<li class="' + cls + '"><div class="card-inner"><div class="card-head">' +
        '<div class="card-top"><div class="folder">' + ICONS.folder + '</div><div class="links">' + linksHTML(p) + '</div></div>' +
        '<h3 class="card-title">' + esc(title) + '</h3>' +
        '<div class="card-desc">' + pick(p.desc) + '</div></div>' +
        '<ul class="card-tech">' + p.tech.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
      '</div></li>';
    }).join('');
    if (first) observeReveal($$('#other-list .reveal'));
  }

  function renderAll() {
    renderStatic();
    renderJobs();
    renderFeatured();
    renderOther();
    initTabs();
  }

  /* ---------- reveal on scroll ---------- */
  var io = null;
  function observeReveal(els) {
    if (reduceMotion || !('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    if (!io) {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
        });
      }, { threshold: 0.15 });
    }
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---------- tabs (Hành trình) ---------- */
  function initTabs() {
    var tabs = $('#jobs-tabs');
    var buttons = $$('.tab-button', tabs);
    function activate(i, focus) {
      tabs.setAttribute('data-active', i);
      buttons.forEach(function (b, k) {
        var on = k === i;
        b.classList.toggle('active', on);
        b.setAttribute('aria-selected', on);
        b.tabIndex = on ? 0 : -1;
      });
      $$('.tab-panel', $('#jobs-panels')).forEach(function (p, k) { p.hidden = k !== i; });
      $('.tab-highlight', tabs).style.setProperty('--active', i);
      if (focus) buttons[i].focus();
    }
    buttons.forEach(function (b, i) {
      b.addEventListener('click', function () { activate(i); });
      b.addEventListener('keydown', function (e) {
        var n = buttons.length;
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); activate((i + 1) % n, true); }
        if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); activate((i - 1 + n) % n, true); }
      });
    });
  }

  /* ---------- khung ảnh theo đúng tỉ lệ ảnh gốc (không cắt ảnh) ----------
     Lấy tỉ lệ w/h nhỏ nhất trong các ảnh của game để ảnh nào cũng hiện đủ. */
  function fitShots() {
    $$('.project').forEach(function (li) {
      var shots = $('.shots', li), imgs = $$('img', shots), done = 0, min = Infinity;
      imgs.forEach(function (im) {
        var probe = new Image();
        probe.onload = function () {
          min = Math.min(min, probe.naturalWidth / probe.naturalHeight);
          if (++done === imgs.length) shots.style.aspectRatio = String(min);
        };
        probe.src = im.src;
      });
    });
  }

  /* ---------- slideshow ảnh dự án (khi có > 1 ảnh) ---------- */
  function initSlideshows() {
    $$('.project').forEach(function (li) {
      var imgs = $$('.shots img', li);
      if (imgs.length < 2) return;
      var dots = $$('.dots button', li), idx = 0, paused = false;
      function show(k) {
        idx = k;
        imgs.forEach(function (im, n) { im.classList.toggle('on', n === k); });
        dots.forEach(function (d, n) { d.classList.toggle('on', n === k); });
      }
      dots.forEach(function (d) { d.addEventListener('click', function (e) { e.preventDefault(); show(+d.getAttribute('data-k')); }); });
      li.addEventListener('mouseenter', function () { paused = true; });
      li.addEventListener('mouseleave', function () { paused = false; });
      if (!reduceMotion) slideTimers.push(setInterval(function () { if (!paused) show((idx + 1) % imgs.length); }, 2500));
    });
  }

  /* ---------- header: ẩn khi cuộn xuống, hiện khi cuộn lên ---------- */
  function initHeader() {
    var header = $('#header'), lastY = window.pageYOffset, ticking = false;
    function update() {
      var y = window.pageYOffset;
      header.classList.toggle('scrolled', y > 50);
      if (!reduceMotion) header.classList.toggle('hide', y > lastY && y > 100 && !document.body.classList.contains('blur'));
      lastY = y; ticking = false;
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  }

  /* ---------- menu mobile ---------- */
  function initMenu() {
    var menu = $('.menu'), btn = $('.hamburger');
    function set(open) {
      menu.classList.toggle('menu-open', open);
      document.body.classList.toggle('blur', open);
      btn.setAttribute('aria-expanded', open);
    }
    btn.addEventListener('click', function () { set(!menu.classList.contains('menu-open')); });
    $$('.sidebar a').forEach(function (a) { a.addEventListener('click', function () { set(false); }); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
    document.addEventListener('click', function (e) {
      if (menu.classList.contains('menu-open') && !e.target.closest('.menu') && !e.target.closest('.sidebar')) set(false);
    });
    window.addEventListener('resize', function () { if (window.innerWidth > 768) set(false); });
  }

  /* ---------- đổi ngôn ngữ ---------- */
  function initLang() {
    $$('.lang-switch').forEach(function (b) {
      b.addEventListener('click', function () {
        lang = lang === 'vi' ? 'en' : 'vi';
        try { localStorage.setItem('lang', lang); } catch (e) {}
        renderAll();
      });
    });
  }

  /* ---------- khởi động ---------- */
  function boot() {
    renderAll();
    initHeader();
    initMenu();
    initLang();
    var delay = reduceMotion ? 0 : 2800; // thời gian chạy loader
    observeReveal($$('.reveal')); // các khối tĩnh trong HTML (dự án / thẻ đã được observe lúc render)
    setTimeout(function () {
      var loader = $('.loader');
      if (loader) loader.classList.add('done');
      document.body.classList.remove('hidden');
      $$('.fade').forEach(function (e) { e.classList.add('in'); });
      $$('.hero .fadeup').forEach(function (e, i) { e.style.transitionDelay = (i + 1) * 100 + 'ms'; e.classList.add('in'); });
      first = false;
    }, delay);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
