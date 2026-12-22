"use client";

import { useLab } from "@/components/LabContext";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useEffect, useRef } from "react";

/**
 * Rede de constelação interativa em Canvas leve (inspirada em portfólios quant/systems).
 * Responde suavemente ao cursor no Hero e se adapta automaticamente ao tema Dark/Light.
 */
export function ConstellationBg() {
  const { theme } = useLab();
  const reduced = usePrefersReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const nodes = Array.from({ length: 38 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00032,
      vy: (Math.random() - 0.5) * 0.00032,
      r: 1.4 + Math.random() * 1.3,
    }));

    const mouse = { x: -1, y: -1 };
    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = (e.clientX - rect.left) / (rect.width || 1);
      mouse.y = (e.clientY - rect.top) / (rect.height || 1);
    };
    const onLeave = () => {
      mouse.x = -1;
      mouse.y = -1;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseleave", onLeave);

    let rafId = 0;

    const draw = (animate: boolean) => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = canvas.clientWidth || 1200;
      const h = canvas.clientHeight || 720;
      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, w, h);

      const dotColor = theme === "dark" ? "16, 185, 129" : "5, 150, 105";
      const lineColor = theme === "dark" ? "56, 189, 248" : "2, 132, 199";

      for (const n of nodes) {
        if (animate) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > 1) n.vx *= -1;
          if (n.y < 0 || n.y > 1) n.vy *= -1;
        }
      }

      const maxDist = 155;
      for (let i = 0; i < nodes.length; i++) {
        const ax = nodes[i].x * w;
        const ay = nodes[i].y * h;

        for (let j = i + 1; j < nodes.length; j++) {
          const bx = nodes[j].x * w;
          const by = nodes[j].y * h;
          const d = Math.hypot(ax - bx, ay - by);
          if (d < maxDist) {
            ctx.strokeStyle = `rgba(${lineColor}, ${(1 - d / maxDist) * (theme === "dark" ? 0.16 : 0.14)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(ax, ay);
            ctx.lineTo(bx, by);
            ctx.stroke();
          }
        }

        if (mouse.x >= 0 && mouse.y >= 0) {
          const mx = mouse.x * w;
          const my = mouse.y * h;
          const dm = Math.hypot(ax - mx, ay - my);
          if (dm < 190) {
            ctx.strokeStyle = `rgba(${dotColor}, ${(1 - dm / 190) * 0.34})`;
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.moveTo(ax, ay);
            ctx.lineTo(mx, my);
            ctx.stroke();
          }
        }

        ctx.fillStyle = `rgba(${dotColor}, ${theme === "dark" ? 0.45 : 0.35})`;
        ctx.beginPath();
        ctx.arc(ax, ay, nodes[i].r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
      if (animate) rafId = window.requestAnimationFrame(() => draw(true));
    };

    if (reduced) {
      draw(false);
    } else {
      rafId = window.requestAnimationFrame(() => draw(true));
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
    };
  }, [theme, reduced]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-80"
      aria-hidden
    />
  );
}
