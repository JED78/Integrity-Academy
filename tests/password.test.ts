import { describe, expect, it } from "vitest";
import { hashPassword, verifyPassword } from "../lib/password";

describe("password hashing", () => {
  it("verifies the correct password and rejects an incorrect one", () => {
    const stored = hashPassword("Correct-Horse-2026!");

    expect(stored).not.toContain("Correct-Horse-2026!");
    expect(verifyPassword("Correct-Horse-2026!", stored)).toBe(true);
    expect(verifyPassword("wrong-password", stored)).toBe(false);
  });

  it("uses a random salt", () => {
    const first = hashPassword("same-password-2026!");
    const second = hashPassword("same-password-2026!");

    expect(first).not.toBe(second);
    expect(verifyPassword("same-password-2026!", first)).toBe(true);
    expect(verifyPassword("same-password-2026!", second)).toBe(true);
  });
});