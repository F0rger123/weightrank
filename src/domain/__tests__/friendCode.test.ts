import { describe, expect, it } from "vitest";
import { friendCodeFor } from "../friendCode";

describe("friend codes", () => {
  it("are 6 readable characters and stable", () => {
    for (const uid of ["4GXKfFi7hefRxcJ7IRiQ895sdZs2", "abc", "x".repeat(40), "6igOQ50KJPcZUq82r6ftnrDj9203"]) {
      const c = friendCodeFor(uid);
      expect(c).toMatch(/^[23456789ABCDEFGHJKMNPQRSTVWXYZ]{6}$/);
      expect(friendCodeFor(uid)).toBe(c);
    }
    expect(friendCodeFor("a1")).not.toBe(friendCodeFor("a2"));
  });
});
