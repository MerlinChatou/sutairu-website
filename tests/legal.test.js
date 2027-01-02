// The legal page: no contact address for harvesters, and no request to other sites
// that the privacy policy does not mention.
import { test } from "node:test";
import assert from "node:assert/strict";
import { listScannedFiles, readText, sutairuConfig } from "./helpers/project.js";

test("the legal page holds no readable email address", () => {
  for (const file of ["content.md", "ContactEmail.svelte", "+page.svelte"]) {
    assert.doesNotMatch(readText(`src/routes/legal/${file}`), /[\w.+-]+@[\w-]+\.[a-z]{2,}/i, file);
  }
  assert.equal(readText("src/routes/legal/content.md").match(/<ContactEmail \/>/g)?.length, 2);
});

test("the pages load no image, script or frame from another site", async () => {
  for (const file of listScannedFiles(await sutairuConfig())) {
    assert.doesNotMatch(readText(file), /\b(?:src|srcset|poster)=["'{`]*(?:https?:)?\/\//, file);
  }
});
