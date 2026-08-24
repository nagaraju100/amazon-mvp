import { NextRequest } from "next/server";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { prisma } from "@/lib/prisma";
import { verifyPassword } from "@/lib/password";
import { POST as register } from "./route";

/**
 * Integration tests for POST /api/auth/register against the configured
 * Postgres. Uses a dedicated test email so runs are repeatable; cleans up
 * created users afterward.
 */
const hasDb = Boolean(process.env.DATABASE_URL);
const TEST_EMAIL = `register-test-${Date.now()}@example.com`;

async function postRegister(body: unknown) {
  const res = await register(
    new NextRequest("http://localhost/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
  );
  return { res, body: await res.json().catch(() => ({})) };
}

describe.skipIf(!hasDb)("POST /api/auth/register", () => {
  afterAll(async () => {
    await prisma.user.deleteMany({ where: { email: { startsWith: "register-test-" } } });
    await prisma.$disconnect();
  });

  it("creates a user with a bcrypt hash and never returns the password/hash", async () => {
    const { res, body } = await postRegister({ email: TEST_EMAIL, password: "password123" });

    expect(res.status).toBe(201);
    expect(body.user.email).toBe(TEST_EMAIL);
    expect(body.user).not.toHaveProperty("passwordHash");
    expect(JSON.stringify(body)).not.toContain("password123");

    const stored = await prisma.user.findUnique({ where: { email: TEST_EMAIL } });
    expect(stored).not.toBeNull();
    expect(stored?.passwordHash).not.toBe("password123");
    expect(stored?.passwordHash).toMatch(/^\$2[aby]\$\d+\$/);
    expect(await verifyPassword("password123", stored!.passwordHash)).toBe(true);
  });

  it("rejects a duplicate email with 409", async () => {
    const { res } = await postRegister({ email: TEST_EMAIL, password: "password123" });
    expect(res.status).toBe(409);
  });

  it("rejects an invalid email with 400 and a field error", async () => {
    const { res, body } = await postRegister({ email: "not-an-email", password: "password123" });
    expect(res.status).toBe(400);
    expect(body.errors.email).toBeTruthy();
  });

  it("rejects a short password with 400 and a field error", async () => {
    const { res, body } = await postRegister({ email: "short@example.com", password: "short" });
    expect(res.status).toBe(400);
    expect(body.errors.password).toBeTruthy();
  });

  it("rejects a malformed JSON body with 400", async () => {
    const res = await register(
      new NextRequest("http://localhost/api/auth/register", {
        method: "POST",
        body: "{not json",
      }),
    );
    expect(res.status).toBe(400);
  });
});
