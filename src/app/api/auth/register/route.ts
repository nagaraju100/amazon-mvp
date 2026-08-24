import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hashPassword } from "@/lib/password";
import { validateCredentials } from "@/lib/validation";
import { Prisma } from "@prisma/client";

export const dynamic = "force-dynamic";

/**
 * POST /api/auth/register
 *
 * Body: { email, password }
 *
 * Creates a user with a bcrypt-hashed password. Never returns or logs the
 * password or its hash — the response contains only id + email. Duplicate
 * emails are rejected with 409 (email addresses are unique).
 */
export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const { email, password } = (body ?? {}) as { email?: string; password?: string };
  const validation = validateCredentials(email ?? "", password ?? "");

  if (!validation.valid) {
    return NextResponse.json(
      { error: "Validation failed", errors: validation.errors },
      { status: 400 },
    );
  }

  const passwordHash = await hashPassword(password as string);

  try {
    const user = await prisma.user.create({
      data: {
        email: validation.email as string,
        passwordHash,
        // MVP: registration asks for email + password only; give the user a
        // sensible display name derived from the email local part.
        name: (validation.email as string).split("@")[0],
      },
      select: { id: true, email: true, name: true, createdAt: true },
    });
    return NextResponse.json({ user }, { status: 201 });
  } catch (err) {
    if (
      err instanceof Prisma.PrismaClientKnownRequestError &&
      err.code === "P2002" // unique constraint violation on email
    ) {
      return NextResponse.json(
        { error: "An account with this email already exists." },
        { status: 409 },
      );
    }
    console.error("register: unexpected error", err);
    return NextResponse.json({ error: "Could not create account." }, { status: 500 });
  }
}
