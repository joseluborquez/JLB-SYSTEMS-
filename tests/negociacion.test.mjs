import assert from "node:assert/strict";
import { test } from "node:test";
import { prefiereMarkdown } from "../lib/negociacion.ts";

const casos = [
  ["text/markdown", true],
  ["text/markdown, text/html, */*", true],
  ["text/markdown;q=0.9, text/html;q=0.8", true],
  ["text/html, text/markdown;q=0.5", false],
  ["text/markdown;q=0.5, */*", false],
  ["text/markdown;q=0", false],
  ["text/html,application/xhtml+xml,*/*;q=0.8", false],
  ["*/*", false],
  [null, false],
];

for (const [accept, esperado] of casos) {
  test(`Accept: ${accept} → ${esperado ? "Markdown" : "HTML"}`, () => {
    assert.equal(prefiereMarkdown(accept), esperado);
  });
}
