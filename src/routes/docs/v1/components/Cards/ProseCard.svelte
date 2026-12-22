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
  <div class="card opacity-0" id="prose" bind:this={cardEl}>
    <div class="header" bind:this={header}>
      <h4 class="h4">Prose</h4>
      <div hidden></div>
    </div>
    <div class="body p-3" bind:this={body}>
      <div class="prose prose-sm">
        <h3>Styled generated HTML</h3>
        <p>Add <code>prose</code> to a container of Markdown output and its <strong>headings</strong>, paragraphs, lists and quotes get readable spacing.</p>
        <ul>
          <li><code>prose-sm</code>, <code>prose-lg</code>, <code>prose-xl</code> change the size</li>
          <li><code>not-prose</code> opts a block out</li>
        </ul>
        <blockquote><p>No class needed on the children.</p></blockquote>
      </div>
    </div>
    <div class="footer text-right ws-normal">
      <button class="btn btn-primary ff-mono" data-open-modal="documentation-modal" data-documentation="components/prose">&lt;code&gt;</button>
    </div>
  </div>
{/if}
