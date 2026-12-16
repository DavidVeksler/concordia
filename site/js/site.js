// Concordia public site: mobile nav, theme toggle, widget loader, hero video motion preference. Plain script; the site reads fine without it.
(function () {
  'use strict';
  var root = document.documentElement;

  // Mobile navigation.
  var navToggle = document.getElementById('nav-toggle');
  var nav = document.getElementById('site-nav');
  if (navToggle && nav) {
    var setOpen = function (open) {
      nav.classList.toggle('is-open', open);
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    };
    navToggle.addEventListener('click', function () { setOpen(navToggle.getAttribute('aria-expanded') !== 'true'); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') { setOpen(false); navToggle.focus(); }
    });
    nav.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('a')) setOpen(false); });
  }

  // Theme toggle: flips the effective theme and remembers it (storage may be blocked, so every access is guarded).
  var themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var current = root.getAttribute('data-theme');
      if (!current) current = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
      var next = current === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) { /* ignore */ }
    });
  }

  // Basis chips: the page-level "Show basis" switch (default on, spec section 6.2). The stored choice is applied before paint by the head script.
  var basisToggle = document.getElementById('basis-toggle');
  if (basisToggle) {
    basisToggle.checked = root.getAttribute('data-basis') !== 'off';
    basisToggle.addEventListener('change', function () {
      if (basisToggle.checked) root.removeAttribute('data-basis'); else root.setAttribute('data-basis', 'off');
      try { localStorage.setItem('basis', basisToggle.checked ? 'on' : 'off'); } catch (e) { /* ignore */ }
    });
  }

  // Home hero (discovery-engagement-spec 3.1). The loop starts here, never under reduced motion (the poster stays); a device the 3D world refuses
  // gets "Read the tour" -> /journey/ and a one-line hardware note. The checks below mirror src/fallback.ts (hasWebGL2, isTouchOnly), and
  // site:check fails if the two drift apart.
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Home loop: starts after the page has loaded, so it never competes with the poster, the largest thing on screen.
  var heroVideo = document.querySelector('.hero__video');
  if (heroVideo) {
    if (reduce) heroVideo.remove();
    else {
      var startHero = function () { heroVideo.muted = true; var started = heroVideo.play(); if (started && started.catch) started.catch(function () { /* blocked: the poster stays */ }); };
      if (document.readyState === 'complete') startHero(); else window.addEventListener('load', startHero);
    }
  }
  // YouTube embeds: the player loads when its figure is about to be seen, or at once from the film button.
  var loadFrame = function (f) { if (!f.src && f.dataset.src) f.src = f.dataset.src; };
  var frames = document.querySelectorAll('.video-embed iframe[data-src]');
  if (frames.length && 'IntersectionObserver' in window) {
    var frameObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { loadFrame(en.target); frameObserver.unobserve(en.target); } });
    }, { rootMargin: '300px 0px' });
    Array.prototype.forEach.call(frames, function (f) { frameObserver.observe(f); });
  } else Array.prototype.forEach.call(frames, loadFrame);
  // Moving figures load and play only near the viewport; the still underneath shows until then.
  var loops = document.querySelectorAll('.figure__video');
  if (reduce) Array.prototype.forEach.call(loops, function (v) { v.remove(); });
  else if (loops.length && 'IntersectionObserver' in window) {
    var loopObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) { en.target.pause(); return; }
        var p = en.target.play(); if (p && p.catch) p.catch(function () { /* blocked: the still stays */ });
      });
    }, { rootMargin: '200px 0px' });
    Array.prototype.forEach.call(loops, function (v) { v.muted = true; loopObserver.observe(v); });
  }
  // The hero's device probe and its phone layout are in hero.js, inlined after the hero (it must run before the page below is painted).

  // "Watch the film (2:40)": scroll to the embed and start it in place (the link's #film anchor is the no-JS path).
  Array.prototype.forEach.call(document.querySelectorAll('[data-film-play]'), function (link) {
    link.addEventListener('click', function (e) {
      var target = document.getElementById('film');
      var frame = target && target.querySelector('iframe');
      if (!frame) return;
      e.preventDefault();
      loadFrame(frame);
      if (!/autoplay=1/.test(frame.src)) frame.src = frame.src + (frame.src.indexOf('?') < 0 ? '?' : '&') + 'autoplay=1';
      frame.setAttribute('loading', 'eager');
      target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      try { frame.focus({ preventScroll: true }); } catch (err) { /* old browsers */ }
    });
  });

  // Floating "Jump to the calculator" button: shown until the calculator itself is on screen, then hidden (and kept out of the tab order).
  var calcJump = document.querySelector('[data-calc-jump]');
  if (calcJump) {
    var calcAnchor = document.getElementById(calcJump.getAttribute('data-calc-jump'));
    var calcBox = calcAnchor && calcAnchor.parentNode.querySelector('#' + calcAnchor.id + ' ~ .widget');
    if (calcBox && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        var seen = entries[entries.length - 1].isIntersecting;
        calcJump.classList.toggle('is-hidden', seen);
        if (seen) calcJump.setAttribute('tabindex', '-1'); else calcJump.removeAttribute('tabindex');
      }, { rootMargin: '-140px 0px -140px 0px' }).observe(calcBox);
    }
  }

  // Widgets (card 5): each exports mount(el) from /site/js/widgets/<name>.js; the static fallback paragraph stays if loading fails.
  var widgets = document.querySelectorAll('[data-widget]');
  Array.prototype.forEach.call(widgets, function (el) {
    var name = el.getAttribute('data-widget');
    if (!/^[a-z0-9-]+$/.test(name)) return;
    import('/site/js/widgets/' + name + '.js').then(function (m) {
      if (m && typeof m.mount === 'function') { el.innerHTML = ''; m.mount(el); }
      el.setAttribute('data-live', '');
    }).catch(function () { el.setAttribute('data-live', ''); /* fallback paragraph remains */ });
  });
})();
