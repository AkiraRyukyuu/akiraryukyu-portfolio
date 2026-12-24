"use client";
import { useEffect, useState } from "react";
import { TELEGRAM_URL, X_URL } from "@/lib/data";
import { TelegramIcon, XIcon } from "./Icons";

const links = [
  ["Work", "#work"],
  ["Builds", "#builds"],
  ["Content", "#content"],
  ["Services", "#services"],
  ["Contact", "#contact"],
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 12);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "py-2" : "py-4"}`}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <nav className={`flex items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 ${scrolled || open ? "glass shadow-[0_10px_40px_-20px_rgba(0,0,0,.8)]" : ""}`}>
          <a href="#top" className="flex items-center gap-2.5">
            <img src="/astro.webp" alt="" className="h-9 w-auto" />
            <span className="display text-lg font-semibold tracking-tight">Ryukyuu</span>
            <span className="mono hidden text-xs text-white/40 sm:inline">@AkiraRyukyu</span>
          </a>
          <div className="hidden items-center gap-1 md:flex">
            {links.map(([l, h]) => (
              <a key={h} href={h} className="rounded-lg px-3 py-1.5 text-sm text-white/65 transition hover:bg-white/5 hover:text-white">
                {l}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <a
              href={X_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-3.5 py-2 text-sm font-semibold text-black transition hover:bg-white/90"
            >
              <XIcon className="h-3.5 w-3.5" />
              <span>Follow</span>
            </a>
            <button
              aria-label="Menu"
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 text-white/80 md:hidden"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
              </svg>
            </button>
          </div>
        </nav>
        {open && (
          <div className="glass mt-2 grid gap-1 rounded-2xl p-2 md:hidden">
            {links.map(([l, h]) => (
              <a key={h} href={h} onClick={() => setOpen(false)} className="rounded-xl px-4 py-3 text-sm text-white/80 hover:bg-white/5">
                {l}
              </a>
            ))}
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-1 flex items-center gap-2 rounded-xl border-t border-white/[0.06] px-4 py-3 text-sm text-white/80 hover:bg-white/5"
            >
              <TelegramIcon className="h-4 w-4" /> Message on Telegram
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
