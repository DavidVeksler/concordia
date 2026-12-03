// Site funnel events (growth G1): `visit` on the visit's first page, `hero_cta` and `dest_card` from a link's data-event="<event>:<key>",
// and `outbound` for links to another host. Loaded on every page by scripts/site/templates.mjs; the transport is ./events.mjs.
import { track, trackVisit } from './events.mjs';

trackVisit();
document.addEventListener('click', (e) => {
  const a = e.target instanceof Element ? e.target.closest('a[href], button[data-event]') : null;
  if (!a) return;
  const tag = a.getAttribute('data-event');
  if (tag) {
    const [name, key] = tag.split(':');
    if (name === 'hero_cta') track('hero_cta', { button: key });
    else if (name === 'dest_card') track('dest_card', { id: key });
    return;
  }
  try {
    const url = new URL(a.getAttribute('href'), location.href);
    if (/^https?:$/.test(url.protocol) && url.host !== location.host) track('outbound', { host: url.host.replace(/^www\./, '') });
  } catch (err) { /* not a URL */ }
}, { capture: true });
