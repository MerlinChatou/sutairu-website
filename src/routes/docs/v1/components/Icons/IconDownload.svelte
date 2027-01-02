<script>
  import ColorField from "./ColorField.svelte";
  import { countEvent } from "#lib/analytics.js";
  import { iconPath } from "../../lib/icons/SearchEngine.js";
  import { MAX_SIZE, MIN_SIZE, downloadIcon, isValidSize, normalizeHex } from "../../lib/icons/exportIcon.js";

  const SIZES = [24, 48, 128, 256, 512, 1024];

  // `options` is shared by the tabs, so a color or size is only chosen once
  let { name = "", format, options = $bindable() } = $props();

  let path = $derived(iconPath(name));
  let color = $derived(normalizeHex(options.color));
  let background = $derived(normalizeHex(options.background));
  let sizeIsValid = $derived(isValidSize(options.size));
  let isValid = $derived(Boolean(path && color && sizeIsValid && (format !== "jpg" || background)));
  let error = $state("");

  async function handleDownload() {
    if (!color) return;
    error = "";
    try {
      await downloadIcon({ name, path, format, color, background: background ?? undefined, size: options.size });
      countEvent(`icon-download/${format}/${name}`);
    } catch (cause) {
      error = cause instanceof Error ? cause.message : "The download failed";
    }
  }
</script>

<div class="flex-y gap-5">
  <ColorField id="icon-{format}-color" label="Icon color" bind:value={options.color} />
  {#if format === "jpg"}
    <ColorField id="icon-{format}-background" label="Background color" bind:value={options.background} />
  {/if}

  <div class="flex-y gap-3">
    <span class="fs-sm mt-4 fw-bold">Icon size</span>
    <div class="d-grid grid-cols-3 sm:grid-cols-6 gap-2" role="group" aria-label="Common sizes">
      {#each SIZES as size (size)}
        <button
          type="button"
          class="border r-2 px-1 py-3 fs-xs text-body text-nowrap text-center cur-pointer tr-colors hover:b-accent/60"
          class:b-accent={options.size === size}
          class:bg-subtle={options.size === size}
          class:fw-bold={options.size === size}
          class:bg-transparent={options.size !== size}
          aria-pressed={options.size === size}
          onclick={() => (options.size = size)}>{size} × {size}</button
        >
      {/each}
    </div>
    <div class="flex-x ai-center gap-3">
      <label for="icon-{format}-size" class="fs-sm">Custom:</label>
      <div class="input-group" class:invalid={!sizeIsValid}>
        <input
          id="icon-{format}-size"
          type="number"
          class="input ff-mono"
          min={MIN_SIZE}
          max={MAX_SIZE}
          step="1"
          aria-invalid={!sizeIsValid}
          bind:value={options.size}
        />
        <span class="bg-subtle">px</span>
      </div>
    </div>
    {#if !sizeIsValid}
      <p class="m-0 fs-sm text-red">Choose a whole size from {MIN_SIZE} to {MAX_SIZE} px.</p>
    {/if}
  </div>

  <button type="button" class="btn btn-primary w-full gap-2 mt-4 py-3" disabled={!isValid} onclick={handleDownload}>
    <i class="icon i-download-solid fs-xl"></i>
    Download {format.toUpperCase()}
  </button>
  {#if error}
    <p class="m-0 fs-sm text-red" role="alert">{error}</p>
  {/if}
</div>
