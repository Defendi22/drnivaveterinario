// Gera as versões leves (WebP) das fotos em public/leves. Roda sozinho antes de `dev` e `build`.
// Só refaz o que mudou. As larguras têm de ser as mesmas de next.config.ts.
import { mkdir, readdir, stat, unlink } from "node:fs/promises";
import { availableParallelism } from "node:os";
import { basename, extname } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const LARGURAS = [96, 192, 384, 640, 828, 1080, 1600];
const pub = fileURLToPath(new URL("../public/", import.meta.url));
const destino = `${pub}leves/`;
const data = (f) => stat(f).then((s) => s.mtimeMs, () => 0);

await mkdir(destino, { recursive: true });
const origens = [...(await readdir(`${pub}fotos`)).map((f) => `${pub}fotos/${f}`), `${pub}marca/letreiro.png`].filter((f) => /\.(jpe?g|png)$/i.test(f));

const tarefas = [];
const validos = new Set();
for (const origem of origens) {
  const mudou = await data(origem);
  for (const largura of LARGURAS) {
    const nome = `${basename(origem, extname(origem))}-${largura}.webp`;
    if (validos.has(nome)) throw new Error(`Duas imagens com o mesmo nome: ${nome}`);
    validos.add(nome);
    if ((await data(destino + nome)) < mudou) tarefas.push({ origem, largura, saida: destino + nome });
  }
}
for (const f of await readdir(destino)) if (!validos.has(f)) await unlink(destino + f);

const total = tarefas.length;
sharp.concurrency(1);
await Promise.all(Array.from({ length: Math.min(6, availableParallelism()) }, async () => {
  for (let t; (t = tarefas.pop());) {
    // Nunca amplia: acima da largura original, repete o tamanho original.
    await sharp(t.origem).rotate().resize({ width: t.largura, withoutEnlargement: true }).webp({ quality: 78 }).toFile(t.saida);
  }
}));
console.log(`Fotos: ${total} versões geradas, ${validos.size - total} já prontas.`);
