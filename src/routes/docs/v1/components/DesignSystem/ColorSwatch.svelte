<!--
  A colour chip with its name, token and measured values. `swatch` is the
  Sutairu class that paints the chip (bg-yellow, bg-accent…): pass it as a
  literal from the parent so Sutairu generates it.
-->
<script>
  import copy from "clipboard-copy";
  import { hex, oklch } from "../../lib/designSystem/spec.js";

  /**
   * @type {{
   *   swatch: string, name: string, token: string,
   *   color?: import("../../lib/designSystem/color.js").Rgba,
   *   role?: string, size?: "lg" | "md"
   * }}
   */
  let { swatch, name, token, color, role = "", size = "md" } = $props();

  let copied = $state(false);
  const value = $derived(hex(color));

  async function copyHex() {
    await copy(value);
    copied = true;
    setTimeout(() => (copied = false), 1200);
  }
</script>

<figure class="m-0 flex-y gap-0 bg-container border r-3">
  <button
    type="button"
    class="{swatch} {size === 'lg' ? 'h-28' : 'h-20'} w-full rt-11px bb-1 cur-pointer tip tip-top"
    aria-label="Copy {name} {value}"
    onclick={copyHex}
  >
    <span class="tip-body fs-xs">{copied ? "Copied" : `Copy ${value}`}</span>
  </button>
  <figcaption class="p-3 flex-y gap-1">
    <div class="flex-x jc-between ai-baseline gap-2">
      <span class="fw-semibold text-title fs-sm">{name}</span>
      <span class="ff-mono fs-xs text-title">{value}</span>
    </div>
    <span class="ff-mono fs-xs text-body">{token}</span>
    <span class="ff-mono fs-xs text-body opacity-70">{oklch(color)}</span>
    {#if role}
      <span class="fs-xs text-body mt-1">{role}</span>
    {/if}
  </figcaption>
</figure>
