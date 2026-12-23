// Colour helpers for the Design system page.
//
// Sutairu themes compute most colours in CSS (oklch(from ...), color-mix()).
// The page reads the values the browser resolved, turns them into sRGB with
// cssColorToRgba() and formats them here. Everything but cssColorToRgba() is
// pure and runs in Node for the tests.

/** @typedef {{ r: number, g: number, b: number, a: number }} Rgba  r, g, b in 0–255, a in 0–1 */

/** @param {number} n */
const hex2 = (n) => Math.round(Math.min(255, Math.max(0, n))).toString(16).padStart(2, "0");

/**
 * #RRGGBB, or #RRGGBBAA when the colour is not opaque.
 * @param {Rgba} c
 */
export function rgbaToHex({ r, g, b, a = 1 }) {
  const hex = `#${hex2(r)}${hex2(g)}${hex2(b)}`;
  return a >= 0.995 ? hex.toUpperCase() : `${hex}${hex2(a * 255)}`.toUpperCase();
}

/**
 * @param {string} hex  #RGB, #RGBA, #RRGGBB or #RRGGBBAA
 * @returns {Rgba | null}
 */
export function hexToRgba(hex) {
  const m = /^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.exec(hex.trim());
  if (!m) return null;
  let h = m[1];
  if (h.length <= 4) h = [...h].map((c) => c + c).join("");
  const n = (i) => parseInt(h.slice(i, i + 2), 16);
  return { r: n(0), g: n(2), b: n(4), a: h.length === 8 ? n(6) / 255 : 1 };
}

/** sRGB channel (0–255) to linear light (0–1). @param {number} c */
const toLinear = (c) => {
  const v = c / 255;
  return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
};

/**
 * OKLCH of an sRGB colour (Björn Ottosson's OKLab matrices).
 * @param {Rgba} c
 * @returns {{ l: number, c: number, h: number }}  l in 0–1, h in degrees (0 when achromatic)
 */
export function rgbToOklch({ r, g, b }) {
  const lr = toLinear(r), lg = toLinear(g), lb = toLinear(b);
  const l = Math.cbrt(0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb);
  const m = Math.cbrt(0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb);
  const s = Math.cbrt(0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  const C = Math.hypot(A, B);
  let H = (Math.atan2(B, A) * 180) / Math.PI;
  if (H < 0) H += 360;
  return { l: L, c: C, h: C < 0.002 ? 0 : H };
}

/**
 * CSS text of an sRGB colour in OKLCH, e.g. "oklch(62.4% 0.188 259.8)".
 * @param {Rgba} c
 */
export function formatOklch(c) {
  const { l, c: chroma, h } = rgbToOklch(c);
  const alpha = c.a < 0.995 ? ` / ${Math.round(c.a * 100)}%` : "";
  return `oklch(${(l * 100).toFixed(1)}% ${chroma.toFixed(3)} ${h.toFixed(1)}${alpha})`;
}

/** WCAG relative luminance. @param {Rgba} c */
export function luminance({ r, g, b }) {
  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

/**
 * Colour drawn over an opaque background (alpha compositing in sRGB, as browsers paint).
 * @param {Rgba} fg
 * @param {Rgba} bg
 * @returns {Rgba}
 */
export function flatten(fg, bg) {
  const a = fg.a ?? 1;
  return {
    r: fg.r * a + bg.r * (1 - a),
    g: fg.g * a + bg.g * (1 - a),
    b: fg.b * a + bg.b * (1 - a),
    a: 1,
  };
}

/**
 * WCAG 2 contrast ratio of a text colour on a background, from 1 to 21.
 * A translucent text colour is first drawn over the background.
 * @param {Rgba} fg
 * @param {Rgba} bg
 */
export function contrastRatio(fg, bg) {
  const l1 = luminance(flatten(fg, bg));
  const l2 = luminance(bg);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

/**
 * WCAG level reached by a contrast ratio for normal-size text.
 * @param {number} ratio
 * @returns {"AAA" | "AA" | "AA Large" | "Fail"}
 */
export function wcagLevel(ratio) {
  if (ratio >= 7) return "AAA";
  if (ratio >= 4.5) return "AA";
  if (ratio >= 3) return "AA Large";
  return "Fail";
}

/** @type {CanvasRenderingContext2D | null} */
let ctx = null;

/**
 * Any CSS colour the browser understands (oklch(), color-mix(), color(srgb …))
 * converted to sRGB by painting it on a 1×1 canvas. Out-of-gamut colours are
 * clipped, as they would be on an sRGB screen. Browser only.
 * @param {string} css
 * @returns {Rgba | null}  null when the browser does not parse the colour
 */
export function cssColorToRgba(css) {
  if (!css) return null;
  if (!ctx) {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 1;
    ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return null;
  }
  // An invalid fillStyle is ignored: detect it with two different sentinels.
  ctx.fillStyle = "#000001";
  ctx.fillStyle = css;
  const first = ctx.fillStyle;
  ctx.fillStyle = "#000002";
  ctx.fillStyle = css;
  if (first !== ctx.fillStyle) return null;

  ctx.clearRect(0, 0, 1, 1);
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
  return { r, g, b, a: a / 255 };
}
