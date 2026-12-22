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
  <div class="card opacity-0" id="overflow-wrap" bind:this={cardEl}>
    <div class="header" bind:this={header}>
      <h4 class="h4">Overflow Wrap</h4>
      <div hidden></div>
    </div>
    <div class="body p-3" bind:this={body}>
      <div class="flex-y gap-3">
        <div>
          <code>ow-normal</code>
          <p class="border p-1 r-2 mt-2 ml-3 ow-normal w-80% fs-sm">https://example.com/very-long-unbroken-string-that-will-overflow</p>
        </div>
        <div>
          <code>ow-break</code>
          <p class="border p-1 r-2 mt-2 ml-3 ow-break w-80% fs-sm">https://example.com/very-long-unbroken-string-that-will-overflow</p>
        </div>
        <div>
          <code>ow-anywhere</code>
          <p class="border p-1 r-2 mt-2 ml-3 ow-anywhere w-80% fs-sm">https://example.com/very-long-unbroken-string-that-will-overflow</p>
        </div>
      </div>
    </div>
    <div class="footer text-right ws-normal">
      <button class="btn btn-primary ff-mono" data-open-modal="documentation-modal" data-documentation="typography/overflow-wrap">&lt;code&gt;</button>
    </div>
  </div>
{/if}
