import type { NextConfig } from "next";
import path from "node:path";

/**
 * 301 desde las URLs que Google ya indexó del Shopify anterior.
 * Los destinos con ancla (#) los resuelve el navegador.
 */
const shopifyRedirects = [
  { source: "/products/:path*", destination: "/#servicios" },
  { source: "/collections/:path*", destination: "/#servicios" },
  { source: "/pages/precio", destination: "/#servicios" },
  { source: "/pages/:path*", destination: "/" },
  { source: "/blogs/:path*", destination: "/" },
  { source: "/policies/:path*", destination: "/privacidad" },
  { source: "/cart", destination: "/" },
  { source: "/account/:path*", destination: "/" },
  { source: "/search", destination: "/" },
];

const nextConfig: NextConfig = {
  async redirects() {
    return shopifyRedirects.map((r) => ({ ...r, permanent: true }));
  },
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
