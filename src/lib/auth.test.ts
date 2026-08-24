import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { prisma } from "@/lib/prisma";
import { hashPassword } from "@/lib/password";
import { authenticateUser } from "./auth";

/**
 * Login-path tests against the real DB: correct password succeeds, wrong
 * password and unknown email are rejected, and the response never contains
 * the password hash.
 */
const hasDb = Boolean(process.env.DATABASE_URL);
const TEST_EMAIL = `login-test-${Date.now()}@example.com`;
const TEST_PASSWORD = "password123";

describe.skipIf(!hasDb)("authenticateUser (login)", () => {
  beforeAll(async () => {
    await prisma.user.upsert({
      where: { email: TEST_EMAIL },
      update: { passwordHash: await hashPassword(TEST_PASSWORD) },
      create: {
        email: TEST_EMAIL,
        passwordHash: await hashPassword(TEST_PASSWORD),
        name: "login-test",
      },
    });
  });

  afterAll(async () => {
    await prisma.user.deleteMany({ where: { email: { startsWith: "login-test-" } } });
    await prisma.$disconnect();
  });

  it("logs in with the correct password and returns id/email/name only", async () => {
    const user = await authenticateUser(TEST_EMAIL, TEST_PASSWORD);
    expect(user).not.toBeNull();
    expect(user!.email).toBe(TEST_EMAIL);
    expect(user!.id).toBeTruthy();
    expect(user!.name).toBe("login-test");
    expect(JSON.stringify(user)).not.toContain("password");
  });

  it("rejects a wrong password", async () => {
    expect(await authenticateUser(TEST_EMAIL, "wrong-password")).toBeNull();
  });

  it("rejects an unknown email", async () => {
    expect(await authenticateUser("nobody@example.com", TEST_PASSWORD)).toBeNull();
  });

  it("rejects invalid input (bad email format / short password)", async () => {
    expect(await authenticateUser("bad", "x")).toBeNull();
  });
});
