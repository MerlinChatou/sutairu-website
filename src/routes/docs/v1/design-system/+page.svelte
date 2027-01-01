<!--
  Design system: the most important elements of the active theme (colour,
  typography, shape, components, sample screens), with a theme and colour
  scheme switcher and an export to DESIGN.md / JSON for Google Stitch.

  Capture mode (?capture=1) hides the navigation and shows every section as a
  board up to 1440px wide, for screenshots. ?theme=<name>&scheme=light|dark pick the
  theme and colour scheme, so a capture can be reproduced from its URL.
-->
<script>
  import "../lib/generated/sutairu-v1.min.css";
  import { SITE_URL } from "../lib/icons/iconUrl.js";
  import "./design-system.css";
  import { onMount, tick } from "svelte";
  import { page } from "$app/state";
  import { goto } from "$app/navigation";
  import { browser } from "$app/env";
  import { Modal } from "@merlin-chatou/sutairu";
  import colorScheme from "@merlin-chatou/color-scheme";
  import pkg from "../../../../../package.json";

  import Navbar from "../components/Navbar.svelte";
  import Footer from "../components/Footer.svelte";
  import ThemeModal from "../components/Themes/ThemeModal.svelte";
  import Probe from "../components/DesignSystem/Probe.svelte";
  import Section from "../components/DesignSystem/Section.svelte";
  import ColorSection from "../components/DesignSystem/ColorSection.svelte";
  import TypographySection from "../components/DesignSystem/TypographySection.svelte";
  import ShapeSection from "../components/DesignSystem/ShapeSection.svelte";
  import ButtonsSection from "../components/DesignSystem/ButtonsSection.svelte";
  import FormsSection from "../components/DesignSystem/FormsSection.svelte";
  import ComponentsSection from "../components/DesignSystem/ComponentsSection.svelte";
  import SamplesSection from "../components/DesignSystem/SamplesSection.svelte";
  import ExportModal from "../components/DesignSystem/ExportModal.svelte";

  import { THEMES, theme, activeTheme } from "../lib/theme.js";
  import { themeDescription, capitalize, primaryFamily, hex, px } from "../lib/designSystem/spec.js";

  const version = `v${pkg.version}`;

  const SECTIONS = [
    { id: "color", number: "01", title: "Colour", description: "Semantic roles for surfaces and text in both colour schemes, the accent scale and the base palette." },
    { id: "typography", number: "02", title: "Typography", description: "Font families, the type scale and running text." },
    { id: "shape", number: "03", title: "Spacing, shape & depth", description: "The 4px spacing grid, corner radii and how surfaces are layered." },
    { id: "buttons", number: "04", title: "Buttons", description: "Every variant in every interaction state." },
    { id: "forms", number: "05", title: "Forms", description: "Inputs, their states, field types and input groups." },
    { id: "components", number: "06", title: "Components", description: "Cards, modal, table, badges, tooltips and code." },
    { id: "samples", number: "07", title: "Sample screens", description: "Tokens and components put together." },
  ];

  const capture = $derived(page.url.searchParams.has("capture"));

  /** @type {"light" | "dark"} */
  let scheme = $state("light");

  /** @type {{ light: any, dark: any }} */
  let measured = $state({ light: null, dark: null });
  /** @type {Probe | undefined} */
  let lightProbe = $state();
  /** @type {Probe | undefined} */
  let darkProbe = $state();

  const current = $derived(measured[scheme]);

  // Measure again whenever the displayed theme changes
  $effect(() => {
    $activeTheme;
    if (!lightProbe || !darkProbe) return;
    tick().then(() => {
      measured = { light: lightProbe?.measure(), dark: darkProbe?.measure() };
    });
  });

  const updateScheme = () => (scheme = colorScheme.get().current === "dark" ? "dark" : "light");
  if (browser) colorScheme.addEventListenerOnChange(updateScheme);

  onMount(() => {
    Modal.init();
    // The navbar's colour scheme selector sets the scheme up when it mounts, after this script ran
    updateScheme();

    // ?theme= and ?scheme= set the theme and colour scheme (capture URLs)
    const params = page.url.searchParams;
    const requestedTheme = params.get("theme");
    if (requestedTheme && THEMES.includes(requestedTheme)) $theme = requestedTheme;
    const requestedScheme = params.get("scheme");
    if (requestedScheme === "light" || requestedScheme === "dark") colorScheme.setUserChoice(requestedScheme);

    /** @param {KeyboardEvent} e */
    const onKey = (e) => {
      if (e.key === "Escape" && page.url.searchParams.has("capture")) exitCapture();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  /** @param {"light" | "dark"} value */
  const setScheme = (value) => colorScheme.setUserChoice(value);

  const captureUrl = $derived(`?capture=1&theme=${$activeTheme}&scheme=${scheme}`);

  function exitCapture() {
    goto(page.url.pathname, { replaceState: true });
  }
</script>

<svelte:head>
  <title>Sutairu design system · {capitalize($activeTheme)} theme</title>
  <meta name="description" content="The Sutairu {$activeTheme} theme as a design system: colour, typography, shape, components and sample screens." />
  <link rel="canonical" href={SITE_URL + "/design-system"} />
</svelte:head>

<!-- Hidden copies of the theme, measured for the values shown and exported -->
<Probe theme={$activeTheme} scheme="light" bind:this={lightProbe} />
<Probe theme={$activeTheme} scheme="dark" bind:this={darkProbe} />

<div class={capture ? "d-none" : "d-contents"}>
  <Navbar searchBarVisible={false} />
</div>

{#snippet hero()}
  <header class={capture ? "card p-12 mb-8" : "pt-10 md:pt-16 pb-12"}>
    <p class="ff-mono fs-xs tt-upper ls-md text-accent fw-semibold my-0">Sutairu {version} · Design system</p>
    <h1 class="h1 fs-fluid-3-5 mt-3 mb-4 lh-1/1">{capitalize($activeTheme)}</h1>
    <p class="fs-xl text-body max-w-lg my-0">{themeDescription($activeTheme)}</p>

    <dl class="d-grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-6 mt-10 mb-0">
      <div class="bt-1 pt-4 flex-y gap-2">
        <dt class="fs-xs ff-mono tt-upper ls-md text-body">Accent</dt>
        <dd class="m-0 flex-x ai-center gap-2">
          <span class="bg-accent w-6 h-6 r-pill"></span>
          <span class="ff-mono text-title fw-semibold">{hex(current?.colors.primary)}</span>
        </dd>
      </div>
      <div class="bt-1 pt-4 flex-y gap-2">
        <dt class="fs-xs ff-mono tt-upper ls-md text-body">Titles</dt>
        <dd class="m-0 ff-title text-title fw-bold fs-xl">{primaryFamily(current?.typography.h1?.fontFamily)}</dd>
      </div>
      <div class="bt-1 pt-4 flex-y gap-2">
        <dt class="fs-xs ff-mono tt-upper ls-md text-body">Body</dt>
        <dd class="m-0 text-title fs-xl">{primaryFamily(current?.typography["body-md"]?.fontFamily)}</dd>
      </div>
      <div class="bt-1 pt-4 flex-y gap-2">
        <dt class="fs-xs ff-mono tt-upper ls-md text-body">Radius</dt>
        <dd class="m-0 text-title fs-xl ff-mono">{px(current?.rounded.button)} · {px(current?.rounded.card)}</dd>
      </div>
    </dl>
  </header>
{/snippet}

{#snippet sections()}
  {#each SECTIONS as s (s.id)}
    <Section {...s} theme={$activeTheme} {scheme} {capture}>
      {#if s.id === "color"}
        <ColorSection theme={$activeTheme} {current} light={measured.light} dark={measured.dark} />
      {:else if s.id === "typography"}
        <TypographySection m={current} />
      {:else if s.id === "shape"}
        <ShapeSection m={current} />
      {:else if s.id === "buttons"}
        <ButtonsSection m={current} />
      {:else if s.id === "forms"}
        <FormsSection m={current} />
      {:else if s.id === "components"}
        <ComponentsSection m={current} />
      {:else}
        <SamplesSection />
      {/if}
    </Section>
  {/each}
{/snippet}

{#if capture}
  <main class="bg-page min-h-100vh py-10 px-6">
    <div class="max-w-1440px mx-auto">
      {@render hero()}
      {@render sections()}
    </div>
  </main>
{:else}
  <main class="bg-page px-4 md:px-6">
    <div class="max-w-3xl mx-auto d-grid lg:grid-cols-[14rem_1fr] gap-10">
      <!-- Sidebar: theme, colour scheme, export, contents -->
      <aside class="pt-6 lg:pt-16">
        <div class="lg:pos-sticky lg:top-5rem flex-y gap-6">
          <div>
            <p class="fs-xs ff-mono tt-upper ls-md text-body mt-0 mb-2">Theme</p>
            <div class="flex-y gap-1" role="radiogroup" aria-label="Theme">
              {#each THEMES as t (t)}
                <button
                  type="button"
                  role="radio"
                  aria-checked={t === $theme}
                  class="btn btn-secondary jc-start gap-2 fs-sm tt-capitalize"
                  class:selected={t === $theme}
                  data-theme={t}
                  data-color-scheme={scheme}
                  onclick={() => ($theme = t)}
                >
                  <span class="flex-x gap-1">
                    <span class="bg-accent w-3 h-3 r-pill"></span>
                    <span class="bg-title w-3 h-3 r-pill"></span>
                    <span class="bg-subtle border w-3 h-3 r-pill"></span>
                  </span>
                  <span class="grow-1 text-left">{t}</span>
                </button>
              {/each}
            </div>
          </div>

          <div>
            <p class="fs-xs ff-mono tt-upper ls-md text-body mt-0 mb-2">Colour scheme</p>
            <div class="bg-subtle p-1 r-pill d-grid grid-cols-2 gap-1" role="radiogroup" aria-label="Colour scheme">
              <button type="button" role="radio" aria-checked={scheme === "light"} class="btn btn-secondary r-pill gap-1 fs-sm" class:selected={scheme === "light"} onclick={() => setScheme("light")}>
                <i class="icon i-brightness-wide-full"></i>Light
              </button>
              <button type="button" role="radio" aria-checked={scheme === "dark"} class="btn btn-secondary r-pill gap-1 fs-sm" class:selected={scheme === "dark"} onclick={() => setScheme("dark")}>
                <i class="icon i-moon"></i>Dark
              </button>
            </div>
          </div>

          <div class="flex-y gap-2">
            <button type="button" class="btn btn-primary gap-2 fs-sm" data-open-modal="design-system-export-modal">
              <i class="icon i-download"></i>Export for Stitch
            </button>
            <a class="btn btn-secondary gap-2 fs-sm td-none" href={captureUrl}>
              <i class="icon i-camera"></i>Capture mode
            </a>
            <p class="fs-xs text-body my-0">Capture mode shows each section as a board up to 1440px wide, ready for screenshots. Press <kbd>Esc</kbd> to leave it.</p>
          </div>

          <nav aria-label="On this page" class="d-none lg:d-block">
            <p class="fs-xs ff-mono tt-upper ls-md text-body mt-0 mb-2">On this page</p>
            <ul class="list-none p-0 m-0 flex-y gap-1 fs-sm">
              {#each SECTIONS as s (s.id)}
                <li><a href="#{s.id}" class="td-none text-body hover:text-accent flex-x gap-2"><span class="ff-mono text-accent">{s.number}</span>{s.title}</a></li>
              {/each}
            </ul>
          </nav>
        </div>
      </aside>

      <div class="min-w-0 pb-16">
        {@render hero()}
        {@render sections()}
      </div>
    </div>
  </main>
  <Footer />
{/if}

<ExportModal m={current} {version} />
<ThemeModal />
