"use client";

import { motion } from "framer-motion";
import {
  ArrowDown,
  Baby,
  Bot,
  Building2,
  CalendarCheck,
  HeartHandshake,
  HeartPulse,
  MapPinned,
  Stethoscope,
  UserPlus,
} from "lucide-react";
import { SectionHeading } from "@/components/ui";

const careActions = [
  {
    icon: MapPinned,
    title: "Find a certified milk bank",
    text: "Real-time availability near you",
  },
  {
    icon: Stethoscope,
    title: "Book a lactation expert",
    text: "Video, audio, or in-person care",
  },
  {
    icon: UserPlus,
    title: "Register as a milk donor",
    text: "Safe screening and collection",
  },
];

const mainSteps = [
  {
    icon: HeartPulse,
    title: "Mother unable to breastfeed",
    text: "Illness • Low supply • Premature birth • Medical complications",
  },
  {
    icon: Baby,
    title: "Baby needs safe nutrition",
    text: "Every feeding decision deserves trusted clinical support.",
  },
  {
    icon: HeartHandshake,
    title: "Open MotherMilk Connect",
    text: "One compassionate platform to navigate your next step.",
  },
];

function Connector() {
  return (
    <div className="flex h-14 items-center justify-center text-rose-300">
      <ArrowDown className="size-6 animate-bounce" />
    </div>
  );
}

export function Workflow() {
  return (
    <section id="how-it-works" className="bg-cream py-24 dark:bg-slate-950 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="A clear path to care"
          title="From uncertainty to safe nutrition"
          description="We guide families through every step, connecting urgent needs with verified care and long-term support."
        />

        <div className="relative mx-auto mt-16 max-w-4xl">
          {mainSteps.map(({ icon: Icon, title, text }, index) => (
            <div key={title}>
              <motion.article
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5 }}
                className="relative overflow-hidden rounded-3xl border border-rose-100 bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900 sm:flex sm:items-center sm:gap-6 sm:p-8"
              >
                <span className="absolute right-5 top-3 font-serif text-6xl font-bold text-rose-50 dark:text-slate-800">
                  0{index + 1}
                </span>
                <span className="relative grid size-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-rose-600 to-rose-400 text-white shadow-lg shadow-rose-200 dark:shadow-none">
                  <Icon className="size-8" />
                </span>
                <div className="relative mt-5 sm:mt-0">
                  <h3 className="text-xl font-bold text-ink dark:text-white">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                    {text}
                  </p>
                </div>
              </motion.article>
              <Connector />
            </div>
          ))}

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            className="grid gap-4 md:grid-cols-3"
          >
            {careActions.map(({ icon: Icon, title, text }) => (
              <article
                key={title}
                className="group rounded-3xl border border-rose-100 bg-white p-6 text-center shadow-card transition duration-300 hover:-translate-y-2 hover:border-rose-300 dark:border-slate-800 dark:bg-slate-900"
              >
                <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-rose-50 text-rose-600 transition group-hover:bg-rose-600 group-hover:text-white">
                  <Icon className="size-7" />
                </span>
                <h3 className="mt-5 font-bold text-ink dark:text-white">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">{text}</p>
              </article>
            ))}
          </motion.div>

          <Connector />
          {[
            {
              icon: Bot,
              title: "AI breastfeeding guidance",
              text: "24/7 multilingual, personalized education—with clear emergency escalation.",
              color: "from-violet-500 to-fuchsia-500",
            },
            {
              icon: CalendarCheck,
              title: "Feeding schedule & health tracking",
              text: "Feeds, growth, sleep, medicine, vaccinations, and appointments in one timeline.",
              color: "from-sky-400 to-cyan-500",
            },
            {
              icon: Building2,
              title: "Safe human milk reaches baby",
              text: "Traceable, quality-controlled coordination between families and certified providers.",
              color: "from-emerald-400 to-teal-500",
            },
          ].map(({ icon: Icon, title, text, color }) => (
            <div key={title}>
              <motion.article
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="rounded-3xl border bg-white p-6 shadow-card dark:border-slate-800 dark:bg-slate-900 sm:flex sm:items-center sm:gap-6 sm:p-8"
              >
                <span
                  className={`grid size-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br ${color} text-white`}
                >
                  <Icon className="size-8" />
                </span>
                <div className="mt-5 sm:mt-0">
                  <h3 className="text-xl font-bold text-ink dark:text-white">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
                    {text}
                  </p>
                </div>
              </motion.article>
              <Connector />
            </div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-[2rem] bg-gradient-to-r from-rose-600 via-rose-500 to-pink-400 p-8 text-center text-white shadow-xl shadow-rose-200 dark:shadow-none sm:p-12"
          >
            <HeartHandshake className="mx-auto size-11" />
            <h3 className="mt-4 text-2xl font-extrabold sm:text-3xl">
              Healthier mothers • Healthier babies
            </h3>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-rose-50">
              A connected care network that protects infant nutrition and helps
              every mother feel supported—not judged.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
