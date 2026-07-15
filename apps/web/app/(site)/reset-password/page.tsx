import Link from "next/link";
import { Suspense } from "react";
import { AuthShell } from "@/components/auth/auth-shell";
import { ResetPasswordForm } from "@/components/auth/forms";

export default function ResetPasswordPage() {
  return (
    <AuthShell
      title="Choose a new password"
      description="Use a strong, unique password with at least 10 characters."
      footer={<Link href="/login" className="font-semibold text-rose-600">Return to sign in</Link>}
    >
      <Suspense fallback={<div className="h-56 animate-pulse rounded-3xl bg-slate-100 dark:bg-slate-800" />}>
        <ResetPasswordForm />
      </Suspense>
    </AuthShell>
  );
}
