# Site da Dr. Niva

Site da clínica veterinária Dr. Niva, de Itu/SP, feito em Next.js e publicado como site estático: o build grava tudo na pasta `out/`.

## Rodar no computador

É preciso ter o Node.js 20 ou mais novo.

```bash
npm install
npm run dev -- -p 3100
```

Abra http://localhost:3100.

## Onde editar

| O que mudar | Arquivo |
|---|---|
| Telefones, WhatsApp, endereço, horários, redes, responsável técnico, avaliações | `src/data/clinica.ts` |
| Equipe, CRMV e formação | `src/data/equipe.ts` |
| Especialidades | `src/data/especialidades.ts` |
| Fotos e seus textos alternativos | `src/data/fotos.ts` (os arquivos ficam em `public/fotos/`) |
| Endereços do site antigo que levam ao novo | `src/data/redirecionamentos.ts` e, em seguida, `npm run render` |
| Documentos oficiais | `public/documentos/` (PDF) e `src/components/legal/textos/` (texto) |

Cada dado fica em um lugar só: mudou ali, mudou no site inteiro. As regras de visual e de texto estão em `ESTILO.md`.

## Google Ads

Copie `.env.example` para `.env.local` e preencha:

```
NEXT_PUBLIC_GOOGLE_ADS_ID=AW-16474856001
```

Sem esse valor, o site não mede nada e o aviso de cookies não aparece. Com ele, a tag só carrega depois que a pessoa aceita. O valor é lido na hora do `npm run build`; na hospedagem, cadastre a mesma variável. Antes de ligar, atualize a Política de Privacidade, que hoje cita só cookies essenciais.

## Publicar no Render

O arquivo `render.yaml` já traz tudo: comando de build, pasta publicada, cabeçalhos e as regras 301 do site antigo. No painel do Render, crie em **New > Blueprint** e escolha este repositório. Cada envio para a branch `main` publica de novo.

`render.yaml` é gerado por `npm run render`. Não edite à mão.

## Antes de publicar

1. Preencha o responsável técnico em `src/data/clinica.ts`. **Sem ele, não publique.** As outras dúvidas estão em `PENDENCIAS.md`, arquivo interno que não vai para o repositório.
2. Gere a versão final e deixe-a rodando:
   ```bash
   npm run build
   npm run start
   ```
3. Em outro terminal, rode a verificação:
   ```bash
   npm run verificar
   ```
   Ela confere todas as páginas: textos proibidos, links, telefones, WhatsApp e redirecionamentos. Só publique quando terminar com "Tudo certo".
4. Depois de publicar, repita no endereço real e envie `/sitemap.xml` no Google Search Console:
   ```bash
   npm run verificar -- https://drnivaveterinario.com.br
   ```
