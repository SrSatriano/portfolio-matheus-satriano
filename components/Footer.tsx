import { formatDate, updated } from "@/data/catalog";
import { profile } from "@/data/projects";

export function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="font-mono text-xs text-slate-500">
          © {new Date().getFullYear()} {profile.name} · Zero Trust &amp; Local-First
        </p>
        <p className="text-center text-xs text-slate-500 sm:text-right">
          Atualizado em {formatDate(updated)} · Next.js ·{" "}
          <a
            href="https://github.com/SrSatriano/portfolio-matheus-satriano/blob/main/SECURITY.md"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 underline-offset-4 hover:text-accent hover:underline"
          >
            SECURITY.md
          </a>{" "}
          ·{" "}
          <a
            href="https://github.com/SrSatriano/portfolio-matheus-satriano/tree/main/memorias"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 underline-offset-4 hover:text-accent hover:underline"
          >
            memorias/
          </a>{" "}
          ·{" "}
          <a
            href="https://github.com/SrSatriano/portfolio-matheus-satriano"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 underline-offset-4 hover:text-accent hover:underline"
          >
            código-fonte
          </a>
        </p>
      </div>
    </footer>
  );
}
