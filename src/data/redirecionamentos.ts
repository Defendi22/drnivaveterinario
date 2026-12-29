import { especialidades } from "./especialidades";

/** Endereços do site antigo (WordPress) que mudaram de lugar. */
const paginas: Record<string, string> = {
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

export const redirecionamentos = [
  ...Object.entries(paginas),
  ...especialidades.map((e) => [e.antigo, `/especialidades/${e.slug}`]),
].map(([source, destination]) => ({ source, destination, statusCode: 301 as const }));
