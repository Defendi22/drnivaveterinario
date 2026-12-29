import type { NextConfig } from "next";
import { redirecionamentos } from "./src/data/redirecionamentos";

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"], qualities: [75], minimumCacheTTL: 2678400 },
  redirects: () => redirecionamentos,
  poweredByHeader: false,
  devIndicators: false,
  turbopack: { rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } } },
};

export default nextConfig;
