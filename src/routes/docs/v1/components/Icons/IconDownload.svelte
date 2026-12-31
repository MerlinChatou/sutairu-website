<script>
  import ColorField from "./ColorField.svelte";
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
    } catch (cause) {
      error = cause instanceof Error ? cause.message : "The download failed";
    }
  }
</script>

<div class="flex-y gap-3">
  <div class="d-grid gap-3 sm:grid-cols-2">
    <ColorField id="icon-{format}-color" label="Color" bind:value={options.color} />
    {#if format === "jpg"}
      <ColorField id="icon-{format}-background" label="Background" bind:value={options.background} />
    {/if}
    <div>
      <label for="icon-{format}-size" class="input-label fs-sm">Size</label>
      <div class="input-group mt-1" class:invalid={!sizeIsValid}>
        <input
          id="icon-{format}-size"
          type="number"
          class="input h-2rem"
          min={MIN_SIZE}
          max={MAX_SIZE}
          step="1"
          aria-invalid={!sizeIsValid}
          bind:value={options.size}
        />
        <span class="bg-subtle">px</span>
      </div>
    </div>
  </div>

  <div class="flex-x fw-wrap gap-1" role="group" aria-label="Common sizes">
    {#each SIZES as size (size)}
      <button
        type="button"
        class="btn fs-xs px-2 py-1"
        class:btn-primary={options.size === size}
        class:btn-neutral={options.size !== size}
        aria-pressed={options.size === size}
        onclick={() => (options.size = size)}>{size}</button
      >
    {/each}
  </div>

  {#if !sizeIsValid}
    <p class="m-0 fs-sm text-red">Choose a whole size from {MIN_SIZE} to {MAX_SIZE} px.</p>
  {/if}
  {#if !color || (format === "jpg" && !background)}
    <p class="m-0 fs-sm text-red">Write colors in hexadecimal, like #3b82f6.</p>
  {/if}
  {#if error}
    <p class="m-0 fs-sm text-red" role="alert">{error}</p>
  {/if}

  <div class="flex-x ai-center jc-between gap-3">
    <!-- Preview of the file: a checkerboard stands for transparency, only JPG has a background -->
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="w-48px h-48px border r-1" role="img" aria-label="Preview">
      {#if format === "jpg"}
        <rect width="24" height="24" fill={background ?? "none"} />
      {:else}
        <pattern id="icon-transparency" width="6" height="6" patternUnits="userSpaceOnUse">
          <path fill="#fff" d="M0 0h6v6H0z" />
          <path fill="#bbb" d="M0 0h3v3H0zM3 3h3v3H3z" />
        </pattern>
        <rect width="24" height="24" fill="url(#icon-transparency)" />
      {/if}
      <path d={path} fill={color ?? "none"} />
    </svg>
    <button type="button" class="btn btn-primary gap-2" disabled={!isValid} onclick={handleDownload}>
      <i class="icon i-download"></i>
      Download {format.toUpperCase()}
    </button>
  </div>
</div>
