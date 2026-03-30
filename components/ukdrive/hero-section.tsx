import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { heroContent } from "./content";
import { accentPalettes, ukdriveTheme } from "./theme";

export function HeroSection() {
  const riderAccent = accentPalettes.rider;
  const driverAccent = accentPalettes.driver;

  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-16 pb-14 sm:pt-20 sm:pb-16 lg:pt-24 lg:pb-20"
    >
      <div className={ukdriveTheme.layout.container}>
        <div
          className={`grid items-center ${ukdriveTheme.layout.gridGap} lg:grid-cols-[1.08fr_0.92fr]`}
        >
          <div>
            <span
              className="inline-flex items-center rounded-full border px-4 py-2 text-[11px] font-semibold tracking-[0.16em] uppercase"
              style={{
                borderColor: riderAccent.softBorder,
                backgroundColor: riderAccent.soft,
                color: riderAccent.softText,
              }}
            >
              {heroContent.eyebrow}
            </span>

            <h1
              className="mt-5 text-balance text-4xl leading-tight font-semibold tracking-tight sm:text-5xl lg:text-6xl"
              style={{ color: ukdriveTheme.colors.textStrong }}
            >
              {heroContent.title}
            </h1>

            <p
              className="mt-5 max-w-xl text-pretty text-base leading-relaxed sm:text-lg"
              style={{ color: ukdriveTheme.colors.textMuted }}
            >
              {heroContent.description}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button
                asChild
                className="h-12 rounded-full px-6 text-sm font-semibold text-white transition-colors duration-200 hover:brightness-105"
                style={{ backgroundColor: riderAccent.solid }}
              >
                <Link href={heroContent.primaryCta.href}>
                  {heroContent.primaryCta.label}
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="h-12 rounded-full bg-white px-6 text-sm transition-colors duration-200 hover:bg-[#FFF7F2]"
                style={{
                  borderColor: driverAccent.softBorder,
                  color: driverAccent.solid,
                }}
              >
                <Link href={heroContent.secondaryCta.href}>
                  {heroContent.secondaryCta.label}
                </Link>
              </Button>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3 text-sm">
              {heroContent.proofPoints.map((proof) => {
                const palette = accentPalettes[proof.tone];

                return (
                  <div
                    key={proof.label}
                    className="rounded-full border px-3 py-1.5"
                    style={{
                      borderColor: palette.softBorder,
                      backgroundColor: palette.soft,
                      color: ukdriveTheme.colors.textBody,
                    }}
                  >
                    {proof.label}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative flex items-center justify-center lg:justify-end">
            <div
              className="absolute inset-x-8 top-8 h-56 rounded-full blur-2xl"
              style={{
                background: `radial-gradient(circle, ${riderAccent.darkRing}, ${driverAccent.darkRing}, transparent 70%)`,
              }}
            />
            <div
              className="relative w-full max-w-[330px] overflow-hidden rounded-[2rem] border bg-white p-2 shadow-[0_24px_70px_-32px_rgba(17,24,39,0.35)]"
              style={{ borderColor: ukdriveTheme.colors.border }}
            >
              <div
                className="relative aspect-[726/1600] w-full overflow-hidden rounded-[1.7rem] border bg-white"
                style={{ borderColor: ukdriveTheme.colors.borderSoft }}
              >
                <Image
                  src="/assets/landingScreen.jpeg"
                  alt="UKDrive landing app screen"
                  fill
                  priority
                  sizes="(max-width: 768px) 80vw, 330px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
