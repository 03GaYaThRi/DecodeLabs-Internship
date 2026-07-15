"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Baby,
  BookOpen,
  Bot,
  Building2,
  CalendarHeart,
  Check,
  CheckCircle2,
  Clock3,
  Heart,
  HeartHandshake,
  Hospital,
  Languages,
  Loader2,
  Mail,
  MapPin,
  MessageCircleHeart,
  Phone,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Users,
  Video,
} from "lucide-react";
import { DonorForm } from "@/components/donor-form";
import { Badge, Button, SectionHeading } from "@/components/ui";

export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="relative overflow-hidden bg-hero-glow pb-20 pt-36 sm:pt-40">
      <div className="grid-dots absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative mx-auto max-w-4xl px-5 text-center lg:px-8"
      >
        <Badge>{eyebrow}</Badge>
        <h1 className="mt-6 text-balance text-4xl font-extrabold tracking-[-0.04em] text-ink dark:text-white sm:text-6xl">
          {title}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg leading-8 text-slate-600 dark:text-slate-300">
          {description}
        </p>
      </motion.div>
    </section>
  );
}

const careLinks = [
  {
    icon: Building2,
    title: "Find a milk bank",
    text: "Search verified providers and current availability near you.",
    href: "/milk-banks",
    color: "bg-rose-50 text-rose-600",
  },
  {
    icon: Stethoscope,
    title: "Meet a consultant",
    text: "Book compassionate lactation support in the format you prefer.",
    href: "/consultants",
    color: "bg-sky-50 text-sky-500",
  },
  {
    icon: Heart,
    title: "Become a donor",
    text: "Start a confidential, clinically guided donation journey.",
    href: "/donor",
    color: "bg-violet-50 text-violet-600",
  },
  {
    icon: Bot,
    title: "Ask Maya AI",
    text: "Get multilingual breastfeeding education and care navigation.",
    href: "/ai-assistant",
    color: "bg-amber-50 text-amber-600",
  },
];

export function HomeHighlights() {
  return (
    <section className="bg-cream py-24 dark:bg-slate-950 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Choose your next step"
          title="Dedicated care journeys, connected in one platform"
          description="Explore focused tools for families, donors, clinicians, and community partners."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {careLinks.map(({ icon: Icon, title, text, href, color }, index) => (
            <motion.article
              key={href}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.07 }}
              className="rounded-3xl border border-rose-100 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900"
            >
              <span className={`grid size-14 place-items-center rounded-2xl p-3 ${color}`}>
                <Icon className="size-6" />
              </span>
              <h2 className="mt-6 text-xl font-bold text-ink dark:text-white">{title}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-500">{text}</p>
              <Link
                href={href}
                className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-rose-600"
              >
                Explore <ArrowRight className="size-4" />
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AboutContent() {
  const values = [
    [ShieldCheck, "Safety before speed", "Verified providers, clear clinical boundaries, and privacy-first workflows."],
    [HeartHandshake, "Compassion without judgment", "Every experience is designed to reduce anxiety and respect family choices."],
    [Users, "Care works as a network", "Families, donors, hospitals, milk banks, consultants, and NGOs stay connected."],
  ] as const;

  return (
    <section className="py-24 dark:bg-slate-950 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <Badge>Our mission</Badge>
            <h2 className="mt-6 text-4xl font-bold tracking-tight text-ink dark:text-white">
              Make safe infant nutrition easier to reach
            </h2>
            <p className="mt-5 leading-8 text-slate-600 dark:text-slate-300">
              MotherMilk Connect brings fragmented maternal-infant care into one
              trusted digital network, helping families act quickly while keeping
              clinical teams and certified providers at the center of care.
            </p>
            <div className="mt-8 grid grid-cols-3 gap-3">
              {[["76K", "Babies helped"], ["120+", "Certified banks"], ["850+", "Consultants"]].map(
                ([value, label]) => (
                  <div key={label} className="rounded-2xl bg-rose-50 p-4 text-center dark:bg-slate-900">
                    <p className="text-2xl font-extrabold text-rose-600">{value}</p>
                    <p className="mt-1 text-xs text-slate-500">{label}</p>
                  </div>
                ),
              )}
            </div>
          </div>
          <div className="space-y-4">
            {values.map(([Icon, title, text]) => (
              <article key={title} className="flex gap-5 rounded-3xl border bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900">
                <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-rose-50 p-3 text-rose-600">
                  <Icon className="size-6" />
                </span>
                <div>
                  <h3 className="font-bold text-ink dark:text-white">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-500">{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const consultants = [
  { name: "Dr. Meera Rao", specialty: "IBCLC • Neonatal feeding", languages: "English, Telugu, Hindi", rating: "4.9", next: "Today, 4:30 PM" },
  { name: "Nandini Iyer", specialty: "IBCLC • Latch and supply", languages: "English, Tamil, Hindi", rating: "4.8", next: "Tomorrow, 9:00 AM" },
  { name: "Dr. Farah Khan", specialty: "Pediatric lactation care", languages: "English, Hindi, Kannada", rating: "4.9", next: "Tomorrow, 11:30 AM" },
];

export function ConsultantsContent() {
  return (
    <section className="py-24 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-5 lg:grid-cols-3">
          {consultants.map((consultant, index) => (
            <motion.article
              key={consultant.name}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="rounded-3xl border bg-white p-7 shadow-card dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-center gap-4">
                <span className="grid size-16 place-items-center rounded-full bg-gradient-to-br from-rose-100 to-sky-100 text-xl font-extrabold text-rose-700">
                  {consultant.name.split(" ").slice(-2).map((part) => part[0]).join("")}
                </span>
                <div>
                  <h2 className="font-bold text-ink dark:text-white">{consultant.name}</h2>
                  <p className="mt-1 text-xs text-slate-500">{consultant.specialty}</p>
                </div>
              </div>
              <div className="mt-6 space-y-3 text-sm text-slate-600 dark:text-slate-300">
                <p className="flex items-center gap-2"><Languages className="size-4 text-rose-500" /> {consultant.languages}</p>
                <p className="flex items-center gap-2"><Clock3 className="size-4 text-rose-500" /> Next: {consultant.next}</p>
                <p className="flex items-center gap-2"><CheckCircle2 className="size-4 text-emerald-500" /> Verified • {consultant.rating} rating</p>
              </div>
              <div className="mt-6 flex gap-2">
                <Button size="sm"><Video className="size-4" /> Book video</Button>
                <Button size="sm" variant="secondary">View profile</Button>
              </div>
            </motion.article>
          ))}
        </div>
        <div className="mt-12 rounded-3xl bg-sky-50 p-7 dark:bg-slate-900 sm:flex sm:items-center sm:justify-between">
          <div>
            <h3 className="font-bold text-ink dark:text-white">Not sure which specialist to choose?</h3>
            <p className="mt-2 text-sm text-slate-500">Tell our care navigator what you need and we will help match you.</p>
          </div>
          <Button className="mt-5 sm:mt-0" asChild>
            <Link href="/contact">Ask a care navigator</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

export function DonorContent() {
  const steps = [
    ["1", "Private eligibility check", "Share basic health and feeding information."],
    ["2", "Clinical screening", "Complete verified tests with a certified milk bank."],
    ["3", "Safe collection", "Choose a convenient collection or drop-off time."],
    ["4", "Track your impact", "Follow accepted donations and babies supported."],
  ];

  return (
    <section className="py-24 dark:bg-slate-950">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:px-8">
        <div>
          <Badge>Safe, respected, supported</Badge>
          <h2 className="mt-6 text-4xl font-bold text-ink dark:text-white">
            Your gift can support vulnerable newborns
          </h2>
          <p className="mt-5 leading-8 text-slate-600 dark:text-slate-300">
            A certified team guides every stage. Donated milk is screened,
            pasteurized, tested, and distributed according to clinical priority.
          </p>
          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            {["Confidential screening", "Certified clinical review", "Flexible scheduling", "Impact certificates"].map((item) => (
              <span key={item} className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
                <Check className="size-4 text-emerald-500" /> {item}
              </span>
            ))}
          </div>
          <DonorForm />
        </div>
        <div className="rounded-[2rem] bg-rose-50 p-7 dark:bg-slate-900 sm:p-10">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-rose-600">Donation journey</p>
          <div className="mt-7 space-y-6">
            {steps.map(([number, title, text]) => (
              <div key={number} className="flex gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white font-bold text-rose-600 shadow-sm dark:bg-slate-800">{number}</span>
                <div>
                  <h3 className="font-bold text-ink dark:text-white">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-500">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function AiAssistantContent() {
  const [message, setMessage] = useState("");
  const [answer, setAnswer] = useState(
    "Ask about latching, feeding cues, milk storage, supply, or newborn nutrition.",
  );
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!message.trim()) return;
    setLoading(true);
    await new Promise((resolve) => window.setTimeout(resolve, 500));
    setAnswer(
      "Newborn feeding needs vary. Watch early hunger cues and contact a qualified clinician for personalized advice. If your baby is difficult to wake, has breathing trouble, or shows signs of dehydration, seek urgent medical care.",
    );
    setLoading(false);
  }

  return (
    <section className="py-24 dark:bg-slate-950">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[.85fr_1.15fr] lg:px-8">
        <div>
          <Badge><Sparkles className="mr-2 size-3.5" /> Multilingual education</Badge>
          <h2 className="mt-6 text-4xl font-bold text-ink dark:text-white">Gentle guidance, with clear clinical limits</h2>
          <p className="mt-5 leading-8 text-slate-600 dark:text-slate-300">
            Maya provides educational breastfeeding support in six Indian
            languages. It never replaces diagnosis, prescriptions, or emergency care.
          </p>
          <div className="mt-7 flex flex-wrap gap-2">
            {["English", "తెలుగు", "हिन्दी", "தமிழ்", "ಕನ್ನಡ", "മലയാളം"].map((language) => (
              <span key={language} className="rounded-full border bg-white px-4 py-2 text-xs dark:border-slate-700 dark:bg-slate-900">{language}</span>
            ))}
          </div>
          <div className="mt-8 rounded-2xl bg-red-50 p-5 text-sm leading-6 text-red-800">
            Emergency symptoms are immediately directed to local clinical and emergency services.
          </div>
        </div>
        <div className="rounded-[2rem] bg-ink p-5 text-white shadow-2xl sm:p-8">
          <div className="flex items-center gap-3 border-b border-white/10 pb-5">
            <span className="grid size-11 place-items-center rounded-2xl bg-gradient-to-br from-rose-500 to-fuchsia-500"><Bot className="size-5" /></span>
            <div><p className="font-bold">Maya AI</p><p className="text-xs text-emerald-400">Educational assistant • Online</p></div>
          </div>
          <div className="my-6 min-h-40 rounded-2xl rounded-tl-sm bg-white/10 p-5 text-sm leading-7 text-slate-200">
            {loading ? <Loader2 className="size-5 animate-spin text-rose-300" /> : answer}
          </div>
          <form onSubmit={submit} className="flex gap-2">
            <label className="sr-only" htmlFor="assistant-question">Ask Maya a question</label>
            <input
              id="assistant-question"
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Ask a breastfeeding question…"
              className="h-12 min-w-0 flex-1 rounded-full border border-white/10 bg-white/5 px-5 text-sm outline-none focus:border-rose-400"
            />
            <Button type="submit" size="icon" aria-label="Send question" disabled={loading}>
              <ArrowRight className="size-4" />
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}

const resources = [
  { icon: Baby, category: "Newborn feeding", title: "Recognizing early hunger and fullness cues", time: "6 min read" },
  { icon: ShieldCheck, category: "Donor milk safety", title: "How certified milk banks screen and pasteurize milk", time: "8 min read" },
  { icon: Heart, category: "Milk supply", title: "Evidence-based ways to support milk production", time: "7 min read" },
  { icon: CalendarHeart, category: "Care planning", title: "Preparing for a lactation consultation", time: "5 min read" },
  { icon: Hospital, category: "NICU support", title: "Questions to ask when your premature baby needs donor milk", time: "9 min read" },
  { icon: Languages, category: "Family support", title: "Building a feeding support plan with your household", time: "6 min read" },
];

export function ResourcesContent() {
  return (
    <section className="py-24 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {resources.map(({ icon: Icon, category, title, time }) => (
            <article key={title} className="group rounded-3xl border bg-white p-7 shadow-card transition hover:-translate-y-1 dark:border-slate-800 dark:bg-slate-900">
              <span className="grid size-12 place-items-center rounded-2xl bg-rose-50 text-rose-600"><Icon className="size-6" /></span>
              <p className="mt-6 text-xs font-bold uppercase tracking-widest text-rose-600">{category}</p>
              <h2 className="mt-3 text-xl font-bold leading-7 text-ink dark:text-white">{title}</h2>
              <div className="mt-6 flex items-center justify-between text-xs text-slate-500">
                <span className="flex items-center gap-1.5"><BookOpen className="size-4" /> {time}</span>
                <ArrowRight className="size-4 transition group-hover:translate-x-1" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactContent() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    await new Promise((resolve) => window.setTimeout(resolve, 650));
    setSubmitted(true);
    setLoading(false);
  }

  return (
    <section className="py-24 dark:bg-slate-950">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-[.75fr_1.25fr] lg:px-8">
        <div className="rounded-[2rem] bg-ink p-8 text-white">
          <MessageCircleHeart className="size-10 text-rose-400" />
          <h2 className="mt-6 text-3xl font-bold">Talk with our care navigation team</h2>
          <p className="mt-4 leading-7 text-slate-300">For urgent medical symptoms, contact local emergency services. For platform and care-navigation questions, reach us here.</p>
          <div className="mt-8 space-y-5 text-sm">
            <p className="flex items-center gap-3"><Phone className="size-5 text-rose-400" /> +91 1800 123 6262</p>
            <p className="flex items-center gap-3"><Mail className="size-5 text-rose-400" /> care@mothermilkconnect.org</p>
            <p className="flex items-center gap-3"><MapPin className="size-5 text-rose-400" /> Hyderabad, India</p>
            <p className="flex items-center gap-3"><Clock3 className="size-5 text-rose-400" /> Care navigation available 24×7</p>
          </div>
        </div>
        <form onSubmit={submit} className="rounded-[2rem] border bg-white p-7 shadow-card dark:border-slate-800 dark:bg-slate-900 sm:p-10">
          {submitted ? (
            <div className="grid min-h-80 place-items-center text-center">
              <div>
                <span className="mx-auto grid size-16 place-items-center rounded-full bg-emerald-50 text-emerald-600"><CheckCircle2 className="size-8" /></span>
                <h2 className="mt-5 text-2xl font-bold">Message received</h2>
                <p className="mt-3 text-sm text-slate-500">A care navigator will respond as soon as possible.</p>
              </div>
            </div>
          ) : (
            <>
              <h2 className="text-2xl font-bold text-ink dark:text-white">How can we help?</h2>
              <div className="mt-7 grid gap-5 sm:grid-cols-2">
                <ContactField label="Full name"><input required className="form-input" /></ContactField>
                <ContactField label="Email address"><input required type="email" className="form-input" /></ContactField>
                <ContactField label="Mobile number"><input required type="tel" className="form-input" /></ContactField>
                <ContactField label="I am a">
                  <select required className="form-input">
                    <option value="">Choose one</option>
                    <option>Mother or family member</option>
                    <option>Milk donor</option>
                    <option>Healthcare professional</option>
                    <option>Partner organization</option>
                  </select>
                </ContactField>
              </div>
              <ContactField label="Message">
                <textarea required rows={5} className="form-input mt-5 py-3" />
              </ContactField>
              <Button type="submit" size="lg" className="mt-6" disabled={loading}>
                {loading && <Loader2 className="size-4 animate-spin" />} Send message
              </Button>
            </>
          )}
        </form>
      </div>
    </section>
  );
}

function ContactField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs font-semibold text-slate-700 dark:text-slate-200">{label}</span>
      {children}
    </label>
  );
}
