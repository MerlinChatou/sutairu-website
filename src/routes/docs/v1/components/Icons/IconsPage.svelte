<script>
  import "../../lib/generated/sutairu-v1.min.css";
  import { untrack } from "svelte";
  import { page } from "$app/state";
  import { afterNavigate, goto } from "$app/navigation";
  import Navbar from "../Navbar.svelte";
  import Footer from "../Footer.svelte";
  import SearchBarIcons from "./SearchBarIcons.svelte";
  import IconResults from "./IconResults.svelte";
  import IconModal from "./IconModal.svelte";
  import ThemeModal from "../Themes/ThemeModal.svelte";
  import { createIconSearch } from "../../lib/icons/SearchEngine.js";
  import { canonicalUrl, iconHref, parseTab } from "../../lib/icons/iconUrl.js";

  // Set when the URL names an icon that does not exist (404)
  let { unknownName = null } = $props();

  const search = createIconSearch();

  // The unknown name is a good first search: "facebook-logo" finds "facebook"
  let query = $state(untrack(() => unknownName?.replace(/-+/g, " ") ?? page.url.searchParams.get("q") ?? ""));
  let results = $derived(search(query));

  // The URL tells which icon and tab are open: /icons/<name>?tab=svg
  let icon = $derived(page.data.icon ?? null);
  let tab = $derived(parseTab(page.url.searchParams.get("tab")));
  // The same page is served at /icons, /docs/latest/icons and /docs/v1/icons
  let base = $derived((page.route.id ?? "/icons").replace("/[[name]]", ""));
  let urlQuery = $derived(page.url.searchParams.get("q"));

  // True when the history entry before the open icon is the list
  let openedFromList = false;
  afterNavigate((navigation) => {
    const { from, to } = navigation;
    if (!to?.params?.name || from?.params?.name === to.params.name) return;
    openedFromList = from?.route.id === to.route.id && !from?.params?.name && (navigation.type === "link" || (navigation.type === "popstate" && navigation.delta === 1));
  });

  function closeIcon() {
    if (openedFromList) history.back();
    else goto(iconHref(base, { query: urlQuery }), { reset: false });
  }

  // Changing tab is not a step to go back through
  function selectTab(next) {
    goto(iconHref(base, { name: icon?.name, tab: next, query: urlQuery }), {
      replace: true,
      reset: false,
    });
  }

  let title = $derived(
    unknownName ? "Icon not found — Sutairu" : icon ? `${icon.name} icon: SVG, PNG, JPG and HTML — Sutairu` : "Sutairu — Icons",
  );
  let description = $derived(
    icon
      ? `Free ${icon.name} vector icon (${[icon.category, ...icon.tags].join(", ")}). Copy the HTML or SVG code, or download it as SVG, PNG or JPG in any color and size.`
      : "Browse and search Sutairu's vector icon library for lightweight, zero-overhead UI icons in your project.",
  );
</script>

<!-- Before the list: the browser paints the page while it downloads, and an icon
     URL must not show the list alone first -->
<IconModal name={icon?.name ?? null} {tab} onclose={closeIcon} onselecttab={selectTab} />

<Navbar searchBarVisible={false} />
<div class="px-1 tg-glow dotted-black-30 dark:dotted-white-875 min-h-100vh">
  <div class="d-flex fd-row gap-2 as-center jc-center mt-0 mb-2 pt-3">
    <i class="icon i-sutairu fs-5xl m-0 as-center text-white-0 bg-accent r-3"></i>
    <h1 class="h1 d-inline my-0">Sutairu Icons</h1>
  </div>
  <p class="max-w-lg mx-auto text-center mb-4 md:mb-5 fs-0.95em md:fs-1em">
    Browse Sutairu's vector icons and drop them into your HTML with a single class; only the icons you use are automatically embedded in your CSS bundle, with
    no extra setup.
  </p>
  
  {#if unknownName}
    <p class="text-center my-4" role="status">There is no icon named <strong class="wb-word">{unknownName}</strong>. These are the closest ones:</p>
  {/if}

  <SearchBarIcons bind:value={query} />  
  <IconResults {results} hrefOf={(name) => iconHref(base, { name, query: urlQuery })} />
</div>


<Footer />

<ThemeModal />

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  {#if !unknownName}
    <link rel="canonical" href={canonicalUrl(icon?.name)} />
  {/if}

  <!-- Open Graph -->
  <meta property="og:type" content="website" />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  {#if !unknownName}
    <meta property="og:url" content={canonicalUrl(icon?.name)} />
  {/if}

  <!-- Twitter / X -->
  <meta name="twitter:card" content="summary" />
</svelte:head>
