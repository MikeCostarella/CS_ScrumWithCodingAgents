// Fleet standard `copy-link-query`, in the course sites' own address shape.
//
// A course site's "#" address is a page, then an optional spot on it:
//
//     #/m/m02/notes?s=topic-3        (module 2's lecture notes, at topic 3)
//     #/search?q=ruleset             (the search page, with its term)
//
// and this turns it into a link with no "#" in it, and back:
//
//     ?page=m/m02/notes&s=topic-3
//     ?page=search&q=ruleset
//
// Copy link hands out the query form, because some places a link is pasted
// (posts, messages, mail programs, Blackboard, link shorteners) cut it off at
// the "#", and the site then opens on its front page with nothing wrong on screen.
//
// The same file is used unchanged in every course site: it does not know the
// site's pages, it only carries whatever page the address names.
// Kept in FleetStandards/templates/course-copy-link/.

/** The names a course link carries: the page, the section on it, the search term. */
const KEYS = ['page', 's', 'q'] as const;

/** "#/m/m02/notes?s=topic-3" -> "?page=m/m02/notes&s=topic-3". "" for the front page. */
export function hashToQuery(hash: string = window.location.hash, section?: string | null): string {
  const raw = hash.replace(/^#\/?/, '');
  const qi = raw.indexOf('?');
  const page = (qi === -1 ? raw : raw.slice(0, qi)).replace(/^\/+|\/+$/g, '');
  const inHash = new URLSearchParams(qi === -1 ? '' : raw.slice(qi + 1));
  const out = new URLSearchParams();
  if (page) out.set('page', dec(page));
  // `section` (the spot being read) wins over the one the address arrived with;
  // null means "the top of the page", undefined means "whatever the address says".
  const s = section === undefined ? inHash.get('s') : section;
  if (s) out.set('s', s);
  const q = inHash.get('q');
  if (q) out.set('q', q);
  const qs = tidy(out);
  return qs ? `?${qs}` : '';
}

/**
 * "?page=m/m02/notes&s=topic-3" -> "#/m/m02/notes?s=topic-3".
 * null when the address names neither a page nor a section (a tracker's
 * ?utm_source= alone is not a link into the course).
 */
export function queryToHash(search: string = window.location.search): string | null {
  const p = new URLSearchParams(search);
  const page = (p.get('page') ?? '').replace(/^[#/]+|\/+$/g, '');
  const s = p.get('s');
  if (!page && !s) return null;
  const rest = new URLSearchParams();
  if (s) rest.set('s', s);
  const q = p.get('q');
  if (q) rest.set('q', q);
  const qs = tidy(rest);
  return `#/${page.split('/').map(enc).join('/')}${qs ? `?${qs}` : ''}`;
}

/**
 * The section being read right now: the last one whose top has reached the
 * bar across the top of the page. null at the top of a page.
 *
 * This is what makes a copied link a deep link: scroll to Lab 2A, press Copy
 * link, and whoever opens it lands on Lab 2A, not on the top of Module 2.
 */
export function sectionInView(): string | null {
  try {
    const main = document.querySelector('main') ?? document.body;
    const bar = document.querySelector('.masthead');
    const line = (bar ? bar.getBoundingClientRect().bottom : 0) + 12;
    const usable = (el: Element) =>
      el.id !== 'top' &&
      !el.closest('svg, dialog, [role="dialog"], form') &&
      !/^(INPUT|SELECT|TEXTAREA|LABEL|BUTTON)$/.test(el.tagName) &&
      (el as HTMLElement).offsetParent !== null;

    // Arrived by a link to a section and it is still on screen: keep that one.
    // (A section near the foot of a page can never reach the top bar.)
    const hash = window.location.hash;
    const qi = hash.indexOf('?');
    const came = qi === -1 ? null : new URLSearchParams(hash.slice(qi + 1)).get('s');
    if (came) {
      const el = document.getElementById(came);
      if (el && main.contains(el)) {
        const top = el.getBoundingClientRect().top;
        if (top >= 0 && top < window.innerHeight * 0.5) return came;
      }
    }

    if (window.scrollY < 40) return null;
    let found: string | null = null;
    for (const el of Array.from(main.querySelectorAll('[id]'))) {
      if (!usable(el)) continue;
      if (el.getBoundingClientRect().top <= line) found = el.id;
      else if (found) break;
    }
    return found;
  } catch {
    return null;
  }
}

/**
 * The page now showing, at the spot being read, as a link with no "#" to pass
 * on. Every Copy link button copies this.
 */
export function queryLink(): string {
  const mine = new URLSearchParams(hashToQuery(window.location.hash, sectionInView()).replace(/^\?/, ''));
  // Anything else already in the address (a tracker, say) is left as it was.
  const keep = new URLSearchParams(window.location.search);
  for (const k of KEYS) keep.delete(k);
  for (const k of KEYS) {
    const v = mine.get(k);
    if (v) keep.set(k, v);
  }
  const qs = tidy(keep);
  return `${location.origin}${location.pathname}${qs ? `?${qs}` : ''}`;
}

/**
 * Opened from a query link: move it into the "#" form before anything reads
 * the address. Called once in main.tsx, before the app renders, so the app's
 * own router sees the hash it expects. A "#" link is left alone, so the old
 * links keep working.
 */
export function adoptQueryLink(): void {
  try {
    if (window.location.hash.length > 1) return;
    const hash = queryToHash();
    if (!hash) return;
    const keep = new URLSearchParams(window.location.search);
    for (const k of KEYS) keep.delete(k);
    const left = keep.toString();
    history.replaceState(null, '', `${location.pathname}${left ? `?${left}` : ''}${hash}`);
  } catch {
    /* an address the browser will not rewrite: the site opens on its front page */
  }
}

/** Slashes stay readable (page=m/m02/notes) and a space is %20, never "+". */
function tidy(p: URLSearchParams): string {
  return p.toString().replace(/%2F/gi, '/').replace(/\+/g, '%20');
}
function dec(v: string): string {
  try {
    return decodeURIComponent(v);
  } catch {
    return v; // a stray % in a pasted link: use it as it came
  }
}
function enc(v: string): string {
  return encodeURIComponent(v);
}
