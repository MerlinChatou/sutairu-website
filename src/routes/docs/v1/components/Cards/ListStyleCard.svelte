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
  <div class="card opacity-0" id="list-style" bind:this={cardEl}>
    <div class="header" bind:this={header}>
      <h4 class="h4">List Style</h4>
      <div hidden></div>
    </div>
    <div class="body p-3" bind:this={body}>
      <div class="d-flex fw-wrap gap-4 fs-sm">
        <div>
          <code class="ws-nowrap">list-disc</code>
          <ul class="list-disc pl-4 mt-2">
            <li>Apples</li>
            <li>Pears</li>
          </ul>
        </div>
        <div>
          <code class="ws-nowrap">list-decimal list-inside</code>
          <ol class="list-decimal list-inside mt-2 pl-0">
            <li>First</li>
            <li>Second</li>
          </ol>
        </div>
        <div>
          <code class="ws-nowrap">list-none</code>
          <ul class="list-none pl-0 mt-2" role="list">
            <li>Plain</li>
            <li>Items</li>
          </ul>
        </div>
      </div>
    </div>
    <div class="footer text-right ws-normal">
      <button class="btn btn-primary ff-mono" data-open-modal="documentation-modal" data-documentation="typography/list-style">&lt;code&gt;</button>
    </div>
  </div>
{/if}
