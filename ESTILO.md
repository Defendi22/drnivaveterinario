# Guia de estilo do site Dr. Niva (versão 2: limpo e premium)

Vale sobre a seção 3 do briefing (`../PROMPT-SITE-DR-NIVA.md`), que descrevia a versão anterior. Conteúdo e pendências do briefing continuam valendo. **A referência viva é a página inicial** (`src/components/inicio/*`): abra e siga aquela calma.

## Princípio
Fundo branco, muito respiro, uma família de letra, fotografia real grande, cor só em detalhes. Cada tela tem uma coisa dominante e o resto quieto. Na dúvida, tire um elemento.

## Cor
- `ground` (branco), `surface` (cinza-azulado muito claro, só em painéis arredondados), `ink` (texto e botões), `muted` (texto de apoio).
- A cor da unidade (`u`: azul, roxo ou petróleo, por `data-unidade`) aparece SÓ no "&" gato (`<EGato className="text-u" />`), na opção selecionada de um controle e em marcações pequenas (um ponto, uma barra curta). **Nunca como fundo de seção, painel ou faixa.**
- `bg-ink` só no rodapé, nos botões e atrás de radiografias.

## Tipo
- Só Hanken Grotesk. H1 `text-display`, H2 `text-titulo` (peso 500, já aplicado), H3 e destaques `text-sub` ou `font-semibold`, corpo `text-corpo`, apoio `text-nota`. Não use `font-titulo` nem outro tamanho. `text-display` só no H1.
- H1 e H2 com no máximo duas linhas em 1440, 768 e 390.

## Composição
- Tudo dentro de `.margem`. **Nada sangra na borda da tela.** `.grade` = 4 colunas no celular, 12 a partir de `md`. `.secao` = respiro vertical.
- `Foto` já tem cantos suaves (`rounded-foto`). Fotos lado a lado têm a mesma altura e larguras diferentes, ou larguras iguais e alinhamento comum. Nada de desencontros, degraus ou mosaicos escalonados.
- Painel: `rounded-foto bg-surface` com bastante espaço interno. No máximo um ou dois por página, sem contar o `ChamadaFinal`.
- Listas são texto simples bem espaçado. Sem linhas divisórias, sem cartões repetidos, sem ícones.
- Páginas curtas: corte repetição, junte seções pequenas, menos fotos e maiores.
- Sem: rótulo acima de título, gradiente, vidro, sombra, 01/02/03, monoespaçada, emoji, patinhas, setas em links, "A · B · C", palavra colorida em título, rolagem lateral.

## Peças prontas (não recriar nem editar)
`Foto` (`id`, `sizes`, `className="aspect-[4/5]"`, `legenda`, `preload` só na primeira tela), `BotaoWhats` (principal, escuro), `classeBotaoInvertido` (secundário, claro), `EGato`, `Situacao`, `TabelaHorarios`, `Mapa` (use com `rounded-foto`), `Trilha` (topo das páginas internas), `ChamadaFinal` (fecho). Dados só de `src/data/*`. Classe `.link` para links de texto, `.sobe` para entrada discreta em títulos e textos (não em fotos grandes).

## Abertura das páginas internas
`Trilha`, H1 `text-display`, uma frase `text-sub text-muted`, ação, e uma foto grande ao lado (6 colunas, mesma lógica da página inicial) ou abaixo, na largura do conteúdo. Páginas sem foto: H1 grande, "&" gato na cor da unidade e muito branco.

## Regras fixas
Retratos de ~854px ocupam no máximo metade da tela; nada além da resolução original. Alvos de 44px. Foco visível. HTML semântico. Legível sem JavaScript. `"use client"` só no pedaço interativo. Movimento só com `transform` e `opacity`. Texto em português do Brasil, frases curtas, só fatos do briefing. Nunca: "24 horas", "plantão", "única", "pioneira", "sem riscos", "indolor", preço, promessa de cura, `[CONFIRMAR]` na tela.
