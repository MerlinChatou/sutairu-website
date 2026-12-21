// Regenerates the site CSS with the installed Sutairu and checks that the
// committed files match it and are internally consistent.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { normalizeCss, customPropertyUsage } from "./helpers/css.js";
import { ROOT, SUTAIRU_DIR, readJson, readText, sutairuConfig, sutairuPackage } from "./helpers/project.js";

// Variables Sutairu itself reads without a fallback but no theme defines yet.
// They mirror KNOWN_UNDEFINED in Sutairu's own test/themes.test.js. Remove an
// entry once a Sutairu release defines it.
const KNOWN_UNDEFINED = new Set([
  "--su-btn-link-outline-focus-visible",
  "--su-btn-shadow",
  "--su-kbd-shadow",
]);

const THEME_FILES = ["core", "button", "input", "modal", "card", "code", "tooltip", "typography"];

let config;
let tmp;
let fresh;

before(async () => {
  config = await sutairuConfig();
  tmp = fs.mkdtempSync(path.join(os.tmpdir(), "sutairu-website-test-"));
  const output = path.join(tmp, path.basename(config.output));
  const themesJson = path.join(tmp, path.basename(config.themesJson));
  const cli = path.join(SUTAIRU_DIR, sutairuPackage().bin.sutairu);
  const run = spawnSync(process.execPath, [cli, "--once", "-o", output, "-j", themesJson], {
    cwd: ROOT,
    encoding: "utf8",
  });
  assert.equal(run.status, 0, `sutairu failed:\n${run.stdout}\n${run.stderr}`);
  fresh = {
    css: fs.readFileSync(output, "utf8"),
    min: fs.readFileSync(output.replace(/\.css$/, ".min.css"), "utf8"),
    themes: JSON.parse(fs.readFileSync(themesJson, "utf8")),
  };
});

after(() => {
  if (tmp) fs.rmSync(tmp, { recursive: true, force: true });
});

const STALE = "is out of date with the installed Sutairu: run `npx sutairu --once` and commit the result";

test("every configured theme exists in the installed Sutairu", () => {
  const themes = config.themes.split(",").map((t) => t.trim());
  for (const theme of themes) {
    for (const file of THEME_FILES) {
      const p = path.join(SUTAIRU_DIR, "src/themes", theme, `${file}.css`);
      assert.ok(fs.existsSync(p), `theme "${theme}" is missing ${file}.css in Sutairu ${sutairuPackage().version}`);
    }
  }
});

test("the committed themes JSON matches the configured themes", () => {
  const committed = readJson(config.themesJson);
  assert.deepEqual(committed, fresh.themes, `${config.themesJson} ${STALE}`);
  assert.deepEqual(committed, config.themes.split(",").map((t) => t.trim()));
  assert.ok(committed.includes("sutairu"), "the default theme (sutairu) used by theme.js is not generated");
});

test("the committed CSS matches a fresh Sutairu build", () => {
  // Compared order-insensitively: Sutairu's rule order follows the file scan.
  assert.ok(
    normalizeCss(readText(config.output)) === normalizeCss(fresh.css),
    `${config.output} ${STALE}`,
  );
});

test("the committed minified CSS matches a fresh Sutairu build", () => {
  const minPath = config.output.replace(/\.css$/, ".min.css");
  assert.ok(normalizeCss(readText(minPath)) === normalizeCss(fresh.min), `${minPath} ${STALE}`);
});

test("every --su-* variable the CSS reads is defined", () => {
  const { defined, readWithoutFallback } = customPropertyUsage(fresh.css, "--su-");
  const missing = [...readWithoutFallback].filter((v) => !defined.has(v) && !KNOWN_UNDEFINED.has(v)).sort();
  assert.deepEqual(missing, [], `these variables are read with var() but never defined:\n  ${missing.join("\n  ")}`);
  const nowDefined = [...KNOWN_UNDEFINED].filter((v) => defined.has(v) || !readWithoutFallback.has(v));
  assert.deepEqual(nowDefined, [], "remove these from KNOWN_UNDEFINED in this test: they are now defined or unused");
});
