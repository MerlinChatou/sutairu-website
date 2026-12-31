<script>
  import { onMount } from "svelte";
  import IconDetails from "./IconDetails.svelte";
  import HtmlSnippet from "./HtmlSnippet.svelte";
  import SvgSnippet from "./SvgSnippet.svelte";
  import IconDownload from "./IconDownload.svelte";
  import { iconUri } from "../../lib/icons/SearchEngine.js";
  import { getCategoryByName } from "../../lib/icons/SearchEngine.js";
  import { normalizeHex } from "../../lib/icons/exportIcon.js";

  // Get current version
  let modal;
  let icon = $state({ name: "", path: "" });

  const TABS = ["html", "svg", "png", "jpg"];
  let tab = $state("html");
  let tabButtons = $state([]);

  // Download options, kept from one tab and one icon to the next
  let options = $state({ color: "#000000", background: "#ffffff", size: 256 });

  // The preview shows the file of the selected tab; HTML keeps the theme accent
  let preview = $derived({
    color: tab === "html" ? null : normalizeHex(options.color),
    background: tab === "jpg" ? normalizeHex(options.background) : null,
    transparent: tab === "svg" || tab === "png",
  });

  // Arrow keys, Home and End move between the tabs
  function handleTabKeydown(event) {
    const current = TABS.indexOf(tab);
    const target = {
      ArrowRight: (current + 1) % TABS.length,
      ArrowLeft: (current - 1 + TABS.length) % TABS.length,
      Home: 0,
      End: TABS.length - 1,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    tab = TABS[target];
    tabButtons[target].focus();
  }

  // Populate the modal on opening
  onMount(() => {
    modal.addEventListener("onModalOpen", populateModal);
    return () => {
      modal.removeEventListener("onModalOpen", populateModal);
    };
  });

  async function populateModal(event) {
    // Get trigger button and documentation ID
    const triggerElement = event.triggerEvent.target.closest("[data-icon-name]");
    if (triggerElement) {
      icon.name = triggerElement.dataset.iconName;
      icon.path = iconUri(icon.name);
    }
  }
</script>

<div class="modal" id="icon-modal" data-close-modal bind:this={modal}>
  <div class="modal-scroll">
    <div class="modal-content w-md max-100">
      <div class="header">
        <h3 class="h3 my-1 flex-x ai-center gap-2">
          <i class="icon dynamic-icon fs-2xl text-body/50" style:--icon-path={icon.path}></i>
          {icon.name}
          <span class="fs-md text-body/50">({getCategoryByName(icon.name)})</span>
        </h3>
        <button type="button" class="btn-close" data-close-modal aria-label="Close"></button>
      </div>
      <div class="body flex-y gap-4 p-4">
        <IconDetails {icon} {...preview} />

        <div class="flex-x" role="tablist" aria-label="Icon formats">
          {#each TABS as format, index (format)}
            <button
              type="button"
              role="tab"
              id="icon-tab-{format}"
              class="grow-1 py-2 bg-transparent bb-2 fs-sm fw-medium text-center cur-pointer tr-colors hover:text-accent"
              class:b-accent={tab === format}
              class:text-accent={tab === format}
              class:b-subtle={tab !== format}
              class:text-body={tab !== format}
              aria-selected={tab === format}
              aria-controls="icon-panel"
              tabindex={tab === format ? 0 : -1}
              bind:this={tabButtons[index]}
              onclick={() => (tab = format)}
              onkeydown={handleTabKeydown}>{format.toUpperCase()}</button
            >
          {/each}
        </div>

        <div id="icon-panel" role="tabpanel" aria-labelledby="icon-tab-{tab}" class="flex-y gap-4">
          {#if tab === "html"}
            <HtmlSnippet name={icon.name} />
          {:else}
            <IconDownload name={icon.name} format={tab} bind:options />
            {#if tab === "svg"}
              <SvgSnippet name={icon.name} />
            {/if}
          {/if}
        </div>
      </div>
      <div class="footer text-right">
        <button data-close-modal class="btn btn-neutral">Close</button>
      </div>
    </div>
  </div>
</div>

<style>
  .dynamic-icon::before {
    mask-image: var(--icon-path);
  }
</style>
