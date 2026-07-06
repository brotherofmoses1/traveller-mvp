"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { AuthCard } from "@/components/auth/auth-card";
import { FormField } from "@/components/auth/form-field";
import { requestPasswordReset } from "@/lib/auth/auth-service";
import { validateEmail } from "@/lib/auth/validation";

export default function ResetPasswordPage() {
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const error = validateEmail(email);
    setEmailError(error);
    if (error) return;

    setIsSubmitting(true);
    await requestPasswordReset(email);
    setIsSubmitting(false);
    setIsSent(true);
  }

  if (isSent) {
    return (
      <AuthCard
        eyebrow="Check your email"
        title="Reset link sent"
        subtitle={`If an account exists for ${email}, a reset link is on its way.`}
        footer={
          <Link href="/sign-in" className="text-accent hover:underline">
            Back to sign in
          </Link>
        }
      >
        <p className="text-sm text-muted">
          Didn&apos;t get it? Check spam, or{" "}
          <button
            type="button"
            onClick={() => setIsSent(false)}
            className="text-accent hover:underline"
          >
            try another email
          </button>
          .
        </p>
      </AuthCard>
    );
  }

  return (
    <AuthCard
      eyebrow="Reset password"
      title="Forgot your password?"
      subtitle="Enter your email and we'll send you a reset link."
      footer={
        <Link href="/sign-in" className="text-accent hover:underline">
          Back to sign in
        </Link>
      }
    >
      <form className="space-y-4" onSubmit={handleSubmit} noValidate>
        <FormField
          id="email"
          label="Email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={emailError}
          disabled={isSubmitting}
        />

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-md bg-accent px-3.5 py-2.5 text-sm font-medium text-ink-950 transition-colors hover:bg-accent-strong disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Sending…" : "Send reset link"}
        </button>
      </form>
    </AuthCard>
  );
}
