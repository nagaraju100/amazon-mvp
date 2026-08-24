"use client";

import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { FormEvent, useState } from "react";
import AuthForm, { AuthFormState } from "@/components/AuthForm";

/**
 * Login form using NextAuth's client-side signIn (credentials provider).
 * On success the router pushes home; on failure it surfaces the error.
 */
export default function LoginForm() {
  const router = useRouter();

  async function submit(formData: FormData): Promise<AuthFormState> {
    const email = String(formData.get("email") ?? "");
    const password = String(formData.get("password") ?? "");

    const result = await signIn("credentials", { email, password, redirect: false });
    if (result?.error) {
      return { error: "Invalid email or password." };
    }
    router.push("/");
    router.refresh();
    return {};
  }

  return <AuthForm action={submit} submitLabel="Sign In" />;
}
