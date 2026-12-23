<!--
  Spacing, shape and elevation: the spacing scale, the corner radius of each
  component (shown on the component itself), borders and shadows.
-->
<script>
  import { SPACING, px } from "../../lib/designSystem/spec.js";

  /** @type {{ m: import("../../lib/designSystem/spec.js").Measured }} */
  let { m } = $props();

  // Literal classes for the spacing bars (w-<step>)
  const BAR = { 1: "w-1", 2: "w-2", 3: "w-3", 4: "w-4", 6: "w-6", 8: "w-8", 12: "w-12", 16: "w-16" };
</script>

<div class="d-grid lg:grid-cols-[2fr_3fr] gap-6 mb-12">
  <!-- Spacing -->
  <div class="bg-container border r-4 p-6">
    <h3 class="h4 mt-0 mb-1">Spacing scale</h3>
    <p class="text-body fs-sm mt-0 mb-5">4px grid. Utilities: <code>p-</code>, <code>m-</code>, <code>gap-</code> + step.</p>
    <div class="flex-y gap-3">
      {#each SPACING as s (s.key)}
        <div class="d-grid grid-cols-[3rem_3rem_1fr] ai-center gap-3 fs-sm">
          <span class="ff-mono text-title">{s.key}</span>
          <span class="ff-mono text-body fs-xs">{s.px}px</span>
          <span class="{BAR[s.step]} h-4 bg-accent/70 r-1"></span>
        </div>
      {/each}
    </div>
  </div>

  <!-- Radius -->
  <div class="bg-container border r-4 p-6">
    <h3 class="h4 mt-0 mb-1">Corner radius</h3>
    <p class="text-body fs-sm mt-0 mb-5">Each component keeps its own radius; pills are 9999px.</p>
    <div class="d-grid grid-cols-2 md:grid-cols-3 gap-5">
      <div class="flex-y gap-2">
        <div class="h-16 flex-x ai-center"><button type="button" class="btn btn-primary">Button</button></div>
        <span class="fs-sm text-title fw-semibold">Control</span>
        <span class="ff-mono fs-xs text-body">{px(m?.rounded.button)}</span>
      </div>
      <div class="flex-y gap-2">
        <div class="h-16 flex-x ai-center"><input class="input" placeholder="Input" aria-label="Input radius sample" /></div>
        <span class="fs-sm text-title fw-semibold">Input</span>
        <span class="ff-mono fs-xs text-body">{px(m?.rounded.input)}</span>
      </div>
      <div class="flex-y gap-2">
        <div class="h-16 flex-x ai-center"><div class="card w-full h-14 bg-subtle"></div></div>
        <span class="fs-sm text-title fw-semibold">Card · modal</span>
        <span class="ff-mono fs-xs text-body">{px(m?.rounded.card)} · {px(m?.rounded.modal)}</span>
      </div>
      <div class="flex-y gap-2">
        <div class="h-16 flex-x ai-center"><span class="tip ds-pin-open"><span class="tip-body">Tooltip</span></span></div>
        <span class="fs-sm text-title fw-semibold">Tooltip</span>
        <span class="ff-mono fs-xs text-body">{px(m?.rounded.tooltip)}</span>
      </div>
      <div class="flex-y gap-2">
        <div class="h-16 flex-x ai-center"><code>inline code</code></div>
        <span class="fs-sm text-title fw-semibold">Code</span>
        <span class="ff-mono fs-xs text-body">{px(m?.rounded.code)} · block {px(m?.rounded["code-block"])}</span>
      </div>
      <div class="flex-y gap-2">
        <div class="h-16 flex-x ai-center"><span class="badge bg-accent text-white r-pill">Pill</span></div>
        <span class="fs-sm text-title fw-semibold">Pill</span>
        <span class="ff-mono fs-xs text-body">9999px</span>
      </div>
    </div>
  </div>
</div>

<!-- Elevation -->
<h3 class="h4 mt-0 mb-1">Elevation &amp; depth</h3>
<p class="text-body mt-0 mb-5 max-w-lg">
  Depth comes from layered surfaces and hairline borders, not from heavy shadows.
</p>
<div class="bg-page border r-4 p-6 d-grid grid-cols-1 md:grid-cols-4 gap-5">
  <div class="flex-y gap-2">
    <div class="bg-page border r-3 h-24 flex-x ai-center jc-center fs-sm text-body">Page</div>
    <span class="fs-sm text-title fw-semibold">Level 0 · page</span>
    <span class="ff-mono fs-xs text-body">bg-page</span>
  </div>
  <div class="flex-y gap-2">
    <div class="card h-24 flex-x ai-center jc-center fs-sm text-body">Container</div>
    <span class="fs-sm text-title fw-semibold">Level 1 · card</span>
    <span class="ff-mono fs-xs text-body">{px(m?.borders.card)} border · {m?.shadows.card}</span>
  </div>
  <div class="flex-y gap-2">
    <div class="bg-subtle r-3 h-24 flex-x ai-center jc-center fs-sm text-body">Subtle</div>
    <span class="fs-sm text-title fw-semibold">Inset · subtle</span>
    <span class="ff-mono fs-xs text-body">bg-subtle</span>
  </div>
  <div class="flex-y gap-2">
    <div class="r-3 h-24 flex-x ai-center jc-center bg-black/55">
      <div class="modal-content w-4/5 h-14"></div>
    </div>
    <span class="fs-sm text-title fw-semibold">Level 2 · modal</span>
    <span class="ff-mono fs-xs text-body">backdrop + blur</span>
  </div>
</div>
