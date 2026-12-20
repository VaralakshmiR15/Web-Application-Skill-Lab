import test from "node:test";
import assert from "node:assert/strict";
import { matchHustles } from "../src/matcher.js";

test("ranks matching hustles by relevant skills", () => {
  const matches = matchHustles(new Set(["writing", "languages"]), 5);

  assert.equal(matches.length, 4);
  assert.equal(matches[0].title, "Proofreading & editing");
  assert.equal(matches[0].score, 100);
});

test("excludes hustles that need more weekly time than available", () => {
  const matches = matchHustles(new Set(["creative"]), 2);

  assert.deepEqual(matches, []);
});

test("limits the results to four ideas", () => {
  const matches = matchHustles(new Set(["writing", "teaching", "design", "tech", "social", "organizing", "creative", "languages"]), 8);

  assert.equal(matches.length, 4);
});

test("rejects invalid skill and hour inputs", () => {
  assert.throws(() => matchHustles(["writing"], 5), TypeError);
  assert.throws(() => matchHustles(new Set(["writing"]), 0), RangeError);
  assert.throws(() => matchHustles(new Set(["writing"]), 26), RangeError);
});
