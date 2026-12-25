const GOOGLE_FONTS = /fonts\.(?:googleapis|gstatic)\.com/;

/**
 * Keeps the site off Google Fonts:
 * - renames the variable fonts of Fontsource ("Inter Variable") to the names
 *   the Sutairu themes use ("Inter"),
 * - fails the build if any built file still points to Google Fonts.
 * @returns {import('vite').Plugin}
 */
export function selfHostedFonts() {
  return {
    name: 'self-hosted-fonts',
    enforce: 'pre',
    transform(code, id) {
      if (!/@fontsource-variable\/[^?]+\.css/.test(id)) return null;
      return { code: code.replace(/(font-family:\s*'[^']+?) Variable'/g, "$1'"), map: null };
    },
    generateBundle(_, bundle) {
      for (const file of Object.values(bundle)) {
        const content = file.type === 'chunk' ? file.code : file.source;
        if (GOOGLE_FONTS.test(typeof content === 'string' ? content : Buffer.from(content).toString('latin1'))) {
          this.error(`${file.fileName} points to Google Fonts: visitors' browsers would contact Google. Keep "fonts: false" in sutairu.config.js and add new fonts to src/lib/fonts.js.`);
        }
      }
    },
  };
}
