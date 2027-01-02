<script>
  import ColorSchemeSelector from "./ColorSchemeSelector.svelte";
  import ThemeBadge from "./Themes/ThemeBadge.svelte";
  import SearchBar from "./Search/SearchBar.svelte";
  
  export let searchBarVisible = true;   
</script>


<nav class="pos-sticky top-0 z-sticky bg-container p-2 d-flex jc-between ai-center gap-3 w-full bb-2">
  <!-- Both sides grow equally, so the search bar is centered while there is room, and shrinks when there is not -->
  <div class="flex-x gap-2 flex-1">
    <a href="/" class="logo h-fit d-flex ai-center gap-1 td-none text-title">
      
      <i class="icon i-sutairu fs-3xl m-0 as-center text-white-0 bg-accent r-2"></i>
      <span class="d-none md:d-block -ls-md fs-2rem ff-title text-title fw-black">Sutairu</span>      
    </a>
    <span class="badge bg-accent text-white r-pill d-none md:d-block fs-xs as-center">v1.10</span>
  </div>
  {#if searchBarVisible}
  <SearchBar />
  {:else}
  <div></div>
  {/if}

  <div class="d-flex ai-center jc-end gap-2 flex-1">
    <ThemeBadge />
    <ColorSchemeSelector />
  </div>
</nav>

<style>
  /* For anchors i.e. #headings */
  :global(:target) {
    scroll-margin-top: 60px;
  }
</style>
