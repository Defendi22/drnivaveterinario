// Grava render.yaml, a configuração do Render. Rode `npm run render` depois de mudar os endereços antigos.
import { writeFile } from "node:fs/promises";
import { enderecosAntigos } from "./enderecos-antigos.mjs";

const regras = (await enderecosAntigos()).flatMap(([de, para]) => [de, `${de}/`].map((s) => `      - type: redirect\n        source: ${s}\n        destination: ${para}`));
const cabecalho = (path, name, value) => `      - path: ${path}\n        name: ${name}\n        value: ${value}`;

await writeFile(new URL("../render.yaml", import.meta.url), `# Gerado por \`npm run render\`. Não edite à mão.
services:
  - type: web
    name: drnivaveterinario
    runtime: static
    branch: main
    buildCommand: npm ci --include=dev && npm run build
    staticPublishPath: ./out
    envVars:
      - key: NODE_VERSION
        value: 24.16.0
      - key: SKIP_INSTALL_DEPS
        value: "true"
    headers:
${[
    cabecalho("/_next/static/*", "Cache-Control", "public, max-age=31536000, immutable"),
    cabecalho("/leves/*", "Cache-Control", "public, max-age=604800"),
    cabecalho("/*", "X-Content-Type-Options", "nosniff"),
    cabecalho("/*", "Referrer-Policy", "strict-origin-when-cross-origin"),
  ].join("\n")}
    # Endereços do site antigo, com e sem barra no fim (301)
    routes:
${regras.join("\n")}
`);
console.log(`render.yaml: ${regras.length} regras.`);
