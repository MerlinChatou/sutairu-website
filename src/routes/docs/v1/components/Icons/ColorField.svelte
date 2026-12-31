<script>
  import { normalizeHex } from "../../lib/icons/exportIcon.js";

  let { id, label, value = $bindable() } = $props();
  let hex = $derived(normalizeHex(value));
</script>

<div>
  <label for={id} class="input-label fs-sm">{label}</label>
  <div class="input-group mt-1" class:invalid={!hex}>
    <!-- The picker only accepts #rrggbb -->
    <input
      type="color"
      class="input w-48px h-2rem p-1 cur-pointer"
      aria-label="{label} picker"
      value={hex ?? "#000000"}
      oninput={(event) => (value = event.currentTarget.value)}
    />
    <input {id} type="text" class="input" autocomplete="off" spellcheck="false" aria-invalid={!hex} bind:value />
  </div>
</div>
