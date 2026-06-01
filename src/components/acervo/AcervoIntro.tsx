import type { ReactNode } from "react";

interface AcervoIntroProps {
  children: ReactNode;
  className?: string;
}

export function AcervoIntro({ children, className = "" }: AcervoIntroProps) {
  return (
    <div
      className={`rounded-xl border border-[var(--color-border)] border-l-2 border-l-[var(--color-accent)]/50 bg-[var(--color-surface-alt)]/50 p-5 sm:p-6 ${className}`}
    >
      <div className="prose-content max-w-none text-[var(--color-muted)] [&_p]:mb-0 [&_p:last-child]:mb-0 [&_strong]:text-[var(--color-foreground)] [&_ul]:m-0 [&_ul]:list-none [&_ul]:p-0">
        {children}
      </div>
    </div>
  );
}
