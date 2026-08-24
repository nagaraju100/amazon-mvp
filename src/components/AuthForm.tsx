"use client";

import { FormEvent, useState } from "react";

export interface AuthFormState {
  error?: string;
  success?: string;
  fieldErrors?: { email?: string; password?: string };
}

/**
 * Shared client form used by register/login. Receives an `action` that
 * performs the request and returns state (error/success/field errors).
 */
export default function AuthForm({
  action,
  submitLabel,
  passwordLabel = "Password",
}: {
  action: (formData: FormData) => Promise<AuthFormState>;
  submitLabel: string;
  passwordLabel?: string;
}) {
  const [error, setError] = useState<string | undefined>();
  const [success, setSuccess] = useState<string | undefined>();
  const [fieldErrors, setFieldErrors] = useState<{ email?: string; password?: string }>({});
  const [submitting, setSubmitting] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError(undefined);
    setSuccess(undefined);
    setFieldErrors({});
    try {
      const result = await action(new FormData(e.currentTarget));
      if (result.error) setError(result.error);
      if (result.success) setSuccess(result.success);
      if (result.fieldErrors) setFieldErrors(result.fieldErrors);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex w-full max-w-md flex-col gap-4">
      <div>
        <label htmlFor="email" className="mb-1 block text-sm font-medium">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 focus:border-amber-500 focus:outline-none"
        />
        {fieldErrors.email && (
          <p className="mt-1 text-sm text-red-600" role="alert">
            {fieldErrors.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="password" className="mb-1 block text-sm font-medium">
          {passwordLabel}
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete={submitLabel === "Sign In" ? "current-password" : "new-password"}
          required
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 focus:border-amber-500 focus:outline-none"
        />
        {fieldErrors.password && (
          <p className="mt-1 text-sm text-red-600" role="alert">
            {fieldErrors.password}
          </p>
        )}
      </div>

      {error && (
        <p className="rounded-lg bg-red-50 px-4 py-2 text-sm text-red-700" role="alert">
          {error}
        </p>
      )}
      {success && (
        <p className="rounded-lg bg-green-50 px-4 py-2 text-sm text-green-700" role="status">
          {success}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="rounded-lg bg-amber-500 px-6 py-2.5 font-medium text-white transition hover:bg-amber-600 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? "Please wait…" : submitLabel}
      </button>
    </form>
  );
}
