// Paths and helpers shared by the Sutairu upgrade tests.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");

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

// Class attributes as the site writes them: class="…", className="…",
// class={'…'} and Svelte's class:name directive. Since 1.6.0 Sutairu's own
// scanner keeps every token of a file (unknown ones simply generate no CSS),
// so it cannot tell which strings the site means as classes.
const CLASS_ATTR = /(?:class|className)=["']([^"']+)["']|(?:class|className)=\{[`'"]([^`'"]+)[`'"]\}|class:([a-zA-Z0-9](?:[a-zA-Z0-9_:-]*[a-zA-Z0-9])?)/g;

/**
 * Every class name the site writes in a class attribute, mapped to the files
 * using it.
 * @returns {Promise<Map<string, string[]>>}
 */
export async function scanSiteClasses() {
  const config = await sutairuConfig();
  const usage = new Map();
  for (const file of listScannedFiles(config)) {
    const content = fs.readFileSync(file, "utf8");
    const classes = new Set();
    for (const m of content.matchAll(CLASS_ATTR)) {
      for (const cls of (m[1] || m[2] || m[3]).split(/\s+/)) {
        if (cls.length > 1) classes.add(cls);
      }
    }
    for (const cls of classes) {
      if (!usage.has(cls)) usage.set(cls, []);
      usage.get(cls).push(path.relative(ROOT, file));
    }
  }
  return usage;
}
