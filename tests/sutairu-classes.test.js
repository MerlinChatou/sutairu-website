// Checks that the classes the site uses still produce CSS with the installed
// Sutairu, and that the Sutairu JavaScript APIs the site imports still exist.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { ROOT, compileCSS, scanSiteClasses } from "./helpers/project.js";

const BASELINE = path.join(ROOT, "tests/fixtures/unresolved-classes.json");

// Fragments of Svelte expressions ({isLoading ? …}, i-${name}, src=…) that the
// scanner picks up from dynamic class attributes. They are not class names.
const isExpressionFragment = (cls) => /[{}$=]/.test(cls);

test("every class used on the site still generates CSS", async (t) => {
  const usage = await scanSiteClasses();
  assert.ok(usage.size > 100, `only ${usage.size} classes found: the scanner or sutairu.config.js changed`);

  const compile = await compileCSS();
  const empty = compile([]);
  const unresolved = [...usage.keys()]
    .filter((cls) => !isExpressionFragment(cls) && compile([cls]) === empty)
    .sort();

  if (process.env.UPDATE_BASELINE) {
    const data = JSON.parse(fs.readFileSync(BASELINE, "utf8"));
    data.classes = unresolved;
    fs.writeFileSync(BASELINE, JSON.stringify(data, null, 2) + "\n");
    t.diagnostic(`baseline rewritten with ${unresolved.length} classes`);
    return;
  }

  const known = new Set(JSON.parse(fs.readFileSync(BASELINE, "utf8")).classes);
  const broken = unresolved.filter((cls) => !known.has(cls));
  assert.deepEqual(
    broken.map((cls) => `${cls}  (${usage.get(cls)?.join(", ")})`),
    [],
    "these classes no longer generate any CSS (renamed or removed in Sutairu, or a typo). " +
      "Fix them, or add them to tests/fixtures/unresolved-classes.json if they are custom hooks",
  );

  // Not a failure: report baseline entries that now resolve or are no longer used.
  const stale = [...known].filter((cls) => !unresolved.includes(cls));
  if (stale.length) t.diagnostic(`no longer unresolved, can be removed from the baseline: ${stale.join(", ")}`);
});

test("the Sutairu JavaScript API used by the site is still exported", async () => {
  const { Modal, Masonry } = await import("@merlin-chatou/sutairu");
  assert.equal(typeof Modal?.init, "function", "Modal.init (docs, icons, install, playground, legal pages)");
  assert.equal(typeof Masonry?.init, "function", "Masonry.init (docs page)");
  assert.equal(typeof Masonry?.arrange, "function", "Masonry.arrange (docs page)");

  const { Scroll } = await import("@merlin-chatou/sutairu/utils");
  assert.equal(typeof Scroll?.unlock, "function", "Scroll.unlock (DocumentationModal.svelte)");

  const { compileCSS: compile } = await import("@merlin-chatou/sutairu/compiler");
  assert.equal(typeof compile, "function", "compileCSS (playground page)");
  assert.match(compile(["p-1"]), /\.p-1\s*\{\s*padding:/);
});

test("the icon data and metadata keep the shape the icons page expects", async () => {
  const iconsData = (await import("@merlin-chatou/sutairu/icons-data")).default;
  const iconsMeta = (await import("@merlin-chatou/sutairu/icons-meta", { with: { type: "json" } })).default;

  assert.ok(Array.isArray(iconsMeta.icons) && iconsMeta.icons.length > 0, "icons-meta has no icons array");
  const categories = new Set(iconsMeta.categories);
  const problems = [];
  for (const icon of iconsMeta.icons) {
    for (const key of ["name", "category", "style"]) {
      if (typeof icon[key] !== "string") problems.push(`${icon.name}: ${key} is not a string`);
    }
    for (const key of ["tags", "related"]) {
      if (!Array.isArray(icon[key])) problems.push(`${icon.name}: ${key} is not an array`);
    }
    if (!categories.has(icon.category)) problems.push(`${icon.name}: unknown category ${icon.category}`);
    if (typeof iconsData[icon.name] !== "string" || !/^[Mm]/.test(iconsData[icon.name])) {
      problems.push(`${icon.name}: no SVG path in icons-data`);
    }
  }
  assert.deepEqual(problems.slice(0, 20), [], `${problems.length} icon problem(s)`);
});
