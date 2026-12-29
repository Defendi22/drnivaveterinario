import type { Metadata } from "next";
import Link from "next/link";
import { metadados } from "@/components/contato/metadados";
import { BaixarPdf, DocumentoLegal } from "@/components/legal/DocumentoLegal";
import { codigoDeEtica } from "@/components/legal/textos/codigo-de-etica";
import { politicaUnica } from "@/components/legal/textos/politica-unica";
import { Trilha } from "@/components/Trilha";

export const metadata: Metadata = metadados(
  "/etica",
  "Ética e integridade",
  "Código de Ética e Política de Integridade e Boas Práticas da Dr. Niva, na íntegra, com download em PDF e acesso ao canal de ética e ouvidoria.",
);

const documentos = [
  { id: "codigo-de-etica", doc: codigoDeEtica },
  { id: "politica-de-integridade", doc: politicaUnica },
];

export default function Etica() {
  return (
    <div className="margem pt-4 lg:pt-6">
      <Trilha itens={[{ nome: "Ética e integridade", href: "/etica" }]} />
      <header className="mt-8 lg:mt-14">
        <h1 className="text-titulo">Ética e integridade</h1>
        <p className="medida mt-4 text-sub text-muted">Dois documentos orientam a conduta de quem trabalha ou se relaciona com a clínica.</p>
        <ul className="mt-4 flex flex-wrap gap-x-7">
          {documentos.map(({ id, doc }) => <li key={id}><a href={`#${id}`} className="link inline-block py-2">{doc.titulo}</a></li>)}
          <li><Link href="/contato#ouvidoria" className="link inline-block py-2">Canal de Ética e Ouvidoria</Link></li>
        </ul>
      </header>
      {documentos.map(({ id, doc }) => (
        <section key={id} id={id} className="secao">
          <header className="mb-10 lg:mb-16">
            <h2 className="text-titulo">{doc.titulo}</h2>
            <BaixarPdf doc={doc} />
          </header>
          <DocumentoLegal doc={doc} nivel={3} />
        </section>
      ))}
    </div>
  );
}
