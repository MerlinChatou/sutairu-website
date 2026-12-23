// Checks the Design system page: its colour maths, its DESIGN.md / JSON
// exports, and that its stylesheet only reads theme variables Sutairu defines.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { customPropertyUsage } from "./helpers/css.js";
import { ROOT, readText, sutairuConfig } from "./helpers/project.js";
import {
  rgbaToHex,
  hexToRgba,
  rgbToOklch,
  formatOklch,
  contrastRatio,
  wcagLevel,
} from "../src/routes/docs/v1/lib/designSystem/color.js";
import {
  PALETTE,
  SEMANTIC,
  BUTTON_VARIANTS,
  TYPE_STYLES,
  THEME_INFO,
  buildDesignMd,
  buildTokensJson,
} from "../src/routes/docs/v1/lib/designSystem/spec.js";

const PAGE_DIR = "src/routes/docs/v1/design-system";
const COMPONENTS_DIR = "src/routes/docs/v1/components/DesignSystem";

/** @param {string} hex */
const rgba = (hex) => /** @type {import("../src/routes/docs/v1/lib/designSystem/color.js").Rgba} */ (hexToRgba(hex));

// ───────────────────────────── colour maths ─────────────────────────────

test("hex conversion round-trips, with alpha only when the colour is translucent", () => {
  assert.equal(rgbaToHex({ r: 53, g: 129, b: 246, a: 1 }), "#3581F6");
  assert.equal(rgbaToHex({ r: 0, g: 0, b: 0, a: 0.5 }), "#00000080");
  assert.deepEqual(hexToRgba("#fff"), { r: 255, g: 255, b: 255, a: 1 });
  assert.equal(rgbaToHex(rgba("#C2181D")), "#C2181D");
  assert.equal(hexToRgba("not a colour"), null);
});

test("OKLCH matches reference values", () => {
  const white = rgbToOklch(rgba("#FFFFFF"));
  assert.ok(Math.abs(white.l - 1) < 0.001 && white.c < 0.001);
  assert.equal(formatOklch(rgba("#000000")), "oklch(0.0% 0.000 0.0)");
  // Sutairu's blue is defined as oklch(62% 0.19 259)
  const blue = rgbToOklch(rgba("#3581F6"));
  assert.ok(Math.abs(blue.l - 0.62) < 0.01, `L ${blue.l}`);
  assert.ok(Math.abs(blue.c - 0.19) < 0.01, `C ${blue.c}`);
  assert.ok(Math.abs(blue.h - 259) < 1.5, `H ${blue.h}`);
});

test("contrast ratios follow WCAG 2", () => {
  assert.equal(contrastRatio(rgba("#000000"), rgba("#FFFFFF")).toFixed(2), "21.00");
  assert.equal(contrastRatio(rgba("#FFFFFF"), rgba("#FFFFFF")), 1);
  // A translucent text colour is drawn over the background first
  assert.ok(contrastRatio(rgba("#00000080"), rgba("#FFFFFF")) < contrastRatio(rgba("#000000"), rgba("#FFFFFF")));
  assert.equal(wcagLevel(7), "AAA");
  assert.equal(wcagLevel(4.5), "AA");
  assert.equal(wcagLevel(3.2), "AA Large");
  assert.equal(wcagLevel(2), "Fail");
});

// ───────────────────────────── exports ─────────────────────────────

/** What Probe.svelte measures, with made-up values. */
function fakeMeasured() {
  /** @type {Record<string, import("../src/routes/docs/v1/lib/designSystem/color.js").Rgba>} */
  const colors = {};
  const keys = [
    ...PALETTE,
    ...SEMANTIC.map((s) => s.key),
    ...BUTTON_VARIANTS.flatMap((v) =>
      ["bg", "text", "border"].flatMap((p) => ["", "-hover", "-active", "-disabled"].map((s) => `btn-${v}-${p}${s}`)).concat(`btn-${v}-outline-text`),
    ),
    "input-bg", "input-text", "input-border", "input-placeholder", "input-border-focus", "input-ring-focus",
    "input-border-valid", "input-border-invalid", "input-bg-disabled", "input-text-disabled",
    "card-bg", "card-border", "modal-bg", "modal-border", "modal-backdrop", "tip-bg", "tip-text",
    "code-bg", "code-text", "code-block-bg", "kbd-bg", "kbd-text", "kbd-border",
  ];
  keys.forEach((k, i) => (colors[k] = { r: (i * 37) % 256, g: (i * 61) % 256, b: (i * 89) % 256, a: 1 }));
  colors.primary = rgba("#3581F6");
  const type = { fontFamily: '"Inter", sans-serif', fontSize: 16, fontWeight: 400, lineHeight: 1.5, letterSpacing: 0 };
  return {
    theme: "sutairu",
    scheme: /** @type {"light"} */ ("light"),
    colors,
    typography: Object.fromEntries(TYPE_STYLES.map(({ key }) => [key, type])),
    rounded: { button: 6, input: 6, card: 12, modal: 12, tooltip: 8, code: 4, "code-block": 8, badge: 4 },
    borders: { button: 1, input: 1, card: 1 },
    shadows: { card: "rgba(0, 0, 0, 0.25) 0px 0px 1px 0px", tooltip: "none", kbd: "none" },
    padding: { button: { x: 16, y: 8 }, input: { x: 8, y: 4 }, card: { x: 16, y: 16 }, tooltip: { x: 12, y: 8 }, badge: { x: 8, y: 2 } },
  };
}

test("DESIGN.md has YAML front matter and the sections in the order the format requires", () => {
  const md = buildDesignMd(fakeMeasured(), "v1.6.1");
  const [, frontMatter, body] = md.split(/^---$/m);
  assert.ok(md.startsWith("---\n"), "front matter must open the file");
  assert.match(frontMatter, /^version: "alpha"$/m);
  assert.match(frontMatter, /^name: "Sutairu Sutairu \(light\)"$/m);
  assert.match(frontMatter, /^colors:\n {2}primary: "#3581F6"$/m, "the format requires colors.primary");
  for (const key of ["typography", "rounded", "spacing", "components"]) {
    assert.match(frontMatter, new RegExp(`^${key}:$`, "m"), `missing ${key}`);
  }
  assert.match(frontMatter, /^ {2}button-primary-hover:$/m);
  assert.doesNotMatch(md, /undefined|NaN|\[object Object\]/);

  // Each top-level key appears once (the format rejects duplicates)
  const topKeys = [...frontMatter.matchAll(/^([a-z-]+):/gm)].map((m) => m[1]);
  assert.equal(new Set(topKeys).size, topKeys.length, `duplicate keys: ${topKeys}`);

  const order = ["Overview", "Colors", "Typography", "Layout", "Elevation & Depth", "Shapes", "Components", "Do's and Don'ts"];
  const headings = [...body.matchAll(/^## (.+)$/gm)].map((m) => m[1]);
  assert.deepEqual(headings, order);
});

test("JSON export parses and carries the same tokens", () => {
  const json = JSON.parse(buildTokensJson(fakeMeasured()));
  assert.equal(json.colors.primary, "#3581F6");
  assert.equal(json.components["button-primary"].rounded, "{rounded.control}");
  assert.match(json.measuredColors.primary.oklch, /^oklch\(/);
});

test("every theme the site builds has a description", async () => {
  const config = await sutairuConfig();
  for (const theme of config.themes.split(",").map((t) => t.trim())) {
    assert.ok(THEME_INFO[theme], `no description for theme "${theme}" in designSystem/spec.js`);
  }
});

// ───────────────────────────── page stylesheet ─────────────────────────────

test("design-system.css only reads theme variables Sutairu defines", async () => {
  const config = await sutairuConfig();
  const { defined } = customPropertyUsage(readText(config.output), "--su-");
  const { readWithoutFallback } = customPropertyUsage(readText(`${PAGE_DIR}/design-system.css`), "--su-");
  const missing = [...readWithoutFallback].filter((name) => !defined.has(name));
  assert.deepEqual(missing, [], "renamed or removed in Sutairu: update design-system.css");
});

test("every ds-* hook the page uses is styled in design-system.css", () => {
  const css = readText(`${PAGE_DIR}/design-system.css`);
  const files = [path.join(PAGE_DIR, "+page.svelte"), ...fs.readdirSync(path.join(ROOT, COMPONENTS_DIR)).map((f) => path.join(COMPONENTS_DIR, f))];
  const hooks = new Set(files.flatMap((f) => [...readText(f).matchAll(/\bds-(?:pin|swatch)-[a-z-]+/g)].map((m) => m[0])));
  assert.ok(hooks.size > 0);
  for (const hook of hooks) assert.ok(css.includes(`.${hook}`), `.${hook} is used but not styled`);
});
