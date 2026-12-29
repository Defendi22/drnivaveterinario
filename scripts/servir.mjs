// Serve a pasta out/ como o Render: arquivos primeiro, depois as regras de render.yaml, depois 404.html.
// Uso: npm run start [-- porta]
import { createReadStream } from "node:fs";
import { readFile, stat } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

const raiz = fileURLToPath(new URL("../out/", import.meta.url));
const porta = Number(process.argv[2] ?? process.env.PORT ?? 3100);
const regras = new Map([...(await readFile(new URL("../render.yaml", import.meta.url), "utf8")).matchAll(/source: (\S+)\s+destination: (\S+)/g)].map((m) => [m[1], m[2]]));
const TIPOS = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".txt": "text/plain; charset=utf-8", ".xml": "application/xml", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".woff2": "font/woff2", ".pdf": "application/pdf", ".ico": "image/x-icon", ".json": "application/json" };
const arquivo = async (f) => ((await stat(f).catch(() => null))?.isFile() ? f : null);

createServer(async (req, res) => {
  let caminho;
  try { caminho = decodeURIComponent(new URL(req.url, "http://x").pathname); } catch { res.writeHead(400).end(); return; }
  const base = join(raiz, normalize(caminho));
  const achado = base.startsWith(raiz) && ((await arquivo(base)) ?? (await arquivo(join(base, "index.html"))) ?? (await arquivo(`${base.replace(/[\\/]$/, "")}.html`)));
  if (!achado && regras.has(caminho)) { res.writeHead(301, { location: regras.get(caminho) }).end(); return; }
  const f = achado || join(raiz, "404.html");
  res.writeHead(achado ? 200 : 404, { "content-type": TIPOS[extname(f)] ?? "application/octet-stream" });
  if (req.method === "HEAD") res.end(); else createReadStream(f).pipe(res);
}).listen(porta, () => console.log(`http://localhost:${porta}`));
