import { describe, it, expect } from "vitest";
import { greet } from "../src";

describe("greet", () => {
  it("returns a greeting", () => {
    expect(greet("alice")).toBe("hello alice");
  });
});
