<!--
  Buttons: every variant in every interaction state (hover and focus are
  pinned with design-system.css), outline variants, sizes and compositions.
-->
<script>
  import { BUTTON_STATES, capitalize, hex, px } from "../../lib/designSystem/spec.js";

  /** @type {{ m: import("../../lib/designSystem/spec.js").Measured }} */
  let { m } = $props();

  // Literal class names, so Sutairu generates them
  const VARIANTS = [
    { key: "primary", solid: "btn-primary", outline: "btn-primary-outline" },
    { key: "secondary", solid: "btn-secondary", outline: "btn-secondary-outline" },
    { key: "success", solid: "btn-success", outline: "btn-success-outline" },
    { key: "danger", solid: "btn-danger", outline: "btn-danger-outline" },
    { key: "warning", solid: "btn-warning", outline: "btn-warning-outline" },
    { key: "info", solid: "btn-info", outline: "btn-info-outline" },
    { key: "neutral", solid: "btn-neutral", outline: "btn-neutral-outline" },
    { key: "dark", solid: "btn-dark", outline: "btn-dark-outline" },
  ];

  /** Class that pins each state. */
  const STATE_CLASS = { default: "", hover: "ds-pin-hover", focus: "ds-pin-focus", active: "selected", disabled: "" };

  const kinds = [
    { key: "solid", title: "Filled", note: "Use one primary button per view; the others are secondary actions." },
    { key: "outline", title: "Outline", note: "Lighter weight: transparent at rest, filled on hover, active or selected." },
  ];
</script>

{#each kinds as kind (kind.key)}
  <h3 class="h4 mt-0 mb-1">{kind.title}</h3>
  <p class="text-body mt-0 mb-5 max-w-lg">{kind.note}</p>
  <div class="bg-container border r-4 ov-x-auto mb-12">
    <table class="m-0 w-full min-w-40rem">
      <thead>
        <tr>
          <th class="text-left fs-xs ff-mono tt-upper ls-md text-body fw-semibold">Variant</th>
          {#each BUTTON_STATES as state (state)}
            <th class="text-center fs-xs ff-mono tt-upper ls-md text-body fw-semibold">{state}</th>
          {/each}
          {#if kind.key === "solid"}
            <th class="text-right fs-xs ff-mono tt-upper ls-md text-body fw-semibold">Fill / text</th>
          {/if}
        </tr>
      </thead>
      <tbody>
        {#each VARIANTS as v (v.key)}
          <tr>
            <td class="fw-semibold text-title fs-sm">{capitalize(v.key)}</td>
            {#each BUTTON_STATES as state (state)}
              <td class="text-center">
                <button
                  type="button"
                  class="btn {kind.key === 'solid' ? v.solid : v.outline} {STATE_CLASS[state]}"
                  disabled={state === "disabled"}
                  tabindex="-1">Button</button
                >
              </td>
            {/each}
            {#if kind.key === "solid"}
              <td class="text-right ff-mono fs-xs text-body text-nowrap">
                {hex(m?.colors[`btn-${v.key}-bg`])} / {hex(m?.colors[`btn-${v.key}-text`])}
              </td>
            {/if}
          </tr>
        {/each}
      </tbody>
    </table>
  </div>
{/each}

<div class="d-grid md:grid-cols-3 gap-6">
  <div class="bg-container border r-4 p-6 flex-y gap-4">
    <h3 class="h5 my-0">Sizes</h3>
    <div class="flex-x fw-wrap ai-center gap-3">
      <button type="button" class="btn btn-primary fs-xs">Small</button>
      <button type="button" class="btn btn-primary">Default</button>
      <button type="button" class="btn btn-primary fs-lg">Large</button>
    </div>
    <p class="fs-sm text-body my-0">Buttons scale with font size (<code>fs-xs</code>, <code>fs-lg</code>). Padding {px(m?.padding.button.y)} × {px(m?.padding.button.x)}.</p>
  </div>
  <div class="bg-container border r-4 p-6 flex-y gap-4">
    <h3 class="h5 my-0">With icons</h3>
    <div class="flex-x fw-wrap ai-center gap-3">
      <button type="button" class="btn btn-primary gap-2"><i class="icon i-plus"></i>New project</button>
      <button type="button" class="btn btn-secondary gap-2">Share<i class="icon i-share"></i></button>
      <button type="button" class="btn btn-neutral r-pill p-2" aria-label="Settings"><i class="icon i-gear"></i></button>
    </div>
    <p class="fs-sm text-body my-0">Icons inherit the text colour; icon-only buttons need an accessible label.</p>
  </div>
  <div class="bg-container border r-4 p-6 flex-y gap-4">
    <h3 class="h5 my-0">Links &amp; close</h3>
    <div class="flex-x fw-wrap ai-center gap-3">
      <button type="button" class="btn btn-link">Link button</button>
      <button type="button" class="btn btn-link ds-pin-hover">Hover</button>
      <button type="button" class="btn btn-link" disabled>Disabled</button>
      <button type="button" class="btn-close" aria-label="Close"></button>
    </div>
    <p class="fs-sm text-body my-0">For tertiary actions inside text and toolbars.</p>
  </div>
</div>
