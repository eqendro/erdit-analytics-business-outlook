import type { NextConfig } from "next";
import { existsSync } from "node:fs";

const localBrand = "./src/config/private/privateBrand.local.ts";
const localTheme = "./src/config/private/privateTheme.local.css";
const privateBrandEnabled = process.env.PRIVATE_BRAND_ENABLED === "true"
  && existsSync(localBrand)
  && existsSync(localTheme);

const nextConfig: NextConfig = {
  env: {
    PRIVATE_BRAND_AVAILABLE: String(privateBrandEnabled),
  },
  turbopack: {
    resolveAlias: {
      "@private-brand": privateBrandEnabled
        ? localBrand
        : "./src/config/brands/privateBrandFallback.ts",
      "@private-theme": privateBrandEnabled
        ? localTheme
        : "./src/styles/privateThemeFallback.css",
    },
  },
};

export default nextConfig;
