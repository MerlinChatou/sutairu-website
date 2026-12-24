<script>
  import { onMount } from "svelte";
  import { Toaster } from "@merlin-chatou/sutairu";
  import { setToaster } from "../state/toaster.js";

  let toasterEl = $state();

  onMount(() => {
    setToaster(new Toaster(toasterEl));
    return () => setToaster(null);
  });
</script>

<!-- In the page from the start, so screen readers announce the toasts added to it -->
<div class="toaster bottom-1rem right-1rem" bind:this={toasterEl}>
  <template>
    <div class="toast">
      <span data-type="primary" class="loader"></span>
      <i data-type="success" class="icon i-check"></i>
      <div data-type="danger" class="stack">
        <i class="icon i-circle-solid"></i>
        <i class="icon i-times-solid text-white fs-0.6em"></i>
      </div>
      <div data-type="warning" class="stack">
        <i class="icon i-equilateral-solid"></i>
        <i class="icon i-warning-solid text-white fs-0.6em"></i>
      </div>
      <i data-type="info" class="icon i-info-solid"></i>
      <i data-type="neutral" class="icon i-bell-solid"></i>
      <div>
        <p class="title"></p>
        <p class="content"></p>
      </div>
      <button class="btn-close" aria-label="Close"></button>
    </div>
  </template>
</div>
