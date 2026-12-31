<script>
  import { onMount } from "svelte";
  import { cssColorToRgba, rgbaToHex } from "../../lib/designSystem/color.js";
  import { normalizeHex } from "../../lib/icons/exportIcon.js";

  // Colors of the current theme (--su-accent, --su-black…)
  const PRESETS = [
    { name: "Accent", background: "bg-accent" },
    { name: "Black", background: "bg-black" },
    { name: "Gray", background: "bg-gray" },
    { name: "White", background: "bg-white" },
    { name: "Red", background: "bg-red" },
    { name: "Orange", background: "bg-orange" },
    { name: "Yellow", background: "bg-yellow" },
    { name: "Green", background: "bg-green" },
    { name: "Cyan", background: "bg-cyan" },
    { name: "Blue", background: "bg-blue" },
    { name: "Purple", background: "bg-purple" },
    { name: "Pink", background: "bg-pink" },
  ];

  let { id, label, value = $bindable() } = $props();
  let hex = $derived(normalizeHex(value));

  let swatches = $state([]);
  // The files need hex colors: read what the browser resolved for the theme
  let presetHex = $state([]);
  function readPresets() {
    presetHex = swatches.map((swatch) => {
      const color = swatch && cssColorToRgba(getComputedStyle(swatch).backgroundColor);
      return color ? rgbaToHex(color).toLowerCase() : null;
    });
  }

  // The accent can also change between light and dark mode
  onMount(() => {
    readPresets();
    const observer = new MutationObserver(readPresets);
    observer.observe(document.documentElement, { attributeFilter: ["data-theme", "data-color-scheme"] });
    return () => observer.disconnect();
  });
</script>

<div class="flex-y gap-2">
  <label for={id} class="fs-sm fw-medium">{label}</label>
  <div class="input-group" class:invalid={!hex}>
    <!-- The picker only accepts #rrggbb -->
    <input
      type="color"
      class="input w-48px h-2rem p-1 cur-pointer"
      aria-label="{label} picker"
      value={hex ?? "#000000"}
      oninput={(event) => (value = event.currentTarget.value)}
    />
    <input {id} type="text" class="input ff-mono" autocomplete="off" spellcheck="false" aria-invalid={!hex} bind:value />
  </div>
  <div class="flex-x fw-wrap gap-2" role="group" aria-label="{label} presets">
    {#each PRESETS as preset, index (preset.name)}
      {@const selected = hex !== null && presetHex[index] === hex}
      <button
        type="button"
        class="{preset.background} border r-circle w-6 h-6 p-0 cur-pointer hover:sc-110"
        class:ol-2={selected}
        class:ol-solid={selected}
        class:ol-accent={selected}
        title={preset.name}
        aria-label={preset.name}
        aria-pressed={selected}
        bind:this={swatches[index]}
        onclick={() => (value = presetHex[index] ?? value)}
      ></button>
    {/each}
  </div>
</div>
