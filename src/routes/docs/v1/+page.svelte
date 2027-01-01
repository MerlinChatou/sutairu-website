<script>
  import { Masonry } from "@merlin-chatou/sutairu";
  import { searchState } from "./state/search.svelte.js";
  import "./lib/generated/sutairu-v1.min.css";
  import { SITE_URL } from "./lib/icons/iconUrl.js";

  import Navbar from "./components/Navbar.svelte";
  import Footer from "./components/Footer.svelte";

  import AlignmentCard from "./components/Cards/AlignmentCard.svelte";
  import AspectRatioCard from "./components/Cards/AspectRatioCard.svelte";
  import BackgroundColorCard from "./components/Cards/BackgroundColorCard.svelte";
  import BadgeCard from "./components/Cards/BadgeCard.svelte";
  import BlockquoteCard from "./components/Cards/BlockquoteCard.svelte";
  import BorderColorCard from "./components/Cards/BorderColorCard.svelte";
  import BorderRadiusCard from "./components/Cards/BorderRadiusCard.svelte";
  import BorderStyleCard from "./components/Cards/BorderStyleCard.svelte";
  import BorderWidthCard from "./components/Cards/BorderWidthCard.svelte";
  import ButtonColorCard from "./components/Cards/ButtonCard.svelte";
  import BtnCloseCard from "./components/Cards/BtnCloseCard.svelte";
  import CardWithHeaderCard from "./components/Cards/CardWithHeaderCard.svelte";
  import CardWithImageHeaderCard from "./components/Cards/CardWithImageHeaderCard.svelte";
  import CodeHighlightCard from "./components/Cards/CodeHighlightCard.svelte";
  import ColorSchemeCard from "./components/Cards/ColorSchemeCard.svelte";
  import CursorCard from "./components/Cards/CursorCard.svelte";
  import DisplayCard from "./components/Cards/DisplayCard.svelte";
  import FilterCard from "./components/Cards/FilterCard.svelte";
  import FlexCard from "./components/Cards/FlexCard.svelte";
  import FontSizeCard from "./components/Cards/FontSizeCard.svelte";
  import FontWeightCard from "./components/Cards/FontWeightCard.svelte";
  import FormInputCard from "./components/Cards/FormInputCard.svelte";
  import GapCard from "./components/Cards/GapCard.svelte";
  import GridCard from "./components/Cards/GridCard.svelte";
  import IconCard from "./components/Cards/IconCard.svelte";
  import InputGroupCard from "./components/Cards/InputGroupCard.svelte";
  import HeadingCard from "./components/Cards/HeadingCard.svelte";
  import LoaderCard from "./components/Cards/LoaderCard.svelte";
  import MarginCard from "./components/Cards/MarginCard.svelte";
  import ModalCard from "./components/Cards/ModalCard.svelte";
  import OutlineColorCard from "./components/Cards/OutlineColorCard.svelte";
  import OutlineStyleCard from "./components/Cards/OutlineStyleCard.svelte";
  import OutlineWidthCard from "./components/Cards/OutlineWidthCard.svelte";
  import OverflowCard from "./components/Cards/OverflowCard.svelte";
  import PaddingCard from "./components/Cards/PaddingCard.svelte";
  import PatternCard from "./components/Cards/PatternCard.svelte";
  import PerSideBorderWidthCard from "./components/Cards/PerSideBorderWidthCard.svelte";
  import PositionCard from "./components/Cards/PositionCard.svelte";
  import RotationCard from "./components/Cards/RotationCard.svelte";
  import ScaleCard from "./components/Cards/ScaleCard.svelte";
  import SemanticBackgroundCard from "./components/Cards/SemanticBackgroundCard.svelte";
  import SizingCard from "./components/Cards/SizingCard.svelte";
  import StackCard from "./components/Cards/StackCard.svelte";
  import TableCard from "./components/Cards/TableCard.svelte";
  import TextColorsCard from "./components/Cards/TextColorCard.svelte";
  import ThemesCard from "./components/Cards/ThemesCard.svelte";
  import ToastCard from "./components/Cards/ToastCard.svelte";
  import TooltipCard from "./components/Cards/TooltipCard.svelte";
  import TransitionCard from "./components/Cards/TransitionCard.svelte";
  import TranslateCard from "./components/Cards/TranslateCard.svelte";
  import TypographyCard from "./components/Cards/TypographyCard.svelte";
  import VariantModifierCard from "./components/Cards/VariantModifierCard.svelte";
  import WordBreakCard from "./components/Cards/WordBreakCard.svelte";
  import WhiteSpaceCard from "./components/Cards/WhiteSpaceCard.svelte";
  import ProseCard from "./components/Cards/ProseCard.svelte";
  import VerticalAlignCard from "./components/Cards/VerticalAlignCard.svelte";
  import ListStyleCard from "./components/Cards/ListStyleCard.svelte";
  import OverflowWrapCard from "./components/Cards/OverflowWrapCard.svelte";
  import HyphensCard from "./components/Cards/HyphensCard.svelte";
  import NumbersCard from "./components/Cards/NumbersCard.svelte";
  import PointerEventsCard from "./components/Cards/PointerEventsCard.svelte";

  import DocumentationModal from "./components/DocumentationModal.svelte";
  import Toaster from "./components/Toaster.svelte";
  import NoSearchResult from "./components/Search/NoSearchResult.svelte";

  import ModalBasicExample from "./components/DemoModals/ModalBasicExample.svelte";
  import ModalNoAnimation from "./components/DemoModals/ModalNoAnimation.svelte";
  import ModalNoBackdropBlur from "./components/DemoModals/ModalNoBacdropBlur.svelte";
  import ModalCentered from "./components/DemoModals/ModalCentered.svelte";
  import ModalLongContent from "./components/DemoModals/ModalLongContent.svelte";
  import ModalLongContentPageScroll from "./components/DemoModals/ModalLongContentPageScroll.svelte";
  import ModalToggle1 from "./components/DemoModals/ModalToggle1.svelte";
  import ModalToggle2 from "./components/DemoModals/ModalToggle2.svelte";
  import ModalFixWidth from "./components/DemoModals/Modal-fix-width.svelte";
  import ModalFullWidth from "./components/DemoModals/ModalFullWidth.svelte";

  // Themes and modal
  import ThemeModal from "./components/Themes/ThemeModal.svelte";
  import { Modal } from "@merlin-chatou/sutairu";

  // Initialize documentation version from URL
  import BrowserInit from "#lib/components/BrowserInit.svelte";
  import { onMount } from "svelte";

  let masonry = $state();

  onMount(() => {
    Modal.init();
    Masonry.init(masonry, {
      targetWidth: 350,
      mode: "closest",
      gap: 10,
      onReflow: (params) => {
        const items = Array.from(params.container.children);
        items.forEach((item) => {
          item.classList.remove("opacity-0");
        });
      },
    });
    $effect(() => {
      const _ = searchState.queries;
      Masonry.arrange(masonry, {
        targetWidth: 350,
        mode: "closest",
        gap: 10,
        onReflow: (params) => {
          const items = Array.from(params.container.children);
          items.forEach((item) => {
            item.classList.remove("opacity-0");
          });
        },
      });
    });
  });
</script>

<BrowserInit />
<Navbar />

<div class="px-1 pb-5vh tg-glow dotted-black-30 dark:dotted-white-875 min-h-100vh">
  <header class="flex-y ai-center gap-4 pt-3 mb-6 md:mb-8">
    <div class="flex-x fd-row gap-2 jc-center">
      <i class="icon i-sutairu fs-5xl h-fit m-0 as-center text-white-0 bg-accent r-3"></i>
      <h1 class="h1 d-inline my-0">Sutairu</h1>
    </div>

    <nav aria-label="Project links" class="input-group w-fit bg-container">
      <a aria-label="GitHub" href="https://github.com/MerlinChatou/sutairu" target="_blank" rel="noopener noreferrer" class="btn btn-secondary px-3 py-2 tip tip-bottom">
        <i class="icon i-github"></i>
        <span class="tip-body mt-3">GitHub</span>
      </a>
      <a aria-label="npm" href="https://www.npmjs.com/package/@merlin-chatou/sutairu" target="_blank" rel="noopener noreferrer" class="btn btn-secondary px-3 py-2 tip tip-bottom">
        <i class="icon i-npm"></i>
        <span class="tip-body mt-3">npm</span>
      </a>
      <a aria-label="Icons" href="/docs/v1/icons" class="btn btn-secondary px-3 py-2 tip tip-bottom">
        <i class="icon i-four-icons"></i>
        <span class="tip-body mt-3">Icons</span>
      </a>
      <a aria-label="Playground" href="/docs/v1/playground" class="btn btn-secondary px-3 py-2 tip tip-bottom">
        <i class="icon i-code"></i>
        <span class="tip-body mt-3">Playground</span>
      </a>
      <a aria-label="Design system" href="/docs/v1/design-system" class="btn btn-secondary px-3 py-2 tip tip-bottom">
        <i class="icon i-brush-solid"></i>
        <span class="tip-body mt-3">Design system</span>
      </a>
      <a href="/docs/v1/install" class="btn btn-primary px-3 py-2">
        <i class="icon i-lightning-solid"></i>
        Install
      </a>
    </nav>

    <div class="flex-x jc-center">
      <a href="https://github.com/MerlinChatou/sutairu/blob/main/LICENSE" target="_blank" rel="noopener noreferrer" class="td-none flex-x hover:sc-105">
        <img src="https://img.shields.io/badge/License-MIT-yellow.svg" alt="MIT license" />
      </a>
    </div>

    <p class="max-w-lg text-center m-0">
      Lightweight, high-performance utility CSS framework designed to scan your project files and generate optimized, atomic styles in real-time.
    </p>
  </header>

  <div bind:this={masonry} class="masonry px-2 pb-5">
    <ColorSchemeCard />
    <ThemesCard />
    <VariantModifierCard />
    <NumbersCard />
    <HeadingCard />
    <TextColorsCard />
    <BackgroundColorCard />
    <SemanticBackgroundCard />
    <BorderColorCard />
    <BorderWidthCard />
    <BorderRadiusCard />
    <BorderStyleCard />
    <PerSideBorderWidthCard />
    <OutlineColorCard />
    <OutlineWidthCard />
    <OutlineStyleCard />
    <TypographyCard />
    <FontSizeCard />
    <FontWeightCard />
    <VerticalAlignCard />
    <BlockquoteCard />
    <ProseCard />
    <TableCard />
    <ListStyleCard />
    <AlignmentCard />
    <OverflowCard />
    <WhiteSpaceCard />
    <WordBreakCard />
    <OverflowWrapCard />
    <HyphensCard />
    <DisplayCard />
    <MarginCard />
    <PaddingCard />
    <SizingCard />
    <ButtonColorCard />
    <FormInputCard />
    <InputGroupCard />
    <FlexCard />
    <GridCard />
    <GapCard />
    <TooltipCard />
    <CursorCard />
    <PointerEventsCard />
    <PositionCard />
    <AspectRatioCard />
    <RotationCard />
    <ScaleCard />
    <TranslateCard />
    <StackCard />
    <IconCard />
    <PatternCard />
    <CardWithHeaderCard />
    <CardWithImageHeaderCard />
    <BadgeCard />
    <FilterCard />
    <TransitionCard />
    <ModalCard />
    <CodeHighlightCard />

    <LoaderCard />
    <BtnCloseCard />
    <ToastCard />
  </div>

  <NoSearchResult />

  <DocumentationModal />
  <ModalBasicExample />
  <ModalNoAnimation />
  <ModalNoBackdropBlur />
  <ModalCentered />
  <ModalLongContent />
  <ModalLongContentPageScroll />
  <ModalToggle1 />
  <ModalToggle2 />
  <ModalFixWidth />
  <ModalFullWidth />
  <ThemeModal />
  <Toaster />
</div>

<style>
  :global(.masonry > *) {
    transition:
      transform 300ms ease,
      opacity 300ms ease 300ms;
  }
</style>



<svelte:head>
  <title>Sutairu</title>
  <meta
    name="description"
    content="Lightweight, high-performance utility CSS framework designed to scan your project files and generate optimized, atomic styles in real-time."
  />
  <link rel="canonical" href={SITE_URL + "/"} />

  <!-- Open Graph -->
  <meta property="og:type" content="website" />
  <meta property="og:title" content="Sutairu" />
  <meta
    property="og:description"
    content="Lightweight, high-performance utility CSS framework designed to scan your project files and generate optimized, atomic styles in real-time."
  />
  <meta property="og:url" content={SITE_URL + "/"} />

  <!-- Twitter / X -->
  <meta name="twitter:card" content="summary" />
</svelte:head>


<Footer />