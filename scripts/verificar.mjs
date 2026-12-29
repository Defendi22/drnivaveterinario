// Verificação do site antes de publicar. Não instala nada: basta o Node 20 ou mais novo.
// Uso: npm run verificar                       (http://localhost:3100)
//      npm run verificar -- https://endereco   (qualquer outra cópia do site)
import { readFile } from "node:fs/promises";

const base = (process.argv[2] ?? "http://localhost:3100").replace(/\/$/, "");
const raiz = new URL("../", import.meta.url);

// Escritos aqui de propósito, sem ler src/data: assim um erro de digitação lá é apontado.
const WHATSAPP = ["5511953288650", "5511950910101"];
const TELEFONES = ["+551140135453", "+5511996616043"];

const PROIBIDOS = [
  ["[CONFIRMAR]", /\[\s*confirmar/gi],
  ["24 horas", /\b24\s*(?:h\b|hs\b|horas)/gi],
  ["plantão", /plant(?:ão|ões)/gi],
  ["sem riscos", /sem\s+(?:nenhum\s+)?riscos?\b/gi],
  ["indolor", /\bindolor(?:es)?\b/gi],
  ["lorem", /\blorem\b/gi],
  ["[Nome da Empresa]", /\[\s*nome da empresa/gi],
];
/** Únicos usos aceitos de um termo proibido: a página e o trecho exato onde ele pode aparecer. */
const EXCECOES = [
  // Política de Integridade, texto oficial sobre a rotina da equipe.
  { pagina: "/etica", termo: "plantão", trecho: "respeito aos horários, plantões e compromissos assumidos" },
];

const REMOVIDAS = [
  "/pagina-exemplo", "/ola-mundo", "/winter-destinations", "/rocky-mountains", "/winter-travel-guide",
  "/river-activities", "/summer-in-new-zealand", "/green-fields-for-biking",
  ...["biking", "camping", "hiking", "surfing", "sem-categoria"].map((c) => `/category/${c}`),
];

const falhas = [];
const falha = (grupo, texto) => falhas.push([grupo, texto]);

async function emLotes(itens, tarefa, n = 6) {
  const fila = [...itens];
  await Promise.all(Array.from({ length: n }, async () => {
    while (fila.length) await tarefa(fila.shift());
  }));
}

async function pedir(url, opcoes) {
  try {
    return await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(60_000), ...opcoes });
  } catch (e) {
    return { status: 0, headers: new Headers(), text: async () => "", erro: e.cause?.code ?? e.message };
  }
}

const entidades = { amp: "&", lt: "<", gt: ">", quot: '"', nbsp: " ", "#x27": "'", "#39": "'" };
const decodificar = (t) => t.replace(/&(amp|lt|gt|quot|nbsp|#x27|#39);/g, (_, e) => entidades[e]);

/** O que uma pessoa ou um buscador lê: texto, atributos (alt, descrição) e JSON-LD. */
function textoLegivel(html) {
  const jsonLd = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  const semCodigo = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<!--[\s\S]*?-->/g, "");
  const atributos = [...semCodigo.matchAll(/\s(?:alt|title|content|aria-label|placeholder)="([^"]*)"/g)].map((m) => m[1]);
  const texto = semCodigo.replace(/<\/?(?:strong|em|b|i|a|span)\b[^>]*>/g, "").replace(/<[^>]+>/g, " ");
  return decodificar([texto, ...atributos, ...jsonLd].join(" \n ")).replace(/\s+/g, " ");
}

async function enderecosDoSitemap() {
  const r = await pedir(`${base}/sitemap.xml`);
  if (r.status !== 200) {
    console.error(`Não consegui abrir ${base}/sitemap.xml (${r.erro ?? r.status}). O site está rodando?`);
    process.exit(1);
  }
  const locs = [...(await r.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => decodificar(m[1]));
  return [...new Set(locs.map((l) => new URL(l).pathname))];
}

async function redirecionamentos() {
  const ler = (f) => readFile(new URL(f, raiz), "utf8");
  const paginas = [...(await ler("src/data/redirecionamentos.ts")).matchAll(/"(\/[^"]+)":\s*"(\/[^"]+)"/g)].map((m) => [m[1], m[2]]);
  const esp = [...(await ler("src/data/especialidades.ts")).matchAll(/slug:\s*"([^"]+)",\s*antigo:\s*"([^"]+)"/g)].map((m) => [m[2], `/especialidades/${m[1]}`]);
  if (paginas.length < 12 || esp.length < 23) falha("Redirecionamento", `lista incompleta: ${paginas.length} páginas e ${esp.length} especialidades (o mínimo é 12 e 23)`);
  return [...paginas, ...esp];
}

// 1. Impeditivo legal
const dadosClinica = (await readFile(new URL("src/data/clinica.ts", raiz), "utf8")).replace(/\/\*[\s\S]*?\*\/|(?<!:)\/\/.*$/gm, "");
const rt = dadosClinica.match(/responsavelTecnico:\s*\{\s*nome:\s*"([^"]+)",\s*crmv:\s*"([^"]+)"/);
if (!rt) falha("IMPEDITIVO DE PUBLICAÇÃO", "falta o responsável técnico (nome e CRMV) em src/data/clinica.ts. A Resolução CFMV 1649/2025, art. 4º, § 3º, exige os dois na publicidade.");

// 2. Páginas do sitemap
const paginas = await enderecosDoSitemap();
const htmlDe = new Map();
const links = new Map(); // endereço interno -> páginas onde aparece
await emLotes(paginas, async (p) => {
  const r = await pedir(base + p);
  if (r.status !== 200) return falha("Página", `${p} respondeu ${r.erro ?? r.status}`);
  const html = await r.text();
  htmlDe.set(p, html);
  const texto = textoLegivel(html);

  for (const [termo, regra] of PROIBIDOS) {
    let alvo = texto;
    for (const e of EXCECOES) if (e.pagina === p && e.termo === termo) alvo = alvo.replaceAll(e.trecho, "");
    for (const m of alvo.matchAll(regra)) falha("Texto proibido", `${p}: "${termo}" em "…${alvo.slice(Math.max(0, m.index - 40), m.index + 50).trim()}…"`);
  }
  if (rt && !texto.includes(rt[1])) falha("Responsável técnico", `${p}: o nome não aparece na página`);

  for (const [, bruto] of html.matchAll(/<a\b[^>]*?\shref="([^"]*)"/g)) {
    const href = decodificar(bruto);
    if (/wa\.me|whatsapp\.com/i.test(href)) {
      const n = href.match(/^https:\/\/wa\.me\/(\d+)(?:\?|$)/)?.[1];
      if (!WHATSAPP.includes(n)) falha("WhatsApp", `${p}: ${href.slice(0, 80)}`);
    } else if (/^tel:/i.test(href)) {
      if (!TELEFONES.includes(href.slice(4))) falha("Telefone", `${p}: ${href}`);
    } else if (!/^(?:https?:|mailto:|\/\/)/i.test(href)) {
      const u = new URL(href, `http://site${p}`);
      const chave = u.pathname + u.hash;
      links.set(chave, (links.get(chave) ?? new Set()).add(p));
    }
  }
});

// 3. Links internos e âncoras
const estados = new Map();
await emLotes(new Set([...links.keys()].map((l) => l.split("#")[0])), async (p) => {
  if (htmlDe.has(p)) return estados.set(p, 200);
  const r = await pedir(base + p);
  estados.set(p, r.status);
  if (r.status === 200 && r.headers.get("content-type")?.includes("html")) htmlDe.set(p, await r.text());
  else await r.body?.cancel();
});
for (const [link, onde] of links) {
  const [p, ancora] = link.split("#");
  const em = onde.size > 3 ? `em ${onde.size} páginas` : `em ${[...onde].join(", ")}`;
  if (estados.get(p) !== 200) falha("Link interno", `${p} respondeu ${estados.get(p)} (${em})`);
  else if (ancora && htmlDe.has(p) && !htmlDe.get(p).includes(`id="${decodeURIComponent(ancora)}"`)) falha("Link interno", `${link}: a seção não existe (${em})`);
}

// 4. Endereços do site antigo
const antigos = await redirecionamentos();
await emLotes(antigos, async ([de, para]) => {
  const r = await pedir(base + de);
  const local = r.headers.get("location");
  const destino = local && new URL(local, base).pathname;
  if (r.status !== 301 || destino !== para) return falha("Redirecionamento", `${de}: esperado 301 para ${para}, veio ${r.status} para ${destino}`);
  // Com barra final, como o Google conhece os endereços antigos.
  const fim = await pedir(`${base}${de}/`, { redirect: "follow" });
  if (fim.status !== 200 || new URL(fim.url).pathname !== para) falha("Redirecionamento", `${de}/ terminou em ${fim.status} ${fim.url ?? ""}`);
  await fim.body?.cancel();
});
await emLotes(REMOVIDAS.flatMap((p) => [p, `${p}/`]), async (p) => {
  const r = await pedir(base + p, { redirect: "follow" });
  if (r.status !== 410) falha("Página removida", `${p}: esperado 410, veio ${r.status}`);
  await r.body?.cancel();
});

// Resultado
console.log(`\n${base}\n${paginas.length} páginas, ${links.size} links internos, ${antigos.length} redirecionamentos e ${REMOVIDAS.length} páginas removidas conferidos.\n`);
if (!falhas.length) console.log("Tudo certo. Pode publicar.");
else {
  for (const grupo of new Set(falhas.map((f) => f[0]))) {
    const lista = [...new Set(falhas.filter((f) => f[0] === grupo).map((f) => f[1]))].sort();
    console.log(`${grupo} (${lista.length})`);
    for (const t of lista) console.log(`  ${t}`);
    console.log("");
  }
  console.log("Não publique antes de corrigir.");
  process.exitCode = 1;
}
