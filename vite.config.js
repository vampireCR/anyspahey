import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Relative asset paths make the app work on GitHub Pages project URLs.
export default defineConfig({
  base: "./",
  plugins: [react()],
  server: { host: "0.0.0.0" }
});
