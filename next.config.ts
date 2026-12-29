import type { NextConfig } from "next";

/** Site 100% estático: `npm run build` grava tudo em `out/`. Redirecionamentos e cabeçalhos ficam em `render.yaml`. */
const nextConfig: NextConfig = {
  output: "export",
  // As larguras têm de ser as mesmas de `scripts/fotos.mjs`, que gera os arquivos.
  images: { loader: "custom", loaderFile: "./src/lib/imagem.ts", imageSizes: [96, 192, 384], deviceSizes: [640, 828, 1080, 1600] },
  devIndicators: false,
  turbopack: { rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } } },
};

export default nextConfig;
