<script>
  import { onMount, untrack } from "svelte";
  import { Modal } from "@merlin-chatou/sutairu";
  import { Scroll } from "@merlin-chatou/sutairu/utils";
  import IconDetails from "./IconDetails.svelte";
  import HtmlSnippet from "./HtmlSnippet.svelte";
  import SvgSnippet from "./SvgSnippet.svelte";
  import IconDownload from "./IconDownload.svelte";
  import { iconUri } from "../../lib/icons/SearchEngine.js";
  import { getCategoryByName } from "../../lib/icons/SearchEngine.js";
  import { normalizeHex } from "../../lib/icons/exportIcon.js";
  import { TABS } from "../../lib/icons/iconUrl.js";

  // name: the icon to show, null to close the modal
  // onclose: the user closed the modal; onselecttab: the user picked a tab
  let { name = null, tab: urlTab = TABS[0], onclose, onselecttab } = $props();

  let modal;
  // The server sends the modal already open when the URL names an icon
  const initiallyOpen = untrack(() => name !== null);

  // Keep the last icon and tab while the closing animation runs
  let shownName = $state(untrack(() => name ?? ""));
  let tab = $state(untrack(() => urlTab));
  let icon = $derived({ name: shownName, path: shownName ? iconUri(shownName) : "" });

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
    onselecttab?.(TABS[target]);
    tabButtons[target].focus();
  }

  $effect.pre(() => {
    if (name === null) return;
    shownName = name;
    tab = urlTab;
  });

  // Whether the modal is open or opening, as far as this component asked
  let isOpen = false;
  let opener = null;
  // The icon the user just closed: the URL follows a moment later
  let closedName = null;

  function open() {
    isOpen = true;
    opener = document.activeElement;
    Modal.open("icon-modal");
  }

  onMount(() => {
    Modal.init();
    if (name !== null) {
      // Already visible: let Sutairu take over (scroll lock, focus) with an
      // animation that changes nothing. Even the 5 ms of "no-animation" start
      // at opacity 0, which hides the modal for one frame.
      modal.removeAttribute("open");
      modal.classList.add("already-open");
      modal.addEventListener("onModalOpened", () => modal.classList.remove("already-open"), { once: true });
      open();
    }

    const handleClose = () => {
      if (!isOpen) return; // closed by the URL, which is already right
      isOpen = false;
      closedName = name;
      onclose?.();
    };
    const handleClosed = () => {
      // An icon was asked for during the closing animation. Sutairu unlocks the
      // scroll right after this event, so open once it is done.
      if (name !== null && name !== closedName) queueMicrotask(open);
      else if (opener instanceof HTMLElement && opener.isConnected) opener.focus({ preventScroll: true });
    };
    modal.addEventListener("onModalClose", handleClose);
    modal.addEventListener("onModalClosed", handleClosed);
    return () => {
      modal?.removeEventListener("onModalClose", handleClose);
      modal?.removeEventListener("onModalClosed", handleClosed);
      // Leaving the page with the modal open must not leave the next one locked
      Scroll.unlock();
    };
  });

  // Follow the URL, including Back and Forward
  let isMounted = false;
  $effect(() => {
    const next = name;
    closedName = null;
    if (!isMounted) {
      isMounted = true; // onMount handles the first state
      return;
    }
    if (next !== null && !isOpen) open();
    else if (next === null && isOpen) {
      isOpen = false;
      Modal.close("icon-modal");
    }
  });
</script>

<div class="modal" id="icon-modal" data-close-modal {...initiallyOpen ? { open: true } : {}} bind:this={modal}>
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
              onclick={() => onselecttab?.(format)}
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

  /* The scroll is locked from the first paint, before Sutairu does it: a
     scrollbar going away would move the modal */
  :global(html:has(#icon-modal[open])) {
    overflow: hidden;
  }

  /* Sutairu waits for the end of an animation with this prefix */
  :global(#icon-modal.already-open) {
    --su-modal-opening-duration: 1ms;
    --su-modal-animation: su-modal-animation-still;
    --su-modal-backdrop-animation: none;
  }

  @keyframes -global-su-modal-animation-still {
    from,
    to {
      opacity: 1;
    }
  }
</style>
