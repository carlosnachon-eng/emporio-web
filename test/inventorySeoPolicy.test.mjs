import test from "node:test";
import assert from "node:assert/strict";
import { inventorySeoDecision } from "../lib/inventorySeoPolicy.js";

test("conserva vendidas y rentadas como referencia indexable", () => {
  assert.equal(inventorySeoDecision("sold").httpStatus, 200);
  assert.equal(inventorySeoDecision("leased").action, "show_alternatives");
  assert.equal(inventorySeoDecision("sold").availability, "OutOfStock");
});

test("separa retiro temporal de retiro definitivo", () => {
  assert.equal(inventorySeoDecision("temporarily_withdrawn").robots, "noindex, follow");
  assert.equal(inventorySeoDecision("archived").httpStatus, 410);
  assert.equal(inventorySeoDecision("unknown").httpStatus, 404);
});
