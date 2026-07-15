"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  Baby,
  BellRing,
  Bot,
  CalendarDays,
  Check,
  Clock3,
  Heart,
  Languages,
  MapPin,
  Navigation,
  PhoneCall,
  ShieldCheck,
  Star,
  Stethoscope,
  Syringe,
  Upload,
  Video,
} from "lucide-react";
import { Badge, Button, SectionHeading } from "@/components/ui";
import { DonorForm } from "@/components/donor-form";

function MapPreview() {
  const pins = [
    { x: "22%", y: "26%" },
    { x: "65%", y: "20%" },
    { x: "47%", y: "52%" },
    { x: "78%", y: "66%" },
    { x: "18%", y: "75%" },
  ];
  return (
    <div className="relative h-[390px] overflow-hidden rounded-[1.75rem] bg-[#eaf4ed]">
      <div className="absolute inset-0 opacity-50 [background-image:linear-gradient(35deg,transparent_45%,#fff_45%,#fff_51%,transparent_51%),linear-gradient(-35deg,transparent_45%,#d6e7db_45%,#d6e7db_51%,transparent_51%)] [background-size:120px_90px]" />
      <div className="absolute left-[15%] top-0 h-full w-3 -rotate-12 bg-white/90" />
      <div className="absolute left-0 top-[55%] h-3 w-full rotate-6 bg-white/90" />
      {pins.map((pin, index) => (
        <motion.div
          key={`${pin.x}-${pin.y}`}
          initial={{ scale: 0, y: -20 }}
          whileInView={{ scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.12 }}
          className="absolute"
          style={{ left: pin.x, top: pin.y }}
        >
          <span
            className={`grid size-11 place-items-center rounded-full border-4 border-white text-white shadow-lg ${index === 2 ? "bg-rose-600" : "bg-sky-400"}`}
          >
            <MapPin className="size-5 fill-current" />
          </span>
        </motion.div>
      ))}
      <div className="absolute bottom-4 left-4 right-4 rounded-2xl bg-white/95 p-4 shadow-xl backdrop-blur">
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <h4 className="font-bold text-ink">Amara Human Milk Bank</h4>
              <ShieldCheck className="size-4 text-emerald-500" />
            </div>
            <p className="mt-1 text-xs text-slate-500">Apollo Women&apos;s Hospital • 2.4 km</p>
            <div className="mt-2 flex items-center gap-3 text-xs font-semibold">
              <span className="text-emerald-600">Open 24×7</span>
              <span className="flex items-center gap-1 text-amber-500">
                <Star className="size-3 fill-current" /> 4.9
              </span>
            </div>
          </div>
          <Button size="icon" aria-label="Get directions">
            <Navigation className="size-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}

const features = [
  {
    icon: MapPin,
    title: "Find certified milk banks",
    text: "Search by city, PIN code, hospital, or GPS. Filter live availability, emergency support, and 24×7 access.",
    accent: "bg-rose-50 text-rose-600",
  },
  {
    icon: Stethoscope,
    title: "Meet lactation experts",
    text: "Compare verified profiles, languages, ratings, hospitals, and availability. Book video, audio, chat, or in-person care.",
    accent: "bg-sky-50 text-sky-500",
  },
  {
    icon: Heart,
    title: "Donate with confidence",
    text: "Complete secure eligibility screening, upload health documents, schedule collection, and track every donation.",
    accent: "bg-violet-50 text-violet-600",
  },
  {
    icon: Bot,
    title: "Ask the AI care guide",
    text: "Get contextual breastfeeding and baby nutrition education in six Indian languages, any time of day.",
    accent: "bg-amber-50 text-amber-600",
  },
  {
    icon: Activity,
    title: "Track baby’s wellbeing",
    text: "Log feeds, sleep, weight, height, medicines, doctor visits, and growth milestones on a shared care timeline.",
    accent: "bg-emerald-50 text-emerald-600",
  },
  {
    icon: PhoneCall,
    title: "Get emergency help",
    text: "One-tap access to nearby hospitals, emergency milk banks, ambulances, and your trusted contacts.",
    accent: "bg-red-50 text-red-600",
  },
];

export function Features() {
  return (
    <section id="features" className="py-24 dark:bg-slate-950 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Connected care, beautifully simple"
          title="Everything families need, in one gentle experience"
          description="Designed alongside healthcare workflows to reduce friction, build trust, and help families act with confidence."
        />

        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, text, accent }, index) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.07 }}
              className="group rounded-3xl border border-slate-100 bg-white p-7 shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-soft dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-start justify-between">
                <span className={`grid size-14 place-items-center rounded-2xl ${accent}`}>
                  <Icon className="size-7" />
                </span>
                <ArrowUpRight className="size-5 text-slate-300 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-rose-500" />
              </div>
              <h3 className="mt-6 text-xl font-bold text-ink dark:text-white">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                {text}
              </p>
            </motion.article>
          ))}
        </div>

        <div className="mt-24 grid items-center gap-12 lg:grid-cols-2">
          <MapPreview />
          <div>
            <Badge className="mb-5 gap-2">
              <span className="size-2 rounded-full bg-emerald-500" />
              Live network availability
            </Badge>
            <h3 className="text-3xl font-bold tracking-tight text-ink dark:text-white sm:text-4xl">
              Find safe donor milk near you—without the uncertainty
            </h3>
            <p className="mt-5 text-base leading-7 text-slate-600 dark:text-slate-300">
              Explore verified providers, see availability signals, compare distance
              and quality ratings, then call, navigate, or send a request directly.
            </p>
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              {[
                "Certified provider verification",
                "Live inventory signals",
                "Emergency & 24×7 filters",
                "Directions and secure booking",
              ].map((item) => (
                <span key={item} className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-200">
                  <Check className="size-4 text-emerald-500" /> {item}
                </span>
              ))}
            </div>
            <Button className="mt-8" asChild>
              <Link href="/find-milk-bank">
                Explore nearby banks <ArrowUpRight className="size-4" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="mt-24 overflow-hidden rounded-[2rem] bg-ink text-white">
          <div className="grid lg:grid-cols-[.9fr_1.1fr]">
            <div className="p-8 sm:p-12">
              <Badge className="border-white/15 bg-white/10 text-rose-200">AI care companion</Badge>
              <h3 className="mt-6 text-3xl font-bold sm:text-4xl">
                Guidance that speaks your language
              </h3>
              <p className="mt-4 leading-7 text-slate-300">
                Ask about latching, milk supply, nutrition, storage, growth, or
                vaccinations. The assistant provides educational support and routes
                urgent symptoms to emergency care.
              </p>
              <div className="mt-8 flex flex-wrap gap-2">
                {["English", "తెలుగు", "हिन्दी", "தமிழ்", "ಕನ್ನಡ", "മലയാളം"].map(
                  (language) => (
                    <span
                      key={language}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-200"
                    >
                      {language}
                    </span>
                  ),
                )}
              </div>
              <div className="mt-8 flex items-center gap-3 text-sm text-slate-300">
                <ShieldCheck className="size-5 text-emerald-400" />
                Clinically reviewed guardrails and emergency escalation
              </div>
            </div>
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-5 sm:p-8">
              <div className="rounded-3xl border border-white/10 bg-slate-950/60 p-5 shadow-2xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-2xl bg-gradient-to-br from-rose-500 to-fuchsia-500">
                      <Bot className="size-5" />
                    </span>
                    <div>
                      <p className="text-sm font-bold">Maya AI</p>
                      <p className="text-xs text-emerald-400">Online • Always here</p>
                    </div>
                  </div>
                  <Languages className="size-5 text-slate-400" />
                </div>
                <div className="space-y-4 py-6">
                  <div className="max-w-[82%] rounded-2xl rounded-tl-sm bg-white/10 p-4 text-sm leading-6 text-slate-200">
                    Hello Ananya. How can I support you and little Aarav today?
                  </div>
                  <div className="ml-auto max-w-[82%] rounded-2xl rounded-tr-sm bg-rose-600 p-4 text-sm leading-6">
                    My baby is 3 weeks old. How often should I feed him?
                  </div>
                  <div className="max-w-[90%] rounded-2xl rounded-tl-sm bg-white/10 p-4 text-sm leading-6 text-slate-200">
                    Most newborns feed 8–12 times in 24 hours. Follow Aarav&apos;s
                    early hunger cues like rooting and hand-to-mouth movements…
                  </div>
                </div>
                <div className="flex gap-2">
                  {["Latching help", "Feeding cues", "Milk storage"].map((prompt) => (
                    <span key={prompt} className="rounded-full border border-white/10 px-3 py-2 text-[10px] text-slate-400">
                      {prompt}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div id="donate" className="mt-24 grid items-center gap-12 rounded-[2rem] bg-rose-50 p-7 dark:bg-slate-900 sm:p-12 lg:grid-cols-2">
          <div>
            <Badge className="mb-5">Become a donor</Badge>
            <h3 className="text-3xl font-bold text-ink dark:text-white sm:text-4xl">
              One mother&apos;s gift can nourish many beginnings
            </h3>
            <p className="mt-5 leading-7 text-slate-600 dark:text-slate-300">
              Our guided screening protects donors and babies while making every
              step—from documents to doorstep collection—feel effortless.
            </p>
            <div className="mt-7 space-y-4">
              {[
                [ShieldCheck, "Eligibility & health screening"],
                [Upload, "Secure medical document upload"],
                [CalendarDays, "Flexible collection scheduling"],
                [BellRing, "Status updates, certificates & rewards"],
              ].map(([Icon, label]) => {
                const StepIcon = Icon;
                return (
                  <div key={label as string} className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-xl bg-white text-rose-600 shadow-sm dark:bg-slate-800">
                      <StepIcon className="size-5" />
                    </span>
                    <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                      {label as string}
                    </span>
                  </div>
                );
              })}
            </div>
            <DonorForm />
          </div>
          <div className="rounded-3xl bg-white p-5 shadow-soft dark:bg-slate-800">
            <p className="text-xs font-bold uppercase tracking-widest text-rose-600">
              Donation journey
            </p>
            <div className="mt-6 space-y-5">
              {[
                ["01", "Eligibility", "A short, private questionnaire", true],
                ["02", "Health screening", "Clinical review and blood tests", true],
                ["03", "Schedule collection", "Choose a convenient time", false],
                ["04", "Track your impact", "Certificates and babies supported", false],
              ].map(([number, title, text, complete]) => (
                <div key={number as string} className="flex gap-4">
                  <span className={`grid size-10 shrink-0 place-items-center rounded-full text-xs font-bold ${complete ? "bg-emerald-500 text-white" : "bg-rose-50 text-rose-600"}`}>
                    {complete ? <Check className="size-4" /> : number as string}
                  </span>
                  <div>
                    <p className="font-bold text-ink dark:text-white">{title as string}</p>
                    <p className="mt-1 text-xs text-slate-500">{text as string}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-24 grid items-center gap-12 lg:grid-cols-2">
          <div className="order-2 grid grid-cols-2 gap-4 lg:order-1">
            {[
              { icon: Clock3, value: "07:30", label: "Last feed", color: "text-rose-600 bg-rose-50" },
              { icon: Baby, value: "4.2 kg", label: "Current weight", color: "text-sky-500 bg-sky-50" },
              { icon: Syringe, value: "2 due", label: "Vaccinations", color: "text-violet-600 bg-violet-50" },
              { icon: Video, value: "Friday", label: "Next consult", color: "text-emerald-600 bg-emerald-50" },
            ].map(({ icon: Icon, value, label, color }) => (
              <div key={label} className="rounded-3xl border bg-white p-5 shadow-card dark:border-slate-800 dark:bg-slate-900">
                <span className={`grid size-10 place-items-center rounded-xl ${color}`}>
                  <Icon className="size-5" />
                </span>
                <p className="mt-6 text-2xl font-extrabold text-ink dark:text-white">{value}</p>
                <p className="mt-1 text-xs text-slate-500">{label}</p>
              </div>
            ))}
            <div className="col-span-2 rounded-3xl bg-gradient-to-r from-sky-400 to-cyan-400 p-6 text-white shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-sky-50">Today&apos;s progress</p>
                  <p className="mt-2 text-3xl font-extrabold">6 of 8 feeds</p>
                </div>
                <Activity className="size-10 opacity-70" />
              </div>
              <div className="mt-5 h-2 overflow-hidden rounded-full bg-white/25">
                <div className="h-full w-3/4 rounded-full bg-white" />
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <Badge className="mb-5">Growth & feeding tracker</Badge>
            <h3 className="text-3xl font-bold text-ink dark:text-white sm:text-4xl">
              Small moments, one complete health story
            </h3>
            <p className="mt-5 leading-7 text-slate-600 dark:text-slate-300">
              Give families and care teams a shared, chronological view of feeding,
              growth, sleep, vaccination, medicine, and appointments.
            </p>
            <Button variant="dark" className="mt-8" asChild>
              <Link href="/dashboard">View demo dashboard</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
