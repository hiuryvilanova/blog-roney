"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { HeroSlideTypeContent } from "@/components/hero/HeroSlideTypeContent";
import { getCandidateHeroObjectPosition } from "@/lib/candidate-photos";
import {
  getHeroSlideBlendMid,
  getHeroSlideDisplayDuration,
  getHeroSlideGradient,
  type HeroSlide,
} from "@/lib/hero-slides";

const HERO_HEIGHT =
  "h-[min(480px,calc(100svh-7.5rem))] min-h-[340px] sm:min-h-[380px] lg:min-h-[420px]";

interface HeroCarouselProps {
  slides: HeroSlide[];
}

function isCandidateImage(url: string) {
  return url.startsWith("/candidate/");
}

export function HeroCarousel({ slides }: HeroCarouselProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = slides.length;

  const goTo = useCallback(
    (next: number) => {
      if (count === 0) return;
      setIndex(((next % count) + count) % count);
    },
    [count]
  );

  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);

  useEffect(() => {
    if (count <= 1 || paused) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const slide = slides[index];
    if (!slide) return;

    const duration = getHeroSlideDisplayDuration(slide, reduceMotion);
    const id = window.setTimeout(() => {
      setIndex((i) => (i + 1) % count);
    }, duration);

    return () => window.clearTimeout(id);
  }, [count, paused, index, slides]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  if (count === 0) return null;

  return (
    <section
      className="relative overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-surface-alt)]"
      aria-roledescription="carrossel"
      aria-label="Destaques"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false);
      }}
    >
      <div className={`relative ${HERO_HEIGHT}`}>
        {slides.map((item, i) => {
          const hasImage = Boolean(item.imageUrl);
          const blend = getHeroSlideBlendMid(item.variant);
          const candidateImg = item.imageUrl ? isCandidateImage(item.imageUrl) : false;
          const candidateFocus = item.imageUrl
            ? getCandidateHeroObjectPosition(item.imageUrl)
            : undefined;

          return (
            <article
              key={item.id}
              className={`hero-carousel-slide absolute inset-0 transition-opacity duration-700 ease-in-out ${
                i === index ? "z-10 opacity-100" : "z-0 pointer-events-none opacity-0"
              }`}
              aria-hidden={i !== index}
            >
              <div className={`flex h-full ${hasImage ? "flex-col md:flex-row" : ""}`}>
                {/* Texto */}
                <div
                  className={`relative flex min-h-0 flex-1 flex-col bg-gradient-to-br ${getHeroSlideGradient(item.variant)} ${
                    hasImage ? "md:min-w-0 md:flex-[1_1_56%] lg:flex-[1_1_58%]" : ""
                  }`}
                >
                  {/* Preenchimento visual — reduz sensação de área vazia */}
                  <div
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_70%_at_0%_50%,rgba(255,255,255,0.08),transparent_55%)]"
                    aria-hidden="true"
                  />
                  <div
                    className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/15 to-transparent md:h-16"
                    aria-hidden="true"
                  />

                  <div className="relative flex min-h-0 flex-1 flex-col justify-between px-5 py-7 sm:px-8 sm:py-9 lg:px-10 lg:py-10 xl:px-14">
                    <div className="min-w-0 max-w-[34rem] lg:max-w-[38rem]">
                      <HeroSlideTypeContent slide={item} active={i === index} />
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-4 sm:mt-8 lg:mt-10">
                      {item.href && item.ctaLabel && (
                        <Link
                          href={item.href}
                          className="inline-flex min-h-11 shrink-0 items-center rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-[var(--color-primary)] shadow-md transition hover:bg-white/95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
                          tabIndex={i === index ? 0 : -1}
                        >
                          {item.ctaLabel} →
                        </Link>
                      )}

                      {count > 1 && (
                        <div
                          className={`flex items-center gap-2 ${i !== index ? "invisible" : ""}`}
                          role="tablist"
                          aria-label="Escolher slide"
                          aria-hidden={i !== index}
                        >
                          {slides.map((s, dotI) => (
                            <button
                              key={s.id}
                              type="button"
                              role="tab"
                              aria-selected={dotI === index}
                              aria-label={`Slide ${dotI + 1} de ${count}`}
                              onClick={() => goTo(dotI)}
                              className={`h-2 rounded-full transition-all ${
                                dotI === index
                                  ? "w-7 bg-[var(--color-accent)]"
                                  : "w-2 bg-white/45 hover:bg-white/75"
                              }`}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                </div>

                {item.imageUrl && (
                  <div
                    className={`relative h-44 w-full shrink-0 overflow-hidden sm:h-52 md:h-full md:min-w-[280px] md:flex-[0_0_44%] lg:flex-[0_0_42%] ${
                      candidateImg ? "bg-[#e8e8e6]" : "bg-[var(--color-surface-alt)]"
                    }`}
                  >
                    <Image
                      src={item.imageUrl}
                      alt={item.imageAlt ?? ""}
                      fill
                      className={
                        candidateImg
                          ? "object-contain object-center"
                          : "object-cover object-center"
                      }
                      style={
                        candidateFocus
                          ? { objectPosition: candidateFocus }
                          : undefined
                      }
                      sizes="(max-width: 768px) 100vw, 44vw"
                      priority={i === 0}
                    />
                    <div
                      className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-24 md:block lg:w-36"
                      style={{
                        background: `linear-gradient(to right, ${blend} 0%, ${blend}99 30%, ${blend}55 55%, transparent 100%)`,
                      }}
                      aria-hidden="true"
                    />
                    <div
                      className="pointer-events-none absolute inset-x-0 top-0 z-10 h-10 md:hidden"
                      style={{
                        background: `linear-gradient(to bottom, ${blend} 0%, transparent 100%)`,
                      }}
                      aria-hidden="true"
                    />
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {count > 1 && (
        <>
          <button
            type="button"
            onClick={prev}
            className="absolute left-2 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/20 text-white backdrop-blur-sm transition hover:bg-black/35 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:left-4 sm:h-10 sm:w-10"
            aria-label="Slide anterior"
          >
            <ChevronIcon direction="left" />
          </button>
          <button
            type="button"
            onClick={next}
            className="absolute right-2 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-black/20 text-white backdrop-blur-sm transition hover:bg-black/35 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-4 sm:h-10 sm:w-10"
            aria-label="Próximo slide"
          >
            <ChevronIcon direction="right" />
          </button>

          <p className="sr-only" aria-live="polite" aria-atomic="true">
            Slide {index + 1} de {count}
          </p>
        </>
      )}
    </section>
  );
}

function ChevronIcon({ direction }: { direction: "left" | "right" }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d={direction === "left" ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
