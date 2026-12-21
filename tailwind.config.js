/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        canvas: "#FAFAF7",
        surface: "#FFFFFF",
        ink: {
          DEFAULT: "#1A1F1C",
          soft: "#4B544D",
          faint: "#7C857E",
        },
        line: "#E4E1D6",
        line2: "#EDEAE0",
        forest: {
          50: "#EAF3EF",
          100: "#CFE4DB",
          200: "#9FC8B6",
          400: "#2F7C64",
          500: "#0E5A4A",
          600: "#0A4438",
          700: "#073229",
        },
        marigold: {
          50: "#FBF1E1",
          100: "#F4DDB2",
          400: "#D6A13C",
          500: "#C08A2E",
          600: "#9B6E22",
        },
        rose: {
          500: "#B3492F",
        },
      },
      fontFamily: {
        display: ["'Manrope'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(26,31,28,0.04), 0 4px 14px rgba(26,31,28,0.05)",
        pop: "0 8px 30px rgba(26,31,28,0.12)",
      },
      borderRadius: {
        sm: "6px",
        md: "10px",
        lg: "14px",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: 0, transform: "translateY(8px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: 0 },
          "100%": { opacity: 1 },
        },
        shimmer: {
          "0%": { backgroundPosition: "-400px 0" },
          "100%": { backgroundPosition: "400px 0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.5s ease-out both",
        "fade-in": "fade-in 0.4s ease-out both",
        shimmer: "shimmer 1.6s linear infinite",
      },
    },
  },
  plugins: [],
};
