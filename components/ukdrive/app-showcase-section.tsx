"use client";

import { useEffect, useRef } from "react";
import { showcaseScreens, showcaseSection } from "./content";
import { PhoneMockup } from "./phone-mockup";
import { accentPalettes, ukdriveTheme, ukdriveUi } from "./theme";

export function AppShowcaseSection() {
  const driverAccent = accentPalettes.driver;
  const carouselRef = useRef<HTMLDivElement>(null);
  const resumeTimeoutRef = useRef<number | null>(null);
  const userInteractingRef = useRef(false);

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) {
      return;
    }

    const mobileMedia = window.matchMedia("(max-width: 767px)");
    const reducedMotionMedia = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frameId: number | null = null;
    let lastTime = 0;
    let direction = 1;

    const animate = (time: number) => {
      const shouldAnimate = mobileMedia.matches && !reducedMotionMedia.matches;
      if (!shouldAnimate) {
        frameId = null;
        return;
      }

      if (!lastTime) {
        lastTime = time;
      }
      const deltaSeconds = (time - lastTime) / 1000;
      lastTime = time;

      if (!userInteractingRef.current) {
        const maxScroll = carousel.scrollWidth - carousel.clientWidth;
        if (maxScroll > 0) {
          const speed = 28;
          let nextPosition = carousel.scrollLeft + direction * speed * deltaSeconds;

          if (nextPosition >= maxScroll) {
            nextPosition = maxScroll;
            direction = -1;
          } else if (nextPosition <= 0) {
            nextPosition = 0;
            direction = 1;
          }

          carousel.scrollLeft = nextPosition;
        }
      }

      frameId = window.requestAnimationFrame(animate);
    };

    const syncAnimationState = () => {
      const shouldAnimate = mobileMedia.matches && !reducedMotionMedia.matches;
      if (shouldAnimate && frameId === null) {
        lastTime = 0;
        frameId = window.requestAnimationFrame(animate);
      } else if (!shouldAnimate && frameId !== null) {
        window.cancelAnimationFrame(frameId);
        frameId = null;
      }
    };

    const pauseForInteraction = () => {
      userInteractingRef.current = true;
      if (resumeTimeoutRef.current !== null) {
        window.clearTimeout(resumeTimeoutRef.current);
      }
    };

    const resumeAfterInteraction = () => {
      if (resumeTimeoutRef.current !== null) {
        window.clearTimeout(resumeTimeoutRef.current);
      }
      resumeTimeoutRef.current = window.setTimeout(() => {
        userInteractingRef.current = false;
      }, 1400);
    };

    const handleMediaChange = () => syncAnimationState();

    syncAnimationState();
    mobileMedia.addEventListener("change", handleMediaChange);
    reducedMotionMedia.addEventListener("change", handleMediaChange);
    carousel.addEventListener("pointerdown", pauseForInteraction);
    carousel.addEventListener("pointerup", resumeAfterInteraction);
    carousel.addEventListener("pointercancel", resumeAfterInteraction);
    carousel.addEventListener("touchstart", pauseForInteraction, { passive: true });
    carousel.addEventListener("touchend", resumeAfterInteraction);

    return () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
      if (resumeTimeoutRef.current !== null) {
        window.clearTimeout(resumeTimeoutRef.current);
      }
      mobileMedia.removeEventListener("change", handleMediaChange);
      reducedMotionMedia.removeEventListener("change", handleMediaChange);
      carousel.removeEventListener("pointerdown", pauseForInteraction);
      carousel.removeEventListener("pointerup", resumeAfterInteraction);
      carousel.removeEventListener("pointercancel", resumeAfterInteraction);
      carousel.removeEventListener("touchstart", pauseForInteraction);
      carousel.removeEventListener("touchend", resumeAfterInteraction);
    };
  }, []);

  return (
    <section id="showcase" className={ukdriveTheme.layout.section}>
      <div className={ukdriveTheme.layout.container}>
        <div className="flex flex-col gap-4 text-left sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p
              className={ukdriveUi.sectionLabel}
              style={{ color: driverAccent.softText }}
            >
              {showcaseSection.eyebrow}
            </p>
            <h2
              className={ukdriveUi.sectionHeading}
              style={{ color: ukdriveTheme.colors.textStrong }}
            >
              {showcaseSection.title}
            </h2>
          </div>
          <p
            className="max-w-md text-sm leading-relaxed"
            style={{ color: ukdriveTheme.colors.textMuted }}
          >
            {showcaseSection.description}
          </p>
        </div>

        <div
          ref={carouselRef}
          className="mt-10 flex snap-x snap-proximity gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible lg:grid-cols-4"
        >
          {showcaseScreens.map((screen) => (
            <div
              key={screen.name}
              className="min-w-[255px] snap-center md:min-w-0"
            >
              <PhoneMockup screen={screen} className="mx-auto" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
