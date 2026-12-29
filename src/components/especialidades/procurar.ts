export type ItemBusca = { nome: string; href: string; resumo: string; sinais: string[]; itens: string[]; extra: string };
export type Achado = ItemBusca & { sinal?: string; item?: string };

export const normalizar = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

const vazias = new Set("a o e as os um uma de do da dos das em no na nos nas com para por pra que se ta esta meu minha seu sua pet animal muito muita tem".split(" "));

/** Raiz curta, para "mancando" achar "mancar" e "vomitando" achar "vômitos". */
const raiz = (p: string) => p.slice(0, Math.max(5, p.length - 4));
const tem = (texto: string, p: string) => ` ${normalizar(texto)}`.includes(` ${p}`);

export function procurar(itens: ItemBusca[], busca: string): Achado[] {
  const todas = normalizar(busca).split(" ").filter(Boolean);
  const uteis = todas.filter((p) => !vazias.has(p));
  const palavras = (uteis.length ? uteis : todas).map(raiz);
  if (!palavras.length) return [];
  const pontos = itens.map((i) => {
    const sinal = i.sinais.find((x) => palavras.some((p) => tem(x, p)));
    const item = i.itens.find((x) => palavras.some((p) => tem(x, p)));
    const tudo = [i.nome, i.resumo, ...i.sinais, ...i.itens, i.extra].join(" ");
    const n = palavras.filter((p) => tem(tudo, p)).length;
    // Empate: nome primeiro, depois sinal, resumo e o resto.
    const peso = palavras.some((p) => tem(i.nome, p)) ? 3 : sinal ? 2 : palavras.some((p) => tem(i.resumo, p)) ? 1 : 0;
    return { achado: { ...i, sinal, item }, n, peso };
  });
  const melhor = Math.max(...pontos.map((p) => p.n));
  if (!melhor) return [];
  return pontos.filter((p) => p.n === melhor).sort((a, b) => b.peso - a.peso).map((p) => p.achado);
}
