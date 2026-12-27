import assert from "node:assert/strict";
import test from "node:test";

import { parseAssistantAnswer } from "../src/lib/assistant-answer.ts";

test("renders a Markdown contact link without including markup in the URL", () => {
  const parts = parseAssistantAnswer("Contact [Sai](https://sainagaraja.onrender.com/contact).");
  assert.deepEqual(parts.filter((part) => part.kind === "link"), [
    { kind: "link", text: "Sai", href: "https://sainagaraja.onrender.com/contact" },
  ]);
});

test("does not combine malformed nested links into a broken URL", () => {
  const text = "[[https://sainagaraja.onrender.com/contact](https://sainagaraja.onrender.com/contact](https://sainagaraja.onrender.com/contact))";
  const links = parseAssistantAnswer(text).filter((part) => part.kind === "link");
  assert.equal(links.length, 3);
  assert.ok(links.every((link) => link.href === "https://sainagaraja.onrender.com/contact"));
});

test("keeps punctuation outside plain links and does not link untrusted hosts", () => {
  const parts = parseAssistantAnswer("Visit https://sainagaraja.onrender.com/contact. Not https://example.com/.");
  assert.deepEqual(parts.filter((part) => part.kind === "link"), [
    { kind: "link", text: "https://sainagaraja.onrender.com/contact", href: "https://sainagaraja.onrender.com/contact" },
  ]);
  assert.equal(parts.map((part) => part.text).join(""), "Visit https://sainagaraja.onrender.com/contact. Not https://example.com/.");
});
