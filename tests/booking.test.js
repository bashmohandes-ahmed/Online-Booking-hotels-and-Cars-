"use strict";
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { validateBooking } = require("../script.js");

const TODAY = "2026-12-29";

test("accepts a valid multi-day booking and counts the days", () => {
  assert.deepEqual(validateBooking("Ahmed Farag", "2027-01-10", "2027-01-13", TODAY), { ok: true, days: 3 });
});

test("accepts a same-day car rental as one day", () => {
  assert.deepEqual(validateBooking("Ahmed Farag", "2027-01-10", "2027-01-10", TODAY), { ok: true, days: 1 });
});

test("rejects end before start", () => {
  assert.equal(validateBooking("Ahmed Farag", "2027-01-13", "2027-01-10", TODAY).ok, false);
});

test("rejects a start date in the past", () => {
  assert.equal(validateBooking("Ahmed Farag", "2026-12-01", "2026-12-05", TODAY).ok, false);
});

test("rejects impossible calendar dates", () => {
  assert.equal(validateBooking("Ahmed Farag", "2027-02-30", "2027-03-02", TODAY).ok, false);
});

test("rejects a missing or one-letter name", () => {
  assert.equal(validateBooking("", "2027-01-10", "2027-01-12", TODAY).ok, false);
  assert.equal(validateBooking("A", "2027-01-10", "2027-01-12", TODAY).ok, false);
});
