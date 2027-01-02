<script>
  import { afterNavigate } from '$app/navigation';
  import { countPageView } from '#lib/analytics.js';
  import { mainFont } from '#lib/fonts.js';

  let { children } = $props();

  afterNavigate(({ from, to, type }) => {
    if (!to?.url) return;
    // Changing a parameter of the same page (the tab of an icon) is not a page view
    if (type === "goto" && from?.url.pathname === to.url.pathname) return;

    // Inside the site, the previous page is not a referrer
    countPageView({ referrer: from ? undefined : document.referrer });
  });
</script>

<svelte:head>
  <link rel="preload" href={mainFont} as="font" type="font/woff2" crossorigin="anonymous" />
</svelte:head>


{@render children()}
