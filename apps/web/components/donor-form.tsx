"use client";

import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Heart, Loader2, X } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui";

const donorSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name"),
  email: z.string().trim().email("Enter a valid email address"),
  city: z.string().trim().min(2, "Enter your city"),
  babyAgeMonths: z.number().min(0).max(24),
  healthy: z.boolean().refine((value) => value, {
    message: "Clinical screening is required to continue",
  }),
  consent: z.boolean().refine((value) => value, {
    message: "Consent is required",
  }),
});

type DonorFormData = z.infer<typeof donorSchema>;

export function DonorForm() {
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<DonorFormData>({
    resolver: zodResolver(donorSchema),
    defaultValues: { healthy: false, consent: false },
  });

  async function onSubmit() {
    await new Promise((resolve) => setTimeout(resolve, 600));
    setSubmitted(true);
  }

  function close() {
    setOpen(false);
    window.setTimeout(() => {
      setSubmitted(false);
      reset();
    }, 250);
  }

  return (
    <Dialog.Root open={open} onOpenChange={(value) => (value ? setOpen(true) : close())}>
      <Dialog.Trigger asChild>
        <Button className="mt-8">Check my eligibility</Button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-slate-950/50 backdrop-blur-sm data-[state=open]:animate-in" />
        <Dialog.Content className="fixed left-1/2 top-1/2 z-[70] max-h-[90vh] w-[calc(100%-2rem)] max-w-xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-[2rem] bg-white p-6 shadow-2xl outline-none sm:p-8">
          <Dialog.Close asChild>
            <button className="absolute right-5 top-5 grid size-9 place-items-center rounded-full bg-slate-100 text-slate-500" aria-label="Close">
              <X className="size-4" />
            </button>
          </Dialog.Close>

          {submitted ? (
            <div className="py-10 text-center">
              <span className="mx-auto grid size-16 place-items-center rounded-full bg-emerald-50 text-emerald-600">
                <CheckCircle2 className="size-8" />
              </span>
              <Dialog.Title className="mt-5 text-2xl font-bold">You&apos;ve taken the first step</Dialog.Title>
              <Dialog.Description className="mx-auto mt-3 max-w-sm text-sm leading-6 text-slate-500">
                A certified milk bank coordinator will help you complete confidential clinical screening.
              </Dialog.Description>
              <Button className="mt-7" onClick={close}>Done</Button>
            </div>
          ) : (
            <>
              <span className="grid size-12 place-items-center rounded-2xl bg-rose-50 text-rose-600">
                <Heart className="size-6" />
              </span>
              <Dialog.Title className="mt-5 text-2xl font-bold">Donor eligibility check</Dialog.Title>
              <Dialog.Description className="mt-2 text-sm leading-6 text-slate-500">
                This initial check does not replace the required medical screening by a certified milk bank.
              </Dialog.Description>

              <form className="mt-7 space-y-4" onSubmit={handleSubmit(onSubmit)}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Full name" error={errors.name?.message}>
                    <input {...register("name")} className="h-12 w-full rounded-xl border px-4 text-sm outline-none focus:border-rose-400" />
                  </Field>
                  <Field label="Email address" error={errors.email?.message}>
                    <input type="email" {...register("email")} className="h-12 w-full rounded-xl border px-4 text-sm outline-none focus:border-rose-400" />
                  </Field>
                  <Field label="City" error={errors.city?.message}>
                    <input {...register("city")} className="h-12 w-full rounded-xl border px-4 text-sm outline-none focus:border-rose-400" />
                  </Field>
                  <Field label="Your baby's age (months)" error={errors.babyAgeMonths?.message}>
                    <input type="number" {...register("babyAgeMonths", { valueAsNumber: true })} className="h-12 w-full rounded-xl border px-4 text-sm outline-none focus:border-rose-400" />
                  </Field>
                </div>
                <label className="flex items-start gap-3 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
                  <input type="checkbox" {...register("healthy")} className="mt-1 accent-rose-600" />
                  <span>I understand that a health questionnaire, blood test, and clinical review are required.</span>
                </label>
                {errors.healthy && <p className="text-xs text-red-600">{errors.healthy.message}</p>}
                <label className="flex items-start gap-3 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
                  <input type="checkbox" {...register("consent")} className="mt-1 accent-rose-600" />
                  <span>I consent to being contacted about donor screening and understand how my data will be used.</span>
                </label>
                {errors.consent && <p className="text-xs text-red-600">{errors.consent.message}</p>}
                <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
                  {isSubmitting && <Loader2 className="size-4 animate-spin" />}
                  Continue securely
                </Button>
              </form>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function Field({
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
      <span className="mb-2 block text-xs font-semibold text-slate-700">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
    </label>
  );
}
