import { defineConfig } from "tailwindcss/v4";

export default defineConfig({
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {},
  },
});
