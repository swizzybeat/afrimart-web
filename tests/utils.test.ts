import { describe, test, expect } from "vitest";
import { cn } from "../lib/utils";

describe("cn utility function", () => {
  test("combines standard tailwind classes", () => {
    expect(cn("px-2", "py-2")).toBe("px-2 py-2");
  });

  test("resolves conflicting tailwind classes via twMerge", () => {
    expect(cn("p-4", "p-6")).toBe("p-6");
  });

  test("handles conditional classes correctly", () => {
    expect(cn("px-2", false && "py-2", "m-1")).toBe("px-2 m-1");
    expect(cn("px-2", true && "py-2", "m-1")).toBe("px-2 py-2 m-1");
  });
});
