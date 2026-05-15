import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#ede7f6",
          100: "#d1c4e9",
          200: "#b39ddb",
          300: "#9575cd",
          400: "#7e57c2",
          500: "#673ab7",
          600: "#311b92",
          700: "#26157a",
          800: "#1a0f5e",
          900: "#120a45",
        },
        teal: {
          400: "#26c6da",
          500: "#00bcd4",
          600: "#00acc1",
        },
      },
    },
  },
  plugins: [],
};
export default config;
