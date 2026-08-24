import Link from "next/link";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import LoginForm from "@/components/LoginForm";
import { authOptions } from "@/lib/auth-options";

export const metadata = { title: "Sign In | Amazon MVP" };

export default async function LoginPage() {
  const session = await getServerSession(authOptions);
  if (session?.user) {
    redirect("/");
  }

  return (
    <main className="mx-auto flex max-w-6xl flex-col items-center px-6 py-16">
      <h1 className="mb-2 text-3xl font-bold">Sign In</h1>
      <p className="mb-8 text-gray-600">Welcome back.</p>
      <LoginForm />
      <p className="mt-6 text-sm text-gray-600">
        New here?{" "}
        <Link href="/register" className="font-medium text-amber-600 hover:underline">
          Create an account
        </Link>
      </p>
    </main>
  );
}
