// Small, dependency-free CSS helpers used by the upgrade tests.
//
// Sutairu writes rules in the order it discovers classes, and that order
// depends on the file-system scan, so two runs over the same sources can emit
// the same rules in a different order. `normalizeCss` turns a stylesheet into
// a canonical form (comments stripped, whitespace collapsed, sibling blocks and
// declarations sorted at every nesting level) so that two stylesheets compare
// equal when they contain the same rules, whatever their order.

/**
 * Removes comments and collapses whitespace outside of strings.
 * @param {string} css
 */
function tokenizeClean(css) {
  let out = "";
  let i = 0;
  while (i < css.length) {
    const ch = css[i];
    if (ch === "/" && css[i + 1] === "*") {
      const end = css.indexOf("*/", i + 2);
      i = end === -1 ? css.length : end + 2;
      out += " ";
      continue;
    }
    if (ch === '"' || ch === "'") {
      let j = i + 1;
      while (j < css.length && css[j] !== ch) j += css[j] === "\\" ? 2 : 1;
      out += css.slice(i, j + 1);
      i = j + 1;
      continue;
    }
    if (/\s/.test(ch)) {
      while (i < css.length && /\s/.test(css[i])) i++;
      out += " ";
      continue;
    }
    out += ch;
    i++;
  }
  return out;
}

/**
 * Normalizes spacing inside a selector, at-rule prelude or declaration so the
 * pretty-printed and minified outputs of the same rule compare equal.
 * @param {string} text
 */
function normalizeFragment(text) {
  return text
    .trim()
    .replace(/\s*([{}:;,>~+()])\s*/g, "$1")
    .replace(/\s+/g, " ");
}

/**
 * Parses a cleaned stylesheet into a tree of `{ prelude, children }` blocks and
 * plain statements (declarations, `@import …;`).
 * @param {string} css
 * @param {{ i: number }} pos
 */
function parseBlockBody(css, pos) {
  const items = [];
  let buf = "";
  while (pos.i < css.length) {
    const ch = css[pos.i];
    if (ch === '"' || ch === "'") {
      let j = pos.i + 1;
      while (j < css.length && css[j] !== ch) j += css[j] === "\\" ? 2 : 1;
      buf += css.slice(pos.i, j + 1);
      pos.i = j + 1;
      continue;
    }
    if (ch === "(") {
      // Keep parentheses (url(), var(), :is(), media queries) opaque so a `;`
      // inside a data URL is not taken as the end of a declaration.
      let depth = 0;
      let j = pos.i;
      for (; j < css.length; j++) {
        const c = css[j];
        if (c === '"' || c === "'") {
          let k = j + 1;
          while (k < css.length && css[k] !== c) k += css[k] === "\\" ? 2 : 1;
          j = k;
          continue;
        }
        if (c === "(") depth++;
        else if (c === ")" && --depth === 0) break;
      }
      buf += css.slice(pos.i, j + 1);
      pos.i = j + 1;
      continue;
    }
    if (ch === "{") {
      pos.i++;
      const children = parseBlockBody(css, pos);
      items.push({ prelude: normalizeFragment(buf), children });
      buf = "";
      continue;
    }
    if (ch === "}") {
      pos.i++;
      if (buf.trim()) items.push(normalizeFragment(buf));
      return items;
    }
    if (ch === ";") {
      pos.i++;
      if (buf.trim()) items.push(normalizeFragment(buf));
      buf = "";
      continue;
    }
    buf += ch;
    pos.i++;
  }
  if (buf.trim()) items.push(normalizeFragment(buf));
  return items;
}

/**
 * Splits a selector list on its top-level commas (not those inside `:is()`,
 * attribute selectors or strings).
 * @param {string} selector
 */
function splitSelectorList(selector) {
  const parts = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < selector.length; i++) {
    const c = selector[i];
    if (c === '"' || c === "'") {
      let j = i + 1;
      while (j < selector.length && selector[j] !== c) j += selector[j] === "\\" ? 2 : 1;
      i = j;
    } else if (c === "\\") {
      i++;
    } else if (c === "(" || c === "[") {
      depth++;
    } else if (c === ")" || c === "]") {
      depth--;
    } else if (c === "," && depth === 0) {
      parts.push(selector.slice(start, i));
      start = i + 1;
    }
  }
  parts.push(selector.slice(start));
  return parts.map((p) => p.trim()).filter(Boolean);
}

/**
 * Serializes one item into one or more canonical strings. A style rule with a
 * selector list becomes one rule per selector, because the minifier merges
 * neighbouring rules that share a body (`.a{x}.b{x}` → `.a,.b{x}`) and which
 * rules are neighbours depends on the order.
 * @param {any} item
 * @returns {string[]}
 */
function serialize(item) {
  if (typeof item === "string") return [item + ";"];
  const body = item.children.flatMap(serialize).sort().join("");
  const isStyleRule = !item.prelude.startsWith("@") && !/^(from|to|\d+(\.\d+)?%)/.test(item.prelude);
  const preludes = isStyleRule ? splitSelectorList(item.prelude) : [item.prelude];
  return preludes.map((p) => `${p}{${body}}`);
}

/**
 * Returns a canonical, order-independent representation of a stylesheet.
 * @param {string} css
 */
export function normalizeCss(css) {
  const tree = parseBlockBody(tokenizeClean(css), { i: 0 });
  return tree.flatMap(serialize).sort().join("\n");
}

/**
 * Lists the custom properties a stylesheet reads with `var(--name)` and no
 * fallback, and the ones it defines with `--name:`.
 * @param {string} css
 * @param {string} prefix e.g. "--su-"
 */
export function customPropertyUsage(css, prefix) {
  const clean = tokenizeClean(css);
  const esc = prefix.replace(/[-]/g, "\\-");
  const defined = new Set(
    [...clean.matchAll(new RegExp(`(?:^|[{;\\s])(${esc}[\\w-]+)\\s*:`, "g"))].map((m) => m[1]),
  );
  // Also count `@property --name` registrations as definitions.
  for (const m of clean.matchAll(new RegExp(`@property\\s+(${esc}[\\w-]+)`, "g"))) defined.add(m[1]);
  const readWithoutFallback = new Set(
    [...clean.matchAll(new RegExp(`var\\(\\s*(${esc}[\\w-]+)\\s*\\)`, "g"))].map((m) => m[1]),
  );
  return { defined, readWithoutFallback };
}
