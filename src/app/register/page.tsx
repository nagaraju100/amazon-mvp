import Link from "next/link";
import AuthForm, { AuthFormState } from "@/components/AuthForm";

export const metadata = { title: "Create Account | Amazon MVP" };

/** Server action: validate + create the account via the register API. */
async function register(formData: FormData): Promise<AuthFormState> {
  "use server";

  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");

  const res = await fetch(
    `${process.env.NEXTAUTH_URL ?? "http://localhost:3000"}/api/auth/register`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
      cache: "no-store",
    },
  );

  if (res.status === 201) {
    return { success: "Account created — you can now sign in." };
  }

  const body = (await res.json().catch(() => ({}))) as {
    error?: string;
    errors?: { email?: string; password?: string };
  };
  return { error: body.error, fieldErrors: body.errors };
}

export default function RegisterPage() {
  return (
    <main className="mx-auto flex max-w-6xl flex-col items-center px-6 py-16">
      <h1 className="mb-2 text-3xl font-bold">Create Account</h1>
      <p className="mb-8 text-gray-600">Register to shop and track your orders.</p>
      <AuthForm action={register} submitLabel="Create Account" />
      <p className="mt-6 text-sm text-gray-600">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-amber-600 hover:underline">
          Sign in
        </Link>
      </p>
    </main>
  );
}
