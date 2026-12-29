import type { Metadata } from "next";

/** Título, descrição, canonical e Open Graph de uma página. O layout acrescenta "| Dr. Niva, Itu" ao título. */
export function metadados(caminho: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: caminho },
    openGraph: { type: "website", locale: "pt_BR", siteName: "Dr. Niva", url: caminho, title, description, images: [{ url: "/fotos/og.jpg" }] },
  };
}
