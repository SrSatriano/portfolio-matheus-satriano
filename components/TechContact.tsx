"use client";

import { Icon } from "@/components/Icon";
import { SpotlightCard } from "@/components/SpotlightCard";
import { profile } from "@/data/projects";
import { safeExternalUrl } from "@/lib/security";
import { useState } from "react";

const channels = [
  { label: "GitHub", href: profile.github, desc: "github.com/SrSatriano" },
  { label: "LinkedIn", href: profile.linkedin, desc: "linkedin.com/in/matheus-rodrigues-satriano" },
  { label: "Google Developers", href: profile.gdev, desc: "g.dev/satriano" },
];

export function TechContact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contato" className="relative scroll-mt-20 py-24">
      <div className="hairline-divider mx-auto mb-24 h-px max-w-7xl" aria-hidden />

      <div className="mx-auto max-w-7xl px-6">
        <SpotlightCard className="p-7 sm:p-10">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_400px] lg:items-center">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.28em] text-signal-emerald">
                04 // Contato Técnico
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl">
                Engenharia séria começa em uma conversa direta.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                Aberto a oportunidades e discussões técnicas sobre back-end,
                sistemas de baixa latência, cibersegurança aplicada, IA local e
                arquitetura de software.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-display text-sm font-bold text-obsidian transition hover:bg-emerald-300"
                >
                  Enviar e-mail
                  <Icon name="arrow" className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-obsidian px-4 py-3 font-mono text-xs text-slate-200 transition hover:border-signal-emerald/60 hover:text-white"
                >
                  <span>{copied ? "E-mail copiado ✓" : profile.email}</span>
                </button>
              </div>
            </div>

            <div className="space-y-2.5">
              {channels.map((ch, idx) => (
                <a
                  key={ch.label}
                  href={safeExternalUrl(ch.href)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-obsidian/85 p-4 transition hover:border-signal-emerald/55 hover:bg-obsidian-100"
                >
                  <div>
                    <p className="font-display text-base font-bold text-white transition group-hover:text-emerald-300">
                      {ch.label}
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-slate-500">{ch.desc}</p>
                  </div>
                  <span className="font-mono text-xs text-slate-600 transition group-hover:text-emerald-300">
                    0{idx + 1} ↗
                  </span>
                </a>
              ))}
            </div>
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}
