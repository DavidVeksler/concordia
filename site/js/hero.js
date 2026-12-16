// Home hero on a device the 3D world refuses. Inlined right after the hero by scripts/site/templates.mjs (homeHeroHtml), not loaded as a
// file: run later, it makes the hero taller after first paint and pushes the whole page down (layout shift 0.21 on a phone, 2026-12-15).
(function () {
  'use strict';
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
      var loop = document.querySelector('.hero__video');
      if (loop) loop.remove(); // the panorama stands in front of it, so a phone would download it for nothing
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
        // Its six faces load after the page does; until then the panorama's own poster holds the space.
        var mountPano = function () { import('/site/js/pano.js').then(function (m) { m.mount(heroPano); }).catch(function () { /* the poster stays */ }); };
        if (document.readyState === 'complete') mountPano(); else window.addEventListener('load', mountPano);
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
})();
