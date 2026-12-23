<!--
  Hidden copy of the theme's elements, scoped to one theme and colour scheme.
  measure() reads the values the browser computed for them, so the Design
  system page shows (and exports) what the CSS really produces, including the
  colours Sutairu derives with oklch(from …) and color-mix().
-->
<script>
  import { cssColorToRgba } from "../../lib/designSystem/color.js";
  import { BUTTON_VARIANTS } from "../../lib/designSystem/spec.js";

  /** @type {{ theme: string, scheme: "light" | "dark" }} */
  let { theme, scheme } = $props();

  /** @type {HTMLElement} */
  let host;

  // Literal class names, so Sutairu's scanner generates them.
  const BUTTON_CLASSES = {
    primary: ["btn-primary", "btn-primary-outline"],
    secondary: ["btn-secondary", "btn-secondary-outline"],
    success: ["btn-success", "btn-success-outline"],
    danger: ["btn-danger", "btn-danger-outline"],
    warning: ["btn-warning", "btn-warning-outline"],
    info: ["btn-info", "btn-info-outline"],
    neutral: ["btn-neutral", "btn-neutral-outline"],
    dark: ["btn-dark", "btn-dark-outline"],
  };

  /** @param {string} value */
  const num = (value) => parseFloat(value) || 0;

  /**
   * @param {Element} el
   * @param {string} [pseudo]
   */
  const style = (el, pseudo) => getComputedStyle(el, pseudo);

  /** @param {string} selector */
  const q = (selector) => /** @type {HTMLElement} */ (host.querySelector(selector));

  /** @param {Element} el */
  function typeStyle(el) {
    const s = style(el);
    const size = num(s.fontSize);
    return {
      fontFamily: s.fontFamily,
      fontSize: size,
      fontWeight: num(s.fontWeight),
      lineHeight: s.lineHeight === "normal" ? 1.2 : num(s.lineHeight) / size,
      letterSpacing: s.letterSpacing === "normal" ? 0 : num(s.letterSpacing) / size,
    };
  }

  /** @param {Element} el */
  const padding = (el) => {
    const s = style(el);
    return { x: num(s.paddingLeft), y: num(s.paddingTop) };
  };

  /** @returns {import("../../lib/designSystem/spec.js").Measured} */
  export function measure() {
    /** @type {Record<string, import("../../lib/designSystem/color.js").Rgba>} */
    const colors = {};
    /** @param {string} key  @param {string} value */
    const put = (key, value) => {
      const rgba = cssColorToRgba(value);
      if (rgba) colors[key] = rgba;
    };

    // Swatches: data-color="<key>" and data-read="bg | text | border"
    for (const el of host.querySelectorAll("[data-color]")) {
      const s = style(el);
      const read = /** @type {HTMLElement} */ (el).dataset.read;
      const value = read === "text" ? s.color : read === "border" ? s.borderTopColor : s.backgroundColor;
      put(/** @type {HTMLElement} */ (el).dataset.color ?? "", value);
    }

    // Buttons: data-btn="<variant>" and data-state="<suffix>"
    for (const el of host.querySelectorAll("[data-btn]")) {
      const s = style(el);
      const { btn, state = "" } = /** @type {HTMLElement} */ (el).dataset;
      if (state === "-outline") {
        put(`btn-${btn}-outline-text`, s.color);
        continue;
      }
      put(`btn-${btn}-bg${state}`, s.backgroundColor);
      put(`btn-${btn}-text${state}`, s.color);
      put(`btn-${btn}-border${state}`, s.borderTopColor);
    }

    const input = q(".input[data-input='default']");
    const inputStyle = style(input);
    put("input-bg", inputStyle.backgroundColor);
    put("input-text", inputStyle.color);
    put("input-border", inputStyle.borderTopColor);
    put("input-placeholder", style(input, "::placeholder").color);
    const focus = style(q(".input[data-input='focus']"));
    put("input-border-focus", focus.borderTopColor);
    put("input-ring-focus", focus.outlineColor);
    put("input-border-valid", style(q(".input[data-input='valid']")).borderTopColor);
    put("input-border-invalid", style(q(".input[data-input='invalid']")).borderTopColor);
    const disabled = style(q(".input[data-input='disabled']"));
    put("input-bg-disabled", disabled.backgroundColor);
    put("input-text-disabled", disabled.color);

    const card = q(".card");
    const cardStyle = style(card);
    put("card-bg", cardStyle.backgroundColor);
    put("card-border", cardStyle.borderTopColor);

    const modal = q(".modal-content");
    const modalStyle = style(modal);
    put("modal-bg", style(q(".modal-content > .body")).backgroundColor);
    put("modal-border", modalStyle.borderTopColor);
    put("modal-backdrop", style(q(".modal"), "::before").backgroundColor);

    const tip = q(".tip-body");
    const tipStyle = style(tip);
    put("tip-bg", tipStyle.backgroundColor);
    put("tip-text", tipStyle.color);

    const code = q("p > code");
    const codeStyle = style(code);
    put("code-bg", codeStyle.backgroundColor);
    put("code-text", codeStyle.color);
    const pre = q("pre > code");
    put("code-block-bg", style(pre).backgroundColor);

    const kbd = q("kbd");
    const kbdStyle = style(kbd);
    put("kbd-bg", kbdStyle.backgroundColor);
    put("kbd-text", kbdStyle.color);
    put("kbd-border", kbdStyle.borderTopColor);

    const typography = Object.fromEntries(
      [...host.querySelectorAll("[data-type]")].map((el) => [/** @type {HTMLElement} */ (el).dataset.type, typeStyle(el)]),
    );

    const button = q("[data-btn='primary']:not([data-state])");
    const badge = q(".badge");
    return {
      theme,
      scheme,
      colors,
      typography,
      rounded: {
        button: num(style(button).borderTopLeftRadius),
        input: num(inputStyle.borderTopLeftRadius),
        card: num(cardStyle.borderTopLeftRadius),
        modal: num(modalStyle.borderTopLeftRadius),
        tooltip: num(tipStyle.borderTopLeftRadius),
        code: num(codeStyle.borderTopLeftRadius),
        "code-block": num(style(pre).borderTopLeftRadius),
        badge: num(style(badge).borderTopLeftRadius),
      },
      borders: {
        button: num(style(button).borderTopWidth),
        input: num(inputStyle.borderTopWidth),
        card: num(cardStyle.borderTopWidth),
      },
      shadows: {
        card: cardStyle.boxShadow,
        tooltip: tipStyle.boxShadow,
        kbd: kbdStyle.boxShadow,
      },
      padding: {
        button: padding(button),
        input: padding(input),
        card: padding(q(".card > .body")),
        tooltip: padding(tip),
        badge: padding(badge),
      },
    };
  }
</script>

<div class="d-none" aria-hidden="true" data-theme={theme} data-color-scheme={scheme} bind:this={host}>
  <!-- Base palette -->
  <span class="bg-yellow" data-color="yellow"></span>
  <span class="bg-orange" data-color="orange"></span>
  <span class="bg-red" data-color="red"></span>
  <span class="bg-pink" data-color="pink"></span>
  <span class="bg-purple" data-color="purple"></span>
  <span class="bg-blue" data-color="blue"></span>
  <span class="bg-cyan" data-color="cyan"></span>
  <span class="bg-green" data-color="green"></span>
  <span class="bg-white" data-color="white"></span>
  <span class="bg-gray" data-color="gray"></span>
  <span class="bg-black" data-color="black"></span>

  <!-- Semantic colours (keys of SEMANTIC in spec.js) -->
  <span class="bg-accent" data-color="primary"></span>
  <span class="text-title" data-color="on-surface" data-read="text"></span>
  <span class="text-body" data-color="on-surface-variant" data-read="text"></span>
  <span class="bg-page" data-color="background"></span>
  <span class="bg-container" data-color="surface"></span>
  <span class="bg-subtle" data-color="surface-variant"></span>
  <span class="border" data-color="outline" data-read="border"></span>
  <mark data-color="highlight"></mark>
  <a href="#top" data-color="link" data-read="text">link</a>
  <button class="btn btn-link ds-pin-hover" data-color="link-hover" data-read="text">link</button>

  <!-- Buttons in each state -->
  {#each BUTTON_VARIANTS as variant (variant)}
    {@const [solid, outline] = BUTTON_CLASSES[variant]}
    <button class="btn {solid}" data-btn={variant}>Button</button>
    <button class="btn {solid} ds-pin-hover" data-btn={variant} data-state="-hover">Button</button>
    <button class="btn {solid} selected" data-btn={variant} data-state="-active">Button</button>
    <button class="btn {solid}" data-btn={variant} data-state="-disabled" disabled>Button</button>
    <button class="btn {outline}" data-btn={variant} data-state="-outline">Button</button>
  {/each}

  <!-- Inputs -->
  <input class="input" data-input="default" placeholder="Placeholder" />
  <input class="input ds-pin-focus" data-input="focus" />
  <input class="input valid" data-input="valid" />
  <input class="input invalid" data-input="invalid" />
  <input class="input" data-input="disabled" disabled />

  <!-- Containers -->
  <div class="card"><div class="body">Card</div></div>
  <div class="modal"><div class="modal-content"><div class="body">Modal</div></div></div>
  <span class="tip"><span class="tip-body">Tooltip</span></span>
  <span class="badge">Badge</span>
  <p><code>code</code></p>
  <pre><code>block</code></pre>
  <kbd>K</kbd>

  <!-- Typography (keys of TYPE_STYLES in spec.js) -->
  <h1 class="h1" data-type="h1">Heading</h1>
  <h2 class="h2" data-type="h2">Heading</h2>
  <h3 class="h3" data-type="h3">Heading</h3>
  <h4 class="h4" data-type="h4">Heading</h4>
  <h5 class="h5" data-type="h5">Heading</h5>
  <h6 class="h6" data-type="h6">Heading</h6>
  <p class="fs-lg" data-type="body-lg">Body</p>
  <p data-type="body-md">Body</p>
  <p class="fs-sm" data-type="body-sm">Body</p>
  <span class="input-label" data-type="label">Label</span>
  <code class="ff-mono" data-type="code">code</code>
  <span class="ff-handwritten" data-type="handwritten">Handwritten</span>
</div>
