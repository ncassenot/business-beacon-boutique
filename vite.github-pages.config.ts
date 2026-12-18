import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

// Separate from the KingHost-managed config: render only the five public pages.
export default defineConfig({
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  plugins: [
    tailwindcss(),
    tanstackStart({
      spa: { enabled: false },
      pages: ["/", "/empresa", "/assistencia-tecnica", "/produtos", "/contato"].map(
        (path) => ({ path }),
      ),
      prerender: {
        enabled: true,
        autoStaticPathsDiscovery: false,
        crawlLinks: false,
        autoSubfolderIndex: true,
        concurrency: 2,
        failOnError: true,
      },
      sitemap: { enabled: false },
    }),
    viteReact(),
  ],
});