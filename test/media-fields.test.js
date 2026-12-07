import assert from "node:assert/strict";
import test from "node:test";
import { getMediaKind } from "../src/cms/mediaFields.js";

test("classifies existing image URLs and blank image fields for upload", () => {
  assert.equal(getMediaKind("heroImage", "/assets/hero.webp"), "image");
  assert.equal(getMediaKind("logoLight", ""), "image");
  assert.equal(getMediaKind("img", "https://example.test/photo"), "image");
});

test("classifies PDF fields and PDF URLs", () => {
  assert.equal(getMediaKind("documentationUrl", "#"), "pdf");
  assert.equal(getMediaKind("resourceUrl", "/files/guide.pdf"), "pdf");
});

test("does not mistake icon emoji or image descriptions for upload fields", () => {
  assert.equal(getMediaKind("icon", "🎓"), null);
  assert.equal(getMediaKind("imageAlt", "A student reading"), null);
  assert.equal(getMediaKind("documentationLabel", "Documentation"), null);
});
