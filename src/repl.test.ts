// src/repl.test.ts
import { cleanInput } from "./utils.js";
import { describe, expect, test } from "vitest";

describe.each([
  {
    input: "  hello  world  ",
    expected: ["hello", "world"],
  },
  {
    input: "Charmander Bulbasaur PIKACHU",
    expected: ["charmander", "bulbasaur", "pikachu"],
  },
  {
    input: "   Squirtle    ",
    expected: ["squirtle"],
  },
  {
    input: "  Eevee   Vaporeon   Jolteon  ",
    expected: ["eevee", "vaporeon", "jolteon"],
  },
  {
    input: "   Snorlax  ",
    expected: ["snorlax"],
  },
])("cleanInput($input)", ({ input, expected }) => {
  test(`Expected: ${expected}`, () => {
    const actual = cleanInput(input);

    // Check array length
    expect(actual).toHaveLength(expected.length);

    // Check values match
    for (const i in expected) {
      expect(actual[i]).toBe(expected[i]);
    }
  });
});
