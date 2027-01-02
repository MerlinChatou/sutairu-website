<script>
  import { onMount } from "svelte";
  import { hasOptedOut, setOptOut } from "#lib/analytics.js";

  let ready = $state(false);
  let optedOut = $state(false);
  let failed = $state(false);

  onMount(() => {
    optedOut = hasOptedOut();
    ready = true;
  });

  function toggle() {
    failed = !setOptOut(!optedOut);
    optedOut = hasOptedOut();
  }
</script>

<p aria-live="polite">
  {#if failed}
    Your browser blocks local storage, so this choice cannot be saved.
  {:else if optedOut}
    Your visits are <strong>not counted</strong> in this browser.
  {:else}
    Your visits are counted anonymously.
  {/if}
</p>
<button type="button" class="btn btn-primary" disabled={!ready} onclick={toggle}>
  {optedOut ? "Count my visits again" : "Do not count my visits"}
</button>
