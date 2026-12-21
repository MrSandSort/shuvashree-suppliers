import { pages } from "./src/routes.js";
import { mkdir, copyFile } from "node:fs/promises";
import { resolve } from "node:path";
export default {
  plugins: [
    {
      name: "static-catalogue-pages",
      async writeBundle({ dir }) {
        // Each catalogue URL must work on static hosts without SPA rewrites.
        await Promise.all(
          pages.map(async (page) => {
            const folder = resolve(dir, page.slice(1));
            await mkdir(folder, { recursive: true });
            await copyFile(
              resolve(dir, "index.html"),
              resolve(folder, "index.html"),
            );
          }),
        );
      },
    },
  ],
  server: {
    fs: {
      deny: [
        ".env",
        ".env.*",
        "*.{crt,pem}",
        "**/.git/**",
        "**/*.xlsx",
        "**/*.pdf",
      ],
    },
  },
};
