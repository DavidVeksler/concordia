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
  var heroVideo = document.querySelector('.hero__video');
  if (heroVideo) {
    if (reduce) heroVideo.remove();
    else { heroVideo.muted = true; var started = heroVideo.play(); if (started && started.catch) started.catch(function () { /* blocked: the poster stays */ }); }
  }
  // Home hero, concept A (growth G2 4.7). A device the 3D world refuses gets the film as the primary button, "Look around" -> /scenes/, the note
  // with "Send me the link" (share sheet, else copy the Step inside URL) and "Read the tour" -> /journey/. The checks below mirror src/fallback.ts
  // (hasWebGL2, isTouchOnly), and site:check fails if the two drift apart.
  var heroStep = document.getElementById('hero-step');
  var heroNote = document.getElementById('hero-note');
  if (heroStep && heroNote) {
    var mm = function (q) { return typeof window.matchMedia === 'function' && window.matchMedia(q).matches; };
    var webgl2 = false;
    try {
      var gl = document.createElement('canvas').getContext('webgl2');
      if (gl) { webgl2 = true; var lose = gl.getExtension('WEBGL_lose_context'); if (lose) lose.loseContext(); }
    } catch (e) { webgl2 = false; }
    var touchOnly = mm('(pointer: coarse)') && mm('(hover: none)') && navigator.maxTouchPoints > 0 && !mm('(any-pointer: fine)');
    var why = !webgl2 ? 'no-webgl2' : touchOnly ? 'touch-only' : '';
    if (why) {
      var film = document.getElementById('hero-film');
      var look = document.getElementById('hero-look');
      var read = document.getElementById('hero-read');
      var noteText = document.getElementById('hero-note-text');
      var lead = document.querySelector('[data-lead-full]');
      heroStep.hidden = true;
      if (film) { film.classList.remove('btn--ghost'); film.classList.add('btn--primary'); }
      if (look) { look.hidden = false; look.setAttribute('href', '/look/'); }
      // G12: the beach panorama is the phone's first interaction, above the film; the poster picture behind the text steps aside.
      var heroPano = document.querySelector('.hero__pano');
      if (heroPano) {
        heroPano.hidden = false;
        import('/site/js/pano.js').then(function (m) { m.mount(heroPano); }).catch(function () { /* the poster stays */ });
      }
      if (read) read.hidden = false;
      // The lead's first two sentences only: "Concordia, 2045. A million people, 384,400 km from Earth."
      if (lead) { var two = lead.textContent.match(/^(.*?\.\s.*?Earth\.)/); if (two) lead.textContent = two[1]; }
      if (noteText) noteText.textContent = why === 'no-webgl2'
        ? 'This browser has no WebGL 2, so the 3D city cannot run here.'
        : 'The full 3D city runs best on a computer.';
      heroNote.hidden = false;
      var hero = document.querySelector('[data-hero]');
      if (hero) hero.setAttribute('data-hero', why);
    }
    var send = document.getElementById('hero-send');
    var sent = document.getElementById('hero-sent');
    if (send) {
      send.addEventListener('click', function () {
        var url = new URL(heroStep.getAttribute('href'), location.href).href;
        var done = function (text) { if (sent) sent.textContent = text; };
        if (navigator.share) { navigator.share({ title: 'Concordia', text: 'A city in space you can walk through. Open it on a computer.', url: url }).catch(function () { /* dismissed */ }); return; }
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(function () { done('Link copied'); }, function () { done(url); });
        else done(url);
      });
    }
  }

  // "Watch the film (2:40)": scroll to the embed and start it in place (the link's #film anchor is the no-JS path).
  Array.prototype.forEach.call(document.querySelectorAll('[data-film-play]'), function (link) {
    link.addEventListener('click', function (e) {
      var target = document.getElementById('film');
      var frame = target && target.querySelector('iframe');
      if (!frame) return;
      e.preventDefault();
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
    }).catch(function () { /* fallback paragraph remains */ });
  });
})();
