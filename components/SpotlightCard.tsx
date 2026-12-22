"use client";

import type { CSSProperties, MouseEvent, ReactNode } from "react";

type SpotlightCardProps = {
  children: ReactNode;
  className?: string;
  spotColor?: string;
  as?: "div" | "article" | "section";
};

export function SpotlightCard({
  children,
  className = "",
  spotColor = "rgba(16, 185, 129, 0.12)",
  as: Tag = "div",
}: SpotlightCardProps) {
  const handleMove = (e: MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <Tag
      onMouseMove={handleMove}
      style={{ "--spot-color": spotColor } as CSSProperties}
      className={`spotlight-card rounded-2xl ${className}`}
    >
      {children}
    </Tag>
  );
}
