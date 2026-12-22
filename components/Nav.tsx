"use client";

import { profile } from "@/data/projects";
import { safeExternalUrl } from "@/lib/security";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

const links = [
  { href: "#protocolos", label: "Protocolos", accent: true },
  { href: "#ecossistema", label: "Ecossistema" },
  { href: "#cortalive", label: "CortaLive", hot: true },
  { href: "#lhn-v90", label: "LHN V90" },
  { href: "#projetos", label: "Projetos" },
  { href: "#numeros", label: "Números" },
  { href: "#contato", label: "Contato" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? "border-b border-white/10 bg-ink/88 backdrop-blur-xl"
          : "bg-gradient-to-b from-ink/85 to-transparent"
      }`}
    >
      <nav
        aria-label="Principal"
        className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4"
      >
        <a
          href="#"
          className="flex items-center gap-2 font-display text-lg font-extrabold tracking-tight text-white"
        >
          <span>
            MRS<span className="text-accent">.</span>
          </span>
          <span className="hidden rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-widest text-slate-400 lg:inline">
            AppSec &amp; Quant
          </span>
        </a>

        <ul className="hidden items-center gap-5 md:flex lg:gap-6">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`font-mono text-xs uppercase tracking-wider transition hover:text-accent ${
                  l.hot
                    ? "text-pink-300"
                    : l.accent
                      ? "text-amber-300"
                      : "text-slate-400"
                }`}
              >
                {l.label}
                {l.hot && (
                  <span
                    className="ml-1.5 inline-block h-1.5 w-1.5 -translate-y-1 rounded-full bg-pink-400"
                    aria-hidden
                  />
                )}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2.5">
          <a
            href={safeExternalUrl(profile.lhnNexusUrl)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full border border-teal-400/35 bg-teal-500/10 px-3.5 py-2 font-mono text-xs text-teal-200 transition hover:bg-teal-500/20 lg:inline-flex"
          >
            LHN Nexus
          </a>
          <a
            href={safeExternalUrl(profile.github)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full border border-accent/40 bg-accent/10 px-4 py-2 font-mono text-xs text-accent transition hover:bg-accent/20 sm:inline-flex"
          >
            GitHub
          </a>
          <button
            type="button"
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-lg border border-white/15 md:hidden"
            aria-expanded={open}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span
              className={`h-0.5 w-5 bg-white transition ${open ? "translate-y-2 rotate-45" : ""}`}
            />
            <span
              className={`h-0.5 w-5 bg-white transition ${open ? "opacity-0" : ""}`}
            />
            <span
              className={`h-0.5 w-5 bg-white transition ${open ? "-translate-y-2 -rotate-45" : ""}`}
            />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-white/10 bg-ink/95 md:hidden"
          >
            <ul className="flex flex-col gap-1 px-6 py-6">
              {links.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block py-3 font-display text-lg font-semibold text-white"
                  >
                    {l.label}
                  </a>
                </motion.li>
              ))}
              <li className="flex flex-wrap gap-3 pt-4">
                <a
                  href={safeExternalUrl(profile.github)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex rounded-full bg-accent px-5 py-2.5 font-mono text-xs font-semibold text-ink"
                >
                  GitHub
                </a>
                <a
                  href={safeExternalUrl(profile.lhnNexusUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex rounded-full border border-teal-400/40 bg-teal-500/10 px-5 py-2.5 font-mono text-xs font-semibold text-teal-200"
                >
                  LHN Nexus
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
