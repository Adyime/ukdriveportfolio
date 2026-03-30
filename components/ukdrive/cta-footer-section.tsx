import Link from "next/link";
import { Button } from "@/components/ui/button";
import { footerContent, footerGroups, socialLinks } from "./content";
import { accentPalettes, ukdriveTheme } from "./theme";

export function CtaFooterSection() {
  const riderAccent = accentPalettes.rider;

  return (
    <section id="cta" className={ukdriveTheme.layout.section}>
      <div className={ukdriveTheme.layout.container}>
        <div
          className="rounded-3xl border p-7 shadow-[0_25px_70px_-40px_rgba(243,109,20,0.35)] sm:p-10"
          style={{
            borderColor: riderAccent.softBorder,
            background:
              "linear-gradient(135deg, #FFFFFF 0%, #FFF8F3 52%, #FFF0E8 100%)",
          }}
        >
          <p
            className="text-xs font-medium tracking-[0.16em] uppercase"
            style={{ color: riderAccent.softText }}
          >
            {footerContent.eyebrow}
          </p>
          <h2
            className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl"
            style={{ color: ukdriveTheme.colors.textStrong }}
          >
            {footerContent.title}
          </h2>
          <p
            className="mt-4 max-w-2xl text-sm leading-relaxed sm:text-base"
            style={{ color: ukdriveTheme.colors.textMuted }}
          >
            {footerContent.description}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button
              asChild
              className="h-12 cursor-pointer rounded-full px-6 text-sm font-semibold transition-colors duration-200 hover:brightness-105"
              style={{
                backgroundColor: riderAccent.solid,
                color: "#FFFFFF",
              }}
            >
              <Link href={footerContent.primaryCta.href}>
                {footerContent.primaryCta.label}
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-12 cursor-pointer rounded-full bg-white px-6 text-sm transition-colors duration-200 hover:bg-[#FFF7F2]"
              style={{
                borderColor: riderAccent.softBorder,
                color: riderAccent.softText,
              }}
            >
              <Link href={footerContent.secondaryCta.href}>
                {footerContent.secondaryCta.label}
              </Link>
            </Button>
          </div>

          <div
            className="mt-8 rounded-2xl border bg-white/90 p-4 text-xs leading-relaxed"
            style={{
              borderColor: riderAccent.softBorder,
              color: ukdriveTheme.colors.textMuted,
            }}
          >
            {ukdriveTheme.accessibility.join(" ")}
          </div>
        </div>

        <footer
          className="mt-12 border-t pt-8"
          style={{ borderColor: ukdriveTheme.colors.border }}
        >
          <div className="grid gap-10 md:grid-cols-[1.3fr_1fr]">
            <div>
              <p
                className="text-2xl font-semibold tracking-tight"
                style={{ color: ukdriveTheme.colors.textStrong }}
              >
                UKDrive
              </p>
              <p
                className="mt-3 max-w-sm text-sm leading-relaxed"
                style={{ color: ukdriveTheme.colors.textMuted }}
              >
                {footerContent.summary}
              </p>
              <div
                className="mt-5 flex items-center gap-3"
                style={{ color: riderAccent.softText }}
              >
                {socialLinks.map((item) => {
                  const Icon = item.icon;

                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border bg-white transition-colors duration-200 hover:bg-[#FFF7F2]"
                      style={{ borderColor: riderAccent.softBorder }}
                      aria-label={item.label}
                    >
                      <Icon className="h-4 w-4" />
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-3 gap-6">
              {footerGroups.map((group) => (
                <div key={group.title}>
                  <p
                    className="text-sm font-semibold"
                    style={{ color: ukdriveTheme.colors.textBody }}
                  >
                    {group.title}
                  </p>
                  <ul className="mt-3 space-y-2">
                    {group.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          className="text-sm transition-colors duration-200 hover:text-[#C2410C]"
                          style={{ color: ukdriveTheme.colors.textMuted }}
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div
            className="mt-8 border-t pt-5 text-xs"
            style={{
              borderColor: ukdriveTheme.colors.border,
              color: ukdriveTheme.colors.textMuted,
            }}
          >
            © {new Date().getFullYear()} UKDrive. All rights reserved.
          </div>
        </footer>
      </div>
    </section>
  );
}
