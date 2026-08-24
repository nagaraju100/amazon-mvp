import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth-options";

/**
 * Returns the logged-in user id, or null when there is no session.
 * Used by cart/order routes to scope records to the authenticated user.
 */
export async function getUserId(): Promise<string | null> {
  const session = await getServerSession(authOptions);
  return session?.user?.id ?? null;
}
