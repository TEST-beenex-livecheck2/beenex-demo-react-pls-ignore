import { describe, expect, it } from "vitest";
import { isValidEmail } from "./format.js";

describe("isValidEmail", () => {
  it("accepts a normal address", () => {
    expect(isValidEmail("anna@example.com")).toBe(true);
  });
  it("refuses text without @", () => {
    expect(isValidEmail("anna.example.com")).toBe(false);
  });
});
