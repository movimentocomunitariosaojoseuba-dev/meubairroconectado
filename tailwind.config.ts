import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
    "./utils/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        bairro: {
          amarelo: "#FFD400",
          preto: "#111111",
          branco: "#FFFFFF",
          cinza: "#F5F5F5",
          texto: "#444444"
        }
      }
    }
  },
  plugins: []
};

export default config;
