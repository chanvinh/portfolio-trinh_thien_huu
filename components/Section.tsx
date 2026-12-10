import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function Section({
  id,
  index,
  label,
  title,
  children,
  className = "",
}: {
  id: string;
  index: string;
  label: string;
  title: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`print-page border-t border-line px-6 py-24 md:px-12 md:py-32 ${className}`}>
      <Reveal>
        <div className="mb-10 flex items-center justify-between text-xs font-medium uppercase tracking-[0.2em] text-muted md:mb-14">
          <span>({index}) — {label}</span>
          <span aria-hidden className="hidden sm:inline">Trinh Thien Huu · Portfolio 2026</span>
        </div>
        <h2 id={`${id}-title`} className="max-w-5xl text-5xl font-semibold leading-[0.95] tracking-tight md:text-7xl">
          {title}
        </h2>
      </Reveal>
      <div className="mt-14 md:mt-20">{children}</div>
    </section>
  );
}
