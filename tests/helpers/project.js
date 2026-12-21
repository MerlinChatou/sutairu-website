// Paths and helpers shared by the Sutairu upgrade tests.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createRequire } from "node:module";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");

const require = createRequire(path.join(ROOT, "package.json"));

/** Root folder of the installed @merlin-chatou/sutairu package. */
export const SUTAIRU_DIR = path.join(ROOT, "node_modules", "@merlin-chatou", "sutairu");

export const readJson = (file) => JSON.parse(fs.readFileSync(path.resolve(ROOT, file), "utf8"));
export const readText = (file) => fs.readFileSync(path.resolve(ROOT, file), "utf8");

export const rootPackage = () => readJson("package.json");
export const sutairuPackage = () => readJson(path.join(SUTAIRU_DIR, "package.json"));

/** The website's sutairu.config.js, as Sutairu itself loads it. */
export async function sutairuConfig() {
  const mod = await import(pathToFileURL(path.join(ROOT, "sutairu.config.js")).href);
  return mod.default;
}

/** Imports a module from inside the Sutairu package, past its `exports` map. */
export function importSutairuInternal(relPath) {
  return import(pathToFileURL(path.join(SUTAIRU_DIR, relPath)).href);
}

export const compileCSS = async () => (await import("@merlin-chatou/sutairu/compiler")).compileCSS;

/**
 * Lists the files Sutairu scans for this site: same folders, extensions and
 * ignore rules as the CLI (dotfiles, node_modules, .svelte-kit).
 * @param {{ watch: string, ext: string }} config
 */
export function listScannedFiles(config) {
  const exts = new Set(config.ext.split(",").map((e) => e.trim().toLowerCase()));
  const files = [];
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.name.startsWith(".") || entry.name === "node_modules") continue;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (exts.has(path.extname(entry.name).slice(1).toLowerCase())) files.push(full);
    }
  };
  for (const dir of config.watch.split(",").map((d) => d.trim())) walk(path.resolve(ROOT, dir));
  return files.sort();
}

/**
 * Every class name Sutairu extracts from the site, mapped to the files using it.
 * Uses Sutairu's own scanner so the list matches what goes into the CSS.
 * @returns {Promise<Map<string, string[]>>}
 */
export async function scanSiteClasses() {
  const config = await sutairuConfig();
  const { scanFile, fileClassMap, resetFileClassMap } = await importSutairuInternal("src/processor.js");
  resetFileClassMap();
  for (const file of listScannedFiles(config)) scanFile(file);
  const usage = new Map();
  for (const [file, classes] of fileClassMap) {
    for (const cls of classes) {
      if (!usage.has(cls)) usage.set(cls, []);
      usage.get(cls).push(path.relative(ROOT, file));
    }
  }
  resetFileClassMap();
  return usage;
}

export { require };
