"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  CalendarHeart,
  HeartPulse,
  MapPin,
  Play,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import { Badge, Button } from "@/components/ui";

function MotherBabyIllustration() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[560px]" aria-hidden="true">
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-[7%] rounded-[42%_58%_56%_44%/52%_45%_55%_48%] bg-gradient-to-br from-rose-100 via-pink-50 to-sky-100 shadow-soft"
      />
      <svg
        viewBox="0 0 560 560"
        className="relative z-10 h-full w-full drop-shadow-2xl"
        role="img"
        aria-label="A mother lovingly holding her baby"
      >
        <defs>
          <linearGradient id="dress" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#E91E63" />
            <stop offset="1" stopColor="#FF80AB" />
          </linearGradient>
          <linearGradient id="blanket" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#BDE7FF" />
            <stop offset="1" stopColor="#6EC6FF" />
          </linearGradient>
        </defs>
        <path d="M142 493c18-127 44-229 142-243 108-16 163 92 165 243H142Z" fill="url(#dress)" />
        <circle cx="292" cy="179" r="78" fill="#F8C7AA" />
        <path d="M220 187c-8-76 30-120 81-117 64 3 91 52 69 128-13-47-33-79-75-88-31 26-51 52-75 77Z" fill="#442C36" />
        <path d="M223 174c-27 5-28 50 6 55M361 174c28 5 28 50-5 55" fill="none" stroke="#F8C7AA" strokeWidth="15" strokeLinecap="round" />
        <path d="M264 196c7 7 15 7 22 0M318 196c7 7 15 7 22 0" fill="none" stroke="#593A3E" strokeWidth="4" strokeLinecap="round" />
        <path d="M286 228c13 12 27 12 40 0" fill="none" stroke="#C75E6D" strokeWidth="5" strokeLinecap="round" />
        <path d="M250 280c25 20 67 20 91 0" fill="none" stroke="#FFF" strokeOpacity=".65" strokeWidth="7" strokeLinecap="round" />
        <path d="M201 338c77-45 191-29 214 62-29 71-165 104-240 35-9-42 0-74 26-97Z" fill="url(#blanket)" />
        <circle cx="301" cy="339" r="52" fill="#F7C5A7" />
        <path d="M253 333c5-48 40-72 79-52 14 7 25 19 29 36-29-8-54-17-72-35-12 20-23 34-36 51Z" fill="#3E2B35" />
        <path d="M282 343c5 4 10 4 15 0M318 343c5 4 10 4 15 0" fill="none" stroke="#593A3E" strokeWidth="3" strokeLinecap="round" />
        <path d="M298 369c8 5 15 5 22 0" fill="none" stroke="#C75E6D" strokeWidth="3" strokeLinecap="round" />
        <path d="M177 358c23 54 79 90 136 100M411 354c-35 61-87 89-151 100" fill="none" stroke="#F8C7AA" strokeWidth="24" strokeLinecap="round" />
        <path d="M105 482h363" stroke="#FFF" strokeOpacity=".5" strokeWidth="6" strokeLinecap="round" />
      </svg>

      {[
        { Icon: ShieldCheck, label: "Certified care", className: "left-0 top-[25%]" },
        { Icon: HeartPulse, label: "Baby health", className: "right-0 top-[18%]" },
        { Icon: Stethoscope, label: "Expert support", className: "right-[2%] bottom-[18%]" },
      ].map(({ Icon, label, className }, index) => (
        <motion.div
          key={label}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1, y: [0, index % 2 ? 8 : -8, 0] }}
          transition={{
            opacity: { delay: 0.5 + index * 0.15 },
            scale: { delay: 0.5 + index * 0.15 },
            y: { duration: 4 + index, repeat: Infinity },
          }}
          className={`absolute z-20 flex items-center gap-2 rounded-2xl border border-white/80 bg-white/90 px-3 py-2 text-xs font-semibold text-slate-700 shadow-card backdrop-blur ${className}`}
        >
          <span className="grid size-8 place-items-center rounded-xl bg-rose-50 text-rose-600">
            <Icon className="size-4" />
          </span>
          {label}
        </motion.div>
      ))}
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-hero-glow pb-20 pt-32 sm:pt-36 lg:min-h-[860px] lg:pb-24">
      <div className="grid-dots absolute inset-0 opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-[1.02fr_.98fr] lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl"
        >
          <Badge className="mb-6 gap-2">
            <Sparkles className="size-3.5" />
            India&apos;s connected donor milk care network
          </Badge>
          <h1 className="text-balance text-5xl font-extrabold leading-[1.04] tracking-[-0.045em] text-ink dark:text-white sm:text-6xl lg:text-7xl">
            Nature&apos;s first nutrition,{" "}
            <span className="bg-gradient-to-r from-rose-600 to-rose-400 bg-clip-text font-serif italic text-transparent">
              within reach.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-lg leading-8 text-slate-600 dark:text-slate-300 sm:text-xl">
            Find certified human milk banks, meet trusted lactation experts, and
            receive personalized feeding support—all in one safe space.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button size="lg" asChild>
              <Link href="/find-milk-bank">
                <MapPin className="size-5" />
                Find a milk bank
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button size="lg" variant="secondary" asChild>
              <Link href="#donate">Become a donor</Link>
            </Button>
            <Button size="lg" variant="ghost" asChild>
              <Link href="#how-it-works">
                <Play className="size-4 fill-rose-600 text-rose-600" />
                See how it works
              </Link>
            </Button>
          </div>

          <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-slate-600 dark:text-slate-300">
            <span className="flex items-center gap-2">
              <BadgeCheck className="size-5 text-rose-600" /> Verified providers
            </span>
            <span className="flex items-center gap-2">
              <CalendarHeart className="size-5 text-rose-600" /> Support 24/7
            </span>
            <span className="flex items-center gap-2">
              <ShieldCheck className="size-5 text-rose-600" /> Privacy-first
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <MotherBabyIllustration />
        </motion.div>
      </div>

      <div className="relative mx-auto mt-12 max-w-7xl px-5 lg:px-8">
        <div className="grid grid-cols-2 divide-x divide-y overflow-hidden rounded-3xl border border-white/80 bg-white/80 shadow-soft backdrop-blur md:grid-cols-3 md:divide-y-0 lg:grid-cols-6 dark:border-slate-800 dark:bg-slate-900/80">
          {[
            ["120+", "Certified banks"],
            ["48K", "Mothers"],
            ["12K", "Milk donors"],
            ["310+", "Hospitals"],
            ["850+", "Consultants"],
            ["76K", "Babies helped"],
          ].map(([value, label]) => (
            <div key={label} className="px-4 py-5 text-center">
              <p className="text-2xl font-extrabold text-rose-600">{value}</p>
              <p className="mt-1 text-xs font-medium text-slate-500">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
