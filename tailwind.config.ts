import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#102033",
        sand: "#efe7db",
        ivory: "#fbf8f3",
        amber: "#b78a3d",
      },
      fontFamily: {
        serif: ["Georgia", "serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        card: "0 20px 60px rgba(16, 32, 51, 0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
