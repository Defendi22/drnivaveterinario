import type { MetadataRoute } from "next";
import { clinica, listaUnidades } from "@/data/clinica";
import { especialidades } from "@/data/especialidades";

const paginas = [
  "", "/sobre", "/unidades", ...listaUnidades.map((u) => u.href),
  "/equipe", "/especialidades", ...especialidades.map((e) => `/especialidades/${e.slug}`),
  "/saude-preventiva", "/cursos", "/avaliacoes", "/contato", "/privacidade", "/cookies", "/etica",
];

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return paginas.map((p) => ({ url: `${clinica.site}${p}` }));
}
