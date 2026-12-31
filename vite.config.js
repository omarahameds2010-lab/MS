import { defineConfig } from "vite";

// Relative base so the production build works under any sub-path,
// e.g. GitHub Pages project sites: https://<user>.github.io/MS/
export default defineConfig({
  base: "./",
  build: {
    chunkSizeWarningLimit: 900,
  },
});
