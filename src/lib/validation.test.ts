import { describe, expect, it } from "vitest";
import {
  MIN_PASSWORD_LENGTH,
  validateCredentials,
  validateEmail,
  validatePassword,
} from "./validation";

describe("validateEmail", () => {
  it("accepts a normal email", () => {
    expect(validateEmail("user@example.com").valid).toBe(true);
  });

  it("rejects empty/blank email", () => {
    expect(validateEmail("").valid).toBe(false);
    expect(validateEmail("   ").valid).toBe(false);
  });

  it("rejects malformed email", () => {
    for (const bad of ["nope", "a@b", "@example.com", "a b@c.com"]) {
      expect(validateEmail(bad).valid).toBe(false);
    }
  });

  it("trims surrounding whitespace", () => {
    const r = validateEmail("  user@example.com  ");
    expect(r.valid).toBe(true);
  });
});

describe("validatePassword", () => {
  it("accepts a password at the minimum length", () => {
    expect(validatePassword("x".repeat(MIN_PASSWORD_LENGTH)).valid).toBe(true);
  });

  it("rejects a password below the minimum length", () => {
    const r = validatePassword("short");
    expect(r.valid).toBe(false);
    expect(r.error).toContain(String(MIN_PASSWORD_LENGTH));
  });

  it("rejects empty password", () => {
    expect(validatePassword("").valid).toBe(false);
  });
});

describe("validateCredentials", () => {
  it("returns valid with trimmed email when both fields are ok", () => {
    const r = validateCredentials("  User@Example.com  ", "password123");
    expect(r.valid).toBe(true);
    expect(r.email).toBe("User@Example.com");
  });

  it("collects both errors when both fields are invalid", () => {
    const r = validateCredentials("bad", "x");
    expect(r.valid).toBe(false);
    expect(r.errors.email).toBeTruthy();
    expect(r.errors.password).toBeTruthy();
  });
});
