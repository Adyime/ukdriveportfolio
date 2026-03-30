import { aboutSection } from "./content";
import { CompleteStepIcon } from "./icons";
import { accentPalettes, ukdriveTheme, ukdriveUi } from "./theme";

export function AboutSection() {
  const riderAccent = accentPalettes.rider;

  return (
    <section id="about" className={ukdriveTheme.layout.section}>
      <div className={ukdriveTheme.layout.container}>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className={ukdriveUi.sectionLabel} style={{ color: riderAccent.softText }}>
              {aboutSection.eyebrow}
            </p>
            <h2 className={ukdriveUi.sectionHeading} style={{ color: ukdriveTheme.colors.textStrong }}>
              {aboutSection.title}
            </h2>
            <p className={ukdriveUi.sectionBody} style={{ color: ukdriveTheme.colors.textMuted }}>
              {aboutSection.summary}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {aboutSection.highlights.map((item) => {
                const accent = accentPalettes[item.tone];

                return (
                  <div
                    key={item.label}
                    className="inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-medium"
                    style={{
                      borderColor: accent.softBorder,
                      backgroundColor: accent.soft,
                      color: accent.softText,
                    }}
                  >
                    <CompleteStepIcon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </div>
                );
              })}
            </div>

            <article className={`${ukdriveUi.lightCard} mt-8 p-6 sm:p-7`}>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase" style={{ color: riderAccent.softText }}>
                {aboutSection.badge}
              </p>
              <p className="mt-4 text-sm leading-relaxed sm:text-base" style={{ color: ukdriveTheme.colors.textBody }}>
                {aboutSection.story}
              </p>
              <p className="mt-4 text-sm leading-relaxed sm:text-base" style={{ color: ukdriveTheme.colors.textBody }}>
                {aboutSection.localFirst}
              </p>
            </article>
          </div>

          <div className="space-y-4">
            <article className={`${ukdriveUi.lightCard} p-6 sm:p-7`}>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase" style={{ color: riderAccent.softText }}>
                UKDrive Hero
              </p>
              <h3 className="mt-3 text-xl font-semibold tracking-tight" style={{ color: ukdriveTheme.colors.textStrong }}>
                {aboutSection.identityTitle}
              </h3>
              <p className="mt-3 text-sm leading-relaxed sm:text-base" style={{ color: ukdriveTheme.colors.textMuted }}>
                {aboutSection.identityDescription}
              </p>
            </article>

            <article className={`${ukdriveUi.lightCard} p-6 sm:p-7`}>
              <h4 className="text-lg font-semibold" style={{ color: ukdriveTheme.colors.textStrong }}>
                {aboutSection.missionTitle}
              </h4>
              <p className="mt-2 text-sm leading-relaxed sm:text-base" style={{ color: ukdriveTheme.colors.textMuted }}>
                {aboutSection.mission}
              </p>

              <h4 className="mt-6 text-lg font-semibold" style={{ color: ukdriveTheme.colors.textStrong }}>
                {aboutSection.visionTitle}
              </h4>
              <p className="mt-2 text-sm leading-relaxed sm:text-base" style={{ color: ukdriveTheme.colors.textMuted }}>
                {aboutSection.vision}
              </p>
            </article>

            <article
              className="rounded-2xl border p-6 sm:p-7"
              style={{
                borderColor: riderAccent.softBorder,
                backgroundColor: riderAccent.soft,
              }}
            >
              <h4 className="text-lg font-semibold" style={{ color: riderAccent.softText }}>
                {aboutSection.valuesTitle}
              </h4>
              <p className="mt-2 text-sm leading-relaxed sm:text-base" style={{ color: ukdriveTheme.colors.textBody }}>
                {aboutSection.values}
              </p>

              <h4 className="mt-6 text-lg font-semibold" style={{ color: riderAccent.softText }}>
                {aboutSection.lookingAheadTitle}
              </h4>
              <p className="mt-2 text-sm leading-relaxed sm:text-base" style={{ color: ukdriveTheme.colors.textBody }}>
                {aboutSection.lookingAhead}
              </p>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
