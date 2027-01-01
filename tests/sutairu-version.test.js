// Checks that every place that names the Sutairu version agrees with the
// installed package, so a release bump cannot leave one of them behind.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { ROOT, readJson, readText, rootPackage, sutairuPackage, sutairuConfig } from "./helpers/project.js";

const installed = sutairuPackage().version;
const [major, minor, patch] = installed.split(".");

test("installed Sutairu matches the version package.json asks for", () => {
  const range = rootPackage().devDependencies["@merlin-chatou/sutairu"];
  assert.ok(range, "@merlin-chatou/sutairu is missing from devDependencies");
  assert.equal(
    range.replace(/^[\^~>=]+/, ""),
    installed,
    `package.json asks for ${range} but ${installed} is installed: run npm install`,
  );
});

test("package-lock.json pins the installed Sutairu version", () => {
  const lock = readJson("package-lock.json");
  assert.equal(lock.packages["node_modules/@merlin-chatou/sutairu"]?.version, installed);
  assert.equal(
    lock.packages[""].devDependencies["@merlin-chatou/sutairu"],
    rootPackage().devDependencies["@merlin-chatou/sutairu"],
    "package-lock.json is out of date with package.json: run npm install",
  );
});

test("the website version follows the Sutairu version", () => {
  // Same major.minor. The site can have patch releases of its own (1.10.1 built
  // with Sutairu 1.10.0), so its patch number can be ahead, never behind.
  const { version } = rootPackage();
  const [siteMajor, siteMinor, sitePatch] = version.split(".");
  assert.equal(`${siteMajor}.${siteMinor}`, `${major}.${minor}`);
  assert.ok(Number(sitePatch) >= Number(patch), `the site is ${version} but Sutairu is ${installed}`);
  assert.equal(readJson("package-lock.json").version, version);
});

test("the docs navbar badge shows the Sutairu major.minor version", () => {
  const navbar = readText("src/routes/docs/v1/components/Navbar.svelte");
  const badge = navbar.match(/>\s*(v\d+\.\d+(?:\.\d+)?)\s*</);
  assert.ok(badge, "no version badge found in Navbar.svelte");
  assert.equal(badge[1], `v${major}.${minor}`);
});

test("the docs and generated files live under the Sutairu major version", async () => {
  const config = await sutairuConfig();
  const versionDir = `v${major}`;
  assert.ok(
    fs.existsSync(path.join(ROOT, "src/routes/docs", versionDir)),
    `src/routes/docs/${versionDir} does not exist: a new major version needs its own docs folder`,
  );
  assert.match(config.output, new RegExp(`/docs/${versionDir}/.*-${versionDir}\\.css$`));
  assert.match(config.themesJson, new RegExp(`/docs/${versionDir}/.*-${versionDir}\\.json$`));
});
