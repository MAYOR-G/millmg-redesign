import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        mmg: {
          red: "#A3162E",
          dark: "#7F1023",
          soft: "#F5E9EB",
          charcoal: "#0F0F11",
          graphite: "#1A1A1D",
          steel: "#D8D6D2",
          muted: "#666360",
          offwhite: "#F5F5F3"
        }
      },
      maxWidth: {
        site: "1440px"
      },
      boxShadow: {
        industrial: "0 24px 64px rgba(15, 15, 17, 0.12)"
      }
    }
  },
  plugins: []
} satisfies Config;
