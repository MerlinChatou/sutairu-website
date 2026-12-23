<!--
  One chapter of the Design system page. In capture mode it becomes a
  self-contained board, labelled with the theme and colour scheme, so a
  screenshot of it can be used on its own (e.g. in Google Stitch).
-->
<script>
  import { capitalize } from "../../lib/designSystem/spec.js";

  /**
   * @type {{
   *   id: string, number: string, title: string, description: string,
   *   theme: string, scheme: string, capture?: boolean,
   *   children: import("svelte").Snippet
   * }}
   */
  let { id, number, title, description, theme, scheme, capture = false, children } = $props();
</script>

{#if capture}
  <section {id} class="card p-0 mb-8">
    <div class="header flex-x jc-between ai-center px-8 py-3 bg-subtle fs-xs ff-mono tt-upper ls-md text-body">
      <span>Sutairu design system</span>
      <span class="text-title fw-semibold">{number} · {title}</span>
      <span>{capitalize(theme)} · {scheme}</span>
    </div>
    <div class="body p-10">
      <p class="fs-lg text-body max-w-lg mt-0 mb-8">{description}</p>
      {@render children()}
    </div>
  </section>
{:else}
  <section {id} class="py-12 md:py-16 bt-1">
    <header class="mb-8 max-w-lg">
      <p class="ff-mono fs-xs tt-upper ls-md text-accent fw-semibold my-0">{number}</p>
      <h2 class="h2 mt-2 mb-3">{title}</h2>
      <p class="fs-lg text-body my-0">{description}</p>
    </header>
    {@render children()}
  </section>
{/if}
