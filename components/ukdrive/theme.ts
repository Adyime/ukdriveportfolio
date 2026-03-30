export type AccentTone = "rider" | "driver" | "info" | "success";

type AccentPalette = {
  solid: string;
  soft: string;
  softBorder: string;
  softText: string;
  gradientFrom: string;
  gradientTo: string;
  darkRing: string;
};

export const ukdriveTheme = {
  colors: {
    rider: "#F36D14",
    driver: "#EA580C",
    info: "#FB923C",
    success: "#F59E0B",
    canvas: "#FFFFFF",
    surface: "#FFFFFF",
    surfaceAlt: "#FFF7F2",
    border: "#E5E7EB",
    borderSoft: "#FDE8D8",
    textStrong: "#111827",
    textBody: "#4B5563",
    textMuted: "#6B7280",
    darkCanvas: "#FFFFFF",
    darkSurface: "#FFF7F2",
    darkSurfaceAlt: "#FFF0E8",
    darkBorder: "#FDE8D8",
    darkText: "#111827",
    darkBody: "#4B5563",
    darkMuted: "#6B7280",
    darkSubtle: "#9CA3AF",
  },
  typography: {
    heading: "Figtree",
    body: "Figtree",
    mono: "Geist Mono",
  },
  layout: {
    container: "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8",
    section: "py-16 sm:py-20 lg:py-24",
    gridGap: "gap-10 lg:gap-14",
  },
  radius: {
    card: "rounded-2xl",
    button: "rounded-full",
    mockup: "rounded-[2.2rem]",
  },
  motion: {
    fast: "duration-200",
    base: "duration-300",
  },
  accessibility: [
    "Color contrast stays above WCAG AA in both light and dark sections.",
    "Keyboard focus states stay visible on all CTA buttons and links.",
    "Motion is reduced when the user enables reduced-motion preferences.",
  ],
} as const;

export const accentPalettes: Record<AccentTone, AccentPalette> = {
  rider: {
    solid: "#F36D14",
    soft: "#FFF0E8",
    softBorder: "#FDE8D8",
    softText: "#B45309",
    gradientFrom: "#F36D14",
    gradientTo: "#F59E0B",
    darkRing: "rgba(243,109,20,0.36)",
  },
  driver: {
    solid: "#EA580C",
    soft: "#FFF7ED",
    softBorder: "#FED7AA",
    softText: "#C2410C",
    gradientFrom: "#F36D14",
    gradientTo: "#EA580C",
    darkRing: "rgba(234,88,12,0.3)",
  },
  info: {
    solid: "#FB923C",
    soft: "#FFF2E8",
    softBorder: "#FED7AA",
    softText: "#C2410C",
    gradientFrom: "#FB923C",
    gradientTo: "#F36D14",
    darkRing: "rgba(251,146,60,0.3)",
  },
  success: {
    solid: "#F59E0B",
    soft: "#FFFBEB",
    softBorder: "#FDE68A",
    softText: "#B45309",
    gradientFrom: "#F59E0B",
    gradientTo: "#F36D14",
    darkRing: "rgba(245,158,11,0.3)",
  },
};

const accentOrder: AccentTone[] = ["rider", "driver", "info", "success"];

export function getAccentToneByIndex(index: number): AccentTone {
  const normalized = ((index % accentOrder.length) + accentOrder.length) % accentOrder.length;
  return accentOrder[normalized]!;
}

export const ukdriveUi = {
  sectionLabel: "text-[11px] font-semibold tracking-[0.16em] uppercase",
  sectionHeading: "mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl",
  sectionBody: "mt-4 text-pretty text-base leading-relaxed",
  lightCard:
    "rounded-2xl border border-[#E5E7EB] bg-white shadow-[0_20px_45px_-36px_rgba(17,24,39,0.45)] transition-shadow duration-300",
  darkCard:
    "rounded-2xl border border-[#FDE8D8] bg-[#FFF7F2] transition-colors duration-300",
  cardHover: "hover:border-[#D1D5DB] hover:shadow-[0_26px_55px_-38px_rgba(17,24,39,0.5)]",
} as const;
