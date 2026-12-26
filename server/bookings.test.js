import assert from "node:assert/strict";
import { test } from "node:test";
import { check } from "./bookings.js";

const today = new Date("2026-12-26T12:00:00Z"); // a Saturday
const booking = { id: "a-1", day: "2026-12-29", time: "19:00", table: 4, guests: 3, name: " Ada ", email: "" };

test("a booking works without an email address", () => {
  assert.deepEqual(check(booking, today), { ...booking, name: "Ada", email: null });
});

test("bookings that make no sense are refused", () => {
  for (const wrong of [
    { day: "2026-12-25" },
    { day: "2026-12-28" }, // Monday
    { day: "2027-02-30" },
    { time: "03:00" },
    { table: 99 },
    { guests: 5 },
    { guests: 0 },
    { name: "" },
    { email: "ada" },
    { id: "a b" },
  ]) {
    assert.throws(() => check({ ...booking, ...wrong }, today), { name: "Error" }, JSON.stringify(wrong));
  }
});
