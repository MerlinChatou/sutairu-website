<script>
  import { iconOverlayUri, iconPath } from "../../lib/icons/SearchEngine.js";

  // Accept the icon prop using $props(), with a fallback default value
  // color: fill of the icon, the theme accent when null
  // background: color behind the icon, if any
  // transparent: show a checkerboard behind the icon
  let { icon = { name: "Loading...", path: "" }, color = null, background = null, transparent = false } = $props();
</script>

<div class="card p-2">
  <div class="stack w-full max-w-300px ar-1 mx-auto group">
    {#if icon.path}

      <!-- Background -->
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="w-full" aria-hidden="true">
        {#if background}
          <rect width="24" height="24" fill={background} />
        {:else if transparent}
          <!-- Mid grays in dark mode: easy on the eyes, and black icons stay visible -->
          <pattern id="icon-transparency" width="3" height="3" patternUnits="userSpaceOnUse">
            <path class="text-white dark:text-gray-500" fill="currentColor" d="M0 0h3v3H0z" />
            <path class="text-gray-100 dark:text-gray-600" fill="currentColor" d="M0 0h1.5v1.5H0zM1.5 1.5H3V3H1.5z" />
          </pattern>
          <rect width="24" height="24" fill="url(#icon-transparency)" />
        {/if}
      </svg>

      <!-- Grid overlay -->
      <div class="w-full border opacity-0 group-hover:opacity-70 tr-opacity-750">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000"
          ><path
            style="fill:none;stroke:CurrentColor;stroke-width:0.8;stroke-opacity:1;"
            d="M0,0V1000 M125,0V1000 M250,0V1000 M375,0V1000 M500,0V1000 M625,0V1000 M750,0V1000 M875,0V1000 M1000,0V1000 M0,0H1000 M0,125H1000 M0,250H1000 M0,375H1000 M0,500H1000 M0,625H1000 M0,750H1000 M0,875H1000 M0,1000H1000"
          /></svg
        >
      </div>
      
      <!-- Icon display -->
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="w-full text-accent/60" role="img" aria-label={icon.name}>
        <path d={iconPath(icon.name)} fill={color ?? "currentColor"} />
      </svg>
      
      <!-- Icon overlay -->
      <i
        class="icon dynamic-icon w-full text-black dark:text-white opacity-0 group-hover:opacity-50 tr-opacity-750"
        style:--icon-path={iconOverlayUri(icon.name)}
      ></i>
    {:else}
      <div class="loader-skeleton w-full h-full r-3"></div>
    {/if}
  </div>
</div>

<style>
  .dynamic-icon::before {
    mask-image: var(--icon-path);
  }
</style>
