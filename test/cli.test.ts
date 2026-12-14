import { execFileSync } from "node:child_process";
import { describe, expect, it } from "vitest";
describe("cli", () => {
  it("prints computed sum from built dist/cli.js", () => {
    const out = execFileSync(process.execPath, ["dist/cli.js"], { encoding: "utf8" });
    expect(out.trim()).toBe("sum=5");
  });
});
