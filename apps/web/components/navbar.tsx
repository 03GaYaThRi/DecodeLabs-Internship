"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { HeartHandshake, Languages, Menu, Moon, Sun, X } from "lucide-react";
import { Button } from "@/components/ui";

const links = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Find care", href: "#features" },
  { label: "For partners", href: "#stakeholders" },
  { label: "Resources", href: "#resources" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/50 bg-white/80 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/80">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8"
      >
        <Link href="/" className="flex items-center gap-3" aria-label="MotherMilk Connect home">
          <span className="grid size-11 place-items-center rounded-2xl bg-gradient-to-br from-rose-600 to-rose-400 text-white shadow-lg shadow-rose-200">
            <HeartHandshake className="size-6" />
          </span>
          <span>
            <span className="block text-lg font-extrabold leading-none text-ink dark:text-white">
              MotherMilk
            </span>
            <span className="text-xs font-semibold tracking-[0.2em] text-rose-600">
              CONNECT
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition hover:text-rose-600 dark:text-slate-300"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <Button variant="ghost" size="icon" aria-label="Change language">
            <Languages className="size-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setDark((value) => !value)}
            aria-label="Toggle dark mode"
          >
            {dark ? <Sun className="size-5" /> : <Moon className="size-5" />}
          </Button>
          <Button variant="secondary" asChild>
            <Link href="/dashboard">Sign in</Link>
          </Button>
          <Button asChild>
            <Link href="/find-milk-bank">Get support</Link>
          </Button>
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </Button>
      </nav>

      {open && (
        <div className="border-t bg-white px-5 py-5 shadow-xl dark:bg-slate-950 lg:hidden">
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 font-medium text-slate-700 hover:bg-rose-50"
              >
                {link.label}
              </Link>
            ))}
            <Button className="mt-3" asChild>
              <Link href="/find-milk-bank">Get support</Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
