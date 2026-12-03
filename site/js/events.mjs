// Anonymous funnel events (growth G1, docs/specs/growth-g1-event-analytics-spec.md). Shared by the site (/site/js/site-events.mjs) and the
// simulation (src/sim-events.ts imports this file by relative path). Sends one small JSON body per event to the same-origin POST /e
// (workers/site/events.js). No cookies: a random visit id in sessionStorage joins one visit's events, and a first-seen day in localStorage
// becomes the `returning` bucket on the device. Silent under automation (navigator.webdriver), the raw `?render=1` and Do Not Track.
// Body: { e: name, v: visit id, d: device, s: source, r: returning, c: campaign, p: path group, k: { event keys }, n: [numbers], f: 1|0 }.
// Kept under 2 KB minified (events:check EV12).

const KEY = 'cvisit';
const SEEN = 'cfirst';
const tryOr = (f, x) => { try { return f(); } catch { return x; } };

/** True when nothing may be sent: automation, render mode or Do Not Track. */
export const silenced = () => tryOr(() => !!navigator.webdriver || /[?&]render=1(&|$)/.test(location.search) || navigator.doNotTrack === '1', true);

/** phone, tablet or desktop: a touch-only device (the src/fallback.ts test) splits on its short screen side. */
export function deviceClass(w = window) {
  const mm = (q) => !!w.matchMedia?.(q).matches;
  if (!(mm('(pointer: coarse)') && mm('(hover: none)') && w.navigator.maxTouchPoints > 0 && !mm('(any-pointer: fine)'))) return 'desktop';
  return Math.min(w.screen.width, w.screen.height) < 600 ? 'phone' : 'tablet';
}

const RULES = [
  ['search', /\b(google|bing|duckduckgo|yahoo|yandex|baidu|ecosia|kagi|brave)\./],
  ['social', /\b(t|x|twitter|facebook|reddit|youtu(be)?|linkedin|instagram|tiktok|bsky|threads|ycombinator)\.\w+$/],
  ['listing', /\b(bored|theuselessweb|neal|producthunt|awwwards|webgl)\.\w+$/],
];

/** direct, search, social, listing, site or other, from the referrer's host only (the path is never read). */
export function sourceClass(ref = document.referrer, host = location.host) {
  const h = tryOr(() => (ref ? new URL(ref).host : ''), '?');
  if (!h) return 'direct';
  if (h === host) return 'site';
  const hit = RULES.find(([, re]) => re.test(h));
  return hit ? hit[0] : 'other';
}

/** The first path segment, or `home` for / (the Worker files anything odd under `other`). */
const pathGroup = (path = location.pathname) => path.split('/')[1] || 'home';

/** new, week or older, from the day this device first sent a visit (D5). */
export const returningBucket = (first, today) => (!first || first >= today ? 'new' : today - first <= 7 ? 'week' : 'older');

let visit = null;
const save = () => tryOr(() => sessionStorage.setItem(KEY, JSON.stringify(visit)));

/** This tab's visit: created on the first call, kept in sessionStorage. Takes `?c=` once and removes it from the address bar. */
function currentVisit() {
  if (visit) return visit;
  visit = tryOr(() => JSON.parse(sessionStorage.getItem(KEY)), null);
  if (!visit?.v) {
    const today = Math.floor(Date.now() / 864e5);
    const first = tryOr(() => { const f = Number(localStorage.getItem(SEEN)); if (!f) localStorage.setItem(SEEN, today); return f; }, 0);
    visit = {
      v: crypto.randomUUID().replace(/-/g, '').slice(0, 16),
      d: deviceClass(), s: sourceClass(), r: returningBucket(first, today), c: '', seen: [],
    };
  }
  tryOr(() => {
    const url = new URL(location.href);
    const code = url.searchParams.get('c');
    if (code === null) return;
    if (/^[\w-]{1,24}$/.test(code)) visit.c ||= code.toLowerCase();
    url.searchParams.delete('c');
    history.replaceState(history.state, '', url);
  });
  save();
  return visit;
}

/** Fire and forget; never throws or retries. `nums` are up to two bucketed numbers. */
export function track(name, keys = {}, nums = []) {
  return tryOr(() => {
    if (silenced()) return false;
    const v = currentVisit();
    const f = v.seen.includes(name) ? 0 : 1;
    if (f) { v.seen.push(name); save(); }
    const body = JSON.stringify({ e: name, v: v.v, d: v.d, s: v.s, r: v.r, c: v.c, p: pathGroup(), k: keys, n: nums, f });
    if (!navigator.sendBeacon?.('/e', body)) fetch('/e', { method: 'POST', body, keepalive: true }).catch(() => {});
    return true;
  }, false);
}

/** `visit`, once per visit, from whichever page the visitor lands on first. */
export const trackVisit = () => silenced() || currentVisit().seen.includes('visit') || track('visit');
