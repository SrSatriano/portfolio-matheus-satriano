"use client";

import { CinematicField } from "@/components/cinematic/CinematicField";
import { MagneticLink } from "@/components/cinematic/MagneticLink";
import { Icon } from "@/components/Icon";
import { stats } from "@/data/catalog";
import { profile } from "@/data/projects";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { motion } from "framer-motion";

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 20, filter: "blur(5px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const readouts = [
  { label: "disciplina", value: "Anti-Vibe Coding", tone: "text-accent" },
  { label: "postura", value: "Zero Trust · OWASP", tone: "text-emerald-300" },
  { label: "qualidade", value: "TDD + Casos Hostis", tone: "text-amber-300" },
  { label: "arquivo", value: `${stats.total} repos públicos`, tone: "text-white" },
];

const dossier = [
  "Contratos formais, schemas e fronteiras de segurança definidos antes da primeira linha de lógica.",
  "Arquiteturas local-first de baixa latência (C++20, Rust, Python, TypeScript) com testes automatizados.",
  "Produtos reais em operação: LHN Nexus, BibleCinemaOS Studio Pro v1.11 e CortaLive Pro.",
];

export function Hero() {
  const reduced = usePrefersReducedMotion();
  const Container = reduced ? "div" : motion.div;
  const containerProps = reduced
    ? {}
    : { variants: stagger, initial: "hidden", animate: "visible" };
  const itemProps = reduced ? {} : { variants: item };

  return (
    <section className="relative flex min-h-screen flex-col justify-center overflow-hidden">
      <CinematicField variant="hero" />
      <div
        className="absolute inset-0 z-[1] bg-cover bg-center opacity-55 mix-blend-screen saturate-[0.9]"
        style={{ backgroundImage: "url('images/quant-workstation-hero.png')" }}
        aria-hidden
      />
      <div
        className="absolute inset-0 z-[2] bg-[linear-gradient(90deg,#05080f_0%,rgba(5,8,15,.93)_36%,rgba(5,8,15,.60)_68%,rgba(5,8,15,.88)_100%)]"
        aria-hidden
      />
      <div className="letterbox-top" aria-hidden />
      <div className="letterbox-bottom" aria-hidden />

      <Container
        className="hero-readable relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 pt-28 lg:pb-16"
        {...containerProps}
      >
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_450px] lg:items-center">
          <div>
            <motion.a
              href="#ecossistema"
              className="group mb-7 inline-flex items-center gap-3 rounded-full border border-amber-400/40 bg-amber-500/10 py-1.5 pl-1.5 pr-4 text-sm text-amber-100 backdrop-blur-md transition hover:border-amber-300/70 hover:bg-amber-500/20"
              {...itemProps}
            >
              <span className="rounded-full bg-gradient-to-r from-amber-400 to-orange-400 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-ink">
                Dez 2026
              </span>
              <span>
                <strong className="font-semibold text-white">BibleCinemaOS v1.11</strong> · LHN Nexus &amp; 7 Protocolos AppSec
              </span>
              <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-1" />
            </motion.a>

            <motion.div
              className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-[0.28em] text-accent"
              {...itemProps}
            >
              <span>SrSatriano // Sovereign Systems</span>
              <span className="h-px w-10 bg-accent/40" aria-hidden />
              <span>Quant · IA Local · AppSec</span>
            </motion.div>

            <motion.h1
              className="font-display text-5xl font-extrabold leading-[0.94] tracking-tight text-white sm:text-7xl lg:text-[5.2rem] text-shadow-cinema"
              {...itemProps}
            >
              {profile.name.split(" ").slice(0, 2).join(" ")}
              <br />
              <span className="hero-surname">
                {profile.name.split(" ").slice(2).join(" ")}
              </span>
            </motion.h1>

            <motion.p
              className="mt-7 max-w-2xl text-lg leading-relaxed text-slate-200 sm:text-xl text-shadow-cinema"
              {...itemProps}
            >
              Engenheiro de software focado em{" "}
              <strong className="font-semibold text-white">back-end, sistemas quantitativos, IA local e cibersegurança aplicada</strong>.
              Se o dado não precisa sair da máquina, o sistema nasce perto dele —
              com contrato formal, testes hostis e auditoria.
            </motion.p>

            <motion.div className="mt-9 flex flex-wrap gap-3.5" {...itemProps}>
              <MagneticLink
                href="#protocolos"
                className="glow-ring inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 font-display text-sm font-bold text-ink"
              >
                <Icon name="shield" className="h-4 w-4" />
                7 Protocolos AppSec
              </MagneticLink>
              <MagneticLink
                href="#projetos"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-ink/65 px-7 py-3.5 text-sm font-medium text-white backdrop-blur-md transition hover:border-accent/55"
              >
                Explorar {stats.total} projetos
              </MagneticLink>
              <MagneticLink
                href="#lhn-v90"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-ink/45 px-6 py-3.5 text-sm text-slate-200 backdrop-blur-md transition hover:border-white/35"
              >
                Dossiê LHN V90
              </MagneticLink>
            </motion.div>

            <motion.dl
              className="mt-12 grid grid-cols-2 gap-5 border-t border-white/15 pt-8 sm:grid-cols-4"
              {...itemProps}
            >
              {[
                { label: "repos públicos", value: String(stats.total) },
                { label: "protocolos", value: String(stats.protocolsCount) },
                { label: "com CI ativo", value: String(stats.withCi) },
                { label: "docs", value: "pt-BR" },
              ].map((stat) => (
                <div key={stat.label}>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.24em] text-slate-400">
                    {stat.label}
                  </dt>
                  <dd className="mt-2 font-display text-4xl font-extrabold tabular-nums text-white">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </div>

          <motion.aside
            className="dossier-panel hidden overflow-hidden lg:block"
            aria-label="Console de governança e engenharia"
            {...itemProps}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-accent/35 bg-accent/10 text-accent">
                  <Icon name="terminal" className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-accent">
                    Governance Console
                  </p>
                  <p className="mt-0.5 text-xs text-slate-400">
                    invariantes do ecossistema
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-mint/30 bg-mint/10 px-3 py-1 font-mono text-[10px] font-semibold text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-mint" />
                verified
              </span>
            </div>

            <div className="p-5">
              <div className="grid grid-cols-2 gap-3">
                {readouts.map((row) => (
                  <div
                    key={row.label}
                    className="rounded-lg border border-white/10 bg-white/[0.03] p-3"
                  >
                    <p className="font-mono text-[10px] uppercase tracking-widest text-slate-500">
                      {row.label}
                    </p>
                    <p className={`mt-1.5 text-sm font-semibold ${row.tone}`}>
                      {row.value}
                    </p>
                  </div>
                ))}
              </div>

              <ol className="mt-5 space-y-3 rounded-xl border border-accent/20 bg-ink/80 p-4">
                {dossier.map((entry, index) => (
                  <li
                    key={entry}
                    className="grid grid-cols-[28px_1fr] gap-2.5 text-sm leading-relaxed text-slate-300"
                  >
                    <span className="font-mono text-[11px] font-semibold text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{entry}</span>
                  </li>
                ))}
              </ol>

              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                <span>Contratos · TDD · Auditoria</span>
                <span className="text-amber-300">7 domínios</span>
              </div>
            </div>
          </motion.aside>
        </div>
      </Container>
    </section>
  );
}
