/**
 * Endereços do site antigo (WordPress) que mudaram de lugar. Os das especialidades estão no campo `antigo` de cada uma.
 * Depois de mudar esta lista, rode `npm run render`: ela vira as regras 301 de `render.yaml`.
 */
export const redirecionamentos: Record<string, string> = {
  "/nivaitu": "/unidades/cia",
  "/dr-gatos": "/unidades/gatos",
  "/dr-niva-fisio": "/unidades/fisio",
  "/vets": "/equipe",
  "/dr-niva-saude": "/saude-preventiva",
  "/imunizacao": "/saude-preventiva",
  "/opine": "/avaliacoes",
  "/politica-de-privacidade": "/privacidade",
  "/politica-de-cookies": "/cookies",
  "/codigo-de-etica": "/etica",
  "/politica-antiassedio": "/etica",
  "/politica-antidiscriminacao": "/etica",
};
