// Roda depois do `next build`. Deixa cada página em dois formatos (sobre.html e sobre/index.html),
// para o endereço abrir com ou sem barra no fim, em qualquer hospedagem estática.
import { copyFile, mkdir, readdir, rename, rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const out = fileURLToPath(new URL("../out/", import.meta.url));
const arquivos = (await readdir(out, { recursive: true })).map((f) => f.replaceAll("\\", "/"));

// No Windows, o Next grava o pré-carregamento em subpastas (__next.sobre/__PAGE__.txt),
// mas o navegador pede com pontos (__next.sobre.__PAGE__.txt). No Linux já sai certo.
const pastas = new Set();
for (const f of arquivos) {
  const m = f.match(/^(.*?)(__next\.[^/]+)\/(.+\.txt)$/);
  if (!m) continue;
  await rename(out + f, `${out}${m[1]}${m[2]}.${m[3].replaceAll("/", ".")}`);
  pastas.add(out + m[1] + m[2]);
}
for (const p of pastas) await rm(p, { recursive: true });

const paginas = arquivos
  .filter((f) => f.endsWith(".html") && !/(^|\/)(index|404|_not-found)\.html$/.test(f));
for (const p of paginas) {
  const pasta = `${out}${p.slice(0, -5)}`;
  await mkdir(pasta, { recursive: true });
  await copyFile(out + p, `${pasta}/index.html`);
}
console.log(`Site estático pronto em out/ (${paginas.length + 1} páginas).`);
