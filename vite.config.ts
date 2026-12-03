import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath, URL } from "node:url";

const host = process.env.FIGMA_DEV_SERVER_HOST || "0.0.0.0";
const port = parseInt(process.env.PORT || "8443", 10);
const base = process.env.GITHUB_ACTIONS === "true" ? "/tiempou-aplicacion/" : "/";

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  server: {
    host,
    port,
  },
  preview: {
    host,
    port,
  },
});
