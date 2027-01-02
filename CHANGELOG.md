# Changelog

Notable changes to the sutairu.dev website.

## 1.10.5

- The boxes of the border radius card on the home page have more room around their text.
- In the border color examples, the thicker top and bottom borders show at their real width.

## 1.10.4

- Opening an icon's address shows its window straight away: the list no longer flashes before it or when the page finishes loading.

## Unreleased

- The search bar of the navbar shrinks in narrow windows instead of covering the logo and the theme button.
- The per-side border widths card of the home page shows 3px borders, as its labels say.

## 1.10.6

- GoatCounter also counts which documentation pages are opened, which icons are copied or downloaded, and design system exports. The opt-out applies to them too, and the legal page lists them.

## 1.10.3

- The legal page hides the contact address from spam robots: a button shows it. It also names the exact hosting service and the license of the fonts.
- The license badge of the home page is served by the site: visitors' browsers no longer contact Shields.io.

## 1.10.2

- Page views are counted with GoatCounter instead of Firebase Analytics: no cookies and no third-party script. The legal page explains what is measured and has a button to opt out.

## 1.10.1

- Every page tells search engines its main address, so the copies under `/docs/latest` and `/docs/v1` are not indexed as separate pages.
- Pages open directly in the chosen theme and color scheme, without showing the light default theme first.
- The light, system and dark buttons of the navbar are smaller again, and the chosen one stands out.

## 1.10.0

- Built with Sutairu 1.10.0. The icon search shows 19 new icons: Markdown (`i-markdown`, `i-file-markdown`), `i-eye-slash`, `i-copyright-letter` and the digit `i-nine`, with their styles.
- Icon search finds icons more reliably: all the styles of an icon share the same words, wrong words are fixed, and 69 icons move to a better category.
- File type, digit and size icons show their new drawings, and `i-copyright` has its circle.
- The icon window has HTML, SVG, PNG and JPG tabs to download an icon, with a choice of colors and size and a preview of the result.
- Each icon has its own address, like `/icons/address-card-solid`, which opens the icon window. `?tab=svg`, `?tab=png` or `?tab=jpg` chooses the tab. Back closes the window, and the search and scroll position stay.
- Icon cards are links, so they can be opened in a new tab.
- An unknown icon name gives a 404 page with the closest icons.
- New `sitemap.xml` with every icon page.
- Clicking outside the theme window or the design system export window closes it.

## 1.9.0

- The site serves its own fonts: visitors' browsers no longer contact Google Fonts, and the main font is preloaded so text settles sooner. The build fails if a built file points to Google Fonts again.
- Built with Sutairu 1.9.0, which adds the `fonts: false` option (or `--no-fonts`) to leave Google Fonts out of the generated CSS.
- The Themes docs page has a new Fonts section: how to turn Google Fonts off, how to host the fonts yourself, and which fonts each theme uses.

## 1.8.1

- Built with Sutairu 1.8.1: table cells have a readable line height, so the lines and inline code of a wrapped cell no longer overlap in the docs pages.

## 1.8.0

- Built with Sutairu 1.8.0: table headers take the theme's title colour, and the generated CSS no longer holds invalid rules made from ordinary words (`top: NaN%`).
- New Numbers and Units card: what a number without a unit means for each class, with its docs page.
- New Pointer Events card for `pe-*`, with its docs page.
- The docs cover the new `ji-*`, `pc-*`, `jc-stretch` and `fb-full` classes, and fractions in coordinates and translations (`top-1/2`, `mv-x-1/2`).

## 1.7.0

- Built with Sutairu 1.7.0: smaller CSS (theme variables are tree-shaken), input groups that take button links, one thin separator between grouped controls, and focused buttons that keep their own border colour.
- New Toasts card: one button per type (primary, success, error, warning, info, neutral) adds a toast to a toaster at the bottom right of the page, and it closes on its own after 4 seconds. The `<code>` button opens the new Toasts docs page.
- New Hyphens card for `hy-none`, `hy-manual` and `hy-auto`, with its docs page.
- The home header groups the GitHub, npm, Icons, Playground, Design system and Install links in one input group, with tooltips.
- A Design system page for each theme.

## 1.6.1

- Built with Sutairu 1.6.1 (it skips 1.5.0 and 1.6.0): readable `<kbd>` keys in light mode with their theme shadow, softer Academics buttons, and textareas with a themeable line height.
- The docs cover what Sutairu added since 1.4.0: new Prose, Vertical align, List style and Overflow wrap pages, the `*:` variant, `order-*`, flex shorthands and auto-fit grids.
- `npm test` checks that nothing breaks when the site moves to a new Sutairu version (versions, generated CSS, docs pages, classes and APIs the site uses).

## 1.4.0

- The documentation pages are now built from the Markdown shipped in `@merlin-chatou/sutairu` (`node_modules/@merlin-chatou/sutairu/docs`). `docs/src` is gone, and the `/docs/v1/…` URLs are unchanged.
