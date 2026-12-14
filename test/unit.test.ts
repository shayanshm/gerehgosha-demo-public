import { describe, expect, it } from "vitest";
import { add } from "../src/math.js";
describe("math", () => {
  it("adds positive integers", () => {
    expect(add(2, 3)).toBe(5);
  });
  it("adds zero cleanly", () => {
    expect(add(7, 0)).toBe(7);
  });
});
