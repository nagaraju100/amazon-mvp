import bcrypt from "bcryptjs";

/** bcrypt cost factor — 10 is the bcryptjs default and fine for the MVP. */
const COST = 10;

export async function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, COST);
}

export async function verifyPassword(plain: string, hash: string): Promise<boolean> {
  return bcrypt.compare(plain, hash);
}
