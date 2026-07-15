import Link from "next/link";
import { AuthShell } from "@/components/auth/auth-shell";
import { ForgotPasswordForm } from "@/components/auth/forms";

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      title="Reset your password"
      description="We will send a time-limited reset link if the email belongs to an account."
      footer={<Link href="/login" className="font-semibold text-rose-600">Return to sign in</Link>}
    >
      <ForgotPasswordForm />
    </AuthShell>
  );
}
