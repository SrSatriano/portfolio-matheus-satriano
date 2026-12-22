"use client";

import { useLab } from "@/components/LabContext";
import { formatDate, updated } from "@/data/catalog";
import { profile } from "@/data/projects";

export function Footer() {
  const { lang } = useLab();
  const pt = lang === "pt";

  return (
    <footer className="border-t border-white/10 px-6 py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 font-mono text-xs text-slate-500 sm:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.name} · Precision Cyber-Quant Lab
        </p>
        <p className="flex flex-wrap items-center justify-center gap-3">
          <span>
            {pt ? "Atualizado em" : "Updated"} {formatDate(updated)}
          </span>
          <span aria-hidden>·</span>
          <a
            href={`${profile.portfolioRepo}/blob/main/SECURITY.md`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 transition hover:text-emerald-300"
          >
            SECURITY.md
          </a>
          <span aria-hidden>·</span>
          <a
            href={`${profile.portfolioRepo}/tree/main/memorias`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 transition hover:text-emerald-300"
          >
            memorias/
          </a>
          <span aria-hidden>·</span>
          <a
            href={profile.portfolioRepo}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 transition hover:text-emerald-300"
          >
            {pt ? "código-fonte" : "source"}
          </a>
        </p>
      </div>
    </footer>
  );
}
