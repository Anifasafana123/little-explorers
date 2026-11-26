import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./games/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        mint: {
          50: "#F0FDF9",
          100: "#CCFBF1",
          200: "#99F6E4",
          300: "#5EEAD4",
          400: "#2DD4BF",
          500: "#14B8A6",
          600: "#0D9488",
        },
        sunny: {
          100: "#FEF9C3",
          300: "#FDE047",
          400: "#FACC15",
          500: "#EAB308",
        },
        coral: {
          100: "#FFE4E6",
          300: "#FDA4AF",
          400: "#FB7185",
          500: "#F43F5E",
        },
        skykid: {
          100: "#E0F2FE",
          300: "#7DD3FC",
          400: "#38BDF8",
          500: "#0EA5E9",
        },
        lavender: {
          100: "#F3E8FF",
          300: "#D8B4FE",
          400: "#C084FC",
          500: "#A855F7",
        },
      },
      borderRadius: {
        "3xl": "1.75rem",
        "4xl": "2.25rem",
      },
      boxShadow: {
        clay: "0 10px 25px -5px rgba(0, 0, 0, 0.08), inset 0 -6px 0 rgba(0, 0, 0, 0.12), inset 0 4px 8px rgba(255, 255, 255, 0.7)",
        "clay-sm": "0 6px 14px -3px rgba(0, 0, 0, 0.08), inset 0 -4px 0 rgba(0, 0, 0, 0.12), inset 0 3px 6px rgba(255, 255, 255, 0.7)",
        "clay-pressed": "0 2px 6px rgba(0, 0, 0, 0.1), inset 0 3px 6px rgba(0, 0, 0, 0.15)",
      },
      animation: {
        "bounce-slow": "bounce 2.5s infinite",
        wiggle: "wiggle 1s ease-in-out infinite",
        float: "float 3s ease-in-out infinite",
        pop: "pop 0.35s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
        shake: "shake 0.45s ease-in-out",
      },
      keyframes: {
        wiggle: {
          "0%, 100%": { transform: "rotate(-4deg)" },
          "50%": { transform: "rotate(4deg)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        pop: {
          "0%": { transform: "scale(0.8)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
        shake: {
          "0%, 100%": { transform: "translateX(0)" },
          "20%": { transform: "translateX(-8px)" },
          "40%": { transform: "translateX(8px)" },
          "60%": { transform: "translateX(-6px)" },
          "80%": { transform: "translateX(6px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
