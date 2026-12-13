import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],

  // GitHub Pages deploys to /SwastiDigital/ — all assets must be relative to this base
  base: "/SwastiDigital/",

  resolve: {
    alias: {
      "@": new URL("./src", import.meta.url).pathname,
    },
  },

  build: {
    target: "esnext",
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          if (
            id.includes("node_modules/react") ||
            id.includes("node_modules/react-dom") ||
            id.includes("react-router-dom")
          ) {
            return "react-vendor";
          }
          if (
            id.includes("node_modules/gsap") ||
            id.includes("node_modules/lenis")
          ) {
            return "animation-vendor";
          }
          if (id.includes("node_modules/lucide-react")) {
            return "ui-vendor";
          }
        },
      },
    },
  },

  server: {
    port: 5173,
    host: true,
  },
});
