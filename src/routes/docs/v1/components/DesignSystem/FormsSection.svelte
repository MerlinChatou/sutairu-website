<!--
  Form controls: input states (focus pinned with design-system.css), field
  types and input groups.
-->
<script>
  import { hex, px } from "../../lib/designSystem/spec.js";

  /** @type {{ m: import("../../lib/designSystem/spec.js").Measured }} */
  let { m } = $props();
</script>

<h3 class="h4 mt-0 mb-1">States</h3>
<p class="text-body mt-0 mb-5 max-w-lg">
  Surface background, {px(m?.borders.input)} {hex(m?.colors["input-border"])} border, {px(m?.rounded.input)} corners. Focus adds a translucent ring.
</p>
<div class="bg-container border r-4 p-6 d-grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-5 mb-12">
  <div>
    <label class="input-label" for="ds-in-default">Default</label>
    <input class="input" id="ds-in-default" placeholder="Placeholder text" />
  </div>
  <div>
    <label class="input-label" for="ds-in-filled">Filled</label>
    <input class="input" id="ds-in-filled" value="Ada Lovelace" />
  </div>
  <div>
    <label class="input-label" for="ds-in-focus">Focus</label>
    <input class="input ds-pin-focus" id="ds-in-focus" value="Typing…" />
  </div>
  <div>
    <label class="input-label" for="ds-in-valid">Valid</label>
    <input class="input valid" id="ds-in-valid" value="ada@example.com" />
    <p class="fs-xs text-green mt-1 mb-0">Looks good.</p>
  </div>
  <div>
    <label class="input-label" for="ds-in-invalid">Invalid</label>
    <input class="input invalid" id="ds-in-invalid" value="ada@" />
    <p class="fs-xs text-red mt-1 mb-0">Enter a complete email address.</p>
  </div>
  <div>
    <label class="input-label" for="ds-in-disabled">Disabled</label>
    <input class="input" id="ds-in-disabled" placeholder="Not editable" disabled />
  </div>
</div>

<div class="d-grid md:grid-cols-2 gap-6">
  <div class="bg-container border r-4 p-6 flex-y gap-4">
    <h3 class="h5 my-0">Field types</h3>
    <div>
      <label class="input-label" for="ds-select">Select</label>
      <select class="input" id="ds-select">
        <option>Design system</option>
        <option>Components</option>
        <option>Tokens</option>
      </select>
    </div>
    <div>
      <label class="input-label" for="ds-textarea">Textarea</label>
      <textarea class="input" id="ds-textarea" rows="3" placeholder="Write a message"></textarea>
    </div>
    <div>
      <label class="input-label" for="ds-file">File</label>
      <input class="input" type="file" id="ds-file" />
    </div>
  </div>
  <div class="bg-container border r-4 p-6 flex-y gap-4">
    <h3 class="h5 my-0">Input groups</h3>
    <div class="input-group">
      <span class="bg-subtle"><i class="icon i-magnifying-glass"></i></span>
      <input type="text" class="input" placeholder="Search components" aria-label="Search components" />
      <button type="button" class="btn btn-primary">Search</button>
    </div>
    <div class="input-group">
      <span class="bg-subtle">https://</span>
      <input type="text" class="input" value="sutairu.dev" aria-label="Website" />
    </div>
    <div class="input-group">
      <span class="bg-container"><i class="icon i-user-solid"></i></span>
      <input type="text" class="input" placeholder="Username" aria-label="Username" />
    </div>
    <div class="input-group valid">
      <span class="bg-green/10"><i class="icon i-check text-green"></i></span>
      <input type="text" class="input" value="Available" aria-label="Valid group" />
    </div>
    <div class="input-group invalid">
      <span class="bg-red/10"><i class="icon i-times-wide fs-sm text-red"></i></span>
      <input type="text" class="input" value="Already taken" aria-label="Invalid group" />
    </div>
  </div>
</div>
