import { test } from "node:test";
import assert from "node:assert/strict";
import { euro, STAGES, STAGE_HEAT_COLOR } from "./format.js";

test("euro formats a positive amount as EUR without decimals", () => {
  assert.match(euro(12500), /^12\.500\s€$/);
});

test("euro treats null, undefined and 0 as zero", () => {
  const zero = euro(0);
  assert.match(zero, /€/);
  assert.equal(euro(null), zero);
  assert.equal(euro(undefined), zero);
});

test("euro coerces numeric strings", () => {
  assert.equal(euro("2500"), euro(2500));
});

test("every stage has a matching heat color", () => {
  for (const stage of STAGES) {
    assert.ok(
      Object.hasOwn(STAGE_HEAT_COLOR, stage.id),
      `missing STAGE_HEAT_COLOR entry for stage "${stage.id}"`
    );
  }
});
