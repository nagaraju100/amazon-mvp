import { prisma } from "@/lib/prisma";
import { verifyPassword } from "@/lib/password";
import { validateCredentials } from "@/lib/validation";

export interface AuthenticatedUser {
  id: string;
  email: string;
  name: string;
}

/**
 * Core login logic: validate input, look up the user by email, and verify
 * the supplied password against the stored bcrypt hash.
 *
 * Returns the user (id/email/name — never the hash) on success, or null
 * when the credentials are invalid, the email is unknown, or the password
 * does not match. Deliberately returns the same null for "unknown email"
 * and "wrong password" so login endpoints cannot leak which emails exist.
 */
export async function authenticateUser(
  email: string,
  password: string,
): Promise<AuthenticatedUser | null> {
  const validation = validateCredentials(email, password);
  if (!validation.valid || !validation.email) {
    return null;
  }
  const user = await prisma.user.findUnique({ where: { email: validation.email } });
  if (!user) {
    return null;
  }
  const ok = await verifyPassword(password, user.passwordHash);
  if (!ok) {
    return null;
  }
  return { id: user.id, email: user.email, name: user.name };
}
