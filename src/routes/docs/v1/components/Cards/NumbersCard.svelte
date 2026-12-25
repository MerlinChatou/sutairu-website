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
  <div class="card opacity-0" id="numbers" bind:this={cardEl}>
    <div class="header" bind:this={header}>
      <h4 class="h4">Numbers and Units</h4>
      <div hidden>number unit value fraction percentage pixel rem degree factor</div>
    </div>
    <div class="body p-4 flex-y gap-2 ff-mono" bind:this={body}>
      <div class="bg-subtle px-3 py-2 r-2 d-flex jc-between"><span>p-4</span><span>1rem</span></div>
      <div class="bg-subtle px-3 py-2 r-2 d-flex jc-between"><span>top-4</span><span>4%</span></div>
      <div class="bg-subtle px-3 py-2 r-2 d-flex jc-between"><span>b-2</span><span>2px</span></div>
      <div class="bg-subtle px-3 py-2 r-2 d-flex jc-between"><span>mv-x-4</span><span>4px</span></div>
      <div class="bg-subtle px-3 py-2 r-2 d-flex jc-between"><span>ls-5</span><span>0.05em</span></div>
      <div class="bg-subtle px-3 py-2 r-2 d-flex jc-between"><span>rot-45</span><span>45deg</span></div>
      <div class="bg-subtle px-3 py-2 r-2 d-flex jc-between"><span>anim-dur-200</span><span>200ms</span></div>
      <div class="bg-subtle px-3 py-2 r-2 d-flex jc-between"><span>lh-1.5</span><span>1.5</span></div>
      <div class="bg-subtle px-3 py-2 r-2 d-flex jc-between"><span>w-1/2</span><span>50%</span></div>
      <div class="bg-subtle px-3 py-2 r-2 d-flex jc-between"><span>sc-110</span><span>1.1</span></div>
    </div>
    <div class="footer text-right">
      <button class="btn btn-primary ff-mono" data-open-modal="documentation-modal" data-documentation="core/numbers">&lt;code&gt;</button>
    </div>
  </div>
{/if}
