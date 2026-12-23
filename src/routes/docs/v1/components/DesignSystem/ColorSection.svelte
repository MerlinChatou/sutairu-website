<!--
  Colour: the semantic roles in both colour schemes, text contrast, the
  accent's tonal scale and the base palette.
-->
<script>
  import ColorSwatch from "./ColorSwatch.svelte";
  import { SEMANTIC, PALETTE, hex, oklch, contrast } from "../../lib/designSystem/spec.js";

  /**
   * @type {{
   *   theme: string,
   *   current: import("../../lib/designSystem/spec.js").Measured,
   *   light: import("../../lib/designSystem/spec.js").Measured,
   *   dark: import("../../lib/designSystem/spec.js").Measured,
   * }}
   */
  let { theme, current, light, dark } = $props();

  // Literal classes, so Sutairu generates them
  const PALETTE_CLASS = {
    yellow: "bg-yellow", orange: "bg-orange", red: "bg-red", pink: "bg-pink",
    purple: "bg-purple", blue: "bg-blue", cyan: "bg-cyan", green: "bg-green",
    white: "bg-white", gray: "bg-gray", black: "bg-black",
  };
  const SEMANTIC_CLASS = {
    primary: "bg-accent",
    "on-surface": "bg-title",
    "on-surface-variant": "bg-body",
    background: "bg-page",
    surface: "bg-container",
    "surface-variant": "bg-subtle",
    outline: "ds-swatch-border",
    highlight: "highlight",
    link: "ds-swatch-link",
    "link-hover": "ds-swatch-link-hover",
  };
  const SCALE = [
    { step: "50", cls: "bg-accent-50" },
    { step: "100", cls: "bg-accent-100" },
    { step: "200", cls: "bg-accent-200" },
    { step: "300", cls: "bg-accent-300" },
    { step: "400", cls: "bg-accent-400" },
    { step: "500", cls: "bg-accent-500" },
    { step: "600", cls: "bg-accent-600" },
    { step: "700", cls: "bg-accent-700" },
    { step: "800", cls: "bg-accent-800" },
    { step: "900", cls: "bg-accent-900" },
  ];

  const schemes = $derived([
    { name: "light", m: light },
    { name: "dark", m: dark },
  ]);

  /** Text/background pairs whose contrast matters most. */
  const PAIRS = [
    { label: "Title on page", fg: "on-surface", bg: "background" },
    { label: "Body on container", fg: "on-surface-variant", bg: "surface" },
    { label: "Body on subtle", fg: "on-surface-variant", bg: "surface-variant" },
    { label: "Link on container", fg: "link", bg: "surface" },
    { label: "On primary", fg: "btn-primary-text", bg: "btn-primary-bg" },
  ];

  /** @param {string} level */
  const levelClass = (level) =>
    level === "Fail" ? "bg-red/15 text-red" : level === "AA Large" ? "bg-orange/15 text-orange" : "bg-green/15 text-green";
</script>

<!-- Semantic roles, light and dark side by side -->
<h3 class="h4 mt-0 mb-1">Semantic roles</h3>
<p class="text-body mt-0 mb-5 max-w-lg">
  Components never use raw palette colours for surfaces and text: they use these roles, which change between light and dark.
</p>
<div class="ov-x-auto mb-12">
  <table class="m-0 w-full min-w-40rem">
    <thead>
      <tr>
        <th class="text-left fs-xs ff-mono tt-upper ls-md text-body fw-semibold pl-0">Role</th>
        <th class="text-left fs-xs ff-mono tt-upper ls-md text-body fw-semibold">Light</th>
        <th class="text-left fs-xs ff-mono tt-upper ls-md text-body fw-semibold">Dark</th>
        <th class="text-left fs-xs ff-mono tt-upper ls-md text-body fw-semibold pr-0">Usage</th>
      </tr>
    </thead>
    <tbody>
      {#each SEMANTIC as role (role.key)}
        <tr>
          <td class="py-3 pl-0">
            <div class="flex-y">
              <span class="fw-semibold text-title fs-sm">{role.label}</span>
              <span class="ff-mono fs-xs text-body">{role.token}</span>
            </div>
          </td>
          {#each schemes as { name, m } (name)}
            <td class="py-3">
              <div class="flex-x ai-center gap-3">
                <span data-theme={theme} data-color-scheme={name} class="d-block bg-page p-1 r-2 border">
                  <span class="d-block {SEMANTIC_CLASS[role.key]} w-10 h-7 r-1"></span>
                </span>
                <div class="flex-y">
                  <span class="ff-mono fs-sm text-title">{hex(m?.colors[role.key])}</span>
                  <span class="ff-mono fs-xs text-body text-nowrap">{oklch(m?.colors[role.key])}</span>
                </div>
              </div>
            </td>
          {/each}
          <td class="py-3 pr-0 fs-sm text-body">{role.role}</td>
        </tr>
      {/each}
    </tbody>
  </table>
</div>

<!-- Contrast -->
<h3 class="h4 mt-0 mb-1">Text contrast</h3>
<p class="text-body mt-0 mb-5 max-w-lg">WCAG 2 contrast of the main text and background pairs.</p>
<div class="ov-x-auto mb-12">
  <table class="m-0 w-full min-w-40rem fs-sm">
    <thead>
      <tr>
        <th class="text-left fs-xs ff-mono tt-upper ls-md text-body fw-semibold pl-0">Pair</th>
        <th class="text-left fs-xs ff-mono tt-upper ls-md text-body fw-semibold">Light</th>
        <th class="text-left fs-xs ff-mono tt-upper ls-md text-body fw-semibold pr-0">Dark</th>
      </tr>
    </thead>
    <tbody>
      {#each PAIRS as pair (pair.label)}
        <tr>
          <td class="text-title pl-0">{pair.label}</td>
          {#each schemes as { name, m } (name)}
            {@const c = contrast(m?.colors[pair.fg], m?.colors[pair.bg])}
            <td class:pr-0={name === "dark"}>
              <span class="ff-mono text-title mr-2">{c.label}</span>
              <span class="badge r-pill fs-xs {levelClass(c.level)}">{c.level}</span>
            </td>
          {/each}
        </tr>
      {/each}
    </tbody>
  </table>
</div>

<!-- Accent tonal scale -->
<h3 class="h4 mt-0 mb-1">Accent scale</h3>
<p class="text-body mt-0 mb-5 max-w-lg">
  Tints and shades of the accent ({hex(current?.colors.primary)}), available as <code>bg-accent-50</code> to <code>bg-accent-900</code> and on
  every palette colour.
</p>
<div class="d-grid grid-cols-5 lg:grid-cols-10 gap-2 mb-12">
  {#each SCALE as { step, cls } (step)}
    <div class="flex-y gap-2">
      <span class="{cls} h-14 r-2 border"></span>
      <span class="ff-mono fs-xs text-body">{step}</span>
    </div>
  {/each}
</div>

<!-- Base palette -->
<h3 class="h4 mt-0 mb-1">Base palette</h3>
<p class="text-body mt-0 mb-5 max-w-lg">
  Eleven named colours for badges, charts, illustrations and status. Click a colour to copy its value.
</p>
<div class="d-grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 gap-x-5 gap-y-6">
  {#each PALETTE as name (name)}
    <ColorSwatch swatch={PALETTE_CLASS[name]} {name} token="--su-{name}" color={current?.colors[name]} />
  {/each}
</div>
