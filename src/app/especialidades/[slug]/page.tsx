import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { arranjos } from "@/components/especialidades/arranjos";
import { Pagina } from "@/components/especialidades/Pagina";
import { especialidadePorSlug, especialidades } from "@/data/especialidades";
import { fotos, type Foto } from "@/data/fotos";

export const dynamicParams = false;
export const generateStaticParams = () => especialidades.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/especialidades/[slug]">): Promise<Metadata> {
  const e = especialidadePorSlug((await params).slug);
  if (!e) return {};
  const titulo = `${arranjos[e.slug].seo} | Dr. Niva`;
  const f: Foto | undefined = e.fotos.length ? fotos[e.fotos[0]] : undefined;
  return {
    title: { absolute: titulo },
    description: e.descricaoSeo,
    alternates: { canonical: `/especialidades/${e.slug}` },
    openGraph: {
      type: "website", locale: "pt_BR", siteName: "Dr. Niva", title: titulo, description: e.descricaoSeo, url: `/especialidades/${e.slug}`,
      images: [f ? { url: f.src, width: f.w, height: f.h, alt: f.alt } : { url: "/fotos/og.jpg" }],
    },
  };
}

export default async function PaginaEspecialidade({ params }: PageProps<"/especialidades/[slug]">) {
  const e = especialidadePorSlug((await params).slug);
  if (!e) notFound();
  return <Pagina e={e} a={arranjos[e.slug]} />;
}
