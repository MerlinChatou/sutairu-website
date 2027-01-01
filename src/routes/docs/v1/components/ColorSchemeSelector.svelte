<script>
  import { browser } from "$app/env";
  import colorScheme from "@merlin-chatou/color-scheme";

  let currentColorScheme = $state('light dark');

  if (browser) {
    // Initialize color scheme module
    colorScheme.setup();

    // Listen color scheme changes
    colorScheme.addEventListenerOnChange(setCssColorScheme);

    // Set default color scheme on page load
    setCssColorScheme(colorScheme.get());
  }

  /**
   * @param {{ user: string; current: string; }} status
   */
  function setCssColorScheme(status) {
    document.documentElement.setAttribute("data-color-scheme", status.current);
    // Native parts of the page (canvas, scrollbars, form controls) follow too
    document.querySelector('meta[name="color-scheme"]')?.setAttribute("content", status.current);
    currentColorScheme = status.user;
  }
</script>

<span
  class="bg-gray-200 dark:bg-gray-700 p-1 r-pill w-fit h-fit fs-sm d-flex fd-row gap-1"
>
  <button
    class="btn btn-primary r-pill p-1 md:px-2 fs-xs d-flex fd-row gap-1 jc-center ai-center text-center"    
    data-scheme-choice="light"
    class:selected={(currentColorScheme == 'light')}     
    onclick={() => colorScheme.setUserChoice("light")}
  >
    
    <i class="icon i-brightness-wide-full fs-sm"></i>
    <span class="d-none md:d-block">light</span>
  </button>

  <button
    class="btn btn-primary r-pill p-1 md:px-2 fs-xs d-flex gap-1 fd-row ai-center"
    data-scheme-choice="light dark"
    class:selected={(currentColorScheme == 'light dark')}
    onclick={() => colorScheme.setUserChoice("light dark")}
  >    
    <i class="icon i-tv-wide fs-sm"></i>
    <span class="d-none md:d-block">system</span>
  </button>

  <button
    class="btn btn-primary r-pill p-1 md:px-2 fs-xs d-flex gap-1 fd-row ai-center"
    data-scheme-choice="dark"
    class:selected={(currentColorScheme == 'dark')}
    onclick={() => colorScheme.setUserChoice("dark")}
  >
    <i class="icon i-moon fs-sm"></i>
    <span class="d-none md:d-block">dark</span>
  </button>

  
</span>
