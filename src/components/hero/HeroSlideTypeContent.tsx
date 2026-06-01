"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { HERO_TYPEWRITER, type HeroSlide, type HeroSlideSegment } from "@/lib/hero-slides";

const { titleCharMs: TITLE_CHAR_MS, subtitleCharMs: SUBTITLE_CHAR_MS, subtitleDelayMs: SUBTITLE_DELAY_MS } =
  HERO_TYPEWRITER;

interface HeroSlideTypeContentProps {
  slide: HeroSlide;
  active: boolean;
}

function segmentsFullText(segments: HeroSlideSegment[]) {
  return segments.map((s) => s.text).join("");
}

function renderTypedSegments(segments: HeroSlideSegment[], visibleChars: number) {
  let remaining = visibleChars;
  const nodes: ReactNode[] = [];

  segments.forEach((seg, si) => {
    if (remaining <= 0) return;
    const take = Math.min(remaining, seg.text.length);
    remaining -= take;
    const visible = seg.text.slice(0, take);
    if (!visible) return;

    nodes.push(
      seg.highlight ? (
        <span key={si} className="hero-text-highlight">
          {visible}
        </span>
      ) : (
        <span key={si}>{visible}</span>
      )
    );
  });

  return nodes;
}

export function HeroSlideTypeContent({ slide, active }: HeroSlideTypeContentProps) {
  const fullTitle = useMemo(() => segmentsFullText(slide.segments), [slide.segments]);
  const fullSubtitle = slide.subtitle ?? "";

  const [titleChars, setTitleChars] = useState(0);
  const [subtitleChars, setSubtitleChars] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(false);

  const titleDone = titleChars >= fullTitle.length;
  const subtitleDone = !fullSubtitle || subtitleChars >= fullSubtitle.length;
  const typing = active && (!titleDone || (!subtitleDone && titleDone));

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!active) {
      setTitleChars(0);
      setSubtitleChars(0);
      return;
    }

    if (reduceMotion) {
      setTitleChars(fullTitle.length);
      setSubtitleChars(fullSubtitle.length);
      return;
    }

    setTitleChars(0);
    setSubtitleChars(0);

    let titleTimer: ReturnType<typeof setInterval> | undefined;
    let subtitleTimer: ReturnType<typeof setInterval> | undefined;
    let subtitleDelay: ReturnType<typeof setTimeout> | undefined;

    const startSubtitle = () => {
      if (!fullSubtitle) return;
      subtitleDelay = setTimeout(() => {
        subtitleTimer = setInterval(() => {
          setSubtitleChars((sp) => {
            const sn = Math.min(sp + 1, fullSubtitle.length);
            if (sn >= fullSubtitle.length) clearInterval(subtitleTimer);
            return sn;
          });
        }, SUBTITLE_CHAR_MS);
      }, SUBTITLE_DELAY_MS);
    };

    titleTimer = setInterval(() => {
      setTitleChars((prev) => {
        const next = Math.min(prev + 1, fullTitle.length);
        if (next >= fullTitle.length) {
          clearInterval(titleTimer);
          startSubtitle();
        }
        return next;
      });
    }, TITLE_CHAR_MS);

    return () => {
      clearInterval(titleTimer);
      clearInterval(subtitleTimer);
      clearTimeout(subtitleDelay);
    };
  }, [active, slide.id, fullTitle, fullSubtitle, reduceMotion]);

  const showTitleCursor = active && !titleDone;
  const showSubtitleCursor = active && titleDone && fullSubtitle && !subtitleDone;

  return (
    <>
      {slide.eyebrow && (
        <p
          className={`inline-flex max-w-full items-center rounded-md border border-white/20 bg-white/10 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-white/95 backdrop-blur-[2px] sm:text-xs ${
            active && !reduceMotion ? "hero-eyebrow-in" : ""
          }`}
        >
          {slide.eyebrow}
        </p>
      )}

      <h2 className="mt-4 font-serif text-[1.5rem] font-bold leading-[1.12] tracking-tight text-white min-[400px]:text-[1.75rem] sm:mt-5 sm:text-3xl sm:leading-[1.1] lg:mt-6 lg:text-[2.15rem] xl:text-[2.4rem]">
        {active ? (
          <>
            {renderTypedSegments(slide.segments, titleChars)}
            {showTitleCursor && <TypewriterCursor />}
          </>
        ) : (
          slide.segments.map((seg, si) =>
            seg.highlight ? (
              <span key={si} className="hero-text-highlight">
                {seg.text}
              </span>
            ) : (
              <span key={si}>{seg.text}</span>
            )
          )
        )}
      </h2>

      {fullSubtitle && (
        <p className="mt-4 text-[0.9375rem] leading-relaxed text-white/92 sm:mt-5 sm:text-base sm:leading-[1.65] lg:mt-6 lg:text-[1.0625rem] lg:leading-[1.7]">
          {active ? (
            <>
              {fullSubtitle.slice(0, subtitleChars)}
              {showSubtitleCursor && <TypewriterCursor />}
            </>
          ) : (
            fullSubtitle
          )}
        </p>
      )}

      {typing && (
        <span className="sr-only" aria-live="polite">
          Digitando…
        </span>
      )}
    </>
  );
}

function TypewriterCursor() {
  return (
    <span className="hero-typewriter-cursor ml-0.5 inline-block w-[2px] align-baseline" aria-hidden="true" />
  );
}
