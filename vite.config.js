import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { imagetools } from "vite-imagetools";
import { getAllRoutes } from "./src/data/routesManifest.js";

export default defineConfig({
  plugins: [react(), imagetools()],
  ssgOptions: {
    includedRoutes() {
      return getAllRoutes();
    },
  },
  build: {
    cssCodeSplit: true,
    target: ["es2022", "chrome100", "safari15", "firefox100", "edge100"],
    rollupOptions: {
      output: {
        assetFileNames: (assetInfo) => {
          if (assetInfo.name && assetInfo.name.endsWith(".woff2")) {
            return "assets/fonts/[name][extname]";
          }
          if (assetInfo.name && assetInfo.name.includes("hero-portrait")) {
            return "assets/images/[name][extname]";
          }
          if (assetInfo.name && assetInfo.name.includes("RafifSavaAdyvkaPratama_CV")) {
            return "assets/[name][extname]";
          }
          return "assets/[name]-[hash][extname]";
        },
        manualChunks(id) {
          if (id.endsWith(".css") || id.includes(".css?")) return;
          if (id.includes("src/data/chatbotKnowledge")) return "chatbot-knowledge";
          if (id.includes("src/data/chatbotSuggestions")) return "chatbot-suggestions";
          if (id.includes("src/data/projectDetails")) return "project-details";
          if (!id.includes("node_modules")) return;
          if (id.includes("react-router")) return "router";
          if (
            id.includes("react-dom") ||
            id.includes("/react/") ||
            id.includes("scheduler")
          ) {
            return "react";
          }
          if (id.match(/framer-motion|motion-dom|motion-utils/)) {
            return "motion";
          }
          return "vendor";
        },
      },
    },
  },
});
