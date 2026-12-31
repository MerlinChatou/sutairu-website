<script>
  import { onMount } from "svelte";
  import { cssColorToRgba, rgbaToHex } from "../../lib/designSystem/color.js";
  import { normalizeHex } from "../../lib/icons/exportIcon.js";

  // Colors of the current theme (--su-accent, --su-black…)
  const COLORS = [
    { name: "Yellow", background: "bg-yellow" },
    { name: "Orange", background: "bg-orange" },
    { name: "Red", background: "bg-red" },
    { name: "Pink", background: "bg-pink" },
    { name: "Purple", background: "bg-purple" },
    { name: "Blue", background: "bg-blue" },
    { name: "Cyan", background: "bg-cyan" },
    { name: "Green", background: "bg-green" },
    { name: "Accent", background: "bg-accent" },
  ];
  // As many as the colors, so both rows have the same length
  const GRAYS = [
    { name: "White", background: "bg-white" },
    { name: "Gray 100", background: "bg-gray-100" },
    { name: "Gray 200", background: "bg-gray-200" },
    { name: "Gray 300", background: "bg-gray-300" },
    { name: "Gray", background: "bg-gray" },
    { name: "Gray 600", background: "bg-gray-600" },
    { name: "Gray 700", background: "bg-gray-700" },
    { name: "Gray 800", background: "bg-gray-800" },
    { name: "Black", background: "bg-black" },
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

<div class="flex-y gap-3">
  <label for={id} class="fs-sm mt-4 fw-bold">{label}</label>
  <div class="input-group" class:invalid={!hex}>
    <!-- The picker only accepts #rrggbb -->
    <input
      type="color"
      class="input w-48px h-2rem p-1 cur-pointer"
      aria-label="{label} picker"
      value={hex ?? "#000000"}
      oninput={(event) => (value = event.currentTarget.value)}
    />
    <input {id} type="text" class="input ff-mono" autocomplete="off" spellcheck="false" aria-invalid={!hex} aria-describedby={hex ? undefined : `${id}-error`} bind:value />
  </div>
  {#if !hex}
    <p id="{id}-error" class="m-0 fs-sm text-red">Write colors in hexadecimal, like #3b82f6.</p>
  {/if}
  <!-- One row of colors, one row of grays -->
  <div class="flex-y gap-2" role="group" aria-label="{label} presets">
    {#each [COLORS, GRAYS] as group, groupIndex (groupIndex)}
      <div class="flex-x gap-1 sm:gap-2">
        {#each group as preset, presetIndex (preset.name)}
          {@const index = groupIndex * COLORS.length + presetIndex}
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
    {/each}
  </div>
</div>
