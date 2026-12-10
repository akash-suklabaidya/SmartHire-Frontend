/**
 * SmartHire design tokens mirrored from the Figma Foundations Canvas.
 * Keep in sync with CSS custom properties in src/app/globals.css.
 */
export const COLORS = {
  ink: "#172640",
  brand: "#3357C7",
  brandDark: "#26439E",
  brandTint: "#EDF2FC",
  canvas: "#F6F8FB",
  surface: "#FFFFFF",
  border: "#E1E6EE",
  success: "#148C59",
  warning: "#B36E1A",
  error: "#BA383F",
  insight: "#6E52B5",
} as const;

export const TYPOGRAPHY = {
  pageTitle: { size: "32px", weight: 700 },
  sectionHeading: { size: "22px", weight: 600 },
  cardTitle: { size: "16px", weight: 600 },
  body: { size: "14px - 15px", weight: 400 },
  metadata: { size: "12px", weight: 500 },
} as const;

export type SmartHireColor = keyof typeof COLORS;
