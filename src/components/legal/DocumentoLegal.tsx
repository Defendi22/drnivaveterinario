import { Blocos } from "./Blocos";
import { Indice } from "./Indice";
import type { Documento } from "./tipos";

/** Corpo de um documento oficial: índice na margem e texto em largura de leitura. */
export function DocumentoLegal({ doc, nivel = 2 }: { doc: Documento; nivel?: 2 | 3 }) {
  const T = nivel === 2 ? "h2" : "h3";
  return (
    <div className="grade gap-y-8">
      <div className="col-span-4 md:col-span-12 lg:col-span-4 xl:col-span-3">
        <Indice itens={doc.secoes.map(({ id, titulo }) => ({ id, titulo }))} rotulo="Nesta página" />
      </div>
      <div data-documento={doc.pdf} className="col-span-4 space-y-12 md:col-span-12 lg:col-span-8 lg:col-start-5 lg:space-y-14">
        {doc.secoes.map((s) => (
          <section key={s.id} id={s.id} aria-labelledby={`${s.id}-t`}>
            <T id={`${s.id}-t`} className="text-sub leading-snug font-semibold text-balance max-sm:text-corpo">{s.titulo}</T>
            <Blocos blocos={s.blocos} />
          </section>
        ))}
      </div>
    </div>
  );
}

export function BaixarPdf({ doc }: { doc: Documento }) {
  return (
    <p className="mt-3 text-nota text-muted">
      Versão de {doc.data}.{" "}
      <a href={doc.pdf} download className="link inline-block py-2 text-ink">Baixar o PDF</a>
    </p>
  );
}
