import { describe, expect, it } from "vitest";
import { findMockPost } from "../src/lib/mock-posts";

describe("findMockPost", () => {
  it("returns a known mock post", () => {
    expect(findMockPost("hello-world")?.slug).toBe("hello-world");
  });

  it("returns null for unknown slugs", () => {
    expect(findMockPost("nope")).toBeNull();
  });

  it.each(["toString", "constructor", "__proto__", "hasOwnProperty"])(
    "does not resolve Object.prototype member %s",
    (slug) => {
      expect(findMockPost(slug)).toBeNull();
    },
  );
});
