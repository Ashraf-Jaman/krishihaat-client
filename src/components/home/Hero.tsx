"use client";

import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "motion/react";
import {
  useCallback,
  useEffect,
  useState,
  type FocusEvent,
  type ReactNode,
} from "react";
import {
  HERO_AUTOPLAY_MS,
  HERO_IMAGE_SIZES,
  HERO_SLIDES,
  type HeroSlide,
} from "./hero-slides";

type SlideState = {
  readonly index: number;
  readonly direction: number;
};

type MotionCustom = {
  readonly direction: number;
  readonly reduce: boolean;
};

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];
const EASE_IN: [number, number, number, number] = [0.4, 0, 1, 1];

const contentVariants: Variants = {
  enter: ({ direction, reduce }: MotionCustom) => ({
    opacity: 0,
    x: reduce ? 0 : direction >= 0 ? 36 : -36,
  }),
  center: ({ reduce }: MotionCustom) => ({
    opacity: 1,
    x: 0,
    transition: { duration: reduce ? 0.15 : 0.5, ease: EASE_OUT },
  }),
  exit: ({ direction, reduce }: MotionCustom) => ({
    opacity: 0,
    x: reduce ? 0 : direction >= 0 ? -28 : 28,
    transition: { duration: reduce ? 0.12 : 0.24, ease: EASE_IN },
  }),
};

const imageVariants: Variants = {
  enter: ({ direction, reduce }: MotionCustom) => ({
    opacity: 0,
    x: reduce ? 0 : direction >= 0 ? 56 : -56,
  }),
  center: ({ reduce }: MotionCustom) => ({
    opacity: 1,
    x: 0,
    transition: { duration: reduce ? 0.15 : 0.7, ease: EASE_OUT },
  }),
  exit: ({ direction, reduce }: MotionCustom) => ({
    opacity: 0,
    x: reduce ? 0 : direction >= 0 ? -36 : 36,
    transition: { duration: reduce ? 0.12 : 0.6, ease: EASE_IN },
  }),
};

const CONTROL_BUTTON_CLASSES =
  "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#1f5c2c]/15 bg-white/70 text-[#174a26] shadow-[0_2px_8px_rgba(24,74,36,0.06)] backdrop-blur-sm transition-[background-color,border-color,box-shadow,transform] duration-200 hover:border-[#1f5c2c]/30 hover:bg-white hover:shadow-[0_6px_14px_rgba(24,74,36,0.12)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1f5c2c] focus-visible:ring-offset-2 min-[380px]:h-11 min-[380px]:w-11";

function LeafIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d="M20.5 3.5C12.4 3.6 5.2 7.9 4.4 14.3c-.4 3.1.8 5.3 2.3 6.2 1.1-4.6 4-8.5 8.2-11.3-3.3 3.2-5.3 7.2-6 12 1.9.7 4.2.4 6.2-.8 4-2.5 5.7-8.2 5.4-16.9Z" />
    </svg>
  );
}

function ArrowRightIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path
        d="M4.2 10h11.6M11 5.2 15.8 10 11 14.8"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronIcon({
  direction,
  className = "",
}: {
  direction: "left" | "right";
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path
        d={direction === "left" ? "m12.5 4.5-5.5 5.5 5.5 5.5" : "m7.5 4.5 5.5 5.5-5.5 5.5"}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className="h-4 w-4"
    >
      <rect x="5.2" y="4.2" width="3.4" height="11.6" rx="1.1" />
      <rect x="11.4" y="4.2" width="3.4" height="11.6" rx="1.1" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className="h-4 w-4 translate-x-[1px]"
    >
      <path d="M6.6 4.3c0-.9 1-1.5 1.8-1l8 5.7c.7.5.7 1.5 0 2l-8 5.7c-.8.5-1.8-.1-1.8-1V4.3Z" />
    </svg>
  );
}

function LeafBranchDecor({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 200"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d="M18 184C42 128 82 82 152 44c-34 58-66 102-122 146Z" />
      <path d="M83 108C69 78 79 43 113 21c4 34-4 66-22 93Z" />
      <path d="M116 83C132 55 161 40 191 44c-12 27-39 47-71 51Z" />
      <path d="M47 152C31 129 28 100 43 74c19 21 27 52 17 82Z" />
      <path d="M72 128C93 115 118 112 142 122c-19 15-45 20-70 14Z" />
    </svg>
  );
}

function HeroBadge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#96c278]/55 bg-[#dcefca]/85 px-2.5 py-1.5 text-[9px] font-extrabold uppercase leading-none tracking-[0.08em] text-[#1f5c2c] shadow-[0_2px_10px_rgba(31,92,44,0.08)] backdrop-blur-sm sm:gap-2.5 sm:px-4 sm:py-2 sm:text-[11px] sm:tracking-[0.12em]">
      <span
        aria-hidden="true"
        className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-[#2b7a3b] text-white sm:h-5 sm:w-5"
      >
        <LeafIcon className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
      </span>
      <span className="whitespace-nowrap">{children}</span>
    </span>
  );
}

function PrimaryCta({ slide }: { slide: HeroSlide }) {
  return (
    <Link
      href={slide.primaryCta.href}
      className="group inline-flex h-[50px] w-full items-center justify-center gap-2.5 rounded-full bg-[#1f5c2c] px-6 text-sm font-bold text-white shadow-[0_14px_28px_-12px_rgba(31,92,44,0.75)] transition-[background-color,box-shadow,transform] duration-300 hover:bg-[#184b24] hover:shadow-[0_18px_32px_-12px_rgba(31,92,44,0.85)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1f5c2c] focus-visible:ring-offset-2 sm:h-[52px] sm:w-auto sm:px-7 sm:text-[15px]"
    >
      {slide.primaryCta.label}
      <ArrowRightIcon className="h-[18px] w-[18px] shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
    </Link>
  );
}

function SecondaryCta({ slide }: { slide: HeroSlide }) {
  return (
    <Link
      href={slide.secondaryCta.href}
      className="inline-flex h-[50px] w-full items-center justify-center rounded-full border border-[#1f5c2c]/25 bg-white/55 px-6 text-sm font-bold text-[#183f25] backdrop-blur-sm transition-[background-color,border-color,transform] duration-300 hover:border-[#1f5c2c]/45 hover:bg-white active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1f5c2c] focus-visible:ring-offset-2 sm:h-[52px] sm:w-auto sm:px-7 sm:text-[15px]"
    >
      {slide.secondaryCta.label}
    </Link>
  );
}

export default function Hero() {
  const [{ index: activeIndex, direction }, setSlideState] = useState<SlideState>({
    index: 0,
    direction: 0,
  });
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isPageVisible, setIsPageVisible] = useState(true);
  const [userPaused, setUserPaused] = useState(false);
  const [forceAutoplay, setForceAutoplay] = useState(false);
  const [preloadRest, setPreloadRest] = useState(false);
  const prefersReducedMotion = useReducedMotion() ?? false;

  const slideCount = HERO_SLIDES.length;
  const activeSlide = HERO_SLIDES[activeIndex];
  const isAutoplayOn = !userPaused && (!prefersReducedMotion || forceAutoplay);
  const motionCustom: MotionCustom = {
    direction,
    reduce: prefersReducedMotion,
  };

  // Pause the timer whenever the browser tab is hidden.
  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsPageVisible(document.visibilityState === "visible");
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () =>
      document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, []);

  // Warm the cache for the remaining slides after the first slide has painted.
  useEffect(() => {
    const timer = window.setTimeout(() => setPreloadRest(true), 1200);
    return () => window.clearTimeout(timer);
  }, []);

  // Autoplay: one timeout per slide, always cleaned up on pause/unmount.
  useEffect(() => {
    if (!isAutoplayOn || isHovered || isFocused || !isPageVisible) return;

    const timer = window.setTimeout(() => {
      setSlideState((current) => ({
        index: (current.index + 1) % slideCount,
        direction: 1,
      }));
    }, HERO_AUTOPLAY_MS);

    return () => window.clearTimeout(timer);
  }, [
    activeIndex,
    isAutoplayOn,
    isFocused,
    isHovered,
    isPageVisible,
    slideCount,
  ]);

  const goToSlide = useCallback((targetIndex: number) => {
    setSlideState((current) => {
      if (targetIndex === current.index) return current;
      return {
        index: targetIndex,
        direction: targetIndex > current.index ? 1 : -1,
      };
    });
  }, []);

  const goToNext = useCallback(() => {
    setSlideState((current) => ({
      index: (current.index + 1) % slideCount,
      direction: 1,
    }));
  }, [slideCount]);

  const goToPrevious = useCallback(() => {
    setSlideState((current) => ({
      index: (current.index - 1 + slideCount) % slideCount,
      direction: -1,
    }));
  }, [slideCount]);

  const toggleAutoplay = () => {
    if (isAutoplayOn) {
      setUserPaused(true);
      setForceAutoplay(false);
    } else {
      setUserPaused(false);
      setForceAutoplay(true);
    }
  };

  const handleBlurCapture = (event: FocusEvent<HTMLDivElement>) => {
    const nextFocused = event.relatedTarget;
    if (
      !(nextFocused instanceof Node) ||
      !event.currentTarget.contains(nextFocused)
    ) {
      setIsFocused(false);
    }
  };

  const formattedIndex = String(activeIndex + 1).padStart(2, "0");
  const formattedTotal = String(slideCount).padStart(2, "0");

  return (
    <section
      aria-roledescription="carousel"
      aria-label="KrishiHaat seasonal harvest highlights"
      className="relative overflow-hidden bg-gradient-to-b from-white via-[#f7faf2] to-[#f7faf2] px-3 pb-10 pt-3 sm:px-4 sm:pb-12 sm:pt-4 lg:px-5 lg:pb-16 lg:pt-5"
    >
      <div className="mx-auto max-w-[1360px]">
        <div
          className="relative isolate overflow-hidden rounded-[28px] bg-[#eef5e4] shadow-[0_28px_70px_-32px_rgba(24,74,36,0.35),0_4px_14px_rgba(24,74,36,0.06)] ring-1 ring-[#dce9d2] sm:rounded-[32px] lg:rounded-[36px]"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onFocusCapture={() => setIsFocused(true)}
          onBlurCapture={handleBlurCapture}
        >
          {/* Decorative organic background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
          >
            <div className="absolute -left-24 -top-28 h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.95)_0%,rgba(255,255,255,0)_68%)]" />
            <div className="absolute -bottom-32 left-[-6%] h-[24rem] w-[24rem] rounded-full bg-[#9fce7a]/35 blur-3xl" />
            <div className="absolute left-[34%] top-[10%] h-[18rem] w-[18rem] rounded-full bg-[#ffe9a8]/30 blur-3xl" />
            <div className="absolute bottom-[12%] left-[26%] h-[14rem] w-[14rem] rounded-full bg-[#c8e5b4]/45 blur-3xl" />
            <LeafBranchDecor className="absolute -bottom-10 -left-8 h-52 w-52 rotate-[8deg] text-[#5c9c44]/25 sm:h-64 sm:w-64 lg:-bottom-14 lg:-left-10 lg:h-80 lg:w-80" />
            <LeafBranchDecor className="absolute -top-8 left-[30%] h-28 w-28 -rotate-[115deg] text-[#6ba851]/20 sm:h-36 sm:w-36" />
            <div className="absolute inset-y-0 left-[39%] hidden w-[16%] bg-[radial-gradient(#1f5c2c_1px,transparent_1px)] opacity-[0.07] [background-size:16px_16px] lg:block" />
          </div>

          {/* Copy, CTAs and slider controls */}
          <div className="relative z-10 flex flex-col justify-center px-5 pb-7 pt-7 sm:px-8 sm:pb-9 sm:pt-9 lg:min-h-[600px] lg:w-[58%] lg:px-12 lg:pb-14 lg:pt-16 xl:min-h-[624px] xl:w-[56%] xl:px-16 xl:pb-16 xl:pt-20 2xl:min-h-[640px] 2xl:px-20">
            <div className="flex min-h-[400px] flex-col justify-center min-[420px]:min-h-[385px] sm:min-h-[330px] lg:min-h-[350px] xl:min-h-[356px]">
              <AnimatePresence mode="wait" initial={false} custom={motionCustom}>
                <motion.div
                  key={activeSlide.id}
                  custom={motionCustom}
                  variants={contentVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${activeIndex + 1} of ${slideCount}`}
                >
                  <HeroBadge>{activeSlide.badge}</HeroBadge>

                  <h1 className="mt-4 max-w-[40rem] text-[clamp(1.6rem,7.6vw,2.4rem)] font-extrabold leading-[1.06] tracking-[-0.04em] text-[#12281a] sm:mt-5 sm:text-[2.6rem] lg:text-[2.55rem] xl:text-[clamp(2.75rem,3.5vw,3.05rem)] 2xl:text-[3.25rem]">
                    <span className="block">{activeSlide.titleLines[0]}</span>
                    <span className="block">{activeSlide.titleLines[1]}</span>
                  </h1>

                  <p className="mt-4 max-w-[33rem] text-[15px] leading-[1.65] text-[#3a5040] sm:mt-5 sm:text-base sm:leading-[1.7]">
                    {activeSlide.description}
                  </p>

                  <div className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
                    <PrimaryCta slide={activeSlide} />
                    <SecondaryCta slide={activeSlide} />
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-6 flex max-w-[30rem] items-center gap-2 sm:mt-7">
              <button
                type="button"
                onClick={goToPrevious}
                aria-label="Previous slide"
                className={CONTROL_BUTTON_CLASSES}
              >
                <ChevronIcon direction="left" className="h-[18px] w-[18px]" />
              </button>

              <div
                role="group"
                aria-label="Choose a slide"
                className="flex items-center"
              >
                {HERO_SLIDES.map((slide, slideIndex) => {
                  const isActive = slideIndex === activeIndex;

                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => goToSlide(slideIndex)}
                      aria-label={`Show slide ${slideIndex + 1}: ${slide.titleLines.join(" ")}`}
                      aria-current={isActive ? "true" : undefined}
                      className="group inline-flex h-10 w-6 items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-[#1f5c2c] focus-visible:ring-offset-2"
                    >
                      <span
                        aria-hidden="true"
                        className={`h-2 rounded-full transition-all duration-300 ${
                          isActive
                            ? "w-5 bg-[#1f5c2c]"
                            : "w-2 bg-[#1f5c2c]/25 group-hover:bg-[#1f5c2c]/50"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={goToNext}
                aria-label="Next slide"
                className={CONTROL_BUTTON_CLASSES}
              >
                <ChevronIcon direction="right" className="h-[18px] w-[18px]" />
              </button>

              <button
                type="button"
                onClick={toggleAutoplay}
                aria-label={
                  isAutoplayOn
                    ? "Pause automatic slide rotation"
                    : "Start automatic slide rotation"
                }
                className={`${CONTROL_BUTTON_CLASSES} ml-1 sm:ml-2`}
              >
                {isAutoplayOn ? <PauseIcon /> : <PlayIcon />}
              </button>

              <p
                aria-hidden="true"
                className="ml-auto hidden items-baseline gap-1.5 text-xs font-bold tabular-nums tracking-[0.18em] text-[#1f5c2c] sm:flex"
              >
                <span>{formattedIndex}</span>
                <span className="text-[#1f5c2c]/35">/</span>
                <span className="text-[#1f5c2c]/45">{formattedTotal}</span>
              </p>
            </div>
          </div>

          {/* Photography panel */}
          <div className="relative z-[1] h-[290px] w-full overflow-hidden rounded-b-[28px] min-[420px]:h-[330px] sm:h-[380px] sm:rounded-b-[32px] md:h-[420px] lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[56%] lg:rounded-b-none lg:rounded-r-[36px] xl:w-[55%]">
            <AnimatePresence initial={false} custom={motionCustom}>
              <motion.div
                key={activeSlide.id}
                custom={motionCustom}
                variants={imageVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="absolute inset-0 overflow-hidden"
              >
                <Image
                  src={activeSlide.image.src}
                  alt={activeSlide.image.alt}
                  fill
                  sizes={HERO_IMAGE_SIZES}
                  quality={80}
                  preload={activeIndex === 0}
                  loading={activeIndex === 0 ? "eager" : "lazy"}
                  fetchPriority={activeIndex === 0 ? "high" : "auto"}
                  placeholder="blur"
                  blurDataURL={activeSlide.image.blurDataURL}
                  className="hero-image-drift h-full w-full object-cover"
                  style={{ objectPosition: activeSlide.image.objectPosition }}
                />
              </motion.div>
            </AnimatePresence>

            {preloadRest &&
              HERO_SLIDES.map((slide, slideIndex) =>
                slideIndex === 0 ? null : (
                  <div
                    key={`preload-${slide.id}`}
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 overflow-hidden opacity-0"
                  >
                    <Image
                      src={slide.image.src}
                      alt=""
                      fill
                      sizes={HERO_IMAGE_SIZES}
                      quality={80}
                      loading="lazy"
                      fetchPriority="low"
                      className="h-full w-full object-cover"
                      style={{ objectPosition: slide.image.objectPosition }}
                    />
                  </div>
                ),
              )}

            {/* Edge blends: top fade on stacked layouts, left fade on desktop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#eef5e4] via-[#eef5e4]/70 to-transparent sm:h-20 lg:hidden"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 hidden w-[44%] bg-gradient-to-r from-[#eef5e4] via-[#eef5e4]/70 to-transparent lg:block"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#0b2a16]/50 via-[#0b2a16]/10 to-transparent"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-5 right-5 z-20 select-none sm:bottom-7 sm:right-7 lg:bottom-9 lg:right-9"
            >
              <div className="flex flex-col items-end">
                <span className="font-serif text-[22px] italic leading-[0.95] tracking-[-0.01em] text-white drop-shadow-[0_2px_10px_rgba(8,34,18,0.6)] sm:text-[26px] lg:text-[30px]">
                  Fresh
                  <br />
                  Healthy
                  <br />
                  Local
                </span>
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                  focusable="false"
                  className="mt-1.5 h-4 w-4 text-[#ffe08a] drop-shadow-[0_2px_6px_rgba(8,34,18,0.5)]"
                >
                  <path d="M12 21s-7.5-4.6-9.4-9.1C1.2 8.2 3.3 5 6.6 5c2 0 3.9 1.1 5.4 3 1.5-1.9 3.4-3 5.4-3 3.3 0 5.4 3.2 4 6.9C19.5 16.4 12 21 12 21Z" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
