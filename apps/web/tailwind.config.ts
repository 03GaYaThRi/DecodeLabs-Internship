import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        rose: {
          50: "#fff5f8",
          100: "#ffe4ee",
          200: "#ffcadd",
          300: "#ff9fc2",
          400: "#ff68a0",
          500: "#f83b7f",
          600: "#e91e63",
          700: "#c80d4d",
          800: "#a50f43",
          900: "#8a123d"
        },
        sky: {
          400: "#6EC6FF"
        },
        ink: "#18222f",
        cream: "#fffaf8"
      },
      boxShadow: {
        soft: "0 20px 60px rgba(45, 26, 38, 0.09)",
        card: "0 14px 35px rgba(60, 30, 45, 0.08)"
      },
      borderRadius: {
        "4xl": "2rem"
      },
      backgroundImage: {
        "hero-glow": "radial-gradient(circle at 70% 20%, rgba(255,128,171,.35), transparent 30%), radial-gradient(circle at 15% 75%, rgba(110,198,255,.22), transparent 28%)"
      }
    }
  },
  plugins: []
};

export default config;
