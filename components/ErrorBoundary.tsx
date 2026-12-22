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
 * Impede que uma falha isolada de renderização derrube o restante da aplicação.
 */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    // Isolamento silencioso sem vazar stack trace ou dados internos na UI.
  }

  render() {
    if (this.state.hasError) {
      return (
        <section className="mx-auto my-10 max-w-4xl rounded-xl border border-amber-400/30 bg-ink-50/80 p-8 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-amber-300">
            Fallback seguro · {this.props.sectionName}
          </p>
          <p className="mt-3 text-sm text-slate-300">
            Esta seção encontrou um erro inesperado ao renderizar. O restante do portfólio segue operando normalmente.
          </p>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false })}
            className="mt-5 rounded-full border border-accent/40 bg-accent/10 px-4 py-2 font-mono text-xs text-accent transition hover:bg-accent/20"
          >
            Tentar renderizar novamente
          </button>
        </section>
      );
    }

    return this.props.children;
  }
}
