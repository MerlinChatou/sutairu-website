<!--
  Typography: font families, the type scale with measured metrics, and
  running text with its inline styles.
-->
<script>
  import hljs from "highlight.js";
  import { TYPE_STYLES, primaryFamily, px, em } from "../../lib/designSystem/spec.js";

  /** @type {{ m: import("../../lib/designSystem/spec.js").Measured }} */
  let { m } = $props();

  const t = $derived(m?.typography ?? {});

  const snippet = $derived(hljs.highlight(`<html data-theme="${m?.theme ?? "sutairu"}">`, { language: "html" }).value);

  const FAMILIES = $derived([
    { role: "Title", cls: "ff-title", key: "h1", usage: "Headings, display text, numbers in dashboards." },
    { role: "Body", cls: "ff-base", key: "body-md", usage: "Paragraphs, labels, buttons, inputs." },
    { role: "Mono", cls: "ff-mono", key: "code", usage: "Code, tokens, tabular values." },
    { role: "Accent", cls: "ff-handwritten", key: "handwritten", usage: "Rare, informal annotations." },
  ]);

  /** @param {import("../../lib/designSystem/spec.js").TypeStyle | undefined} s */
  const metrics = (s) =>
    s ? `${px(s.fontSize)} · ${s.fontWeight} · ${s.lineHeight.toFixed(2)} · ${em(s.letterSpacing)}` : "—";
</script>

<!-- Families -->
<div class="d-grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-x-8 gap-y-10 mb-12">
  {#each FAMILIES as f (f.role)}
    <div class="flex-y gap-3 bt-1 pt-4">
      <div class="flex-x jc-between ai-center">
        <span class="ff-mono fs-xs tt-upper ls-md text-accent fw-semibold">{f.role}</span>
        <span class="ff-mono fs-xs text-body">{f.cls}</span>
      </div>
      <span class="{f.cls} fs-4rem lh-1 text-title">Aa</span>
      <div>
        <p class="fw-semibold text-title my-0">{primaryFamily(t[f.key]?.fontFamily)}</p>
        <p class="fs-sm text-body mt-1 mb-0">{f.usage}</p>
      </div>
      <p class="{f.cls} fs-sm text-body my-0 ow-anywhere">
        ABCDEFGHIJKLMNOPQRSTUVWXYZ<br />abcdefghijklmnopqrstuvwxyz<br />0123456789 &amp; ! ? € %
      </p>
    </div>
  {/each}
</div>

<!-- Scale -->
<h3 class="h4 mt-0 mb-1">Type scale</h3>
<p class="text-body mt-0 mb-5 max-w-lg">
  Size · weight · line height · letter spacing, as rendered at this window width (headings are fluid).
</p>
<div class="bb-1 mb-12">
  {#each TYPE_STYLES as style (style.key)}
    <div class="d-grid grid-cols-1 md:grid-cols-[11rem_1fr_15rem] gap-2 md:gap-6 ai-center py-4 bt-1">
      <div class="flex-y">
        <span class="fw-semibold text-title fs-sm">{style.label}</span>
        <span class="ff-mono fs-xs text-body">{style.key}</span>
      </div>
      <div class="ov-hidden text-nowrap">
        {#if style.key === "h1"}<h1 class="h1 my-0">The quick brown fox</h1>
        {:else if style.key === "h2"}<h2 class="h2 my-0">The quick brown fox</h2>
        {:else if style.key === "h3"}<h3 class="h3 my-0">The quick brown fox jumps</h3>
        {:else if style.key === "h4"}<h4 class="h4 my-0">The quick brown fox jumps over</h4>
        {:else if style.key === "h5"}<h5 class="h5 my-0">The quick brown fox jumps over the lazy dog</h5>
        {:else if style.key === "h6"}<h6 class="h6 my-0">The quick brown fox jumps over the lazy dog</h6>
        {:else if style.key === "body-lg"}<p class="fs-lg my-0">Large body text introduces a page or a section.</p>
        {:else if style.key === "body-md"}<p class="my-0">Body text is used for paragraphs and most interface text.</p>
        {:else if style.key === "body-sm"}<p class="fs-sm my-0">Small text for secondary information and tooltips.</p>
        {:else if style.key === "label"}<span class="input-label my-0">Form label / caption</span>
        {:else if style.key === "code"}<code class="ff-mono">const theme = "sutairu";</code>
        {:else}<span class="ff-handwritten fs-xl">A handwritten note</span>
        {/if}
      </div>
      <span class="ff-mono fs-xs text-body md:text-right">{metrics(t[style.key])}</span>
    </div>
  {/each}
</div>

<!-- Running text -->
<h3 class="h4 mt-0 mb-1">Running text</h3>
<p class="text-body mt-0 mb-5 max-w-lg">Inline styles inside a paragraph, at the reading width.</p>
<div class="d-grid lg:grid-cols-2 gap-10">
  <article>
    <p class="ff-mono fs-xs tt-upper ls-md text-accent fw-semibold mt-0">Article</p>
    <h3 class="h3 mt-0">Designing with tokens</h3>
    <p class="max-w-prose">
      A design system is a <strong>shared language</strong> between design and code. Colours, type and spacing are
      <a href="#typography">named tokens</a>, so a theme can change the whole interface at once. Press <kbd>Ctrl</kbd> + <kbd>K</kbd>
      to search, or set <code>data-theme</code> on the root element.
    </p>
    <p class="max-w-prose mb-0">
      Use <mark>highlights</mark> for search hits, <em>emphasis</em> for nuance, and <small>small print</small> for legal notes.
      <del>Removed</del> and <ins>inserted</ins> text show edits.
    </p>
  </article>
  <div class="flex-y gap-4">
    <blockquote class="my-0">
      Typography is what language looks like.
      <footer class="fs-sm text-body mt-2">— Ellen Lupton</footer>
    </blockquote>
    <ul class="my-0">
      <li>Unordered list item</li>
      <li>Second item with <a href="#typography">a link</a></li>
    </ul>
    <ol class="my-0">
      <li>Ordered list item</li>
      <li>Second step</li>
    </ol>
    <pre class="my-0"><code class="language-html">{@html snippet}</code></pre>
  </div>
</div>
