"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowLeft,
  Building2,
  CheckCircle2,
  Clock3,
  Filter,
  HeartHandshake,
  List,
  LocateFixed,
  Map,
  MapPin,
  Navigation,
  Phone,
  Search,
  ShieldCheck,
  Star,
} from "lucide-react";
import { Badge, Button } from "@/components/ui";
import { cn } from "@/lib/utils";

const banks = [
  { name: "Amara Human Milk Bank", hospital: "Apollo Women’s Hospital", location: "Jubilee Hills", distance: 2.4, rating: 4.9, open: true, emergency: true, availability: "Good" },
  { name: "Sanjeevani Milk Bank", hospital: "Rainbow Children’s Hospital", location: "Banjara Hills", distance: 4.8, rating: 4.8, open: true, emergency: false, availability: "Limited" },
  { name: "Maatru Dhara Bank", hospital: "Fernandez Hospital", location: "Hyderguda", distance: 6.1, rating: 4.7, open: false, emergency: true, availability: "Good" },
  { name: "Little Hearts Milk Bank", hospital: "KIMS Cuddles", location: "Kondapur", distance: 9.3, rating: 4.6, open: true, emergency: false, availability: "Moderate" },
];

export default function FindMilkBankPage() {
  const mapsKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  const [query, setQuery] = useState("");
  const [openOnly, setOpenOnly] = useState(false);
  const [emergencyOnly, setEmergencyOnly] = useState(false);
  const [mobileMap, setMobileMap] = useState(false);

  const results = useMemo(
    () =>
      banks.filter(
        (bank) =>
          (!query ||
            `${bank.name} ${bank.hospital} ${bank.location}`
              .toLowerCase()
              .includes(query.toLowerCase())) &&
          (!openOnly || bank.open) &&
          (!emergencyOnly || bank.emergency),
      ),
    [query, openOnly, emergencyOnly],
  );

  return (
    <main className="min-h-screen bg-slate-50 text-ink">
      <header className="flex h-20 items-center gap-4 border-b bg-white px-5 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-2xl bg-rose-600 text-white">
            <HeartHandshake className="size-5" />
          </span>
          <span className="hidden font-extrabold sm:inline">MotherMilk Connect</span>
        </Link>
        <div className="ml-auto flex items-center gap-2">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/"><ArrowLeft className="size-4" /> Home</Link>
          </Button>
          <Button size="sm" asChild>
            <Link href="/dashboard">My dashboard</Link>
          </Button>
        </div>
      </header>

      <div className="border-b bg-white px-5 py-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Badge className="mb-3">Verified care network</Badge>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Find a certified human milk bank</h1>
          <p className="mt-2 text-sm text-slate-500">Live discovery experience. Provider availability must be confirmed before clinical use.</p>
          <div className="mt-6 flex flex-col gap-3 lg:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 size-5 -translate-y-1/2 text-slate-400" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search city, district, PIN code, or hospital"
                className="h-14 w-full rounded-2xl border bg-slate-50 pl-12 pr-4 text-sm outline-none ring-rose-200 focus:bg-white focus:ring-2"
              />
            </div>
            <Button variant="secondary" className="h-14 rounded-2xl">
              <LocateFixed className="size-5" /> Use my location
            </Button>
            <Button className="h-14 rounded-2xl px-8">Search</Button>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="mr-1 flex items-center gap-1 text-xs font-semibold text-slate-500"><Filter className="size-3.5" /> Filters</span>
            <button onClick={() => setOpenOnly((value) => !value)} className={cn("rounded-full border px-4 py-2 text-xs font-semibold", openOnly && "border-rose-600 bg-rose-50 text-rose-700")}>Open now</button>
            <button onClick={() => setEmergencyOnly((value) => !value)} className={cn("rounded-full border px-4 py-2 text-xs font-semibold", emergencyOnly && "border-rose-600 bg-rose-50 text-rose-700")}>Emergency</button>
            <button className="rounded-full border px-4 py-2 text-xs font-semibold">24×7</button>
            <button className="rounded-full border px-4 py-2 text-xs font-semibold">Within 10 km</button>
            <button className="rounded-full border px-4 py-2 text-xs font-semibold">Milk available</button>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1600px] lg:grid-cols-[minmax(480px,.9fr)_1.1fr]">
        <section className={cn("h-[calc(100vh-294px)] overflow-y-auto p-5 lg:block lg:p-8", mobileMap && "hidden")}>
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="font-bold">{results.length} milk banks found</p>
              <p className="mt-1 text-xs text-slate-500">Sorted by distance and availability</p>
            </div>
            <button className="rounded-full border bg-white px-3 py-2 text-xs font-semibold">Sort: Nearest</button>
          </div>
          <div className="space-y-4">
            {results.map((bank, index) => (
              <article key={bank.name} className={cn("rounded-3xl border bg-white p-5 shadow-sm transition hover:border-rose-200 hover:shadow-card", index === 0 && "border-rose-200 ring-2 ring-rose-50")}>
                <div className="flex gap-4">
                  <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-rose-50 text-rose-600">
                    <Building2 className="size-7" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <h2 className="font-bold">{bank.name}</h2>
                          <ShieldCheck className="size-4 shrink-0 text-emerald-500" />
                        </div>
                        <p className="mt-1 text-xs text-slate-500">{bank.hospital}</p>
                      </div>
                      <span className="flex items-center gap-1 text-xs font-bold text-amber-500">
                        <Star className="size-3.5 fill-current" /> {bank.rating}
                      </span>
                    </div>
                    <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-500">
                      <span className="flex items-center gap-1.5"><MapPin className="size-3.5" /> {bank.location} • {bank.distance} km</span>
                      <span className={cn("flex items-center gap-1.5 font-semibold", bank.open ? "text-emerald-600" : "text-slate-400")}><Clock3 className="size-3.5" /> {bank.open ? "Open now" : "Closed"}</span>
                      <span className="flex items-center gap-1.5 text-emerald-600"><CheckCircle2 className="size-3.5" /> {bank.availability} availability</span>
                    </div>
                    <div className="mt-5 flex flex-wrap gap-2">
                      <Button size="sm"><Navigation className="size-3.5" /> Directions</Button>
                      <Button size="sm" variant="secondary"><Phone className="size-3.5" /> Call</Button>
                      <Button size="sm" variant="ghost">View details</Button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={cn("relative hidden min-h-[600px] overflow-hidden bg-[#e8f3ec] lg:block", mobileMap && "block h-[calc(100vh-294px)] min-h-0")}>
          {mapsKey ? (
            <iframe
              title="Google Map showing nearby human milk banks"
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src={`https://www.google.com/maps/embed/v1/search?key=${mapsKey}&q=${encodeURIComponent("human milk banks near Hyderabad")}`}
            />
          ) : (
            <>
              <div className="absolute inset-0 opacity-60 [background-image:linear-gradient(35deg,transparent_45%,#fff_45%,#fff_51%,transparent_51%),linear-gradient(-35deg,transparent_45%,#d1e3d7_45%,#d1e3d7_51%,transparent_51%)] [background-size:150px_110px]" />
              <div className="absolute left-[20%] top-0 h-full w-4 -rotate-12 bg-white/90" />
              <div className="absolute left-0 top-[48%] h-4 w-full rotate-6 bg-white/90" />
              {banks.map((bank, index) => {
                const positions = [["22%", "22%"], ["66%", "18%"], ["47%", "52%"], ["74%", "70%"]];
                return (
                  <button key={bank.name} className="absolute" style={{ left: positions[index][0], top: positions[index][1] }} aria-label={bank.name}>
                    <span className={cn("grid size-12 place-items-center rounded-full border-4 border-white text-white shadow-xl", index === 0 ? "bg-rose-600" : "bg-sky-400")}>
                      <MapPin className="size-5 fill-current" />
                    </span>
                    {index === 0 && (
                      <span className="absolute left-1/2 top-14 w-44 -translate-x-1/2 rounded-xl bg-white px-3 py-2 text-left text-xs font-bold shadow-xl">
                        {bank.name}
                        <span className="mt-1 block font-normal text-slate-500">{bank.distance} km • Available</span>
                      </span>
                    )}
                  </button>
                );
              })}
              <div className="absolute right-5 top-5 flex flex-col gap-2">
                <button className="grid size-11 place-items-center rounded-xl bg-white shadow-lg" aria-label="Locate me"><LocateFixed className="size-5" /></button>
                <button className="grid size-11 place-items-center rounded-xl bg-white text-xl font-bold shadow-lg" aria-label="Zoom in">+</button>
                <button className="grid size-11 place-items-center rounded-xl bg-white text-xl font-bold shadow-lg" aria-label="Zoom out">−</button>
              </div>
            </>
          )}
        </section>
      </div>

      <button
        onClick={() => setMobileMap((value) => !value)}
        className="fixed bottom-6 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 rounded-full bg-ink px-5 py-3 text-sm font-bold text-white shadow-xl lg:hidden"
      >
        {mobileMap ? <List className="size-4" /> : <Map className="size-4" />}
        {mobileMap ? "Show list" : "Show map"}
      </button>
    </main>
  );
}
