// Design system model for the Design system page: the lists of tokens it
// shows, and the DESIGN.md and JSON exports built from the values the browser
// measured (see components/DesignSystem/Probe.svelte).
//
// DESIGN.md follows the open format Google Stitch imports and exports:
// https://github.com/google-labs-code/design.md (YAML front matter tokens,
// then ## Overview, Colors, Typography, Layout, Elevation & Depth, Shapes,
// Components, Do's and Don'ts).
//
// This file holds no CSS class names: Sutairu only scans .svelte, .html and
// .md files, so the classes live in the components.

import { rgbaToHex, formatOklch, contrastRatio, wcagLevel } from "./color.js";

/** @typedef {import("./color.js").Rgba} Rgba */

/**
 * @typedef {object} TypeStyle
 * @property {string} fontFamily     full font stack
 * @property {number} fontSize       px
 * @property {number} fontWeight
 * @property {number} lineHeight     multiple of fontSize
 * @property {number} letterSpacing  em
 */

/**
 * @typedef {object} Measured  What Probe.svelte reads for one theme and colour scheme.
 * @property {string} theme
 * @property {"light" | "dark"} scheme
 * @property {Record<string, Rgba>} colors
 * @property {Record<string, TypeStyle>} typography
 * @property {Record<string, number>} rounded   px
 * @property {Record<string, number>} borders   px
 * @property {Record<string, string>} shadows   CSS box-shadow
 * @property {Record<string, { x: number, y: number }>} padding  px, inline (x) and block (y)
 */

/** One-line description of each theme, from the Themes documentation page. */
export const THEME_INFO = {
  sutairu: "The default balanced look: modern, neutral and highly legible.",
  swiss: "High contrast, bold typography and a grid-focused aesthetic inspired by the International Typographic Style.",
  adjuvio: "A softer, professional palette designed for complex dashboard interfaces and readability.",
  amelie: "A playful, handwritten-flavoured look pairing Agrave Pro with Playwrite FR Moderne script accents.",
  academics: "A scholarly, print-inspired look with EB Garamond titles, PT Sans body text and an accessible code palette.",
};

/** @param {string} theme */
export const themeDescription = (theme) => THEME_INFO[theme] ?? "A custom Sutairu theme.";

/** @param {string} s */
export const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);

/** The 11 base colours every theme defines (--su-<name>). */
export const PALETTE = ["yellow", "orange", "red", "pink", "purple", "blue", "cyan", "green", "white", "gray", "black"];

/**
 * Semantic colours. `key` is the DESIGN.md token name (Material-style roles,
 * which Stitch knows), `token` the Sutairu variable.
 */
export const SEMANTIC = [
  { key: "primary", label: "Accent", token: "--su-accent", role: "Brand colour: primary actions, active states, focus rings." },
  { key: "on-surface", label: "Title", token: "--su-title", role: "Headings and high-emphasis text." },
  { key: "on-surface-variant", label: "Body", token: "--su-body", role: "Running text and secondary labels." },
  { key: "background", label: "Page", token: "--su-page", role: "Page background, behind every container." },
  { key: "surface", label: "Container", token: "--su-container", role: "Cards, modals, navigation bars and inputs." },
  { key: "surface-variant", label: "Subtle", token: "--su-subtle", role: "Quiet fills: hover rows, input add-ons, chips." },
  { key: "outline", label: "Border", token: "--su-border", role: "Dividers and the default border of every component." },
  { key: "highlight", label: "Highlight", token: "--su-highlight", role: "Marked text and search hits." },
  { key: "link", label: "Link", token: "--su-link-color", role: "Inline links." },
  { key: "link-hover", label: "Link hover", token: "--su-link-color-hover", role: "Inline links under the pointer." },
];

/** Button colour variants (.btn-<variant> and .btn-<variant>-outline). */
export const BUTTON_VARIANTS = ["primary", "secondary", "success", "danger", "warning", "info", "neutral", "dark"];

/** Pinned interaction states shown for every button variant. */
export const BUTTON_STATES = ["default", "hover", "focus", "active", "disabled"];

/** Heading levels and text styles the Typography section measures. */
export const TYPE_STYLES = [
  { key: "h1", label: "Heading 1" },
  { key: "h2", label: "Heading 2" },
  { key: "h3", label: "Heading 3" },
  { key: "h4", label: "Heading 4" },
  { key: "h5", label: "Heading 5" },
  { key: "h6", label: "Heading 6" },
  { key: "body-lg", label: "Body large" },
  { key: "body-md", label: "Body" },
  { key: "body-sm", label: "Body small" },
  { key: "label", label: "Label / caption" },
  { key: "code", label: "Code" },
  { key: "handwritten", label: "Handwritten accent" },
];

/** Sutairu's spacing scale (1 step = 0.25rem). `step` is the utility suffix. */
export const SPACING = [
  { key: "2xs", step: 1, px: 4 },
  { key: "xs", step: 2, px: 8 },
  { key: "sm", step: 3, px: 12 },
  { key: "md", step: 4, px: 16 },
  { key: "lg", step: 6, px: 24 },
  { key: "xl", step: 8, px: 32 },
  { key: "2xl", step: 12, px: 48 },
  { key: "3xl", step: 16, px: 64 },
];

// ───────────────────────────── formatting ─────────────────────────────

/** @param {Rgba | undefined} c */
export const hex = (c) => (c ? rgbaToHex(c) : "—");

/** @param {Rgba | undefined} c */
export const oklch = (c) => (c ? formatOklch(c) : "—");

/** @param {number} n */
const round = (n, digits = 2) => Number(n.toFixed(digits));

/** @param {number | undefined} n */
export const px = (n) => (n === undefined || Number.isNaN(n) ? "—" : `${round(n, 2)}px`);

/** @param {number} n */
export const em = (n) => `${round(n, 3)}em`;

/** First family of a font stack, without quotes. @param {string} stack */
export const primaryFamily = (stack = "") => stack.split(",")[0].trim().replace(/^["']|["']$/g, "");

/**
 * Contrast of a text colour on a background, with its WCAG level.
 * @param {Rgba | undefined} fg
 * @param {Rgba | undefined} bg
 */
export function contrast(fg, bg) {
  if (!fg || !bg) return { ratio: 0, label: "—", level: "Fail" };
  const ratio = contrastRatio(fg, bg);
  return { ratio, label: `${ratio.toFixed(2)}:1`, level: wcagLevel(ratio) };
}

// ───────────────────────────── exports ─────────────────────────────

/** YAML scalar: quoted unless it is a plain number. @param {string | number} v */
const y = (v) => (typeof v === "number" ? String(v) : JSON.stringify(v));

/**
 * Nested object to indented YAML (strings, numbers and objects only).
 * @param {Record<string, any>} obj
 * @param {number} [depth]
 * @returns {string}
 */
function toYaml(obj, depth = 0) {
  const pad = "  ".repeat(depth);
  return Object.entries(obj)
    .filter(([, v]) => v !== undefined)
    .map(([k, v]) => (v !== null && typeof v === "object" ? `${pad}${k}:\n${toYaml(v, depth + 1)}` : `${pad}${k}: ${y(v)}`))
    .join("\n");
}

/** @param {TypeStyle} t */
const typeToken = (t) =>
  t && {
    fontFamily: t.fontFamily,
    fontSize: px(t.fontSize),
    fontWeight: t.fontWeight,
    lineHeight: round(t.lineHeight),
    letterSpacing: em(t.letterSpacing),
  };

/** @param {{ x: number, y: number } | undefined} p */
const paddingToken = (p) => (p ? (p.x === p.y ? px(p.x) : `${px(p.y)} ${px(p.x)}`) : undefined);

/**
 * Token tree shared by both exports.
 * @param {Measured} m
 */
export function buildTokens(m) {
  const c = (/** @type {string} */ key) => (m.colors[key] ? hex(m.colors[key]) : undefined);

  const colors = {
    ...Object.fromEntries(SEMANTIC.map(({ key }) => [key, c(key)])),
    "on-primary": c("btn-primary-text"),
    success: c("btn-success-bg"),
    danger: c("btn-danger-bg"),
    warning: c("btn-warning-bg"),
    info: c("btn-info-bg"),
    palette: Object.fromEntries(PALETTE.map((name) => [name, c(name)])),
  };

  const typography = Object.fromEntries(TYPE_STYLES.map(({ key }) => [key, typeToken(m.typography[key])]));

  const rounded = {
    none: "0px",
    code: px(m.rounded.code),
    "code-block": px(m.rounded["code-block"]),
    control: px(m.rounded.button),
    input: px(m.rounded.input),
    tooltip: px(m.rounded.tooltip),
    card: px(m.rounded.card),
    modal: px(m.rounded.modal),
    full: "9999px",
  };

  const spacing = Object.fromEntries(SPACING.map(({ key, px: v }) => [key, `${v}px`]));

  /** @type {Record<string, Record<string, string | undefined>>} */
  const components = {};
  for (const v of BUTTON_VARIANTS) {
    components[`button-${v}`] = {
      backgroundColor: c(`btn-${v}-bg`),
      textColor: c(`btn-${v}-text`),
      borderColor: c(`btn-${v}-border`),
      typography: "{typography.body-md}",
      rounded: "{rounded.control}",
      padding: paddingToken(m.padding.button),
    };
    components[`button-${v}-hover`] = { backgroundColor: c(`btn-${v}-bg-hover`), textColor: c(`btn-${v}-text-hover`) };
    components[`button-${v}-active`] = { backgroundColor: c(`btn-${v}-bg-active`) };
    components[`button-${v}-disabled`] = { backgroundColor: c(`btn-${v}-bg-disabled`), textColor: c(`btn-${v}-text-disabled`) };
    components[`button-${v}-outline`] = {
      backgroundColor: "transparent",
      textColor: c(`btn-${v}-outline-text`),
      borderColor: c(`btn-${v}-outline-text`),
      rounded: "{rounded.control}",
    };
  }
  Object.assign(components, {
    input: {
      backgroundColor: c("input-bg"),
      textColor: c("input-text"),
      borderColor: c("input-border"),
      placeholderColor: c("input-placeholder"),
      typography: "{typography.body-md}",
      rounded: "{rounded.input}",
      padding: paddingToken(m.padding.input),
    },
    "input-focus": { borderColor: c("input-border-focus"), outlineColor: c("input-ring-focus") },
    "input-valid": { borderColor: c("input-border-valid") },
    "input-invalid": { borderColor: c("input-border-invalid") },
    "input-disabled": { backgroundColor: c("input-bg-disabled"), textColor: c("input-text-disabled") },
    card: {
      backgroundColor: c("card-bg"),
      borderColor: c("card-border"),
      rounded: "{rounded.card}",
      padding: paddingToken(m.padding.card),
      shadow: m.shadows.card,
    },
    modal: { backgroundColor: c("modal-bg"), borderColor: c("modal-border"), rounded: "{rounded.modal}", backdrop: c("modal-backdrop") },
    tooltip: {
      backgroundColor: c("tip-bg"),
      textColor: c("tip-text"),
      typography: "{typography.body-sm}",
      rounded: "{rounded.tooltip}",
      padding: paddingToken(m.padding.tooltip),
    },
    badge: { backgroundColor: c("primary"), textColor: c("btn-primary-text"), typography: "{typography.label}", rounded: px(m.rounded.badge), padding: paddingToken(m.padding.badge) },
    "code-inline": { backgroundColor: c("code-bg"), textColor: c("code-text"), typography: "{typography.code}", rounded: "{rounded.code}" },
    "code-block": { backgroundColor: c("code-block-bg"), textColor: c("code-text"), typography: "{typography.code}", rounded: "{rounded.code-block}" },
    kbd: { backgroundColor: c("kbd-bg"), textColor: c("kbd-text"), borderColor: c("kbd-border"), shadow: m.shadows.kbd },
  });

  return { colors, typography, rounded, spacing, components };
}

/**
 * DESIGN.md for one theme and colour scheme, ready for Google Stitch.
 * @param {Measured} m
 * @param {string} [version]  Sutairu version, written in the overview
 */
export function buildDesignMd(m, version = "") {
  const tokens = buildTokens(m);
  const name = `Sutairu ${capitalize(m.theme)} (${m.scheme})`;
  const t = m.typography;
  const titleFamily = primaryFamily(t.h1?.fontFamily);
  const bodyFamily = primaryFamily(t["body-md"]?.fontFamily);
  const monoFamily = primaryFamily(t.code?.fontFamily);
  const bodyOnSurface = contrast(m.colors["on-surface-variant"], m.colors.surface);
  const titleOnBackground = contrast(m.colors["on-surface"], m.colors.background);
  const onPrimary = contrast(m.colors["btn-primary-text"], m.colors["btn-primary-bg"]);
  const isDark = m.scheme === "dark";

  const frontMatter = toYaml({
    version: "alpha",
    name,
    description: themeDescription(m.theme),
    ...tokens,
  });

  return `---
${frontMatter}
---

# ${name}

## Overview

${themeDescription(m.theme)} This is the ${m.scheme} colour scheme of the "${m.theme}" theme of Sutairu${version ? ` ${version}` : ""}, a utility CSS framework. Every value below was measured in the browser from the theme's CSS.

The interface is built from flat ${isDark ? "dark" : "light"} surfaces separated by thin borders rather than heavy shadows. One accent colour (${hex(m.colors.primary)}) carries brand, primary actions and focus; everything else stays neutral and tinted towards the accent hue.

## Colors

- **Primary (${hex(m.colors.primary)})**: the accent. Primary buttons, links, selected states, focus rings and small brand marks. Use it sparingly: one primary action per view.
- **Background (${hex(m.colors.background)})**: the page behind all content.
- **Surface (${hex(m.colors.surface)})**: cards, modals, navigation bars, inputs. Surfaces sit on the background and are outlined with **Outline (${hex(m.colors.outline)})**.
- **Surface variant (${hex(m.colors["surface-variant"])})**: quiet fills for hover rows, input add-ons and chips.
- **On surface (${hex(m.colors["on-surface"])})**: headings and high-emphasis text (${titleOnBackground.label} on the background).
- **On surface variant (${hex(m.colors["on-surface-variant"])})**: body text (${bodyOnSurface.label} on surfaces, WCAG ${bodyOnSurface.level}).
- **On primary (${hex(m.colors["btn-primary-text"])})**: text on primary fills (${onPrimary.label}).
- **Status**: success ${hex(m.colors["btn-success-bg"])}, danger ${hex(m.colors["btn-danger-bg"])}, warning ${hex(m.colors["btn-warning-bg"])}, info ${hex(m.colors["btn-info-bg"])}.
- **Palette**: ${PALETTE.map((p) => `${p} ${hex(m.colors[p])}`).join(", ")}. Use palette colours for badges, charts and illustrations, not for large surfaces.

## Typography

- Titles use **${titleFamily}**, body text uses **${bodyFamily}**, code uses **${monoFamily}**${t.handwritten ? ` and handwritten accents use **${primaryFamily(t.handwritten.fontFamily)}**` : ""}.
- Headings: ${["h1", "h2", "h3", "h4", "h5", "h6"].map((h) => `${h} ${px(t[h]?.fontSize)} / ${t[h]?.fontWeight}`).join(", ")}. Large headings have tight, negative letter spacing (${em(t.h1?.letterSpacing ?? 0)} at h1) and a line height of ${round(t.h1?.lineHeight ?? 1.2)}.
- Body text is ${px(t["body-md"]?.fontSize)} with a line height of ${round(t["body-md"]?.lineHeight ?? 1.5)}. Keep paragraphs under 70 characters wide.

## Layout

- Spacing follows a 4px grid (Sutairu's 0.25rem step): ${SPACING.map((s) => `${s.key} ${s.px}px`).join(", ")}.
- Content is centred with a maximum width around 1280px; long text is limited to about 65 characters per line.
- Cards use ${paddingToken(m.padding.card)} of inner padding; groups of controls are separated by 8–16px, sections by 48–64px.
- Layouts are responsive with breakpoints at 640px, 768px, 1024px, 1280px and 1536px.

## Elevation & Depth

- Depth comes mostly from colour: background → surface → surface variant.
- Cards have a hairline border (${px(m.borders.card)} ${hex(m.colors["card-border"])}) and a barely visible shadow (\`${m.shadows.card}\`).
- Modals float over a dimmed backdrop (${hex(m.colors["modal-backdrop"])}); tooltips use ${hex(m.colors["tip-bg"])} with ${m.shadows.tooltip === "none" ? "no shadow" : `the shadow \`${m.shadows.tooltip}\``}.

## Shapes

- Buttons are rounded at ${px(m.rounded.button)}, inputs at ${px(m.rounded.input)}, cards at ${px(m.rounded.card)}, modals at ${px(m.rounded.modal)}, tooltips at ${px(m.rounded.tooltip)}, inline code at ${px(m.rounded.code)} and code blocks at ${px(m.rounded["code-block"])}.
- Pills (9999px) are used for badges, toggles and avatars.
- Borders are ${px(m.borders.input)} wide on inputs and ${px(m.borders.button)} on buttons.

## Components

- **Buttons**: ${BUTTON_VARIANTS.join(", ")}; each comes filled (\`button-<variant>\`) or outlined (\`button-<variant>-outline\`, transparent until hovered). States: hover darkens the fill, active and selected darken it further, focus shows a translucent ring of the button colour, disabled is washed out. Padding ${paddingToken(m.padding.button)}.
- **Inputs**: surface background, outline border, ${px(m.rounded.input)} corners. Focus adds a translucent accent ring; valid uses the success colour, invalid the danger colour. Text inputs, selects, textareas, file pickers and input groups share the same look.
- **Cards**: surface with a hairline border, optional header and footer separated by borders, media headers that bleed to the edges.
- **Modals**: a card-like dialog centred over a blurred, dimmed backdrop, with header, body and footer.
- **Badges**: small, medium-weight labels on palette colours, square or pill. **Tooltips**: ${hex(m.colors["tip-bg"])} bubbles with ${hex(m.colors["tip-text"])} text.
- **Code**: inline code on ${hex(m.colors["code-bg"])}; code blocks on ${hex(m.colors["code-block-bg"])}, in ${monoFamily}.

## Do's and Don'ts

- Do keep one primary button per view; use secondary or outline buttons for the rest.
- Do put text on surfaces, never directly on palette colours unless it is white or black with enough contrast.
- Do use the outline colour for every divider and border; don't invent new greys.
- Do keep focus rings visible on every interactive element.
- Don't use more than two palette colours as accents on one screen.
- Don't add heavy drop shadows; depth comes from surfaces and borders.
- Don't mix font families beyond ${titleFamily === bodyFamily ? titleFamily : `${titleFamily} and ${bodyFamily}`} (plus ${monoFamily} for code).
`;
}

/**
 * Same tokens as DESIGN.md, plus OKLCH values, as JSON.
 * @param {Measured} m
 */
export function buildTokensJson(m) {
  const tokens = buildTokens(m);
  const colorsOklch = Object.fromEntries(Object.entries(m.colors).map(([k, v]) => [k, { hex: hex(v), oklch: oklch(v) }]));
  return JSON.stringify(
    { name: `Sutairu ${capitalize(m.theme)} (${m.scheme})`, theme: m.theme, scheme: m.scheme, description: themeDescription(m.theme), ...tokens, measuredColors: colorsOklch },
    null,
    2,
  );
}
