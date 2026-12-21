// Checks that the generated docs pages (docs/dist and static/docs) are up to
// date with docs/src. The build script cleans and rewrites its output folders,
// so it runs on a copy in a temporary folder.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { ROOT } from "./helpers/project.js";

let tmp;

/** Relative path → content, for every file under `dir`. */
function readTree(dir) {
  const files = new Map();
  const walk = (d) => {
    for (const entry of fs.readdirSync(d, { withFileTypes: true })) {
      const full = path.join(d, entry.name);
      if (entry.isDirectory()) walk(full);
      else files.set(path.relative(dir, full), fs.readFileSync(full, "utf8"));
    }
  };
  if (fs.existsSync(dir)) walk(dir);
  return files;
}

before(() => {
  tmp = fs.mkdtempSync(path.join(os.tmpdir(), "sutairu-website-docs-"));
  fs.mkdirSync(path.join(tmp, "docs"));
  fs.mkdirSync(path.join(tmp, "static"));
  fs.cpSync(path.join(ROOT, "docs/src"), path.join(tmp, "docs/src"), { recursive: true });
  fs.copyFileSync(path.join(ROOT, "docs/build-docs.js"), path.join(tmp, "docs/build-docs.js"));
  fs.copyFileSync(path.join(ROOT, "package.json"), path.join(tmp, "package.json"));
  fs.symlinkSync(path.join(ROOT, "node_modules"), path.join(tmp, "node_modules"), "dir");
  const run = spawnSync(process.execPath, [path.join(tmp, "docs/build-docs.js")], { cwd: tmp, encoding: "utf8" });
  assert.equal(run.status, 0, `build-docs failed:\n${run.stdout}\n${run.stderr}`);
  assert.doesNotMatch(run.stderr, /Error building/, run.stderr);
});

after(() => {
  if (tmp) fs.rmSync(tmp, { recursive: true, force: true });
});

const STALE = "run `node docs/build-docs.js` and commit the result";

/** Compares two trees, ignoring manifest.json (compared separately). */
function assertSameTree(actualDir, expectedDir, label) {
  const actual = readTree(actualDir);
  const expected = readTree(expectedDir);
  actual.delete("manifest.json");
  expected.delete("manifest.json");
  assert.deepEqual([...actual.keys()].sort(), [...expected.keys()].sort(), `${label}: files differ, ${STALE}`);
  const changed = [...expected.keys()].filter((k) => actual.get(k) !== expected.get(k));
  assert.deepEqual(changed, [], `${label}: content differs, ${STALE}`);
}

test("docs/dist is up to date with docs/src", () => {
  assertSameTree(path.join(ROOT, "docs/dist"), path.join(tmp, "docs/dist"), "docs/dist");
});

test("static/docs is up to date with docs/src", () => {
  assertSameTree(path.join(ROOT, "static/docs"), path.join(tmp, "static/docs"), "static/docs");
});

test("docs/dist/manifest.json lists every docs page", () => {
  // The build writes pages concurrently, so the manifest order is not stable.
  const sorted = (file) =>
    Object.fromEntries(
      Object.entries(JSON.parse(fs.readFileSync(file, "utf8"))).map(([v, pages]) => [v, [...pages].sort()]),
    );
  assert.deepEqual(
    sorted(path.join(ROOT, "docs/dist/manifest.json")),
    sorted(path.join(tmp, "docs/dist/manifest.json")),
    `docs/dist/manifest.json: ${STALE}`,
  );
});
