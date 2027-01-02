// Page views are sent to GoatCounter from the live site only, without cookies,
// query strings or visitors who opted out.
import { test } from "node:test";
import assert from "node:assert/strict";
import { GOATCOUNTER_CODE, OPT_OUT_KEY, countEvent, countPageView, countUrl } from "../src/lib/analytics.js";
import { readText, rootPackage } from "./helpers/project.js";

/** Runs countPageView in a fake page and returns the requests it makes. */
function count(t, { url = "https://sutairu.dev/icons?q=secret", canonical, optedOut, webdriver = false, referrer, event, code = "test" } = {}) {
  const requests = [];
  const globals = {
    location: new URL(url),
    navigator: { webdriver },
    localStorage: { getItem: (key) => (optedOut && key === OPT_OUT_KEY ? "t" : null) },
    document: {
      title: "Icons",
      querySelector: () => (canonical ? { getAttribute: () => canonical } : null),
    },
    fetch: async (address, options) => void requests.push({ url: new URL(address), options }),
  };
  for (const [name, value] of Object.entries(globals)) {
    const before = Object.getOwnPropertyDescriptor(globalThis, name);
    Object.defineProperty(globalThis, name, { value, configurable: true, writable: true });
    t.after(() => (before ? Object.defineProperty(globalThis, name, before) : delete globalThis[name]));
  }
  if (event) countEvent(event, code);
  else countPageView({ referrer }, code);
  return requests;
}

test("a page view has the path, title and referrer, and no query string or cookie", (t) => {
  const [request, ...others] = count(t, { referrer: "https://example.com/" });
  assert.equal(others.length, 0);
  assert.equal(request.url.origin + request.url.pathname, "https://test.goatcounter.com/count");
  assert.deepEqual(Object.fromEntries(request.url.searchParams), { p: "/icons", t: "Icons", r: "https://example.com/" });
  assert.equal(request.options.credentials, "omit");
});

test("a copy of a page is counted with its main address", (t) => {
  const [request] = count(t, { url: "https://sutairu.dev/docs/v1/icons", canonical: "https://sutairu.dev/icons" });
  assert.equal(request.url.searchParams.get("p"), "/icons");
});

test("nothing is sent outside the live site, after an opt-out, by a robot or without a site code", (t) => {
  assert.equal(count(t, { url: "http://localhost:5173/" }).length, 0);
  assert.equal(count(t, { optedOut: true }).length, 0);
  assert.equal(count(t, { webdriver: true }).length, 0);
  assert.equal(count(t, { code: "" }).length, 0);
});

test("an event has its name only, and follows the same rules as page views", (t) => {
  const event = "icon-copy/html/eye";
  const [request] = count(t, { event });
  assert.deepEqual(Object.fromEntries(request.url.searchParams), { p: event, e: "true" });
  assert.equal(request.options.credentials, "omit");
  assert.equal(count(t, { event, optedOut: true }).length, 0);
  assert.equal(count(t, { event, url: "http://localhost:5173/" }).length, 0);
  assert.equal(count(t, { event, webdriver: true }).length, 0);
});

test("the site code is a name, not an address", () => {
  assert.match(GOATCOUNTER_CODE, /^[a-z0-9-]*$/);
  assert.equal(countUrl({ code: "abc", path: "/" }), "https://abc.goatcounter.com/count?p=%2F");
});

test("Firebase Analytics is gone and the legal page offers the opt-out", () => {
  assert.equal(rootPackage().dependencies.firebase, undefined);
  assert.match(readText("src/routes/legal/content.md"), /<AnalyticsOptOut \/>/);
});
