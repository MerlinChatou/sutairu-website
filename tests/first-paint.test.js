// Runs the inline script of src/app.html, which applies the saved theme and
// color scheme before the first paint.
import { test } from "node:test";
import assert from "node:assert/strict";
import vm from "node:vm";
import { readText } from "./helpers/project.js";

const html = readText("src/app.html");
const script = html.match(/<script>([\s\S]*?)<\/script>/)?.[1] ?? "";

/** @param {{ stored?: Record<string, string> | null, systemDark?: boolean }} options */
function run({ stored = {}, systemDark = false }) {
  const dataset = {};
  const meta = {};
  vm.runInNewContext(script, {
    document: { documentElement: { dataset }, querySelector: () => meta },
    matchMedia: () => ({ matches: systemDark }),
    localStorage: {
      getItem(key) {
        if (!stored) throw new Error("storage blocked");
        return stored[key] ?? null;
      },
    },
  });
  return [dataset.theme, dataset.colorScheme, meta.content];
}

const KEY = "merlin-chatou-color-scheme";

test("the saved theme and color scheme are applied", () => {
  assert.deepEqual(run({ stored: { theme: "swiss", [KEY]: "dark" } }), ["swiss", "dark", "dark"]);
  assert.deepEqual(run({ stored: { [KEY]: "light" }, systemDark: true }), ["sutairu", "light", "light"]);
});

test("without a saved choice, or without storage, the system decides", () => {
  assert.deepEqual(run({ systemDark: true }), ["sutairu", "dark", "dark"]);
  assert.deepEqual(run({ stored: { [KEY]: "light dark" }, systemDark: true }), ["sutairu", "dark", "dark"]);
  assert.deepEqual(run({ stored: null }), ["sutairu", "light", "light"]);
});

test("the script runs before the stylesheets and reads the keys the site writes", () => {
  assert.ok(html.indexOf("<script>") < html.indexOf("%sveltekit.head%"));
  assert.match(readText("src/routes/docs/v1/lib/theme.js"), /localStorage\.setItem\('theme'/);
  assert.match(readText("node_modules/@merlin-chatou/color-scheme/index.js"), /STORAGE_KEY = "merlin-chatou-color-scheme"/);
});

test("the navbar has the hooks the second script fills in", () => {
  const selector = readText("src/routes/docs/v1/components/ColorSchemeSelector.svelte");
  const choices = [...selector.matchAll(/data-scheme-choice="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(choices, ["light", "light dark", "dark"]);
  // Both mark the chosen button with the class Sutairu styles
  assert.equal(selector.match(/class:selected=/g)?.length, 3);
  assert.match(html, /classList\.toggle\("selected"/);
  assert.match(readText("src/routes/docs/v1/lib/generated/sutairu-v1.css"), /\.btn-primary\.selected/);
  assert.match(readText("src/routes/docs/v1/components/Themes/ThemeBadge.svelte"), /data-theme-label/);
  assert.ok(html.lastIndexOf("<script>") > html.indexOf("%sveltekit.body%"));
});

test("an icon URL shows its modal from the first paint, without hiding it again", () => {
  const dir = "src/routes/docs/v1/components/Icons";
  const page = readText(`${dir}/IconsPage.svelte`);
  assert.ok(page.indexOf("<IconModal ") < page.indexOf("<IconResults "), "the modal must come before the list");
  // Sutairu finishes opening a modal when an animation with this prefix ends
  assert.match(readText(`${dir}/IconModal.svelte`), /--su-modal-animation: su-modal-animation-still;/);
  assert.match(readText("node_modules/@merlin-chatou/sutairu/lib/Modal.js"), /startsWith\("su-modal-animation-"\)/);
});
