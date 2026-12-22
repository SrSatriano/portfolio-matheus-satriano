"use client";

const ITEMS = [
  "C++20",
  "AVX-512 SIMD",
  "Rust",
  "Python",
  "FastAPI",
  "TypeScript",
  "Next.js",
  "eBPF (C)",
  "SQLite FTS5 / WAL",
  "PostgreSQL",
  "Ollama · RAG RRF",
  "Windows DPAPI",
  "OWASP Zero Trust",
  "Double-Entry ACID",
  "QEMU / KVM",
  "Zstd",
  "GitHub Actions CI",
  "Luau --!strict",
];

export function TechMarquee() {
  return (
    <div
      className="marquee-wrap relative overflow-hidden border-y border-white/10 bg-obsidian-50/70 py-3.5"
      aria-label="Stack técnica principal"
    >
      <div className="marquee-track flex items-center gap-8">
        {[...ITEMS, ...ITEMS].map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="inline-flex shrink-0 items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-slate-400"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-signal-emerald/75" aria-hidden />
            <span>{item}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
