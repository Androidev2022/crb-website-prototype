"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Search } from "lucide-react";

const nav = [
  { href: "/strategy-2030", label: "Strategy 2030" },
  { href: "/themes/circular-economy", label: "Our Work", match: "/themes" },
  { href: "/impact-explorer", label: "Impact Explorer" },
  { href: "/value-chains", label: "Value Chains" },
  { href: "/knowledge-hub", label: "Knowledge Hub" },
  { href: "/about", label: "About" },
];

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5 group" aria-label="CRB home">
      <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden>
        <circle cx="17" cy="17" r="16" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M17 1 A16 16 0 0 1 30.9 25" fill="none" stroke="#B7791F" strokeWidth="4" />
        <path d="M30.9 25 A16 16 0 0 1 3.1 25" fill="none" stroke="#B4533A" strokeWidth="4" />
        <path d="M3.1 25 A16 16 0 0 1 17 1" fill="none" stroke="#2F7A58" strokeWidth="4" />
        <circle cx="17" cy="17" r="5" fill="currentColor" />
      </svg>
      <span className="font-display text-xl font-semibold tracking-tight">CRB</span>
    </Link>
  );
}

export function SiteHeader() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const isActive = (href: string, match?: string) => path.startsWith(match ?? href);

  return (
    <header className="sticky top-0 z-40 bg-paper/90 backdrop-blur border-b border-line">
      <div className="mx-auto max-w-7xl px-5 h-16 flex items-center justify-between gap-6">
        <Logo />
        <nav className="hidden lg:flex items-center gap-1 text-[0.92rem]">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`px-3 py-2 rounded-full transition-colors ${
                isActive(n.href, n.match) ? "bg-ink text-paper" : "hover:bg-paper-2"
              }`}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden lg:flex items-center gap-2">
          <Link href="/knowledge-hub" aria-label="Search" className="p-2 rounded-full hover:bg-paper-2">
            <Search size={18} />
          </Link>
          <Link href="/about#contact" className="px-4 py-2 rounded-full bg-forest text-paper text-sm font-medium hover:bg-ink">
            Partner with us
          </Link>
        </div>
        <button className="lg:hidden p-2" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="lg:hidden border-t border-line px-5 py-3 flex flex-col">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="py-2.5 border-b border-line/60 last:border-0">
              {n.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
