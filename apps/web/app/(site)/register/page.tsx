import Link from "next/link";
import { AuthShell } from "@/components/auth/auth-shell";
import { RegisterForm } from "@/components/auth/forms";

export default function RegisterPage() {
  return (
    <AuthShell
      title="Create your account"
      description="Choose your role and set up secure access to the tools designed for you."
      footer={<>Already registered? <Link href="/login" className="font-semibold text-rose-600">Sign in</Link></>}
    >
      <RegisterForm />
    </AuthShell>
  );
}
