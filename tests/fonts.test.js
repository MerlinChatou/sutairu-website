// The site serves the fonts of the Sutairu themes itself (src/lib/fonts.js).
import { test } from "node:test";
import assert from "node:assert/strict";
import { readText, sutairuConfig } from "./helpers/project.js";

const GOOGLE_FONTS = /fonts\.(?:googleapis|gstatic)\.com/;

test("the generated CSS does not load Google Fonts", async () => {
  const { output } = await sutairuConfig();
  for (const file of [output, output.replace(/\.css$/, ".min.css")]) {
    const css = readText(file);
    assert.doesNotMatch(css, GOOGLE_FONTS, `${file} loads Google Fonts: keep "fonts: false" in sutairu.config.js`);
    assert.doesNotMatch(css, /@import/, `${file} imports another stylesheet`);
  }
});

test("app.html does not load Google Fonts", () => {
  assert.doesNotMatch(readText("src/app.html"), GOOGLE_FONTS);
});

test("every font a theme asks for is served by the site", async () => {
  const { output } = await sutairuConfig();
  const fonts = new Set([...readText(output).matchAll(/--su-ff-[\w-]+:\s*"([^"]+)"/g)].map((m) => m[1]));
  assert.ok(fonts.has("Inter"), "no theme font found in the generated CSS");
  // Each font must be declared, by the name the theme uses, in a stylesheet fonts.js imports
  const declared = new Set();
  for (const [, file] of readText("src/lib/fonts.js").matchAll(/^import '([^']+\.css)'/gm)) {
    for (const [, name] of readText(`node_modules/${file}`).matchAll(/font-family:\s*'([^']+)'/g)) {
      declared.add(file.startsWith("@fontsource-variable/") ? name.replace(/ Variable$/, "") : name);
    }
  }
  const missing = [...fonts].filter((font) => !declared.has(font));
  assert.deepEqual(missing, [], "add these fonts to src/lib/fonts.js");
});
