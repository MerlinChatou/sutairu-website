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
  <div class="card opacity-0" id="pointer-events" bind:this={cardEl}>
    <div class="header" bind:this={header}>
      <h4 class="h4">Pointer Events</h4>
      <div hidden>mouse touch pen click hover svg</div>
    </div>
    <div class="body p-4 flex-y gap-4" bind:this={body}>
      <div class="flex-x jc-center gap-2">
        <button class="btn btn-primary ff-mono pe-auto">pe-auto</button>
        <button class="btn btn-primary ff-mono pe-none">pe-none</button>
      </div>
      <div class="flex-x jc-center gap-2 fs-xs ws-nowrap">
        <div class="flex-y ai-center gap-2">
          <svg class="w-80px h-80px" viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="8"><circle class="cur-pointer pe-visible-painted" cx="40" cy="40" r="32" /></svg>
          <code>pe-visible-painted</code>
        </div>
        <div class="flex-y ai-center gap-2">
          <svg class="w-80px h-80px" viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="8"><circle class="cur-pointer pe-visible-fill" cx="40" cy="40" r="32" /></svg>
          <code>pe-visible-fill</code>
        </div>
      </div>
    </div>
    <div class="footer text-right">
      <button class="btn btn-primary ff-mono" data-open-modal="documentation-modal" data-documentation="interactivity/pointer-events">&lt;code&gt;</button>
    </div>
  </div>
{/if}
