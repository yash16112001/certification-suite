import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import { tanstackRouter } from "@tanstack/router-plugin/vite";

// Plain static single-page app, suitable for GitHub Pages.
// VITE_BASE is set by the GitHub Actions workflow ("/<repo-name>/" for project sites).
export default defineConfig({
  base: process.env["VITE_BASE"] || "/",
  plugins: [
    tanstackRouter({ target: "react", autoCodeSplitting: false }),
    react(),
    tailwindcss(),
    tsconfigPaths(),
  ],
  build: { outDir: "dist" },
});
