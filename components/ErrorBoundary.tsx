"use client";

import { Component, type ErrorInfo, type ReactNode } from "react";

type Props = {
  sectionName: string;
  children: ReactNode;
};

type State = {
  hasError: boolean;
};

/**
 * Error Boundary defensivo por seção (Protocolo P-02).
 * Isola qualquer falha de renderização sem vazar stack trace nem derrubar a página.
 */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Isolamento silencioso sem exposição de dados internos.
  }

  render() {
    if (this.state.hasError) {
      return (
        <section className="mx-auto my-10 max-w-4xl rounded-2xl border border-signal-amber/35 bg-obsidian-50 p-8 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.26em] text-amber-300">
            Fallback seguro · {this.props.sectionName}
          </p>
          <p className="mt-3 text-sm text-slate-300">
            Esta seção encontrou um erro inesperado ao renderizar. O restante do laboratório segue operacional.
          </p>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false })}
            className="mt-5 rounded-xl border border-signal-emerald/45 bg-signal-emerald/10 px-4 py-2 font-mono text-xs text-emerald-300 transition hover:bg-signal-emerald/20"
          >
            Tentar renderizar novamente
          </button>
        </section>
      );
    }

    return this.props.children;
  }
}
