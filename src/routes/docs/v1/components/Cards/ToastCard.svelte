<script>
  import { onMount } from "svelte";
  import { searchState } from "../../state/search.svelte.js";
  import { showToast } from "../../state/toaster.js";
  import { containsAllSubstrings } from "#lib/utils/containAllSubstring.js";

  let header = $state();
  let body = $state();
  let cardEl = $state();
  let isVisible = $state(true);
  let rawText, cardId;

  // One sample toast per type
  const samples = {
    primary: { title: "Exporting tokens…", content: "Building CSS variables (14 of 20 files)." },
    success: { title: "Changes saved", content: "Workspace theme and typography tokens are now live." },
    danger: { title: "Payment failed", content: "Card ending in 4242 was declined." },
    warning: { title: "Storage almost full", content: "9.2 GB of 10 GB used." },
    info: { title: "Snapshot queued", content: "It will be ready in a few minutes." },
    neutral: { title: "New comment", content: "Someone replied to your thread." },
  };

  function toast(type) {
    showToast({ type, ...samples[type], duration: 4000 });
  }

  // Get raw text on mount
  onMount(() => {
    rawText = (header.textContent + " " + body.textContent).toLocaleLowerCase();
    cardId = cardEl.id;
  });

  // On query change
  $effect(() => {
    // If query is empty, show all cards otherwise show if in search query
    if (searchState.queries.length === 0) isVisible = true;
    else isVisible = containsAllSubstrings(rawText, searchState.queries);
    if (isVisible) searchState.visibleCards.add(cardId);
    else searchState.visibleCards.delete(cardId);
  });
</script>

{#if isVisible}
  <div class="card opacity-0" id="toasts" bind:this={cardEl}>
    <div class="header d-flex jc-between ai-center" bind:this={header}>
      <h4 class="h4">Toasts</h4>
      <div hidden>toast toaster notification snackbar alert message popup</div>
    </div>
    <div class="body p-4 d-grid grid-cols-2 gap-2" bind:this={body}>
      <button class="btn btn-primary" onclick={() => toast("primary")}>Primary</button>
      <button class="btn btn-success" onclick={() => toast("success")}>Success</button>
      <button class="btn btn-danger" onclick={() => toast("danger")}>Error</button>
      <button class="btn btn-warning" onclick={() => toast("warning")}>Warning</button>
      <button class="btn btn-info" onclick={() => toast("info")}>Info</button>
      <button class="btn btn-secondary" onclick={() => toast("neutral")}>Neutral</button>
    </div>
    <div class="footer text-right">
      <button class="btn btn-primary ff-mono" data-open-modal="documentation-modal" data-documentation="components/toast">&lt;code&gt;</button>
    </div>
  </div>
{/if}
