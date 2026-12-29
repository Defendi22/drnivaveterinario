import type { Metadata } from "next";
import { classeBotao } from "@/components/BotaoWhats";
import { ChamadaFinal } from "@/components/ChamadaFinal";
import { metadados } from "@/components/contato/metadados";
import { Trilha } from "@/components/Trilha";
import { avaliacoesGoogle, clinica, depoimentos } from "@/data/clinica";

export const metadata: Metadata = metadados(
  "/avaliacoes",
  "Avaliações de tutores",
  "Leia o que tutores de Itu e região escreveram sobre o atendimento da Dr. Niva e deixe a sua avaliação no Google em poucos toques.",
);

export default function Avaliacoes() {
  const [destaque, ...outros] = depoimentos;
  return (
    <>
      <section className="margem pt-4 lg:pt-6">
        <Trilha itens={[{ nome: "Avaliações", href: "/avaliacoes" }]} />
        <div className="mt-8 flex flex-col gap-8 lg:mt-14 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="text-display">O que dizem <br className="hidden sm:block" />os tutores</h1>
            <p className="mt-5 text-sub text-muted">{avaliacoesGoogle.total} avaliações no Google em {avaliacoesGoogle.data}.</p>
          </div>
          <a href={clinica.googleAvaliacoes} target="_blank" rel="noopener" className={`${classeBotao} self-start lg:self-auto`}>Avaliar no Google</a>
        </div>
      </section>

      <section aria-labelledby="depoimentos" className="margem secao lg:pt-32">
        <h2 id="depoimentos" className="sr-only">Depoimentos</h2>
        <figure className="max-w-[62rem]">
          <blockquote><p className="text-titulo font-medium">“{destaque.texto}”</p></blockquote>
          <figcaption className="mt-6 text-muted">{destaque.autor}</figcaption>
        </figure>
        <div className="mt-16 grid gap-x-[clamp(1rem,2vw,2rem)] gap-y-10 sm:grid-cols-2 lg:mt-28 lg:grid-cols-4">
          {outros.map((d) => (
            <figure key={d.autor} className="sobe">
              <blockquote><p className="max-w-[30ch]">“{d.texto}”</p></blockquote>
              <figcaption className="mt-3 text-nota text-muted">{d.autor}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <ChamadaFinal titulo="Traga o seu pet também" texto="Conte o que ele precisa e a equipe indica o melhor horário." />
    </>
  );
}
