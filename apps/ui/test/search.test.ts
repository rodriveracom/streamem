import assert from "node:assert/strict";
import test from "node:test";
import { records, searchRecords } from "../lib/archive.ts";

test("search matches all terms across fields", () => {
  assert.deepEqual(searchRecords("  INK decision "), [records[0]]);
  assert.deepEqual(searchRecords("atlas pigment"), []);
  assert.deepEqual(searchRecords(""), records);
});
