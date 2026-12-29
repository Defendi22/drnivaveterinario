// Lê os endereços do site antigo em src/data, a única fonte da lista.
import { readFile } from "node:fs/promises";

const ler = (f) => readFile(new URL(`../${f}`, import.meta.url), "utf8");

/** Pares [endereço antigo, endereço novo]. */
export async function enderecosAntigos() {
  const paginas = [...(await ler("src/data/redirecionamentos.ts")).matchAll(/"(\/[^"]+)":\s*"(\/[^"]+)"/g)].map((m) => [m[1], m[2]]);
  const esp = [...(await ler("src/data/especialidades.ts")).matchAll(/slug:\s*"([^"]+)",\s*antigo:\s*"([^"]+)"/g)].map((m) => [m[2], `/especialidades/${m[1]}`]);
  if (paginas.length < 12 || esp.length < 23) throw new Error(`Lista de endereços antigos incompleta: ${paginas.length} páginas e ${esp.length} especialidades (o mínimo é 12 e 23)`);
  return [...paginas, ...esp];
}
