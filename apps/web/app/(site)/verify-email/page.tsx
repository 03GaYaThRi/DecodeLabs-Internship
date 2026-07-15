import Link from "next/link";
import { Suspense } from "react";
import { AuthShell } from "@/components/auth/auth-shell";
import { VerifyEmailForm } from "@/components/auth/forms";

export default function VerifyEmailPage() {
  return (
    <AuthShell
      title="Verify your email"
      description="Email verification protects your account and unlocks secure sign-in."
      footer={<Link href="/login" className="font-semibold text-rose-600">Return to sign in</Link>}
    >
      <Suspense fallback={<div className="h-56 animate-pulse rounded-3xl bg-slate-100 dark:bg-slate-800" />}>
        <VerifyEmailForm />
      </Suspense>
    </AuthShell>
  );
}
