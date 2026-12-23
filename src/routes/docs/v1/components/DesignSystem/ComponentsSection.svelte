<!--
  Surfaces and feedback: cards, modal, table, badges, tooltips and code. The
  modal and tooltips are shown open, in the flow of the board.
-->
<script>
  import hljs from "highlight.js";
  import { hex, px } from "../../lib/designSystem/spec.js";

  /** @type {{ m: import("../../lib/designSystem/spec.js").Measured }} */
  let { m } = $props();

  const ROWS = [
    { name: "Button", status: "Stable", owner: "Core", updated: "2 days ago" },
    { name: "Input group", status: "Stable", owner: "Forms", updated: "1 week ago" },
    { name: "Tooltip", status: "Beta", owner: "Overlays", updated: "Yesterday" },
    { name: "Data grid", status: "Planned", owner: "Data", updated: "—" },
  ];

  const SNIPPET = hljs.highlight(`<button class="btn btn-primary">
  Save changes
</button>`, { language: "html" }).value;
</script>

<!-- Cards -->
<h3 class="h4 mt-0 mb-1">Cards</h3>
<p class="text-body mt-0 mb-5 max-w-lg">
  Surface {hex(m?.colors["card-bg"])}, {px(m?.borders.card)} border, {px(m?.rounded.card)} corners, {px(m?.padding.card.x)} padding.
  Header and footer are separated by borders; images bleed to the edges.
</p>
<div class="d-grid md:grid-cols-3 gap-6 ai-start mb-12">
  <div class="card">
    <div class="header"><h4 class="h5 my-0">Card title</h4></div>
    <div class="body"><p class="my-0">The body holds the main content. Cards group related information and actions.</p></div>
    <div class="footer flex-x jc-end gap-2">
      <button type="button" class="btn btn-secondary">Cancel</button>
      <button type="button" class="btn btn-primary">Save</button>
    </div>
  </div>
  <div class="card">
    <img class="header bg-accent" src="/images/card-header.png" alt="" />
    <div class="body flex-y gap-2">
      <span class="badge bg-accent/15 text-accent r-pill w-fit fs-xs">Media card</span>
      <h4 class="h5 my-0">Image header</h4>
      <p class="my-0 fs-sm">An image snaps to the top corners without manual cropping.</p>
    </div>
  </div>
  <div class="card">
    <div class="body flex-y gap-3">
      <div class="flex-x jc-between ai-center">
        <span class="fs-sm text-body">Monthly active users</span>
        <span class="badge bg-green/15 text-green r-pill fs-xs">+12.4%</span>
      </div>
      <span class="ff-title fs-4xl fw-bold text-title lh-1">48,210</span>
      <div class="flex-x ai-end gap-1 h-12">
        <span class="w-full h-4 bg-accent/30 r-1"></span>
        <span class="w-full h-6 bg-accent/30 r-1"></span>
        <span class="w-full h-5 bg-accent/30 r-1"></span>
        <span class="w-full h-8 bg-accent/30 r-1"></span>
        <span class="w-full h-7 bg-accent/30 r-1"></span>
        <span class="w-full h-10 bg-accent/60 r-1"></span>
        <span class="w-full h-12 bg-accent r-1"></span>
      </div>
    </div>
  </div>
</div>

<!-- Modal & table -->
<div class="d-grid lg:grid-cols-2 gap-x-10 gap-y-12 mb-12">
  <div>
    <h3 class="h4 mt-0 mb-1">Modal</h3>
    <p class="text-body mt-0 mb-5">Dialog over a dimmed, blurred backdrop ({hex(m?.colors["modal-backdrop"])}).</p>
    <div class="bg-black/55 r-4 p-8 flex-x jc-center">
      <div class="modal-content w-full max-w-sm">
        <div class="header">
          <h4 class="h5 my-0">Delete project?</h4>
          <button type="button" class="btn-close" aria-label="Close"></button>
        </div>
        <div class="body"><p class="my-0">This removes the project and its 24 files. You can’t undo this.</p></div>
        <div class="footer flex-x jc-end gap-2">
          <button type="button" class="btn btn-secondary">Cancel</button>
          <button type="button" class="btn btn-danger">Delete</button>
        </div>
      </div>
    </div>
  </div>
  <div>
    <h3 class="h4 mt-0 mb-1">Table</h3>
    <p class="text-body mt-0 mb-5">Minimal rules with optional zebra stripes (<code>odd:bg-accent/5</code>).</p>
    <div class="ov-x-auto">
      <table class="m-0 w-full fs-sm">
        <thead>
          <tr>
            <th class="text-left pl-0">Component</th>
            <th class="text-left">Status</th>
            <th class="text-left">Owner</th>
            <th class="text-right pr-0">Updated</th>
          </tr>
        </thead>
        <tbody class="odd:bg-accent/5">
          {#each ROWS as row (row.name)}
            <tr>
              <td class="text-title fw-medium pl-0">{row.name}</td>
              <td>
                {#if row.status === "Stable"}<span class="badge bg-green/15 text-green r-pill fs-xs">Stable</span>
                {:else if row.status === "Beta"}<span class="badge bg-orange/15 text-orange r-pill fs-xs">Beta</span>
                {:else}<span class="badge bg-subtle text-body r-pill fs-xs">Planned</span>
                {/if}
              </td>
              <td>{row.owner}</td>
              <td class="text-right text-body pr-0">{row.updated}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  </div>
</div>

<!-- Feedback -->
<div class="d-grid md:grid-cols-2 gap-x-10 gap-y-10 mb-12">
  <div class="flex-y gap-4 bt-1 pt-4">
    <h3 class="h5 my-0">Badges</h3>
    <div class="flex-x fw-wrap gap-2">
      <span class="badge bg-accent text-white">Accent</span>
      <span class="badge bg-green text-white">Success</span>
      <span class="badge bg-orange text-white">Pending</span>
      <span class="badge bg-red text-white">Error</span>
      <span class="badge bg-subtle text-title">Neutral</span>
    </div>
    <div class="flex-x fw-wrap ai-center gap-2">
      <span class="badge r-pill bg-accent text-white">Pill</span>
      <span class="badge-outline text-accent b-accent">Outline</span>
      <span class="badge r-pill bg-accent/15 text-accent">Soft</span>
      <span class="fs-sm text-title">Inbox <span class="badge-dot bg-green">&nbsp;</span></span>
    </div>
  </div>
  <div class="flex-y gap-4 bt-1 pt-4">
    <h3 class="h5 my-0">Tooltips</h3>
    <div class="flex-y ai-start gap-3">
      <span class="tip ds-pin-open"><span class="tip-body">Copied to clipboard</span></span>
      <span class="tip ds-pin-open">
        <span class="tip-body"><strong>Search</strong> anything with <kbd>Ctrl</kbd> + <kbd>K</kbd></span>
      </span>
      <button type="button" class="btn btn-secondary tip tip-top">Hover me<span class="tip-body">Live tooltip</span></button>
    </div>
    <p class="fs-sm text-body my-0">{hex(m?.colors["tip-bg"])} · {px(m?.rounded.tooltip)} corners</p>
  </div>
</div>

<!-- Code -->
<h3 class="h4 mt-0 mb-1">Code</h3>
<p class="text-body mt-0 mb-5 max-w-lg">
  Inline code on {hex(m?.colors["code-bg"])}, blocks on {hex(m?.colors["code-block-bg"])}.
</p>
<div class="d-grid md:grid-cols-2 gap-6 ai-start">
  <pre class="my-0"><code class="language-html">{@html SNIPPET}</code></pre>
  <p class="my-0">
    Add <code>btn btn-primary</code> to a button, or press <kbd>Shift</kbd> + <kbd>Enter</kbd> to run the playground.
  </p>
</div>
