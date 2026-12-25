// The fonts of the Sutairu themes, served by this site instead of Google Fonts
// (sutairu.config.js sets fonts: false). The browser downloads only the ones a
// page uses. vite-plugins/self-hosted-fonts.js gives the variable fonts the
// names the themes expect.

// sutairu, swiss and adjuvio
import '@fontsource-variable/inter/opsz.css';
import '@fontsource-variable/inter/opsz-italic.css';
import '@fontsource/indie-flower/400.css';

// swiss, adjuvio and amelie
import '@fontsource-variable/google-sans-code/wght.css';
import '@fontsource-variable/google-sans-code/wght-italic.css';

// amelie
import '@fontsource-variable/agrave-pro/wght.css';
import '@fontsource-variable/playwrite-fr-moderne/wght.css';

// academics
import '@fontsource/pt-sans/400.css';
import '@fontsource/pt-sans/400-italic.css';
import '@fontsource/pt-sans/700.css';
import '@fontsource/pt-sans/700-italic.css';
import '@fontsource-variable/eb-garamond/wght.css';
import '@fontsource-variable/eb-garamond/wght-italic.css';
import '@fontsource-variable/spline-sans-mono/wght.css';
import '@fontsource-variable/spline-sans-mono/wght-italic.css';
import '@fontsource-variable/playpen-sans/wght.css';

// The main text font, preloaded by the root layout
export { default as mainFont } from '@fontsource-variable/inter/files/inter-latin-opsz-normal.woff2?url';
