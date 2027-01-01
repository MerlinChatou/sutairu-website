// Checks the addresses of the icon pages. Friconix redirects its icons to
// /icons/<name>, so these URLs must not change.
import { test } from "node:test";
import assert from "node:assert/strict";
import iconsMeta from "@merlin-chatou/sutairu/icons-meta" with { type: "json" };
import { TABS, canonicalUrl, iconHref, parseTab } from "../src/routes/docs/v1/lib/icons/iconUrl.js";
import { readText } from "./helpers/project.js";

test("the tab comes from the URL, and anything unknown gives the first one", () => {
  for (const tab of TABS) assert.equal(parseTab(tab), tab);
  assert.equal(parseTab("SVG"), "svg");
  for (const value of [null, "", "gif", "constructor"]) assert.equal(parseTab(value), "html", String(value));
});

test("icon links keep the search and leave the default tab out", () => {
  assert.equal(iconHref("/icons"), "/icons");
  assert.equal(iconHref("/icons", { name: "check", tab: "html" }), "/icons/check");
  assert.equal(iconHref("/icons", { name: "check", tab: "svg" }), "/icons/check?tab=svg");
  assert.equal(iconHref("/docs/v1/icons", { name: "check", tab: "png", query: "ok & go" }), "/docs/v1/icons/check?q=ok+%26+go&tab=png");
  assert.equal(iconHref("/icons", { tab: "svg", query: "ok" }), "/icons?q=ok");
});

test("the canonical address has no docs version", () => {
  assert.equal(canonicalUrl(), "https://sutairu.dev/icons");
  assert.equal(canonicalUrl("address-card-solid"), "https://sutairu.dev/icons/address-card-solid");
});

test("every icon name can be used in a URL as it is", () => {
  const odd = iconsMeta.icons.map(({ name }) => name).filter((name) => !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name));
  assert.deepEqual(odd, []);
});

test("the icons that Friconix redirects under another name exist", () => {
  const names = new Set(iconsMeta.icons.map(({ name }) => name));
  const targets = ["facebook", "git", "google", "paypal", "php", "svg", "triangle"];
  assert.deepEqual(targets.filter((name) => !names.has(name)), []);
});

test("robots.txt points to the sitemap", () => {
  assert.match(readText("static/robots.txt"), /^Sitemap: https:\/\/sutairu\.dev\/sitemap\.xml$/m);
});

test("every other page in the sitemap names its canonical address", () => {
  const pages = {
    "/": "docs/v1/+page.svelte",
    "/install": "docs/v1/install/+page.svelte",
    "/playground": "docs/v1/playground/+page.svelte",
    "/design-system": "docs/v1/design-system/+page.svelte",
    "/legal": "legal/+page.svelte",
  };
  const list = readText("src/routes/sitemap.xml/+server.js").match(/const PAGES = (\[.*?\]);/s)?.[1] ?? "[]";
  assert.deepEqual(JSON.parse(list), Object.keys(pages));
  for (const [path, file] of Object.entries(pages)) {
    assert.ok(readText(`src/routes/${file}`).includes(`<link rel="canonical" href={SITE_URL + "${path}"} />`), file);
  }
});
