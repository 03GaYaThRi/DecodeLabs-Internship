import Link from "next/link";
import { HeartHandshake, ShieldCheck, Sparkles } from "lucide-react";

export function AuthShell({
  title,
  description,
  children,
  footer,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
  footer: React.ReactNode;
}) {
  return (
    <main className="bg-hero-glow px-5 pb-24 pt-32 dark:bg-slate-950 sm:pt-36">
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-[2rem] border border-white/70 bg-white shadow-soft dark:border-slate-800 dark:bg-slate-900 lg:grid-cols-[.82fr_1.18fr]">
        <aside className="relative overflow-hidden bg-ink p-8 text-white sm:p-10">
          <div className="grid-dots absolute inset-0 opacity-20" />
          <div className="relative">
            <Link href="/" className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-2xl bg-rose-600">
                <HeartHandshake className="size-6" />
              </span>
              <span className="font-extrabold">MotherMilk Connect</span>
            </Link>
            <Sparkles className="mt-16 size-9 text-rose-300" />
            <h2 className="mt-6 text-3xl font-bold leading-tight">
              Trusted care for mothers, babies, and the people who support them.
            </h2>
            <p className="mt-5 text-sm leading-7 text-slate-300">
              Secure access to verified providers, donation workflows, care
              coordination, and personalized health tools.
            </p>
            <div className="mt-10 space-y-4 text-sm text-slate-300">
              {["Privacy-first authentication", "Role-protected workspaces", "Clinically bounded support"].map((item) => (
                <p key={item} className="flex items-center gap-3">
                  <ShieldCheck className="size-5 text-emerald-400" /> {item}
                </p>
              ))}
            </div>
          </div>
        </aside>
        <section className="p-7 sm:p-10 lg:p-12">
          <h1 className="text-3xl font-extrabold tracking-tight text-ink dark:text-white">{title}</h1>
          <p className="mt-3 text-sm leading-6 text-slate-500">{description}</p>
          <div className="mt-8">{children}</div>
          <div className="mt-7 text-center text-sm text-slate-500">{footer}</div>
        </section>
      </div>
    </main>
  );
}
