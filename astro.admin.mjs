import react from "@astrojs/react";
import keystatic from "@keystatic/astro";
import site from "./astro.config.mjs";

// Only npm run admin loads these local, writable routes.
export default {
  ...site,
  server: { host: "127.0.0.1", port: 4322 },
  integrations: [react(), keystatic()],
  vite: { ...site.vite, cacheDir: "node_modules/.vite-keystatic", server: { strictPort: true } },
};
