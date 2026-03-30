import Link from "next/link";
import { Button } from "@/components/ui/button";
import { contactFields, contactSection, socialLinks } from "./content";
import { accentPalettes, ukdriveTheme, ukdriveUi } from "./theme";

export function ContactSection() {
  const riderAccent = accentPalettes.rider;

  return (
    <section id="contact" className={ukdriveTheme.layout.section}>
      <div className={ukdriveTheme.layout.container}>
        <div className="max-w-3xl">
          <p className={ukdriveUi.sectionLabel} style={{ color: riderAccent.softText }}>
            {contactSection.eyebrow}
          </p>
          <h2 className={ukdriveUi.sectionHeading} style={{ color: ukdriveTheme.colors.textStrong }}>
            {contactSection.title}
          </h2>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <aside className={`${ukdriveUi.lightCard} p-6 sm:p-7`}>
            <h3 className="text-xl font-semibold tracking-tight" style={{ color: ukdriveTheme.colors.textStrong }}>
              {contactSection.getInTouchTitle}
            </h3>
            <p className="mt-3 text-sm leading-relaxed sm:text-base" style={{ color: ukdriveTheme.colors.textMuted }}>
              {contactSection.getInTouchDescription}
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {contactSection.methods.map((item) => {
                const accent = accentPalettes[item.tone];
                const Icon = item.icon;

                return (
                  <article
                    key={item.title}
                    className="rounded-2xl border p-4"
                    style={{
                      borderColor: accent.softBorder,
                      backgroundColor: accent.soft,
                    }}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className="mt-0.5 flex h-9 w-9 items-center justify-center rounded-full border"
                        style={{ borderColor: accent.softBorder, color: accent.softText }}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold tracking-[0.12em] uppercase" style={{ color: accent.softText }}>
                          {item.title}
                        </p>
                        {item.href ? (
                          <Link
                            href={item.href}
                            className="mt-1 block text-sm font-medium transition-colors duration-200 hover:text-[#C2410C] sm:text-base"
                            style={{ color: ukdriveTheme.colors.textBody }}
                          >
                            {item.value}
                          </Link>
                        ) : (
                          <p className="mt-1 text-sm font-medium sm:text-base" style={{ color: ukdriveTheme.colors.textBody }}>
                            {item.value}
                          </p>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="mt-7 rounded-2xl border bg-white p-5" style={{ borderColor: riderAccent.softBorder }}>
              <h4 className="text-sm font-semibold" style={{ color: ukdriveTheme.colors.textStrong }}>
                {contactSection.connectTitle}
              </h4>
              <p className="mt-2 text-sm leading-relaxed" style={{ color: ukdriveTheme.colors.textMuted }}>
                {contactSection.connectDescription}
              </p>
              <div className="mt-4 flex items-center gap-3" style={{ color: riderAccent.softText }}>
                {socialLinks.map((item) => {
                  const Icon = item.icon;

                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="flex h-9 w-9 items-center justify-center rounded-full border bg-white transition-colors duration-200 hover:bg-[#FFF7F2]"
                      style={{ borderColor: riderAccent.softBorder }}
                      aria-label={item.label}
                    >
                      <Icon className="h-4 w-4" />
                    </Link>
                  );
                })}
              </div>
            </div>

          </aside>

          <article className={`${ukdriveUi.lightCard} p-6 sm:p-7`}>
            <h3 className="text-xl font-semibold tracking-tight" style={{ color: ukdriveTheme.colors.textStrong }}>
              {contactSection.formTitle}
            </h3>
            <p className="mt-3 text-sm leading-relaxed sm:text-base" style={{ color: ukdriveTheme.colors.textMuted }}>
              {contactSection.formDescription}
            </p>

            <form className="mt-6 grid gap-4 sm:grid-cols-2">
              {contactFields.map((field) => {
                const sharedClassName =
                  "mt-1.5 w-full rounded-xl border bg-white px-3.5 py-3 text-sm outline-none transition-shadow duration-200 focus-visible:border-[#F36D14] focus-visible:ring-2 focus-visible:ring-[#F36D14]/30";
                const fieldStyle = {
                  borderColor: ukdriveTheme.colors.border,
                  color: ukdriveTheme.colors.textBody,
                };

                return (
                  <label
                    key={field.id}
                    className={field.type === "textarea" ? "sm:col-span-2" : ""}
                  >
                    <span className="text-sm font-medium" style={{ color: ukdriveTheme.colors.textBody }}>
                      {field.label}
                      {field.required ? " *" : ""}
                    </span>
                    {field.type === "textarea" ? (
                      <textarea
                        id={field.id}
                        name={field.id}
                        rows={5}
                        required={field.required}
                        placeholder={field.placeholder}
                        className={sharedClassName}
                        style={fieldStyle}
                      />
                    ) : (
                      <input
                        id={field.id}
                        name={field.id}
                        type={field.type}
                        required={field.required}
                        placeholder={field.placeholder}
                        className={sharedClassName}
                        style={fieldStyle}
                      />
                    )}
                  </label>
                );
              })}

              <div className="sm:col-span-2">
                <Button
                  type="button"
                  className="h-11 rounded-full px-7 text-sm font-semibold transition-colors duration-200 hover:brightness-105"
                  style={{ backgroundColor: riderAccent.solid, color: "#FFFFFF" }}
                >
                  {contactSection.formSubmitLabel}
                </Button>
              </div>
            </form>
          </article>
        </div>

        <article className={`${ukdriveUi.lightCard} mt-6 p-6 sm:p-7`}>
          <h3 className="text-lg font-semibold tracking-tight" style={{ color: ukdriveTheme.colors.textStrong }}>
            {contactSection.mapTitle}
          </h3>
          <div className="mt-3 overflow-hidden rounded-2xl border" style={{ borderColor: riderAccent.softBorder }}>
            <iframe
              title="UKDrive office location map"
              src={contactSection.mapEmbedUrl}
              className="h-72 w-full sm:h-80 lg:h-96"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <Button
            asChild
            variant="outline"
            className="mt-4 h-10 rounded-full px-5 text-sm font-medium transition-colors duration-200 hover:bg-[#FFF7F2]"
            style={{ borderColor: riderAccent.softBorder, color: riderAccent.softText }}
          >
            <Link href={contactSection.mapCta.href} target="_blank" rel="noreferrer">
              {contactSection.mapCta.label}
            </Link>
          </Button>
        </article>
      </div>
    </section>
  );
}
