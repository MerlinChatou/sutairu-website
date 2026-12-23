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

<div class="d-grid lg:grid-cols-[2fr_3fr] gap-x-16 gap-y-12 mb-12">
  <!-- Spacing -->
  <div>
    <h3 class="h4 mt-0 mb-1">Spacing scale</h3>
    <p class="text-body mt-0 mb-5">4px grid. Utilities: <code>p-</code>, <code>m-</code>, <code>gap-</code> + step.</p>
    <div class="bb-1">
      {#each SPACING as s (s.key)}
        <div class="d-grid grid-cols-[3rem_3rem_1fr] ai-center gap-3 fs-sm py-2 bt-1">
          <span class="ff-mono text-title">{s.key}</span>
          <span class="ff-mono text-body fs-xs">{s.px}px</span>
          <span class="{BAR[s.step]} h-3 bg-accent r-1"></span>
        </div>
      {/each}
    </div>
  </div>

  <!-- Radius -->
  <div>
    <h3 class="h4 mt-0 mb-1">Corner radius</h3>
    <p class="text-body mt-0 mb-5">Each component keeps its own radius; pills are 9999px.</p>
    <div class="d-grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-8">
      <div class="flex-y gap-2">
        <div class="h-12 flex-x ai-center"><button type="button" class="btn btn-primary">Button</button></div>
        <span class="fs-sm text-title fw-semibold">Control</span>
        <span class="ff-mono fs-xs text-body">{px(m?.rounded.button)}</span>
      </div>
      <div class="flex-y gap-2">
        <div class="h-12 flex-x ai-center"><input class="input" placeholder="Input" aria-label="Input radius sample" /></div>
        <span class="fs-sm text-title fw-semibold">Input</span>
        <span class="ff-mono fs-xs text-body">{px(m?.rounded.input)}</span>
      </div>
      <div class="flex-y gap-2">
        <div class="h-12 flex-x ai-center"><div class="card w-full h-12"></div></div>
        <span class="fs-sm text-title fw-semibold">Card · modal</span>
        <span class="ff-mono fs-xs text-body">{px(m?.rounded.card)} · {px(m?.rounded.modal)}</span>
      </div>
      <div class="flex-y gap-2">
        <div class="h-12 flex-x ai-center"><span class="tip ds-pin-open"><span class="tip-body">Tooltip</span></span></div>
        <span class="fs-sm text-title fw-semibold">Tooltip</span>
        <span class="ff-mono fs-xs text-body">{px(m?.rounded.tooltip)}</span>
      </div>
      <div class="flex-y gap-2">
        <div class="h-12 flex-x ai-center"><code>inline code</code></div>
        <span class="fs-sm text-title fw-semibold">Code</span>
        <span class="ff-mono fs-xs text-body">{px(m?.rounded.code)} · block {px(m?.rounded["code-block"])}</span>
      </div>
      <div class="flex-y gap-2">
        <div class="h-12 flex-x ai-center"><span class="badge bg-accent text-white r-pill">Pill</span></div>
        <span class="fs-sm text-title fw-semibold">Pill</span>
        <span class="ff-mono fs-xs text-body">9999px</span>
      </div>
    </div>
  </div>
</div>

<!-- Elevation: one nested specimen and its legend -->
<h3 class="h4 mt-0 mb-1">Elevation &amp; depth</h3>
<p class="text-body mt-0 mb-5 max-w-lg">
  Depth comes from layered surfaces and hairline borders, not from heavy shadows.
</p>
<div class="d-grid lg:grid-cols-[3fr_2fr] gap-x-16 gap-y-8 ai-center">
  <div class="bg-page border r-4 p-6 flex-y gap-3">
    <span class="ff-mono fs-xs text-body">0 · page</span>
    <div class="card">
      <div class="body flex-y gap-3">
        <span class="ff-mono fs-xs text-body">1 · container</span>
        <div class="bg-subtle r-2 p-4 ff-mono fs-xs text-body">inset · subtle</div>
      </div>
    </div>
  </div>
  <dl class="m-0 bb-1 fs-sm">
    <div class="d-grid grid-cols-[8rem_1fr] gap-3 py-3 bt-1">
      <dt class="text-title fw-semibold">Page</dt>
      <dd class="m-0 ff-mono fs-xs text-body">bg-page</dd>
    </div>
    <div class="d-grid grid-cols-[8rem_1fr] gap-3 py-3 bt-1">
      <dt class="text-title fw-semibold">Container</dt>
      <dd class="m-0 ff-mono fs-xs text-body">bg-container · {px(m?.borders.card)} border · {m?.shadows.card}</dd>
    </div>
    <div class="d-grid grid-cols-[8rem_1fr] gap-3 py-3 bt-1">
      <dt class="text-title fw-semibold">Inset</dt>
      <dd class="m-0 ff-mono fs-xs text-body">bg-subtle</dd>
    </div>
    <div class="d-grid grid-cols-[8rem_1fr] gap-3 py-3 bt-1">
      <dt class="text-title fw-semibold">Overlay</dt>
      <dd class="m-0 ff-mono fs-xs text-body">modal over a dimmed, blurred backdrop</dd>
    </div>
  </dl>
</div>
