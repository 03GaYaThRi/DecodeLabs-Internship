"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { HeartHandshake, Languages, Menu, Moon, Sun, X } from "lucide-react";
import { Button } from "@/components/ui";

const desktopLinks = [
  { label: "About", href: "/about" },
  { label: "How it works", href: "/how-it-works" },
  { label: "Find care", href: "/find-care" },
  { label: "For partners", href: "/for-partners" },
  { label: "Resources", href: "/resources" },
];

const mobileLinks = [
  { label: "Home", href: "/" },
  ...desktopLinks,
  { label: "Milk banks", href: "/milk-banks" },
  { label: "Lactation consultants", href: "/consultants" },
  { label: "Become a donor", href: "/donor" },
  { label: "AI breastfeeding assistant", href: "/ai-assistant" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const storedTheme = window.localStorage.getItem("mothermilk-theme");
    setDark(
      storedTheme === "dark" ||
        (!storedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches),
    );
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    window.localStorage.setItem("mothermilk-theme", dark ? "dark" : "light");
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

        <div className="hidden items-center gap-5 xl:flex">
          {desktopLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition hover:text-rose-600 dark:text-slate-300 ${
                pathname === link.href ? "text-rose-600" : "text-slate-600"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-2 xl:flex">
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
            <Link href="/login">Sign in</Link>
          </Button>
          <Button asChild>
            <Link href="/register">Get started</Link>
          </Button>
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="xl:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </Button>
      </nav>

      {open && (
        <div className="max-h-[calc(100vh-5rem)] overflow-y-auto border-t bg-white px-5 py-5 shadow-xl dark:border-slate-800 dark:bg-slate-950 xl:hidden">
          <div className="flex flex-col gap-1">
            {mobileLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`rounded-xl px-4 py-3 font-medium hover:bg-rose-50 dark:text-slate-200 dark:hover:bg-slate-900 ${
                  pathname === link.href ? "bg-rose-50 text-rose-700 dark:bg-slate-900" : "text-slate-700"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-3 grid grid-cols-2 gap-2">
              <Button variant="secondary" asChild>
                <Link href="/login">Sign in</Link>
              </Button>
              <Button asChild>
                <Link href="/register">Register</Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
