import { test } from "node:test";
import assert from "node:assert/strict";
import { readingList } from "../core/core.js";

test("Läs på samlar källorna en gång var", () => {
  const list = readingList([
    { src: "https://a.example/regler.pdf", srcName: "Regler" },
    { src: "https://a.example/regler.pdf", srcName: "Regler" },
    { src: "https://a.example/guide.pdf", srcName: "Guide" },
  ]);
  assert.equal(list.length, 2);
  assert.deepEqual(list.map(s => s.name), ["Guide", "Regler"]);
});

test("Läs på visar källor utan adress utan länk", () => {
  const list = readingList([{ srcName: "Klubbens pärm" }]);
  assert.deepEqual(list, [{ name: "Klubbens pärm", url: null, version: null }]);
});

test("Läs på visar källans version", () => {
  const list = readingList([{ src: "https://a.example/r.pdf", srcName: "Regler", srcVersion: "2024-02-28" }]);
  assert.equal(list[0].version, "2024-02-28");
});
