export const brandTokens = {
  primaryRed: "#A3162E",
  primaryRedDark: "#7F1023",
  primaryRedSoft: "#F5E9EB",
  white: "#FCFCFA",
  offWhite: "#F5F5F3",
  charcoal: "#0F0F11",
  graphite: "#1A1A1D",
  steelGrey: "#D8D6D2",
  mutedGrey: "#666360",
} as const;

export type BrandToken = keyof typeof brandTokens;
