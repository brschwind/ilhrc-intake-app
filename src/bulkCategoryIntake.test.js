import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const source = readFileSync(new URL("./App.jsx", import.meta.url), "utf8");

test("bulk category intake starts a single-listing workflow", () => {
  assert.match(source, /startManualEntry\("bulk"\)/);
  assert.match(source, /intake_mode: intakeMode/);
  assert.match(source, /Create one SKU for this type of item/);
});

test("bulk category intake skips the required photo and queues labels by quantity", () => {
  assert.match(source, /if \(!coverFile && !isBulkCategory\)/);
  assert.match(source, /pending_label_quantity: Number\(itemDraft\.quantity \|\| 1\)/);
  assert.match(source, /Create Listing & Queue Labels/);
});

test("bulk category completion does not automatically reopen the book scanner", () => {
  assert.match(source, /const continueWithScanner = bookData\?\.intake_mode !== "bulk"/);
  assert.match(source, /if \(!continueWithScanner\) return/);
});
