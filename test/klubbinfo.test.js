import { test } from "node:test";
import assert from "node:assert/strict";
import { validPath, clubDefaults, defaultParams } from "../core/core.js";
import pack from "../packs/orientering/pack.js";

const club = { name: "Stenungsunds OK", type: "klubb", home: "Stenungsund",
  params: { orientering: { kartprogram: "ocad", banprogram: "ocad", tavlingsadmin: "meos" } } };

test("Klubbinfo sparas på en egen sökväg i klubbrummet", () => {
  assert.ok(validPath("club"));
  assert.ok(!validPath("club/x"));
});

test("Nytt arrangemang fylls i från klubbinfo", () => {
  const d = clubDefaults(club, pack);
  assert.equal(d.org, "Stenungsunds OK");
  assert.equal(d.orgType, "klubb");
  assert.equal(d.place, "Stenungsund");
  assert.equal(d.params.tavlingsadmin, "meos");
  assert.equal(d.params.kartprogram, "ocad");
  assert.equal(d.params.starters, defaultParams(pack).starters);
});

test("Standardval som paketet inte känner till används inte", () => {
  const d = clubDefaults({ params: { orientering: { tavlingsadmin: "okant" } } }, pack);
  assert.equal(d.params.tavlingsadmin, defaultParams(pack).tavlingsadmin);
});

test("Utan klubbinfo används paketets standardval", () => {
  const d = clubDefaults(undefined, pack);
  assert.equal(d.org, "");
  assert.equal(d.place, "");
  assert.deepEqual(d.params, defaultParams(pack));
});
