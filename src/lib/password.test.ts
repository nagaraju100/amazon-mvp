import { describe, expect, it } from "vitest";
import { hashPassword, verifyPassword } from "./password";

describe("password hashing", () => {
  it("hashes a password to a bcrypt hash (never plaintext)", async () => {
    const hash = await hashPassword("correct horse battery");
    expect(hash).toMatch(/^\$2[aby]\$\d+\$/);
    expect(hash).not.toContain("correct horse battery");
  });

  it("verifies the correct password", async () => {
    const hash = await hashPassword("s3cret-pass!");
    expect(await verifyPassword("s3cret-pass!", hash)).toBe(true);
  });

  it("rejects a wrong password", async () => {
    const hash = await hashPassword("s3cret-pass!");
    expect(await verifyPassword("wrong-pass", hash)).toBe(false);
  });

  it("produces distinct hashes for the same password (salting)", async () => {
    const [h1, h2] = await Promise.all([hashPassword("same-pass"), hashPassword("same-pass")]);
    expect(h1).not.toBe(h2);
    expect(await verifyPassword("same-pass", h1)).toBe(true);
    expect(await verifyPassword("same-pass", h2)).toBe(true);
  });
});
