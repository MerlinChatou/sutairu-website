// Checks the files the icon modal offers for download (the PNG and JPG
// encoding needs a browser canvas and is not covered here).
import { test } from "node:test";
import assert from "node:assert/strict";
import { MAX_SIZE, MIN_SIZE, buildSvg, fileName, isValidSize, normalizeHex } from "../src/routes/docs/v1/lib/icons/exportIcon.js";

test("hex colors are normalized to #rrggbb", () => {
  assert.equal(normalizeHex("#3B82F6"), "#3b82f6");
  assert.equal(normalizeHex(" 3b82f6 "), "#3b82f6");
  assert.equal(normalizeHex("#f0a"), "#ff00aa");
});

test("anything but a hex color is refused", () => {
  for (const color of ["", "#", "red", "#12", "#12345", "#1234567", '#000" onload="x', undefined]) {
    assert.equal(normalizeHex(color), null, String(color));
  }
});

test("sizes are whole numbers within the limits", () => {
  for (const size of [MIN_SIZE, 24, MAX_SIZE]) assert.ok(isValidSize(size), String(size));
  for (const size of [MIN_SIZE - 1, MAX_SIZE + 1, 24.5, NaN, null, undefined, "24"]) assert.ok(!isValidSize(size), String(size));
});

test("the SVG file carries the chosen size and color", () => {
  assert.equal(
    buildSvg({ path: "M0 0h24v24z", color: "#ff0000", size: 48 }),
    '<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24"><path fill="#ff0000" d="M0 0h24v24z"/></svg>',
  );
});

test("the file name tells the icon, size and format", () => {
  assert.equal(fileName({ name: "arrow-solid", size: 48, format: "png" }), "arrow-solid-48.png");
});
