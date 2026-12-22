"use client";

import { Icon } from "@/components/Icon";
import { useLab } from "@/components/LabContext";
import { SpotlightCard } from "@/components/SpotlightCard";
import { readings, stats } from "@/data/catalog";
import { profile } from "@/data/projects";
import { safeExternalUrl } from "@/lib/security";
import { useState } from "react";

const CHANNELS = [
  { label: "GitHub", href: profile.github, desc: "github.com/SrSatriano" },
  { label: "LinkedIn", href: profile.linkedin, desc: "linkedin.com/in/matheus-rodrigues-satriano" },
  { label: "Google Developers", href: profile.gdev, desc: "g.dev/satriano" },
];

export function TechContact() {
  const { lang } = useLab();
  const pt = lang === "pt";
  const [copied, setCopied] = useState(false);

  const specRows = [
    {
      k: pt ? "Formação" : "Background",
      v: pt ? "Ciência da Computação" : "Computer Science",
    },
    {
      k: pt ? "Foco Técnico" : "Core Focus",
      v: "Systems · Low-Latency (C++20/Rust) · Local AI · AppSec",
    },
    {
      k: pt ? "Paradigma" : "Paradigm",
      v: "Local-First · Zero Trust · Contract-First & Hostile TDD",
    },
    {
      k: pt ? "Portfólio Aberto" : "Open-Source",
      v: pt
        ? `${stats.total} módulos MIT (${stats.withCi} com CI no GitHub Actions)`
        : `${stats.total} MIT modules (${stats.withCi} with GitHub Actions CI)`,
    },
    {
      k: pt ? "Sistemas Privados" : "Private Systems",
      v: pt
        ? `${stats.caseStudiesCount} escopos arquiteturais públicos (código-fonte protegido)`
        : `${stats.caseStudiesCount} public architecture scopes (source code protected)`,
    },
    {
      k: pt ? "Governança" : "Governance",
      v: pt
        ? "7 protocolos OWASP/ACID/MASVS/DPAPI + documentação viva em memorias/"
        : "7 OWASP/ACID/MASVS/DPAPI protocols + living docs in memorias/",
    },
  ];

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
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-signal-emerald">
              {pt
                ? "05 // Ficha Técnica, Leituras & Contato"
                : "05 // Spec Sheet, Reading List & Contact"}
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.03em] text-white sm:text-5xl">
              {pt
                ? "Referências, fundamentos e contato direto."
                : "Foundations, core references & direct contact."}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-slate-400 sm:text-base">
            {pt
              ? "Resumo objetivo de perfil técnico, referências de engenharia que guiam as decisões arquiteturais e canais diretos."
              : "Concise engineering spec sheet, core technical references guiding design trade-offs, and direct communication channels."}
          </p>
        </div>

        {/* Linha superior: Ficha Técnica + Leituras Core */}
        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          <SpotlightCard className="p-6 lg:col-span-6">
            <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3.5">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-signal-emerald">
                {pt ? "Ficha Técnica" : "Engineering Spec Sheet"}
              </span>
              <span className="font-mono text-[10px] text-slate-500">@SrSatriano</span>
            </div>
            <dl className="mt-4 divide-y divide-white/10">
              {specRows.map((row) => (
                <div
                  key={row.k}
                  className="grid gap-1 py-3 sm:grid-cols-[150px_minmax(0,1fr)] sm:items-baseline sm:gap-4"
                >
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                    {row.k}
                  </dt>
                  <dd className="text-sm font-medium text-slate-200">{row.v}</dd>
                </div>
              ))}
            </dl>
          </SpotlightCard>

          <SpotlightCard className="p-6 lg:col-span-6" spotColor="rgba(56, 189, 248, 0.12)">
            <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3.5">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-signal-ice">
                {pt ? "Leituras & Referências Core" : "Core Technical Reading"}
              </span>
              <span className="font-mono text-[10px] text-slate-500">
                {readings.length} {pt ? "obras" : "refs"}
              </span>
            </div>
            <ul className="mt-4 divide-y divide-white/10">
              {readings.map((book) => (
                <li key={book.title} className="py-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-display text-sm font-bold text-white">{book.title}</p>
                    <span className="rounded border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-slate-400">
                      {book.tag}
                    </span>
                  </div>
                  <p className="mt-0.5 font-mono text-[11px] text-slate-500">{book.author}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    {pt ? book.note : book.noteEn}
                  </p>
                </li>
              ))}
            </ul>
          </SpotlightCard>
        </div>

        {/* Painel de Contato Direto */}
        <SpotlightCard className="mt-5 p-7 sm:p-10">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_400px] lg:items-center">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.28em] text-signal-emerald">
                {pt ? "Canal Direto" : "Direct Channel"}
              </p>
              <h3 className="mt-3 font-display text-2xl font-extrabold tracking-[-0.03em] text-white sm:text-4xl">
                {pt
                  ? "Engenharia séria começa em uma conversa direta."
                  : "Serious engineering starts with a direct conversation."}
              </h3>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                {pt
                  ? "Aberto a oportunidades e discussões técnicas sobre back-end, sistemas de baixa latência, cibersegurança aplicada, IA local e arquitetura de software."
                  : "Open to opportunities and technical discussions on backend systems, low-latency engineering, applied AppSec, local AI, and software architecture."}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-signal-emerald px-5 py-3 font-display text-sm font-bold text-obsidian shadow-[0_0_28px_-8px_rgba(16,185,129,0.6)] transition hover:bg-emerald-400"
                >
                  {pt ? "Enviar e-mail" : "Send email"}
                  <Icon name="arrow" className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-obsidian px-4 py-3 font-mono text-xs text-slate-200 transition hover:border-signal-emerald/60 hover:text-white"
                >
                  <span>
                    {copied
                      ? pt
                        ? "E-mail copiado ✓"
                        : "Email copied ✓"
                      : profile.email}
                  </span>
                </button>
              </div>
            </div>

            <div className="space-y-2.5">
              {CHANNELS.map((ch, idx) => (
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
