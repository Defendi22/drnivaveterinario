import type { Metadata } from "next";
import { Abertura } from "@/components/inicio/Abertura";
import { Catarata } from "@/components/inicio/Catarata";
import { Depoimentos } from "@/components/inicio/Depoimentos";
import { Equipe } from "@/components/inicio/Equipe";
import { Exames } from "@/components/inicio/Exames";
import { Exoticos } from "@/components/inicio/Exoticos";
import { Historia } from "@/components/inicio/Historia";
import { IndiceEspecialidades } from "@/components/inicio/IndiceEspecialidades";
import { TresUnidades } from "@/components/inicio/TresUnidades";
import { Visita } from "@/components/inicio/Visita";

const titulo = "Clínica Veterinária em Itu | Dr. Niva, desde 2006";
const descricao =
  "Clínica veterinária em Itu para cães, gatos e pets exóticos, com exames, cirurgia e laboratório próprios. Aberta todos os dias. Agende pelo WhatsApp.";

export const metadata: Metadata = {
  title: { absolute: titulo },
  description: descricao,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website", locale: "pt_BR", siteName: "Dr. Niva", url: "/", title: titulo, description: descricao,
    images: [{ url: "/fotos/og.jpg", width: 1200, height: 630, alt: "Dr. Niva, clínica veterinária em Itu" }],
  },
};

export default function Inicio() {
  return (
    <>
      <Abertura />
      <TresUnidades />
      <Catarata />
      <IndiceEspecialidades />
      <Exoticos />
      <Exames />
      <Equipe />
      <Historia />
      <Depoimentos />
      <Visita />
    </>
  );
}
