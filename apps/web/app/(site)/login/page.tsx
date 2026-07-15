import Link from "next/link";
import { Suspense } from "react";
import { AuthShell } from "@/components/auth/auth-shell";
import { LoginForm } from "@/components/auth/forms";

export default function LoginPage() {
  return (
    <AuthShell
      title="Welcome back"
      description="Sign in to continue to your protected care workspace."
      footer={<>New to MotherMilk Connect? <Link href="/register" className="font-semibold text-rose-600">Create an account</Link></>}
    >
      <Suspense fallback={<div className="h-72 animate-pulse rounded-3xl bg-slate-100 dark:bg-slate-800" />}>
        <LoginForm />
      </Suspense>
    </AuthShell>
  );
}
