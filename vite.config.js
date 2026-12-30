import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages serves the site from /<repository name>/
export default defineConfig({
  plugins: [react()],
  base: "/beenex-demo-react-pls-ignore/",
});
