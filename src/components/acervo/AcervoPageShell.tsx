import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import type { BreadcrumbItem } from "@/components/Breadcrumbs";
import { AcervoCrossLinks } from "./AcervoCrossLinks";
import { AcervoHero, type AcervoHeroProps } from "./AcervoHero";
import { AcervoIntro } from "./AcervoIntro";
import { CategoryBreakdown } from "./CategoryBreakdown";
import { StatGrid, type AcervoStat } from "./StatGrid";

interface BreakdownConfig {
  title: string;
  items: { label: string; count: number }[];
}

interface AcervoPageShellProps {
  hero: AcervoHeroProps;
  breadcrumbs: BreadcrumbItem[];
  currentPath: string;
  intro?: ReactNode;
  /** Intro já vem com card próprio (evita caixa dupla) */
  introBare?: boolean;
  stats: AcervoStat[];
  breakdown?: BreakdownConfig;
  breakdownSecondary?: BreakdownConfig;
  children: ReactNode;
  footer?: ReactNode;
  showCrossLinks?: boolean;
}

export function AcervoPageShell({
  hero,
  breadcrumbs,
  currentPath,
  intro,
  introBare = false,
  stats,
  breakdown,
  breakdownSecondary,
  children,
  footer,
  showCrossLinks = true,
}: AcervoPageShellProps) {
  const hasSidebar =
    stats.length > 0 ||
    (breakdown && breakdown.items.length > 0) ||
    (breakdownSecondary && breakdownSecondary.items.length > 0);

  return (
    <>
      <AcervoHero {...hero} />
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
        <Breadcrumbs items={breadcrumbs} />

        {intro &&
          (introBare ? (
            <div className="mt-6">{intro}</div>
          ) : (
            <AcervoIntro className="mt-6">{intro}</AcervoIntro>
          ))}

        <div
          className={
            hasSidebar
              ? "mt-8 lg:grid lg:grid-cols-12 lg:items-start lg:gap-10 xl:gap-12"
              : "mt-8"
          }
        >
          <div className="min-w-0 lg:col-span-8 xl:col-span-9">
            {hasSidebar && (
              <div className="mb-8 space-y-6 lg:hidden">
                {stats.length > 0 && !intro && <StatGrid stats={stats} compact />}
                {breakdown && breakdown.items.length > 0 && (
                  <CategoryBreakdown title={breakdown.title} items={breakdown.items} />
                )}
                {breakdownSecondary && breakdownSecondary.items.length > 0 && (
                  <CategoryBreakdown
                    title={breakdownSecondary.title}
                    items={breakdownSecondary.items}
                  />
                )}
              </div>
            )}

            {!hasSidebar && stats.length > 0 && (
              <StatGrid stats={stats} className="mb-8" />
            )}

            <section id="acervo" className="scroll-mt-28" aria-labelledby="acervo-heading">
              <h2 id="acervo-heading" className="sr-only">
                Consultar acervo
              </h2>
              {children}
            </section>

            {footer && <div className="mt-10">{footer}</div>}
          </div>

          {hasSidebar && (
            <aside className="hidden lg:col-span-4 lg:block xl:col-span-3">
              <div className="sticky top-24 space-y-6">
                {stats.length > 0 && <StatGrid stats={stats} compact />}
                {breakdown && breakdown.items.length > 0 && (
                  <CategoryBreakdown title={breakdown.title} items={breakdown.items} />
                )}
                {breakdownSecondary && breakdownSecondary.items.length > 0 && (
                  <CategoryBreakdown
                    title={breakdownSecondary.title}
                    items={breakdownSecondary.items}
                  />
                )}
              </div>
            </aside>
          )}
        </div>

        {showCrossLinks && <AcervoCrossLinks current={currentPath} className="mt-12" />}
      </div>
    </>
  );
}
