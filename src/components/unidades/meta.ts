import type { Metadata } from "next";
import { fotos, type FotoId } from "@/data/fotos";

/** Metadados de uma página interna: título, descrição, canonical e Open Graph com foto do acervo. */
export function metaPagina(p: { titulo: string; descricao: string; href: string; foto: FotoId }): Metadata {
  const f = fotos[p.foto];
  return {
    title: p.titulo,
    description: p.descricao,
    alternates: { canonical: p.href },
    openGraph: {
      type: "website", locale: "pt_BR", siteName: "Dr. Niva", url: p.href,
      title: `${p.titulo} | Dr. Niva, Itu`, description: p.descricao,
      images: [{ url: f.src, width: f.w, height: f.h, alt: f.alt }],
    },
  };
}
