<script>
  import { afterNavigate } from '$app/navigation';
  import { trackEvent } from '#lib/firebase/analytics.js';
  import { mainFont } from '#lib/fonts.js';

  let { children } = $props();

  afterNavigate(({ to }) => {
    if (!to?.url) return;

    trackEvent('page_view', {
      page_path: to.url.pathname + to.url.search,
      page_location: to.url.href,
      page_title: document.title
    });
  });
</script>

<svelte:head>
  <link rel="preload" href={mainFont} as="font" type="font/woff2" crossorigin="anonymous" />
</svelte:head>


{@render children()}
