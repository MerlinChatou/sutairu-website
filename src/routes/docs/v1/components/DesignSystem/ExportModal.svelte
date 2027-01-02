<!--
  Export of the current theme and colour scheme: DESIGN.md (the format
  Google Stitch reads) or JSON tokens, to copy or download.
-->
<script>
  import copy from "clipboard-copy";
  import { countEvent } from "#lib/analytics.js";
  import hljs from "highlight.js";
  import { buildDesignMd, buildTokensJson } from "../../lib/designSystem/spec.js";

  /** @type {{ m: import("../../lib/designSystem/spec.js").Measured | null, version: string }} */
  let { m, version } = $props();

  let format = $state("md");
  let copied = $state(false);

  const text = $derived(m ? (format === "md" ? buildDesignMd(m, version) : buildTokensJson(m)) : "");
  const highlighted = $derived(format === "md" ? highlightDesignMd(text) : hljs.highlight(text, { language: "json" }).value);

  /**
   * hljs's Markdown grammar leaves front matter plain: highlight it as YAML.
   * @param {string} md
   */
  function highlightDesignMd(md) {
    const match = md.match(/^---\n([\s\S]*?\n)---\n/);
    if (!match) return hljs.highlight(md, { language: "markdown" }).value;
    const yaml = hljs.highlight(match[1], { language: "yaml" }).value;
    const rest = hljs.highlight(md.slice(match[0].length), { language: "markdown" }).value;
    return `---\n${yaml}---\n${rest}`;
  }
  const fileName = $derived(m ? `${format === "md" ? "DESIGN" : `sutairu-${m.theme}-${m.scheme}`}.${format === "md" ? "md" : "json"}` : "");

  async function copyText() {
    await copy(text);
    countEvent(`design-system-copy/${format}`);
    copied = true;
    setTimeout(() => (copied = false), 1500);
  }

  function download() {
    const url = URL.createObjectURL(new Blob([text], { type: format === "md" ? "text/markdown" : "application/json" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = fileName;
    a.click();
    URL.revokeObjectURL(url);
    countEvent(`design-system-download/${format}`);
  }
</script>

<div class="modal" id="design-system-export-modal" data-close-modal>
  <div class="modal-content w-screen max-w-3xl">
    <div class="header">
      <div>
        <h2 class="h4 my-0">Export for Google Stitch</h2>
        <p class="fs-sm text-body my-0 tt-capitalize">{m?.theme} · {m?.scheme}</p>
      </div>
      <button type="button" class="btn-close" data-close-modal aria-label="Close"></button>
    </div>
    <div class="body flex-y gap-4">
      <p class="my-0 fs-sm">
        <strong>DESIGN.md</strong> follows Google's open
        <a href="https://github.com/google-labs-code/design.md" target="_blank" rel="noopener noreferrer">DESIGN.md format</a>: tokens in YAML
        front matter, then guidelines in Markdown. Add it to a Stitch project, or paste it in a prompt together with screenshots taken in
        capture mode. The values are those of the theme and colour scheme shown on the page; switch either to export another one.
      </p>
      <div class="flex-x jc-between ai-center fw-wrap gap-2">
        <div class="bg-subtle p-1 r-pill flex-x gap-1" role="group" aria-label="Format">
          <button type="button" class="btn btn-secondary r-pill fs-sm" class:selected={format === "md"} onclick={() => (format = "md")}>DESIGN.md</button>
          <button type="button" class="btn btn-secondary r-pill fs-sm" class:selected={format === "json"} onclick={() => (format = "json")}>JSON tokens</button>
        </div>
        <div class="flex-x gap-2">
          <button type="button" class="btn btn-secondary gap-2 fs-sm" onclick={copyText}>
            <i class="icon {copied ? 'i-check' : 'i-copy'}"></i>{copied ? "Copied" : "Copy"}
          </button>
          <button type="button" class="btn btn-primary gap-2 fs-sm" onclick={download}>
            <i class="icon i-download"></i>Download {fileName}
          </button>
        </div>
      </div>
      <pre class="my-0 max-h-50vh ov-auto fs-xs"><code class="language-{format === 'md' ? 'markdown' : 'json'}">{@html highlighted}</code></pre>
    </div>
  </div>
</div>
