import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./pages/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}", "./app/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#F7F6F3",
        ink: "#1a1a1a",
        muted: "#6b6b6b",
        accent: "#8B0000",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "Times New Roman", "serif"],
      },
      spacing: {
        "8px": "8px",
        "16px": "16px",
        "24px": "24px",
        "40px": "40px",
        "64px": "64px",
      },
    },
  },
  plugins: [],
};
export default config;
