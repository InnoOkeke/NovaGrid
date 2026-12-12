import React from "react";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  theme?: "light" | "dark";
  align?: "left" | "center";
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  theme = "light",
  align = "left",
}: SectionHeaderProps) {
  const isDark = theme === "dark";
  const alignCls = align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`max-w-3xl space-y-3 ${alignCls}`}>
      <p
        className={`text-xs font-bold uppercase tracking-[0.14em] ${
          isDark ? "text-gold" : "text-gold-ink"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`font-display text-3xl sm:text-4xl font-bold tracking-tight leading-[1.15] ${
          isDark ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </h2>
      {subtitle ? (
        <p
          className={`text-base sm:text-lg leading-relaxed ${
            isDark ? "text-slate-300" : "text-ink-muted"
          }`}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
