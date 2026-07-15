"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Activity,
  Baby,
  Bell,
  Bot,
  Building2,
  CalendarDays,
  ChevronDown,
  HeartHandshake,
  Home,
  LogOut,
  Menu,
  MessageSquare,
  PackageCheck,
  Search,
  ShieldCheck,
  Stethoscope,
  Syringe,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Badge, Button } from "@/components/ui";
import {
  roleDashboardPaths,
  roleLabels,
  type SessionUser,
  type UserRole,
} from "@/lib/auth";
import { cn } from "@/lib/utils";

const growthData = [
  { month: "Jan", weight: 2.8, percentile: 31 },
  { month: "Feb", weight: 3.4, percentile: 37 },
  { month: "Mar", weight: 4.2, percentile: 42 },
  { month: "Apr", weight: 4.9, percentile: 47 },
  { month: "May", weight: 5.5, percentile: 51 },
  { month: "Jun", weight: 6.1, percentile: 55 },
];

const roleContent: Record<
  UserRole,
  { title: string; subtitle: string; stats: Array<[string, string, string]> }
> = {
  MOTHER: {
    title: "Your family care overview",
    subtitle: "Aarav is doing beautifully. Here’s today’s care overview.",
    stats: [
      ["6", "Feeds today", "+2 from yesterday"],
      ["4.2 kg", "Baby weight", "Healthy progress"],
      ["2", "Upcoming reminders", "Next in 3 hours"],
      ["1", "Consultation", "Friday at 10:30"],
    ],
  },
  DONOR: {
    title: "Your donor journey",
    subtitle: "Track screening, collections, certificates, and the impact of every donation.",
    stats: [
      ["3", "Completed donations", "4.8 L accepted"],
      ["1", "Upcoming collection", "Friday at 9:00"],
      ["240", "Impact points", "+80 this month"],
      ["6", "Babies supported", "Across 2 hospitals"],
    ],
  },
  MILK_BANK: {
    title: "Milk bank operations",
    subtitle: "Inventory, donors, and requests across your service network.",
    stats: [
      ["182 L", "Available inventory", "12% above target"],
      ["24", "Pending donors", "8 need review"],
      ["38", "Active requests", "5 urgent"],
      ["96%", "Quality pass rate", "Last 30 days"],
    ],
  },
  CONSULTANT: {
    title: "Consultant workspace",
    subtitle: "Your appointments, patients, messages, and availability.",
    stats: [
      ["8", "Today’s sessions", "Next at 10:30"],
      ["124", "Active patients", "+9 this month"],
      ["14", "Unread messages", "4 marked urgent"],
      ["4.9", "Patient rating", "218 reviews"],
    ],
  },
  HOSPITAL: {
    title: "Hospital care coordination",
    subtitle: "Neonatal requests, referrals, inventory, and follow-up.",
    stats: [
      ["12", "NICU referrals", "3 urgent"],
      ["48 L", "Milk received", "This month"],
      ["31", "Babies supported", "+8 this week"],
      ["6", "Partner banks", "All operational"],
    ],
  },
  NGO: {
    title: "Community impact center",
    subtitle: "Outreach programs, families served, and measurable outcomes.",
    stats: [
      ["2,480", "Families reached", "+18% this quarter"],
      ["184", "Active cases", "27 high priority"],
      ["16", "Partner hospitals", "Across 8 districts"],
      ["92%", "Follow-up rate", "Above target"],
    ],
  },
  ADMIN: {
    title: "Platform command center",
    subtitle: "Network health, approvals, usage, and growth analytics.",
    stats: [
      ["48.2K", "Total users", "+12.4%"],
      ["120", "Certified banks", "7 awaiting review"],
      ["12.4K", "Verified donors", "+386 this month"],
      ["76.1K", "Babies helped", "+8.1%"],
    ],
  },
};

const navItems = [
  [Home, "Overview"],
  [Baby, "Baby profile"],
  [Building2, "Milk banks"],
  [Stethoscope, "Consultations"],
  [Bot, "AI assistant"],
  [Activity, "Health tracker"],
  [Syringe, "Vaccinations"],
  [MessageSquare, "Messages"],
] as const;

export function DashboardShell({ expectedRole }: { expectedRole: UserRole }) {
  const router = useRouter();
  const [sidebar, setSidebar] = useState(false);
  const [user, setUser] = useState<SessionUser | null>(null);
  const content = roleContent[expectedRole];
  const roleLabel = roleLabels[expectedRole];

  useEffect(() => {
    void fetch("/api/auth/session", { cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) {
          throw new Error("Session unavailable");
        }
        return response.json() as Promise<{ data: { user: SessionUser } }>;
      })
      .then(({ data }) => {
        if (data.user.role !== expectedRole) {
          router.replace(roleDashboardPaths[data.user.role]);
          return;
        }
        setUser(data.user);
      })
      .catch(() => router.replace("/login"));
  }, [expectedRole, router]);

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.replace("/login");
    router.refresh();
  }

  if (!user) {
    return (
      <main className="grid min-h-screen place-items-center bg-slate-50">
        <div className="size-10 animate-spin rounded-full border-4 border-rose-100 border-t-rose-600" />
      </main>
    );
  }

  const initials = user.name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <main className="min-h-screen bg-slate-50 text-ink">
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-72 border-r bg-white p-5 transition-transform lg:translate-x-0",
          sidebar ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-2xl bg-gradient-to-br from-rose-600 to-rose-400 text-white">
              <HeartHandshake className="size-6" />
            </span>
            <div>
              <p className="font-extrabold leading-none">MotherMilk</p>
              <p className="mt-1 text-[10px] font-bold tracking-[0.2em] text-rose-600">CONNECT</p>
            </div>
          </Link>
          <button onClick={() => setSidebar(false)} className="lg:hidden" aria-label="Close sidebar">
            <X className="size-5" />
          </button>
        </div>

        <nav className="mt-8 space-y-1" aria-label="Dashboard">
          {navItems.map(([Icon, label], index) => (
            <button
              key={label}
              className={cn(
                "flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition",
                index === 0
                  ? "bg-rose-50 text-rose-700"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-800",
              )}
            >
              <Icon className="size-5" />
              {label}
            </button>
          ))}
        </nav>

        <div className="absolute bottom-5 left-5 right-5">
          <div className="rounded-3xl bg-gradient-to-br from-rose-600 to-pink-400 p-5 text-white">
            <ShieldCheck className="size-7" />
            <p className="mt-4 text-sm font-bold">Need urgent support?</p>
            <p className="mt-1 text-xs leading-5 text-rose-50">Emergency care navigation is available 24×7.</p>
            <button className="mt-4 w-full rounded-full bg-white py-2 text-xs font-bold text-rose-700">
              Open emergency help
            </button>
          </div>
          <button onClick={logout} className="mt-4 flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-slate-500 hover:bg-slate-50">
            <LogOut className="size-5" /> Sign out
          </button>
        </div>
      </aside>

      {sidebar && (
        <button
          className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden"
          onClick={() => setSidebar(false)}
          aria-label="Close sidebar overlay"
        />
      )}

      <div className="lg:pl-72">
        <header className="sticky top-0 z-30 flex h-20 items-center gap-4 border-b bg-white/85 px-5 backdrop-blur-xl sm:px-8">
          <button onClick={() => setSidebar(true)} className="lg:hidden" aria-label="Open sidebar">
            <Menu className="size-6" />
          </button>
          <div className="relative hidden max-w-md flex-1 sm:block">
            <Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
            <input
              placeholder="Search care, records, providers…"
              className="h-11 w-full rounded-full bg-slate-100 pl-11 pr-4 text-sm outline-none ring-rose-200 focus:ring-2"
            />
          </div>
          <div className="ml-auto flex items-center gap-2">
            <button className="relative grid size-11 place-items-center rounded-full bg-slate-100" aria-label="Notifications">
              <Bell className="size-5 text-slate-600" />
              <span className="absolute right-2 top-2 size-2 rounded-full bg-rose-500 ring-2 ring-white" />
            </button>
            <div className="hidden items-center gap-3 rounded-full border bg-white py-1.5 pl-1.5 pr-3 sm:flex">
              <span className="grid size-9 place-items-center rounded-full bg-rose-100 text-sm font-bold text-rose-700">{initials}</span>
              <div>
                <p className="text-xs font-bold">{user.name}</p>
                <p className="text-[10px] text-slate-500">{roleLabel}</p>
              </div>
              <ChevronDown className="size-4 text-slate-400" />
            </div>
          </div>
        </header>

        <div className="p-5 sm:p-8">
          <div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
            <div>
              <Badge className="mb-4">{roleLabel} workspace</Badge>
              <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                {expectedRole === "MOTHER" ? `Welcome, ${user.name.split(" ")[0]}` : content.title}
              </h1>
              <p className="mt-2 text-sm text-slate-500">{content.subtitle}</p>
            </div>
            {user.status !== "VERIFIED" && !["MOTHER", "DONOR"].includes(expectedRole) && (
              <div className="rounded-2xl border border-amber-200 bg-amber-50 px-5 py-3 text-xs font-semibold text-amber-800">
                Organization verification pending. Privileged actions remain locked.
              </div>
            )}
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {content.stats.map(([value, label, note], index) => {
              const icons = [Activity, Users, CalendarDays, TrendingUp];
              const Icon = icons[index];
              return (
                <article key={label} className="rounded-3xl border bg-white p-5 shadow-sm">
                  <div className="flex items-center justify-between">
                    <span className="grid size-10 place-items-center rounded-xl bg-rose-50 text-rose-600">
                      <Icon className="size-5" />
                    </span>
                    <span className="text-[10px] font-semibold text-emerald-600">{note}</span>
                  </div>
                  <p className="mt-5 text-2xl font-extrabold">{value}</p>
                  <p className="mt-1 text-xs text-slate-500">{label}</p>
                </article>
              );
            })}
          </div>

          <div className="mt-5 grid gap-5 xl:grid-cols-[1.45fr_.75fr]">
            <article className="rounded-3xl border bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold">{expectedRole === "MOTHER" ? "Aarav’s growth" : expectedRole === "DONOR" ? "Donation impact" : "Network growth"}</p>
                  <p className="mt-1 text-xs text-slate-500">Six-month trend</p>
                </div>
                <button className="rounded-full border px-3 py-2 text-xs font-medium">Last 6 months</button>
              </div>
              <div className="mt-6 h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={growthData}>
                    <defs>
                      <linearGradient id="chartRose" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#E91E63" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#E91E63" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#e2e8f0" />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#94a3b8" }} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#94a3b8" }} />
                    <Tooltip contentStyle={{ borderRadius: 16, border: "1px solid #f1f5f9" }} />
                    <Area type="monotone" dataKey={expectedRole === "MOTHER" ? "weight" : "percentile"} stroke="#E91E63" strokeWidth={3} fill="url(#chartRose)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </article>

            <article className="rounded-3xl border bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold">Today&apos;s timeline</p>
                  <p className="mt-1 text-xs text-slate-500">Wednesday, 15 July</p>
                </div>
                <CalendarDays className="size-5 text-rose-500" />
              </div>
              <div className="mt-6 space-y-5">
                {[
                  ["07:30", "Morning feed", "Completed", "bg-emerald-500"],
                  ["10:30", "Video consultation", "Dr. Meera Rao", "bg-sky-400"],
                  ["13:00", "Vitamin D drops", "Reminder", "bg-amber-400"],
                  ["16:30", "Feeding & sleep log", "Planned", "bg-rose-500"],
                ].map(([time, title, note, color]) => (
                  <div key={`${time}-${title}`} className="flex gap-3">
                    <span className={`mt-1.5 size-2.5 shrink-0 rounded-full ${color}`} />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-slate-400">{time}</p>
                      <p className="mt-1 truncate text-sm font-bold">{title}</p>
                      <p className="mt-1 text-xs text-slate-500">{note}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="secondary" className="mt-7 w-full" size="sm">
                View full calendar
              </Button>
            </article>
          </div>

          <div className="mt-5 grid gap-5 lg:grid-cols-3">
            <article className="rounded-3xl border bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-2xl bg-sky-50 text-sky-500">
                  <Stethoscope className="size-5" />
                </span>
                <div>
                  <p className="font-bold">Next consultation</p>
                  <p className="text-xs text-slate-500">Friday • 10:30 AM</p>
                </div>
              </div>
              <div className="mt-5 flex items-center gap-3 rounded-2xl bg-slate-50 p-4">
                <span className="grid size-12 place-items-center rounded-full bg-violet-100 font-bold text-violet-600">MR</span>
                <div>
                  <p className="text-sm font-bold">Dr. Meera Rao</p>
                  <p className="text-xs text-slate-500">IBCLC • 12 years</p>
                </div>
              </div>
            </article>
            <article className="rounded-3xl border bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-2xl bg-emerald-50 text-emerald-600">
                  <PackageCheck className="size-5" />
                </span>
                <div>
                  <p className="font-bold">Nearby milk availability</p>
                  <p className="text-xs text-slate-500">3 certified providers</p>
                </div>
              </div>
              <div className="mt-5">
                <div className="flex justify-between text-xs">
                  <span className="font-semibold">Amara Milk Bank</span>
                  <span className="text-emerald-600">Available</span>
                </div>
                <div className="mt-3 h-2 rounded-full bg-slate-100">
                  <div className="h-full w-4/5 rounded-full bg-emerald-500" />
                </div>
              </div>
            </article>
            <article className="rounded-3xl bg-gradient-to-br from-ink to-slate-800 p-6 text-white shadow-lg">
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-2xl bg-white/10 text-rose-300">
                  <Bot className="size-5" />
                </span>
                <div>
                  <p className="font-bold">Ask Maya AI</p>
                  <p className="text-xs text-slate-400">Guidance in your language</p>
                </div>
              </div>
              <p className="mt-5 text-sm leading-6 text-slate-300">
                “What are the early hunger cues I should watch for?”
              </p>
              <button className="mt-5 text-xs font-bold text-rose-300">Start a conversation →</button>
            </article>
          </div>
        </div>
      </div>
    </main>
  );
}
