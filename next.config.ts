import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // node_modules y .next son symlinks a *.nosync (iCloud); fijamos la raíz para el tracing.
  outputFileTracingRoot: path.join(__dirname),
  turbopack: {
    root: path.join(__dirname),
    // Turbopack solo silencia avisos de rutas "node_modules"; con el symlink .nosync hay que hacerlo a mano.
    ignoreIssue: [{ path: "**/node_modules.nosync/**" }],
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
