"use client";

import { useEffect, useState } from "react";
import {
  testimonials,
  trustBadges,
  trustSection,
  trustStats,
  type StatItem,
} from "./content";
import { StarIcon } from "./icons";
import { accentPalettes, ukdriveTheme, ukdriveUi } from "./theme";

function AnimatedCounter({
  value,
  suffix,
  decimals,
}: Pick<StatItem, "value" | "suffix" | "decimals">) {
  const [currentValue, setCurrentValue] = useState(() => {
    if (typeof window === "undefined") {
      return 0;
    }
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? value
      : 0;
  });

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      return;
    }

    let frame = 0;
    const duration = 1600;
    const startedAt = performance.now();

    const animate = (time: number) => {
      const progress = Math.min((time - startedAt) / duration, 1);
      const easedProgress = 1 - Math.pow(1 - progress, 3);
      setCurrentValue(value * easedProgress);

      if (progress < 1) {
        frame = requestAnimationFrame(animate);
      }
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [value]);

  const rendered = decimals
    ? currentValue.toFixed(decimals)
    : Math.round(currentValue).toLocaleString("en-US");

  return (
    <span
      className="text-3xl font-semibold tracking-tight sm:text-4xl"
      style={{ color: ukdriveTheme.colors.textStrong }}
    >
      {rendered}
      {suffix}
    </span>
  );
}

export function StatsTrustSection() {
  const riderAccent = accentPalettes.rider;

  return (
    <section id="trust" className={ukdriveTheme.layout.section}>
      <div className={ukdriveTheme.layout.container}>
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <p
              className={ukdriveUi.sectionLabel}
              style={{ color: riderAccent.softText }}
            >
              {trustSection.eyebrow}
            </p>
            <h2
              className={ukdriveUi.sectionHeading}
              style={{ color: ukdriveTheme.colors.textStrong }}
            >
              {trustSection.title}
            </h2>
            <p
              className={ukdriveUi.sectionBody}
              style={{ color: ukdriveTheme.colors.textMuted }}
            >
              {trustSection.description}
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {trustStats.map((stat) => (
                <article
                  key={stat.label}
                  className={`${ukdriveUi.lightCard} ${ukdriveUi.cardHover} p-5`}
                >
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    decimals={stat.decimals}
                  />
                  <p
                    className="mt-2 text-sm font-medium"
                    style={{ color: ukdriveTheme.colors.textBody }}
                  >
                    {stat.label}
                  </p>
                  <p
                    className="mt-1 text-xs leading-relaxed"
                    style={{ color: ukdriveTheme.colors.textMuted }}
                  >
                    {stat.helper}
                  </p>
                </article>
              ))}
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {trustBadges.map((badge) => {
                const Icon = badge.icon;
                const accent = accentPalettes[badge.tone];

                return (
                  <article
                    key={badge.title}
                    className={`${ukdriveUi.lightCard} ${ukdriveUi.cardHover} p-5`}
                  >
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-xl border"
                      style={{
                        borderColor: accent.softBorder,
                        backgroundColor: accent.soft,
                        color: accent.solid,
                      }}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3
                      className="mt-4 text-base font-semibold"
                      style={{ color: ukdriveTheme.colors.textStrong }}
                    >
                      {badge.title}
                    </h3>
                    <p
                      className="mt-1 text-sm leading-relaxed"
                      style={{ color: ukdriveTheme.colors.textMuted }}
                    >
                      {badge.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="space-y-4">
            {testimonials.map((testimonial) => (
              <article
                key={testimonial.name}
                className={`${ukdriveUi.lightCard} ${ukdriveUi.cardHover} p-6`}
              >
                <div className="mb-3 flex items-center gap-1 text-[#F59E0B]">
                  {Array.from({ length: testimonial.rating }).map(
                    (_, index) => (
                      <StarIcon
                        key={`${testimonial.name}-${index}`}
                        className="h-4 w-4 fill-current stroke-none"
                      />
                    )
                  )}
                </div>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: ukdriveTheme.colors.textBody }}
                >
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <div className="mt-4">
                  <p
                    className="text-sm font-semibold"
                    style={{ color: ukdriveTheme.colors.textStrong }}
                  >
                    {testimonial.name}
                  </p>
                  <p
                    className="text-xs"
                    style={{ color: ukdriveTheme.colors.textMuted }}
                  >
                    {testimonial.role}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
