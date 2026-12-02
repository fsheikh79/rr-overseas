"use client";

import Autoplay from "embla-carousel-autoplay";
import Fade from "embla-carousel-fade";
import useEmblaCarousel from "embla-carousel-react";
import { useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { getImageProps } from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { BotanicalLeaves } from "@/components/ui/BotanicalLeaves";
import { BLUR_DATA_URL } from "@/lib/images";
import { cn } from "@/lib/utils";
import type { Banner, HomepageContent } from "@/types";
import { HeroPodiumScene } from "./HeroPodiumScene";

interface HeroSliderProps {
  slides: Banner[];
  settings: HomepageContent["hero"];
}

const START_FALLBACK_MS = 15000;
const SLIDE_HEIGHT = "h-[680px] sm:h-[720px] lg:h-[600px] xl:h-[640px]";

export function HeroSlider({ slides, settings }: HeroSliderProps) {
  const reduceMotion = useReducedMotion() ?? false;
  const plugins = useMemo(
    () => [
      ...(settings.transition === "fade" ? [Fade()] : []),
      Autoplay({ delay: settings.autoplayMs, playOnInit: false, stopOnInteraction: false }),
    ],
    [settings.transition, settings.autoplayMs],
  );
  const [viewportRef, embla] = useEmblaCarousel({ loop: true, duration: 28 }, plugins);

  const [selected, setSelected] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);
  const [progressKey, setProgressKey] = useState(0);
  const [userPaused, setUserPaused] = useState(false);
  // Autoplay begins on the visitor's first interaction (or after a fallback
  // delay) so later slides never compete with slide 1 for first paint / LCP.
  // "scroll" is deliberately excluded: it also fires for programmatic scrolls.
  const [started, setStarted] = useState(false);
  // Slides whose <img> is mounted. Only slides that have been shown are mounted;
  // the next slide is fetched in the background instead (see preloadSlide),
  // because a mounted-but-hidden image can still be reported as the page's LCP.
  const [loaded, setLoaded] = useState<boolean[]>(() => slides.map((_, i) => i === 0));

  const autoplay = useCallback(() => embla?.plugins().autoplay, [embla]);
  const canAutoplay = started && !reduceMotion && !userPaused && slides.length > 1;

  useEffect(() => {
    if (started) return;
    const events = ["pointerdown", "keydown", "wheel", "touchstart"] as const;
    const start = () => setStarted(true);
    // Mouse movement counts only after real travel: emulators and some browsers
    // fire a synthetic pointermove on load.
    let travelled = 0;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      travelled += Math.abs(e.movementX) + Math.abs(e.movementY);
      if (travelled > 24) start();
    };
    const fallback = window.setTimeout(start, START_FALLBACK_MS);
    events.forEach((e) => window.addEventListener(e, start, { once: true, passive: true }));
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.clearTimeout(fallback);
      events.forEach((e) => window.removeEventListener(e, start));
      window.removeEventListener("pointermove", onMove);
    };
  }, [started]);

  // Once started, fetch the next slide's image in the background.
  useEffect(() => {
    if (started && slides.length > 1) preloadSlide(slides[1]);
  }, [started, slides]);

  const resume = useCallback(() => {
    if (canAutoplay) autoplay()?.play();
  }, [autoplay, canAutoplay]);
  const pause = useCallback(() => autoplay()?.stop(), [autoplay]);

  useEffect(() => {
    if (!embla) return;
    const onSelect = () => {
      const i = embla.selectedScrollSnap();
      setSelected(i);
      setLoaded((prev) => prev.map((v, j) => v || j === i));
      preloadSlide(slides[(i + 1) % slides.length]);
    };
    const onTimerSet = () => {
      setTimerRunning(true);
      setProgressKey((k) => k + 1);
    };
    const onTimerStopped = () => setTimerRunning(false);
    embla.on("select", onSelect);
    embla.on("autoplay:timerset", onTimerSet);
    embla.on("autoplay:timerstopped", onTimerStopped);
    return () => {
      embla.off("select", onSelect);
      embla.off("autoplay:timerset", onTimerSet);
      embla.off("autoplay:timerstopped", onTimerStopped);
    };
  }, [embla, slides]);

  // Start or stop autoplay when preferences change.
  useEffect(() => {
    if (!embla) return;
    if (canAutoplay) autoplay()?.play();
    else autoplay()?.stop();
  }, [embla, canAutoplay, autoplay]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      embla?.scrollPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      embla?.scrollNext();
    }
  };

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured highlights"
      className="relative"
      onKeyDown={onKeyDown}
      onMouseEnter={pause}
      onMouseLeave={resume}
      onFocus={pause}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) resume();
      }}
      onTouchStart={pause}
      onTouchEnd={resume}
    >
      <div ref={viewportRef} className="overflow-hidden">
        <div className="flex touch-pan-y">
          {slides.map((slide, i) => (
            <div
              key={slide.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${slides.length}`}
              aria-hidden={i !== selected}
              inert={i !== selected}
              className={cn("relative min-w-0 flex-[0_0_100%]", SLIDE_HEIGHT)}
            >
              {slide.scene === "podium" && !slide.image ? (
                <PodiumSlide slide={slide} isFirst={i === 0} />
              ) : (
                <ImageSlide
                  slide={slide}
                  isFirst={i === 0}
                  load={loaded[i]}
                  active={i === selected && !reduceMotion}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {slides.length > 1 && (
        <>
          <ArrowButton direction="prev" onClick={() => embla?.scrollPrev()} />
          <ArrowButton direction="next" onClick={() => embla?.scrollNext()} />

          <div className="absolute inset-x-0 bottom-5 flex items-center justify-center gap-3">
            <div className="flex items-center gap-0.5 rounded-full bg-white/70 px-2 py-1 shadow-soft backdrop-blur-sm">
              {slides.map((slide, i) => {
                const active = i === selected;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => embla?.scrollTo(i)}
                    aria-label={`Go to slide ${i + 1}: ${slide.title}`}
                    aria-current={active ? "true" : undefined}
                    className="group/dot flex h-6 min-w-6 items-center justify-center"
                  >
                    <span
                      aria-hidden
                      className={cn(
                        "relative h-2 overflow-hidden rounded-full bg-forest/20 transition-[width] duration-300",
                        active ? "w-10" : "w-2 group-hover/dot:bg-forest/40",
                      )}
                    >
                      {active && (
                        <span
                          key={progressKey}
                          aria-hidden
                          className={cn(
                            "absolute inset-0 origin-left rounded-full bg-gold-btn",
                            timerRunning && "animate-[hero-progress_linear_forwards]",
                          )}
                          style={
                            timerRunning
                              ? { animationDuration: `${settings.autoplayMs}ms` }
                              : undefined
                          }
                        />
                      )}
                    </span>
                  </button>
                );
              })}
              {!reduceMotion && (
                <button
                  type="button"
                  onClick={() => setUserPaused((p) => !p)}
                  aria-label={userPaused ? "Play slideshow" : "Pause slideshow"}
                  className="ml-1 flex h-6 w-6 items-center justify-center rounded-full text-forest hover:text-gold-ink"
                >
                  {userPaused ? (
                    <Play className="h-3.5 w-3.5" />
                  ) : (
                    <Pause className="h-3.5 w-3.5" />
                  )}
                </button>
              )}
            </div>
          </div>
          <p className="sr-only" aria-live={canAutoplay ? "off" : "polite"} aria-atomic="true">
            Slide {selected + 1} of {slides.length}: {slides[selected]?.title}
          </p>
        </>
      )}
    </section>
  );
}

function ArrowButton({ direction, onClick }: { direction: "prev" | "next"; onClick: () => void }) {
  const Icon = direction === "prev" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === "prev" ? "Previous slide" : "Next slide"}
      className={cn(
        "absolute top-1/2 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gold/50 bg-white/80 text-forest shadow-soft backdrop-blur-sm transition-transform hover:scale-105 sm:flex",
        direction === "prev" ? "left-3 lg:left-5" : "right-3 lg:right-5",
      )}
    >
      <Icon aria-hidden className="h-5 w-5" />
    </button>
  );
}

function Divider() {
  return (
    <span aria-hidden className="flex items-center gap-2">
      <span className="h-px w-14 bg-gold" />
      <span className="h-2 w-2 rotate-45 bg-gold" />
      <span className="h-px w-14 bg-gold" />
    </span>
  );
}

function PodiumSlide({ slide, isFirst }: { slide: Banner; isFirst: boolean }) {
  const Heading = isFirst ? "h1" : "h2";
  return (
    <div className="relative h-full overflow-hidden bg-hero">
      <BotanicalLeaves className="absolute -top-10 -left-24 h-[340px] w-[260px] opacity-40 sm:opacity-60 lg:top-0 lg:-left-16 lg:h-full lg:w-[360px] lg:opacity-100" />
      <BotanicalLeaves
        flip
        parallax={20}
        className="absolute -right-24 -bottom-24 h-[260px] w-[200px] opacity-25 lg:-right-16"
      />
      <div className="relative mx-auto grid h-full max-w-site items-center gap-2 px-4 pt-8 pb-16 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-6 lg:px-8 lg:py-10 lg:pl-40 xl:pl-48">
        <div className="text-center lg:text-left">
          <Heading className="text-5xl tracking-wide whitespace-nowrap sm:text-6xl lg:text-[3.4rem] xl:text-[4rem]">
            {slide.title}
          </Heading>
          {slide.subtitle && (
            <p className="mt-3 font-tagline text-2xl leading-snug text-deep italic sm:text-[1.7rem]">
              {slide.subtitle}
            </p>
          )}
          <div className="mt-5 flex justify-center lg:justify-start">
            <Divider />
          </div>
          {slide.tagline && (
            <p className="mt-4 text-sm font-medium tracking-wide text-muted sm:text-base">
              {slide.tagline}
            </p>
          )}
          {slide.primaryCta && (
            <Link href={slide.primaryCta.href} className="btn-green mt-7 px-7 py-3 text-base">
              {slide.primaryCta.label} <ArrowRight aria-hidden className="h-4 w-4" />
            </Link>
          )}
        </div>
        <HeroPodiumScene className="mx-auto h-auto w-full max-w-[420px] sm:max-w-[520px] lg:max-w-none" />
      </div>
    </div>
  );
}

interface ImageSlideProps {
  slide: Banner;
  isFirst: boolean;
  load: boolean;
  active: boolean;
}

function ImageSlide({ slide, isFirst, load, active }: ImageSlideProps) {
  const Heading = isFirst ? "h1" : "h2";
  const dark = slide.theme === "dark";
  const align = slide.align ?? "left";

  return (
    <div className="relative h-full overflow-hidden bg-hero">
      {slide.image && load && (
        <div
          className={cn(
            "absolute inset-0",
            slide.kenBurns && active && "animate-[ken-burns_8s_ease-out_forwards]",
          )}
        >
          <ArtDirectedImage image={slide.image} priority={isFirst} />
        </div>
      )}
      {slide.overlayOpacity ? (
        <div
          aria-hidden
          className={cn("absolute inset-0", dark ? "bg-forest" : "bg-pale")}
          style={{ opacity: slide.overlayOpacity }}
        />
      ) : null}
      <div
        className={cn(
          "relative mx-auto flex h-full max-w-site items-center px-6 pb-16 sm:px-16 lg:px-20",
          align === "center" && "justify-center text-center",
          align === "right" && "justify-end text-right",
        )}
      >
        <div className={align === "center" ? "max-w-2xl" : "max-w-xl"}>
          {slide.eyebrow && (
            <p
              className={cn(
                "font-tagline text-xl italic",
                dark ? "text-gold-light" : "text-gold-ink",
              )}
            >
              {slide.eyebrow}
            </p>
          )}
          <Heading
            className={cn(
              "mt-2 text-4xl leading-tight sm:text-5xl lg:text-6xl",
              dark && "text-white",
            )}
          >
            {slide.title}
            {slide.highlight && (
              <>
                <br />
                <span className={dark ? "text-gold-light" : "text-leaf"}>{slide.highlight}</span>
              </>
            )}
          </Heading>
          {slide.subtitle && (
            <p className={cn("mt-4 text-lg", dark ? "text-white/90" : "text-ink/80")}>
              {slide.subtitle}
            </p>
          )}
          <div
            className={cn(
              "mt-7 flex flex-wrap gap-3",
              align === "center" && "justify-center",
              align === "right" && "justify-end",
            )}
          >
            {slide.primaryCta && (
              <Link href={slide.primaryCta.href} className="btn-gold px-7 py-3 text-base">
                {slide.primaryCta.label} <ArrowRight aria-hidden className="h-4 w-4" />
              </Link>
            )}
            {slide.secondaryCta && (
              <Link
                href={slide.secondaryCta.href}
                className={cn(
                  "px-7 py-3 text-base",
                  dark
                    ? "inline-flex items-center rounded-full border border-white/70 font-semibold text-white hover:bg-white/10"
                    : "btn-green",
                )}
              >
                {slide.secondaryCta.label}
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/** Warms the browser cache for a slide's image without adding it to the DOM. */
function preloadSlide(slide: Banner | undefined) {
  if (!slide?.image) return;
  const desktop = window.matchMedia("(min-width: 768px)").matches;
  const asset = desktop ? slide.image.desktop : slide.image.mobile;
  const { props } = getImageProps({ ...asset, sizes: "100vw", quality: 75 });
  const img = new window.Image();
  img.sizes = "100vw";
  if (props.srcSet) img.srcset = props.srcSet;
  img.src = props.src;
}

/** <picture> with separate desktop (≥768px) and mobile crops via next/image. */
function ArtDirectedImage({
  image,
  priority,
}: {
  image: NonNullable<Banner["image"]>;
  priority: boolean;
}) {
  const common = { alt: image.desktop.alt, sizes: "100vw", priority, quality: 75 };
  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({ ...common, ...image.desktop });
  const {
    props: { srcSet: mobileSrcSet, ...rest },
  } = getImageProps({ ...common, ...image.mobile });

  return (
    <picture>
      <source media="(min-width: 768px)" srcSet={desktopSrcSet} />
      <source media="(max-width: 767px)" srcSet={mobileSrcSet} />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- art-directed <picture>; alt is in rest */}
      <img
        {...rest}
        className="h-full w-full object-cover"
        style={{ backgroundImage: `url("${BLUR_DATA_URL}")`, backgroundSize: "cover" }}
      />
    </picture>
  );
}
