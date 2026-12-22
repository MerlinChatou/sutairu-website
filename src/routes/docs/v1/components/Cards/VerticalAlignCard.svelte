<script>
  import { onMount } from "svelte";
  import { searchState } from "../../state/search.svelte.js";
  import { containsAllSubstrings } from "#lib/utils/containAllSubstring.js";

  let header = $state();
  let body = $state();
  let cardEl = $state();
  let isVisible = $state(true);
  let rawText, cardId;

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
  <div class="card opacity-0" id="vertical-align" bind:this={cardEl}>
    <div class="header" bind:this={header}>
      <h4 class="h4">Vertical Align</h4>
      <div hidden></div>
    </div>
    <div class="body p-3" bind:this={body}>
      <p class="fs-xl lh-2">
        x <span class="fs-xs bg-accent/20 px-1 r-1 va-top">va-top</span>
        <span class="fs-xs bg-accent/20 px-1 r-1 va-middle">va-middle</span>
        <span class="fs-xs bg-accent/20 px-1 r-1 va-bottom">va-bottom</span>
        <span class="fs-xs bg-accent/20 px-1 r-1 va-super">va-super</span>
      </p>
      <p class="fs-sm mt-3">
        Icon nudged down <i class="icon i-check text-accent -va-0.1em"></i> with <code>-va-0.1em</code>
      </p>
    </div>
    <div class="footer text-right ws-normal">
      <button class="btn btn-primary ff-mono" data-open-modal="documentation-modal" data-documentation="typography/vertical-align">&lt;code&gt;</button>
    </div>
  </div>
{/if}
