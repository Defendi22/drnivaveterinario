import Link from "next/link";
import { avaliacoesGoogle, clinica, depoimentos } from "@/data/clinica";

export function Depoimentos() {
  const [destaque, ...outros] = depoimentos.slice(0, 3);
  return (
    <section aria-labelledby="depoimentos" className="margem secao">
      <div className="grade gap-y-8">
        <div className="col-span-4 md:col-span-12 lg:col-span-4">
          <h2 id="depoimentos" className="text-titulo sobe">O que dizem <br className="hidden lg:block" />os tutores</h2>
          <p className="mt-4 text-muted sobe">{avaliacoesGoogle.total} avaliações no Google em {avaliacoesGoogle.data}.</p>
          <p className="mt-2 flex flex-wrap gap-x-6">
            <a href={clinica.googleAvaliacoes} target="_blank" rel="noopener" className="link py-2">Ler no Google</a>
            <Link href="/avaliacoes" className="link py-2">Mais depoimentos</Link>
          </p>
        </div>
        <div className="col-span-4 md:col-span-12 lg:col-span-8 lg:pl-8">
          <figure className="sobe">
            <blockquote><p className="text-[clamp(1.45rem,1.1rem+1.5vw,2.25rem)] leading-[1.25] font-medium tracking-[-0.03em]">“{destaque.texto}”</p></blockquote>
            <figcaption className="mt-4 text-nota text-muted">{destaque.autor}</figcaption>
          </figure>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {outros.map((d) => (
              <figure key={d.autor} className="sobe">
                <blockquote><p>“{d.texto}”</p></blockquote>
                <figcaption className="mt-3 text-nota text-muted">{d.autor}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
