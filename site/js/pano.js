// Look-around panorama viewer (growth G12, docs/specs/growth-redesign-spec.md section 4). No dependencies and no WebGL: six cube faces
// (public/site/pano/<id>/{front,right,back,left,up,down}.webp) on a CSS 3D cube seen from its centre.
//   Desktop: drag to look in any direction.   Phone: drag sideways to turn; "Look with your phone" uses the tilt for up and down.
// The stage has touch-action: pan-y, so a vertical swipe scrolls the page (the viewer never traps scrolling), and it takes no wheel events.
// After 5 s of looking it sends the G1 event pano_look once. mount(el) reads el.dataset.pano (the place id).
import { track } from './events.mjs';

const FACES = ['front', 'right', 'back', 'left', 'up', 'down'];
// Face placement on a cube of edge S around the eye; the camera looks along -z. Measured against the renders (pano-qa PQ1 checks the seams).
const PLACE = {
  front: 'translateZ(-H)',
  right: 'rotateY(-90deg) translateZ(-H)',
  back: 'rotateY(180deg) translateZ(-H)',
  left: 'rotateY(90deg) translateZ(-H)',
  up: 'rotateX(-90deg) translateZ(-H)',
  down: 'rotateX(90deg) translateZ(-H)',
};
const FOV = 75; // vertical, degrees
const LOOK_EVENT_S = 5;

export function mount(el) {
  const id = el.dataset.pano;
  if (!/^[a-z0-9-]+$/.test(id || '')) return null;
  const stage = document.createElement('div');
  stage.className = 'pano__stage';
  stage.setAttribute('role', 'img');
  stage.setAttribute('aria-label', el.dataset.alt || 'A look-around view of Concordia');
  stage.tabIndex = 0;
  const cube = document.createElement('div');
  cube.className = 'pano__cube';
  // Each face is four tiles: a face beside or behind the eye crosses the eye's plane, and a browser culls a whole element that does; with
  // the tile edges on that plane no tile straddles it. Tiles are divs with the face as a background, positioned in draw().
  const tiles = [];
  let loaded = 0;
  for (const face of FACES) {
    const src = `/site/pano/${id}/${face}.webp`;
    const probe = new Image();
    probe.onload = () => { loaded += 1; if (loaded === FACES.length) el.classList.add('pano--loaded'); };
    probe.src = src;
    for (const [ix, iy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) {
      const tile = document.createElement('div');
      tile.className = `pano__tile pano__tile--${face}`;
      tile.style.backgroundImage = `url("${src}")`;
      cube.append(tile);
      tiles.push({ face, ix, iy, tile });
    }
  }
  stage.append(cube);
  el.querySelector('.pano__poster')?.remove();
  el.prepend(stage);
  el.classList.add('pano--live');

  let yaw = Number(el.dataset.yaw || 0);
  let pitch = Number(el.dataset.pitch || 0);
  let size = 0;
  const layout = () => {
    const w = stage.clientWidth, h = stage.clientHeight;
    const persp = h / 2 / Math.tan((FOV * Math.PI) / 360);
    size = persp * 2;
    stage.style.perspective = `${persp}px`;
    cube.style.width = cube.style.height = `${size}px`;
    cube.style.left = `${(w - size) / 2}px`;
    cube.style.top = `${(h - size) / 2}px`;
    const half = size / 2;
    for (const { face, ix, iy, tile } of tiles) {
      Object.assign(tile.style, { width: `${half + 1}px`, height: `${half + 1}px`, left: `${ix * half}px`, top: `${iy * half}px`,
        backgroundSize: `${size}px ${size}px`, backgroundPosition: `${-ix * half}px ${-iy * half}px`,
        transformOrigin: `${half - ix * half}px ${half - iy * half}px` });
      tile.style.transform = PLACE[face].replace('-H', `${-half + 0.5}px`);
    }
    draw();
  };
  const draw = () => {
    pitch = Math.max(-89, Math.min(89, pitch));
    cube.style.transform = `translateZ(${size / 2}px) rotateX(${pitch}deg) rotateY(${yaw}deg)`;
  };
  // Looking time for pano_look: a run of drags or tilts; gaps over 1 s break it, a lone event counts a quarter second.
  let lookMs = 0, lastLook = 0, sent = false;
  const looked = () => {
    const now = performance.now();
    lookMs += lastLook && now - lastLook < 1000 ? now - lastLook : 250;
    lastLook = now;
    el.classList.add('pano--used');
    if (!sent && lookMs >= LOOK_EVENT_S * 1000) { sent = true; track('pano_look', { place: id }); }
  };
  const degPerPx = () => FOV / Math.max(1, stage.clientHeight);

  let drag = null;
  stage.addEventListener('pointerdown', (e) => {
    if (e.button !== undefined && e.button > 0) return;
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, touch: e.pointerType === 'touch' };
    try { stage.setPointerCapture(e.pointerId); } catch (err) { /* synthetic */ }
  });
  stage.addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const k = degPerPx();
    yaw += (e.clientX - drag.x) * k;
    if (!drag.touch) pitch += (e.clientY - drag.y) * k; // on a touch screen the vertical swipe belongs to the page
    drag.x = e.clientX; drag.y = e.clientY;
    draw();
    looked();
  });
  const end = (e) => { if (drag && e.pointerId === drag.id) drag = null; };
  stage.addEventListener('pointerup', end);
  stage.addEventListener('pointercancel', end);
  stage.addEventListener('keydown', (e) => {
    const step = { ArrowLeft: [8, 0], ArrowRight: [-8, 0], ArrowUp: [0, 6], ArrowDown: [0, -6] }[e.key];
    if (!step) return;
    e.preventDefault();
    yaw += step[0]; pitch += step[1]; draw(); looked();
  });

  // Tilt: on a phone, the pitch follows the phone (beta 90 = held upright = level). iOS asks permission on a tap.
  const tilt = el.querySelector('.pano__tilt');
  const onTilt = (e) => {
    if (e.beta == null) return;
    pitch = Math.max(-89, Math.min(89, e.beta - 90));
    draw();
    looked();
  };
  const startTilt = () => {
    window.addEventListener('deviceorientation', onTilt);
    if (tilt) { tilt.textContent = 'Tilt your phone to look up'; tilt.disabled = true; }
  };
  if (tilt && 'DeviceOrientationEvent' in window && matchMedia('(pointer: coarse)').matches) {
    tilt.hidden = false;
    tilt.addEventListener('click', () => {
      const ask = window.DeviceOrientationEvent.requestPermission;
      const refused = () => { tilt.textContent = 'Tilt is off: drag to look'; tilt.disabled = true; };
      if (typeof ask === 'function') ask.call(window.DeviceOrientationEvent).then((r) => { if (r === 'granted') startTilt(); else refused(); }).catch(refused);
      else startTilt();
    });
  }
  window.addEventListener('resize', layout);
  layout();
  const api = { get loaded() { return loaded === FACES.length; }, get yaw() { return yaw; }, get pitch() { return pitch; }, get lookMs() { return lookMs; }, set: (y, p) => { yaw = y; pitch = p; draw(); }, tilt: onTilt };
  el.__pano = api;
  return api;
}

// Self-mount: every [data-pano] on the page (the /look/ pages and the phone home hero load this file as a module).
for (const el of document.querySelectorAll('[data-pano]:not([data-pano-manual])')) mount(el);
