import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { foundSceneEvidence, uniqueSceneEvidenceIds } from "./scene-evidence";

const canonical = ["camera", "key", "shoe", "cup", "watch", "phone"];

test("the actual chalet scene retains exactly the six canonical clues", () => {
  const source = readFileSync(new URL("./scene.ts", import.meta.url), "utf8");
  const ids = [...source.matchAll(/evidenceId: "([^"]+)"/g)].map((match) => match[1]);
  assert.deepEqual(ids, canonical);
});

test("the six canonical scene IDs remain unique across views", () => {
  const views = canonical.map((evidenceId) => ({ evidence: [{ evidenceId }] }));
  views.push({ evidence: [{ evidenceId: "phone" }] });
  assert.deepEqual(uniqueSceneEvidenceIds(views), canonical);
});

test("shared duplicates and non-scene clues cannot inflate the six-clue count", () => {
  assert.deepEqual(foundSceneEvidence(canonical, [...canonical, "phone", "charger", "message"]), canonical);
  assert.equal(foundSceneEvidence(canonical, ["phone", "phone", "charger"]).length, 1);
});

test("opening a view or decoy without a shared discovery does not count", () => {
  assert.equal(foundSceneEvidence(canonical, ["sconce", "bedroomWide"]).length, 0);
});