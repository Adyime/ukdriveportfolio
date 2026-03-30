import { featureItems, featureSection } from "./content";
import { accentPalettes, ukdriveTheme, ukdriveUi } from "./theme";

export function FeaturesSection() {
  const riderAccent = accentPalettes.rider;

  return (
    <section id="features" className={ukdriveTheme.layout.section}>
      <div className={ukdriveTheme.layout.container}>
        <div className="mx-auto max-w-2xl text-center">
          <p
            className={ukdriveUi.sectionLabel}
            style={{ color: riderAccent.softText }}
          >
            {featureSection.eyebrow}
          </p>
          <h2
            className={ukdriveUi.sectionHeading}
            style={{ color: ukdriveTheme.colors.textStrong }}
          >
            {featureSection.title}
          </h2>
          <p
            className={ukdriveUi.sectionBody}
            style={{ color: ukdriveTheme.colors.textMuted }}
          >
            {featureSection.description}
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featureItems.map((feature) => {
            const Icon = feature.icon;
            const palette = accentPalettes[feature.tone];

            return (
              <article
                key={feature.title}
                className={`${ukdriveUi.lightCard} ${ukdriveUi.cardHover} p-6 sm:p-7`}
              >
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-xl border"
                  style={{
                    borderColor: palette.softBorder,
                    backgroundColor: palette.soft,
                    color: palette.solid,
                  }}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3
                  className="mt-5 text-lg font-semibold"
                  style={{ color: ukdriveTheme.colors.textStrong }}
                >
                  {feature.title}
                </h3>
                <p
                  className="mt-2 text-sm leading-relaxed"
                  style={{ color: ukdriveTheme.colors.textMuted }}
                >
                  {feature.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
