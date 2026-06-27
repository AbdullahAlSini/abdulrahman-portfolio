import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#18264A",
          50: "#EEF1F8",
          100: "#D4DBEC",
          200: "#A9BEEA",
          300: "#7D93C2",
          400: "#4F6299",
          500: "#2C3E6B",
          600: "#18264A",
          700: "#121C39",
          800: "#0D1428",
          900: "#070B16",
        },
        secondary: {
          DEFAULT: "#A9BEEA",
          light: "#D4DEF6",
          dark: "#7691CC",
        },
        accent: {
          DEFAULT: "#BDEFE6",
          light: "#DAF8F2",
          dark: "#8FDFD0",
        },
        canvas: "#F8F8F8",
        canvasDark: "#0D1428",
        ink: "#2E2E2E",
      },
      fontFamily: {
        arabic: ["var(--font-ibm-plex-arabic)", "sans-serif"],
        sans: ["var(--font-inter)", "sans-serif"],
      },
      borderRadius: {
        brand: "16px",
      },
      backgroundImage: {
        "geo-pattern": "url('/patterns/geo-pattern.svg')",
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
      },
      boxShadow: {
        soft: "0 10px 40px -10px rgba(24, 38, 74, 0.15)",
        glow: "0 0 40px rgba(189, 239, 230, 0.35)",
        card: "0 4px 24px rgba(24, 38, 74, 0.08)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-18px)" },
        },
        gradientShift: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        gradientShift: "gradientShift 8s ease infinite",
        marquee: "marquee 30s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
