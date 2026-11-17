import assert from "node:assert/strict";
import { test } from "node:test";
import { calculateTotal } from "../src/calculateTotal.ts";

test("calculateTotal defaults an omitted discount to 10%", () => {
  assert.equal(calculateTotal(200), 180);
});

test("calculateTotal applies a 25% discount", () => {
  assert.equal(calculateTotal(200, 25), 150);
});
