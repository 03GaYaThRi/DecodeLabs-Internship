"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  MailCheck,
} from "lucide-react";
import { useForm, type UseFormRegisterReturn } from "react-hook-form";
import { z } from "zod";
import {
  roleDashboardPaths,
  roleLabels,
  userRoles,
  type UserRole,
} from "@/lib/auth";
import { Button } from "@/components/ui";

interface ApiError {
  error?: {
    message?: string;
    details?: {
      reason?: string;
      email?: string;
    };
  };
}

async function apiRequest<T>(action: string, body: unknown) {
  const response = await fetch(`/api/auth/${action}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const payload = (await response.json()) as T & ApiError;
  if (!response.ok) {
    throw new Error(payload.error?.message ?? "Something went wrong");
  }
  return payload;
}

const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address"),
  password: z.string().min(1, "Enter your password"),
});

type LoginData = z.infer<typeof loginSchema>;

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginData>({ resolver: zodResolver(loginSchema) });

  async function submit(input: LoginData) {
    setError("");
    try {
      const payload = await apiRequest<{
        data: { user: { role: UserRole } };
      }>("login", input);
      const requestedPath = searchParams.get("next");
      const destination =
        requestedPath?.startsWith("/") && !requestedPath.startsWith("//")
          ? requestedPath
          : roleDashboardPaths[payload.data.user.role];
      router.replace(destination);
      router.refresh();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Unable to sign in");
    }
  }

  return (
    <form onSubmit={handleSubmit(submit)} className="space-y-5">
      {error && <FormAlert message={error} />}
      <FormField label="Email address" error={errors.email?.message}>
        <input
          type="email"
          autoComplete="email"
          className="form-input"
          {...register("email")}
        />
      </FormField>
      <FormField label="Password" error={errors.password?.message}>
        <PasswordInput
          show={showPassword}
          onToggle={() => setShowPassword((value) => !value)}
          registration={register("password")}
          autoComplete="current-password"
        />
      </FormField>
      <div className="flex justify-end">
        <Link href="/forgot-password" className="text-xs font-semibold text-rose-600 hover:underline">
          Forgot password?
        </Link>
      </div>
      <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
        {isSubmitting && <Loader2 className="size-4 animate-spin" />}
        Sign in securely
      </Button>
    </form>
  );
}

const registerSchema = z
  .object({
    name: z.string().trim().min(2, "Enter your full name").max(100),
    email: z.string().trim().email("Enter a valid email address"),
    phone: z
      .string()
      .trim()
      .regex(/^\+?[0-9][0-9\s-]{7,17}$/, "Enter a valid mobile number"),
    password: z
      .string()
      .min(10, "Use at least 10 characters")
      .regex(/[A-Z]/, "Include an uppercase letter")
      .regex(/[a-z]/, "Include a lowercase letter")
      .regex(/[0-9]/, "Include a number"),
    confirmPassword: z.string(),
    role: z.enum(userRoles),
    consent: z.boolean().refine(Boolean, "Accept the privacy and care terms"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });

type RegisterData = z.infer<typeof registerSchema>;

export function RegisterForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterData>({
    resolver: zodResolver(registerSchema),
    defaultValues: { role: "MOTHER", consent: false },
  });

  async function submit(input: RegisterData) {
    setError("");
    try {
      const payload = await apiRequest<{
        data: { developmentVerificationToken?: string };
      }>("register", {
        name: input.name,
        email: input.email,
        phone: input.phone,
        password: input.password,
        role: input.role,
      });
      const params = new URLSearchParams({ email: input.email });
      if (payload.data.developmentVerificationToken) {
        params.set("token", payload.data.developmentVerificationToken);
      }
      router.push(`/verify-email?${params.toString()}`);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Unable to register");
    }
  }

  return (
    <form onSubmit={handleSubmit(submit)} className="space-y-5">
      {error && <FormAlert message={error} />}
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField label="Full name" error={errors.name?.message}>
          <input autoComplete="name" className="form-input" {...register("name")} />
        </FormField>
        <FormField label="Email address" error={errors.email?.message}>
          <input type="email" autoComplete="email" className="form-input" {...register("email")} />
        </FormField>
        <FormField label="Mobile number" error={errors.phone?.message}>
          <input type="tel" autoComplete="tel" placeholder="+91" className="form-input" {...register("phone")} />
        </FormField>
        <FormField label="User role" error={errors.role?.message}>
          <select className="form-input" {...register("role")}>
            {userRoles.map((role) => (
              <option key={role} value={role}>{roleLabels[role]}</option>
            ))}
          </select>
        </FormField>
        <FormField label="Password" error={errors.password?.message}>
          <PasswordInput
            show={showPassword}
            onToggle={() => setShowPassword((value) => !value)}
            registration={register("password")}
            autoComplete="new-password"
          />
        </FormField>
        <FormField label="Confirm password" error={errors.confirmPassword?.message}>
          <PasswordInput
            show={showPassword}
            onToggle={() => setShowPassword((value) => !value)}
            registration={register("confirmPassword")}
            autoComplete="new-password"
          />
        </FormField>
      </div>
      <label className="flex items-start gap-3 rounded-2xl bg-slate-50 p-4 text-xs leading-5 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
        <input type="checkbox" className="mt-1 accent-rose-600" {...register("consent")} />
        <span>I agree to the privacy notice and understand that this platform does not replace emergency or clinical care.</span>
      </label>
      {errors.consent && <p className="text-xs text-red-600">{errors.consent.message}</p>}
      <p className="text-xs leading-5 text-slate-500">
        Partner and administrator registrations require organization verification before privileged actions are enabled.
      </p>
      <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
        {isSubmitting && <Loader2 className="size-4 animate-spin" />}
        Create account
      </Button>
    </form>
  );
}

const emailSchema = z.object({
  email: z.string().trim().email("Enter a valid email address"),
});

type EmailData = z.infer<typeof emailSchema>;

export function ForgotPasswordForm() {
  const [sent, setSent] = useState(false);
  const [resetToken, setResetToken] = useState("");
  const [error, setError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<EmailData>({ resolver: zodResolver(emailSchema) });

  async function submit(input: EmailData) {
    setError("");
    try {
      const payload = await apiRequest<{
        data: { developmentResetToken?: string };
      }>("forgot-password", input);
      setResetToken(payload.data.developmentResetToken ?? "");
      setSent(true);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Unable to send reset instructions");
    }
  }

  if (sent) {
    return (
      <SuccessState
        title="Check your email"
        message="If an account exists, password reset instructions are on the way."
      >
        {resetToken && (
          <Button asChild className="mt-5">
            <Link href={`/reset-password?token=${resetToken}`}>Continue with development link</Link>
          </Button>
        )}
      </SuccessState>
    );
  }

  return (
    <form onSubmit={handleSubmit(submit)} className="space-y-5">
      {error && <FormAlert message={error} />}
      <FormField label="Email address" error={errors.email?.message}>
        <input type="email" autoComplete="email" className="form-input" {...register("email")} />
      </FormField>
      <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
        {isSubmitting && <Loader2 className="size-4 animate-spin" />}
        Send reset instructions
      </Button>
    </form>
  );
}

const resetSchema = z
  .object({
    password: z.string().min(10, "Use at least 10 characters"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });

type ResetData = z.infer<typeof resetSchema>;

export function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token") ?? "";
  const [showPassword, setShowPassword] = useState(false);
  const [complete, setComplete] = useState(false);
  const [error, setError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetData>({ resolver: zodResolver(resetSchema) });

  async function submit(input: ResetData) {
    if (!token) {
      setError("This reset link is missing its security token");
      return;
    }
    setError("");
    try {
      await apiRequest("reset-password", { token, password: input.password });
      setComplete(true);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Unable to reset password");
    }
  }

  if (complete) {
    return (
      <SuccessState title="Password updated" message="You can now sign in with your new password.">
        <Button asChild className="mt-5"><Link href="/login">Continue to sign in</Link></Button>
      </SuccessState>
    );
  }

  return (
    <form onSubmit={handleSubmit(submit)} className="space-y-5">
      {error && <FormAlert message={error} />}
      <FormField label="New password" error={errors.password?.message}>
        <PasswordInput
          show={showPassword}
          onToggle={() => setShowPassword((value) => !value)}
          registration={register("password")}
          autoComplete="new-password"
        />
      </FormField>
      <FormField label="Confirm new password" error={errors.confirmPassword?.message}>
        <PasswordInput
          show={showPassword}
          onToggle={() => setShowPassword((value) => !value)}
          registration={register("confirmPassword")}
          autoComplete="new-password"
        />
      </FormField>
      <Button type="submit" size="lg" className="w-full" disabled={isSubmitting || !token}>
        {isSubmitting && <Loader2 className="size-4 animate-spin" />}
        Reset password
      </Button>
    </form>
  );
}

export function VerifyEmailForm() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token") ?? "";
  const initialEmail = searchParams.get("email") ?? "";
  const verificationStarted = useRef(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    token ? "loading" : "idle",
  );
  const [message, setMessage] = useState("");
  const [developmentToken, setDevelopmentToken] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<EmailData>({
    resolver: zodResolver(emailSchema),
    defaultValues: { email: initialEmail },
  });

  useEffect(() => {
    if (!token || verificationStarted.current) return;
    verificationStarted.current = true;
    void apiRequest<{ data: { message: string } }>("verify-email", { token })
      .then((payload) => {
        setStatus("success");
        setMessage(payload.data.message);
      })
      .catch((caught: unknown) => {
        setStatus("error");
        setMessage(caught instanceof Error ? caught.message : "Unable to verify email");
      });
  }, [token]);

  async function resend(input: EmailData) {
    setMessage("");
    try {
      const payload = await apiRequest<{
        data: { message: string; developmentVerificationToken?: string };
      }>("resend-verification", input);
      setMessage(payload.data.message);
      setDevelopmentToken(payload.data.developmentVerificationToken ?? "");
    } catch (caught) {
      setMessage(caught instanceof Error ? caught.message : "Unable to resend verification");
    }
  }

  if (status === "loading") {
    return <div className="grid min-h-48 place-items-center"><Loader2 className="size-8 animate-spin text-rose-600" /></div>;
  }
  if (status === "success") {
    return (
      <SuccessState title="Email verified" message={message}>
        <Button asChild className="mt-5"><Link href="/login">Continue to sign in</Link></Button>
      </SuccessState>
    );
  }

  return (
    <form onSubmit={handleSubmit(resend)} className="space-y-5">
      <div className="rounded-2xl bg-rose-50 p-5 text-sm leading-6 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
        <MailCheck className="mb-3 size-6 text-rose-600" />
        {status === "error" ? message : "Open the secure link sent to your email address. You can request a fresh link below."}
      </div>
      <FormField label="Email address" error={errors.email?.message}>
        <input type="email" autoComplete="email" className="form-input" {...register("email")} />
      </FormField>
      <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
        {isSubmitting && <Loader2 className="size-4 animate-spin" />}
        Resend verification email
      </Button>
      {message && status !== "error" && <p className="text-center text-xs text-emerald-600">{message}</p>}
      {developmentToken && (
        <Button variant="secondary" className="w-full" asChild>
          <Link href={`/verify-email?token=${developmentToken}`}>Use development verification link</Link>
        </Button>
      )}
    </form>
  );
}

function FormField({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-semibold text-slate-700 dark:text-slate-200">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
    </label>
  );
}

function PasswordInput({
  show,
  onToggle,
  registration,
  autoComplete,
}: {
  show: boolean;
  onToggle: () => void;
  registration: UseFormRegisterReturn;
  autoComplete: string;
}) {
  return (
    <div className="relative">
      <input
        type={show ? "text" : "password"}
        autoComplete={autoComplete}
        className="form-input pr-12"
        {...registration}
      />
      <button
        type="button"
        onClick={onToggle}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
        aria-label={show ? "Hide password" : "Show password"}
      >
        {show ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
      </button>
    </div>
  );
}

function FormAlert({ message }: { message: string }) {
  return (
    <div className="flex items-start gap-3 rounded-2xl bg-red-50 p-4 text-sm text-red-700">
      <AlertCircle className="mt-0.5 size-4 shrink-0" /> {message}
    </div>
  );
}

function SuccessState({
  title,
  message,
  children,
}: {
  title: string;
  message: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="py-8 text-center">
      <span className="mx-auto grid size-16 place-items-center rounded-full bg-emerald-50 text-emerald-600">
        <CheckCircle2 className="size-8" />
      </span>
      <h2 className="mt-5 text-2xl font-bold text-ink dark:text-white">{title}</h2>
      <p className="mt-3 text-sm leading-6 text-slate-500">{message}</p>
      {children}
    </div>
  );
}
