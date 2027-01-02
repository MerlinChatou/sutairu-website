// Page views and a few actions, counted by GoatCounter (https://www.goatcounter.com): no cookie,
// no third-party script. The request is built here rather than by GoatCounter's
// count.js, which also sends the screen width.

import { SITE_URL } from "../routes/docs/v1/lib/icons/iconUrl.js";

/** The site code: "abc" for https://abc.goatcounter.com. Nothing is counted while it is empty. */
export const GOATCOUNTER_CODE = "sutairu";

/** localStorage key of visitors who opted out on the legal page (the key count.js uses too). */
export const OPT_OUT_KEY = "skipgc";

const SITE_HOST = new URL(SITE_URL).hostname;

export function hasOptedOut() {
  try {
    return localStorage.getItem(OPT_OUT_KEY) === "t";
  } catch {
    return false; // Storage unavailable
  }
}

/**
 * @param {boolean} optOut
 * @returns {boolean} whether the choice was saved
 */
export function setOptOut(optOut) {
  try {
    if (optOut) localStorage.setItem(OPT_OUT_KEY, "t");
    else localStorage.removeItem(OPT_OUT_KEY);
    return true;
  } catch {
    return false;
  }
}

/**
 * Address of the request that counts a page view, or an event (its name is the path)
 * @param {{ code: string, path: string, title?: string, referrer?: string, event?: boolean }} hit
 */
export function countUrl({ code, path, title, referrer, event }) {
  const params = new URLSearchParams({ p: path });
  if (title) params.set("t", title);
  if (referrer) params.set("r", referrer);
  if (event) params.set("e", "true");
  return `https://${code}.goatcounter.com/count?${params}`;
}

/** Only real visits of the live site are counted, and only if the visitor did not opt out */
const isCounted = () => location.hostname === SITE_HOST && !navigator.webdriver && !hasOptedOut();

/** @param {Parameters<typeof countUrl>[0]} hit */
function send(hit) {
  fetch(countUrl(hit), {
    method: "POST",
    mode: "no-cors",
    credentials: "omit",
    keepalive: true,
  }).catch(() => {}); // Offline or blocked by an extension
}

/**
 * Counts a page view. Query strings are left out: they can hold what the
 * visitor typed (the icon search).
 * @param {{ referrer?: string }} [options] - the site the visitor comes from
 * @param {string} [code]
 */
export function countPageView({ referrer } = {}, code = GOATCOUNTER_CODE) {
  if (!code || !isCounted()) return;

  // /docs/latest/… and /docs/v1/… are copies: count them with their main address
  const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute("href");
  const path = new URL(canonical ?? location.href, location.href).pathname;
  send({ code, path, title: document.title, referrer });
}

/**
 * Counts an action that is not a page view. The name must never hold something
 * the visitor typed. A new kind of event has to be added to the legal page.
 * @param {string} name - "doc/layout/flex", "icon-copy/html/eye"…
 * @param {string} [code]
 */
export function countEvent(name, code = GOATCOUNTER_CODE) {
  if (!code || !isCounted()) return;
  send({ code, path: name, event: true });
}
