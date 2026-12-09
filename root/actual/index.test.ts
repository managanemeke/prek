import {
  expect,
  test,
} from "bun:test";

import {
  truncate,
} from "./index";

test.each([
  ["shorter than the limit", "Hi", 3, "Hi"],
  ["exactly at the limit", "Hi", 2, "Hi"],
  ["over the limit", "Halloween", 5, "Hall\u2026"],
  ["one character", "Hello", 1, "\u2026"],
  ["zero limit", "Hello", 0, ""],
  ["negative limit", "Hello", -2, ""],
  ["fractional limit", "Hello", 3.9, "He\u2026"],
  ["empty input", "", 3, ""],
  [
    "emoji as one code point",
    "\u{1F600}abc",
    2,
    "\u{1F600}\u2026",
  ],
] as const)(
  "truncate handles %s",
  (_case, input, limit, expected) => {
    expect(truncate(input, limit)).toBe(expected);
  },
);
