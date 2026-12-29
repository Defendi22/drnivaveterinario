import type { Metadata } from "next";
import { metadados } from "@/components/contato/metadados";
import { BaixarPdf, DocumentoLegal } from "@/components/legal/DocumentoLegal";
import { politicaDePrivacidade as doc } from "@/components/legal/textos/politica-de-privacidade";
import { Trilha } from "@/components/Trilha";

export const metadata: Metadata = metadados(
  "/privacidade",
  "Política de Privacidade",
  "Como a Dr. Niva trata os dados pessoais de tutores, colaboradores e parceiros, quais são os seus direitos na LGPD e como falar com o encarregado.",
);

export default function Privacidade() {
  return (
    <div className="margem pt-4 pb-[clamp(3.25rem,6.5vw,6.5rem)] lg:pt-6">
      <Trilha itens={[{ nome: "Privacidade", href: "/privacidade" }]} />
      <header className="mt-8 mb-10 lg:mt-14 lg:mb-20">
        <h1 className="text-titulo">{doc.titulo}</h1>
        <BaixarPdf doc={doc} />
      </header>
      <DocumentoLegal doc={doc} />
    </div>
  );
}
