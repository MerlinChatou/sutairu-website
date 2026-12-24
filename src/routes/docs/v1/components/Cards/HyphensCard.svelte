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
  <div class="card opacity-0" id="hyphens" bind:this={cardEl}>
    <div class="header" bind:this={header}>
      <h4 class="h4">Hyphens</h4>
      <div hidden>hyphenation hyphen hyphenate justify word split soft</div>
    </div>
    <div class="body p-3" bind:this={body}>
      <div class="flex-y gap-3">
        <div>
          <code>hy-none</code>
          <p lang="en" class="border p-1 r-2 mt-2 ml-3 w-60% fs-sm text-justify hy-none">Internationalization requirements occasionally necessitate comprehensive typographical considerations.</p>
        </div>
        <div>
          <code>hy-manual</code>
          <p lang="en" class="border p-1 r-2 mt-2 ml-3 w-60% fs-sm text-justify hy-manual">Inter&shy;nation&shy;alization requirements occasionally necessitate compre&shy;hensive typo&shy;graphical considerations.</p>
        </div>
        <div>
          <code>hy-auto</code>
          <p lang="en" class="border p-1 r-2 mt-2 ml-3 w-60% fs-sm text-justify hy-auto">Internationalization requirements occasionally necessitate comprehensive typographical considerations.</p>
        </div>
      </div>
    </div>
    <div class="footer text-right ws-normal">
      <button class="btn btn-primary ff-mono" data-open-modal="documentation-modal" data-documentation="typography/hyphens">&lt;code&gt;</button>
    </div>
  </div>
{/if}
