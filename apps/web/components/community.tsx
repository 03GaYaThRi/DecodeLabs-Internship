"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Baby,
  Building2,
  CheckCircle2,
  ChevronDown,
  HeartHandshake,
  Hospital,
  Mail,
  MessageCircleHeart,
  Quote,
  ShieldCheck,
  Star,
  Stethoscope,
  Users,
} from "lucide-react";
import { Badge, Button, SectionHeading } from "@/components/ui";

const stakeholders = [
  { icon: Baby, title: "Mothers & families", text: "Fast, compassionate access to nutrition and care." },
  { icon: Hospital, title: "Hospitals", text: "Coordinate referrals, neonatal needs, and follow-up." },
  { icon: Building2, title: "Milk banks", text: "Manage donors, quality, inventory, and requests." },
  { icon: Stethoscope, title: "Consultants", text: "Deliver accessible, continuous lactation support." },
  { icon: HeartHandshake, title: "NGOs", text: "Reach underserved families and measure impact." },
  { icon: Users, title: "Health partners", text: "Build a safer, connected maternal health network." },
];

export const faqs = [
  {
    question: "Is donor human milk safe for my baby?",
    answer:
      "Certified milk banks screen donors, test milk, pasteurize it using validated processes, and perform quality checks before release.",
  },
  {
    question: "Who receives donor milk first?",
    answer:
      "Clinical priority is generally given to premature, low-birth-weight, critically ill, or medically vulnerable babies, based on provider guidance and local policy.",
  },
  {
    question: "Can the AI assistant replace my doctor?",
    answer:
      "No. It provides educational guidance and care navigation, not diagnosis. Urgent or concerning symptoms are escalated to emergency and clinical services.",
  },
  {
    question: "How is my health information protected?",
    answer:
      "The platform is designed around least-privilege access, encryption, auditable role permissions, secure uploads, and explicit consent.",
  },
];

export function PartnersCommunity() {
  return (
    <>
      <section className="bg-cream py-24 dark:bg-slate-950 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            eyebrow="One mission, many hands"
            title="A trusted network around every family"
            description="MotherMilk Connect aligns families, clinical providers, and community organizations around safe infant nutrition."
          />
          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {stakeholders.map(({ icon: Icon, title, text }, index) => (
              <motion.article
                key={title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06 }}
                className="flex gap-5 rounded-3xl border border-rose-100 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-rose-50 text-rose-600">
                  <Icon className="size-6" />
                </span>
                <div>
                  <h3 className="font-bold text-ink dark:text-white">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500">{text}</p>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="mt-20 grid gap-5 lg:grid-cols-3">
            {[
              {
                quote:
                  "We found a certified milk bank within minutes when our premature daughter needed it most.",
                name: "Ananya & Kiran",
                detail: "Parents, Hyderabad",
              },
              {
                quote:
                  "The coordinated donor workflow lets our team spend more time on care and less on administration.",
                name: "Dr. Meera Rao",
                detail: "Neonatologist",
              },
              {
                quote:
                  "Donating felt safe, respected, and meaningful. I could see the impact of every collection.",
                name: "Priya S.",
                detail: "Milk donor, Bengaluru",
              },
            ].map((testimonial) => (
              <article
                key={testimonial.name}
                className="relative rounded-3xl bg-white p-7 shadow-card dark:bg-slate-900"
              >
                <Quote className="size-9 text-rose-200" />
                <p className="mt-5 text-base leading-7 text-slate-700 dark:text-slate-200">
                  “{testimonial.quote}”
                </p>
                <div className="mt-6 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-bold text-ink dark:text-white">{testimonial.name}</p>
                    <p className="text-xs text-slate-500">{testimonial.detail}</p>
                  </div>
                  <div className="flex text-amber-400" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star key={index} className="size-3.5 fill-current" />
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

    </>
  );
}

export function FaqSection() {
  return (
      <section className="py-24 dark:bg-slate-950 sm:py-28">
        <div className="mx-auto max-w-5xl px-5 lg:px-8">
          <SectionHeading
            eyebrow="Questions, answered"
            title="Clarity builds confidence"
            description="Trusted basics for families beginning their donor milk or breastfeeding support journey."
          />
          <div className="mt-12 divide-y rounded-3xl border bg-white px-6 shadow-card dark:border-slate-800 dark:bg-slate-900 sm:px-8">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-bold text-ink dark:text-white">
                  {faq.question}
                  <ChevronDown className="size-5 shrink-0 text-rose-500 transition group-open:rotate-180" />
                </summary>
                <p className="max-w-3xl pt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
  );
}

export function CallToAction() {
  return (
      <section className="px-5 pb-24 dark:bg-slate-950 lg:px-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-rose-600 via-rose-500 to-pink-400 px-6 py-16 text-center text-white shadow-2xl shadow-rose-200 dark:shadow-none sm:px-12">
          <div className="absolute -left-20 -top-20 size-64 rounded-full bg-white/10" />
          <div className="absolute -bottom-24 -right-16 size-72 rounded-full bg-sky-300/20" />
          <div className="relative">
            <Badge className="border-white/20 bg-white/10 text-white">
              Care begins with one step
            </Badge>
            <h2 className="mx-auto mt-6 max-w-3xl text-balance text-4xl font-bold tracking-tight sm:text-5xl">
              No family should navigate infant nutrition alone.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl leading-7 text-rose-50">
              Find trusted support, become a donor, or join the care network today.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button className="bg-white text-rose-700 shadow-lg hover:bg-rose-50" asChild>
                <Link href="/milk-banks">
                  Find care near me <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button className="border border-white/30 bg-white/10 shadow-none hover:bg-white/20" asChild>
                <Link href="/donor">Become a donor</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_.7fr_.7fr_1fr]">
          <div>
            <div className="flex items-center gap-3 text-white">
              <span className="grid size-11 place-items-center rounded-2xl bg-rose-600">
                <HeartHandshake className="size-6" />
              </span>
              <div>
                <p className="font-extrabold leading-none">MotherMilk Connect</p>
                <p className="mt-1 text-[10px] font-semibold tracking-widest text-rose-300">
                  EVERY BABY DESERVES NATURE&apos;S FIRST NUTRITION
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-6 text-slate-400">
              Connecting families with safe donor human milk and compassionate
              maternal-infant care.
            </p>
            <div className="mt-5 flex items-center gap-2 text-xs text-slate-400">
              <ShieldCheck className="size-4 text-emerald-400" />
              Designed for secure, consent-led healthcare coordination
            </div>
          </div>
          <div>
            <p className="font-bold text-white">Platform</p>
            <div className="mt-4 space-y-3 text-sm text-slate-400">
              <Link className="block hover:text-white" href="/milk-banks">Find milk bank</Link>
              <Link className="block hover:text-white" href="/consultants">Book consultant</Link>
              <Link className="block hover:text-white" href="/donor">Become a donor</Link>
              <Link className="block hover:text-white" href="/dashboard">Dashboard</Link>
            </div>
          </div>
          <div>
            <p className="font-bold text-white">Support</p>
            <div className="mt-4 space-y-3 text-sm text-slate-400">
              <Link className="block hover:text-white" href="/resources">Resources</Link>
              <Link className="block hover:text-white" href="/faq">FAQs</Link>
              <Link className="block hover:text-white" href="/contact">Contact</Link>
              <Link className="block hover:text-white" href="/about">About us</Link>
            </div>
          </div>
          <div>
            <p className="font-bold text-white">Stay informed</p>
            <p className="mt-4 text-sm leading-6 text-slate-400">
              Maternal health resources and network updates.
            </p>
            <form className="mt-4 flex gap-2">
              <label className="sr-only" htmlFor="newsletter-email">Email address</label>
              <div className="relative min-w-0 flex-1">
                <Mail className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-500" />
                <input
                  id="newsletter-email"
                  type="email"
                  placeholder="you@example.com"
                  className="h-11 w-full rounded-full border border-white/10 bg-white/5 pl-10 pr-4 text-sm outline-none focus:border-rose-400"
                />
              </div>
              <Button size="icon" aria-label="Subscribe">
                <ArrowRight className="size-4" />
              </Button>
            </form>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} MotherMilk Connect. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-1.5">
              <MessageCircleHeart className="size-4" /> 24×7 care navigation
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="size-4" /> Verified providers
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
