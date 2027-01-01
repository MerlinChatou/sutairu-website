// URLs of the icon pages: /icons/<name>?tab=svg

export const SITE_URL = "https://sutairu.dev";

/** Tabs of the icon modal. The first one is the default and is left out of the URL. */
export const TABS = ["html", "svg", "png", "jpg"];

/**
 * @param {string | null} value - the ?tab= parameter
 * @returns {string} a tab that exists
 */
export function parseTab(value) {
  const tab = value?.toLowerCase();
  return tab && TABS.includes(tab) ? tab : TABS[0];
}

/**
 * Path of the icon list, or of one icon
 * @param {string} base - "/icons", "/docs/v1/icons"…
 * @param {{ name?: string | null, tab?: string, query?: string | null }} [options]
 */
export function iconHref(base, { name, tab, query } = {}) {
  const params = new URLSearchParams();
  if (query) params.set("q", query);
  if (name && tab && tab !== TABS[0]) params.set("tab", tab);
  const search = params.toString();
  return base + (name ? `/${encodeURIComponent(name)}` : "") + (search ? `?${search}` : "");
}

/**
 * The address search engines should keep: the same for every docs version and tab
 * @param {string | null} [name]
 */
export const canonicalUrl = (name) => SITE_URL + iconHref("/icons", { name });
