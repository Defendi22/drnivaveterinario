import type { NextRequest } from "next/server";

const html = `<!doctype html>
<html lang="pt-BR">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><meta name="robots" content="noindex"><title>Página removida | Dr. Niva, Itu</title>
<style>body{margin:0;min-height:100vh;display:grid;place-content:center;padding:1.5rem;background:#fff;color:#14212a;font:1.125rem/1.55 system-ui,sans-serif}h1{margin:0;font-weight:500;font-size:2.5rem;line-height:1.08;letter-spacing:-.035em}a{color:inherit;font-weight:600;display:inline-block;padding:.75rem 0}</style></head>
<body><main><h1>Esta página foi removida</h1><p>Ela fazia parte do site antigo e não volta mais.</p><a href="/">Ir para o site da Dr. Niva</a></main></body>
</html>`;

/** Páginas de demonstração do WordPress antigo: 410 (removidas de vez), para saírem do Google. */
export function proxy(request: NextRequest) {
  return new Response(request.method === "HEAD" ? null : html, {
    status: 410,
    headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=86400" },
  });
}

// O Next exige valores constantes aqui. Estes caminhos não podem coincidir com páginas do site.
export const config = {
  matcher: [
    "/pagina-exemplo/:barra*",
    "/ola-mundo/:barra*",
    "/winter-destinations/:barra*",
    "/rocky-mountains/:barra*",
    "/winter-travel-guide/:barra*",
    "/river-activities/:barra*",
    "/summer-in-new-zealand/:barra*",
    "/green-fields-for-biking/:barra*",
    "/category/:nome(biking|camping|hiking|surfing|sem-categoria)/:barra*",
  ],
};
