# UKDrive Portfolio Master Design System

## Product Intent

- Product type: Ride-sharing and local mobility landing page
- Core audience: Passengers, driver partners, and local delivery users
- Promise: Book quickly, track live, verify safely, and pay flexibly
- Brand behavior: Local-first, trustworthy, transparent, and community-oriented

## Color Source of Truth (UKDrive Passenger Theme)

| Role | Hex | Usage |
|------|-----|-------|
| Primary | `#F36D14` | Main CTAs and primary highlights |
| Deep Accent | `#EA580C` | High-emphasis state and secondary CTAs |
| Warm Accent | `#FB923C` | Supporting highlights |
| Amber Accent | `#F59E0B` | Positive/attention state |
| Canvas | `#FFFFFF` | Main page background |
| Surface Soft | `#FFF7F2` | Elevated section cards |
| Border Soft | `#FDE8D8` | Themed borders and chips |
| Text Strong | `#111827` | Headings and important copy |
| Text Body | `#4B5563` | Body text |
| Text Muted | `#6B7280` | Secondary text |

## Typography

- Heading: Figtree
- Body: Figtree
- Mono: Geist Mono

## Layout System

- Container: `max-w-6xl` with responsive side paddings
- Section spacing: `py-16 sm:py-20 lg:py-24`
- Page flow:
  1. Hero
  2. About
  3. Features
  4. App Showcase
  5. How It Works
  6. Stats + Trust
  7. CTA + Footer

## Component Rules

- Use SVG icons only (no emoji icons)
- Maintain focus-visible states for keyboard users
- Avoid layout-shifting hover transforms
- Keep motion subtle and respect `prefers-reduced-motion`
- Test responsiveness at 375px, 768px, 1024px, 1440px

## Data Architecture

- `components/ukdrive/theme.ts`
  - Color tokens, accent palettes, layout/motion primitives
- `components/ukdrive/content.ts`
  - Section copy and reusable data for Hero/About/Features/Showcase/Trust/Footer
- `components/ukdrive/design-system.ts`
  - Barrel export for shared content/theme modules

## Accessibility + Motion

- Global reduced-motion fallback defined in `app/globals.css`
- Contrast maintained for light theme surfaces and text
- Interactive controls use clear hover/focus feedback
