import { workflowSection, workflowSteps } from "./content";
import { accentPalettes, ukdriveTheme, ukdriveUi } from "./theme";

export function HowItWorksSection() {
  const riderAccent = accentPalettes.rider;

  return (
    <section id="how-it-works" className={ukdriveTheme.layout.section}>
      <div className={ukdriveTheme.layout.container}>
        <div className="mx-auto max-w-2xl text-center">
          <p
            className={ukdriveUi.sectionLabel}
            style={{ color: riderAccent.softText }}
          >
            {workflowSection.eyebrow}
          </p>
          <h2
            className={ukdriveUi.sectionHeading}
            style={{ color: ukdriveTheme.colors.textStrong }}
          >
            {workflowSection.title}
          </h2>
          <p
            className={ukdriveUi.sectionBody}
            style={{ color: ukdriveTheme.colors.textMuted }}
          >
            {workflowSection.description}
          </p>
        </div>

        <div className="relative mt-10 grid gap-4 lg:grid-cols-4">
          {workflowSteps.map((step, index) => {
            const Icon = step.icon;
            const palette = accentPalettes[step.tone];

            return (
              <article
                key={step.title}
                className={`${ukdriveUi.lightCard} ${ukdriveUi.cardHover} relative p-6 sm:p-7`}
              >
                <p
                  className="text-xs font-medium tracking-[0.15em] uppercase"
                  style={{ color: ukdriveTheme.colors.textMuted }}
                >
                  Step {index + 1}
                </p>
                <div
                  className="mt-4 flex h-11 w-11 items-center justify-center rounded-xl border"
                  style={{
                    borderColor: palette.softBorder,
                    backgroundColor: palette.soft,
                    color: palette.solid,
                  }}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3
                  className="mt-4 text-lg font-semibold"
                  style={{ color: ukdriveTheme.colors.textStrong }}
                >
                  {step.title}
                </h3>
                <p
                  className="mt-2 text-sm leading-relaxed"
                  style={{ color: ukdriveTheme.colors.textMuted }}
                >
                  {step.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
