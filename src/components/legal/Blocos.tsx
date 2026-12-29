import type { ReactNode } from "react";
import type { Bloco } from "./tipos";

/** Só duas marcações: **negrito** e _itálico_ na linha inteira. */
function rico(t: string): ReactNode {
  if (/^_.+_$/.test(t)) return <em>{t.slice(1, -1)}</em>;
  return t.split("**").map((parte, i) => (i % 2 ? <strong key={i} className="font-semibold">{parte}</strong> : parte));
}

function Tabela({ cab, linhas }: { cab: string[]; linhas: [string, string[]][] }) {
  return (
    <table className="block w-full text-left md:table">
      <thead className="sr-only md:not-sr-only md:table-header-group">
        <tr>{cab.map((c) => <th key={c} scope="col" className="pb-2 text-nota font-normal text-muted">{c}</th>)}</tr>
      </thead>
      <tbody className="block md:table-row-group">
        {linhas.map(([termo, textos]) => (
          <tr key={termo} className="block md:table-row">
            <th scope="row" className="block pt-4 align-top font-semibold md:table-cell md:w-[32%] md:py-3.5 md:pr-8">{termo}</th>
            <td className="block space-y-4 pt-1 align-top md:table-cell md:py-3.5">{textos.map((t) => <p key={t}>{t}</p>)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function Blocos({ blocos }: { blocos: Bloco[] }) {
  return (
    <div className="mt-4 space-y-5">
      {blocos.map((b, i) => {
        if ("p" in b) return <p key={i} className="medida">{rico(b.p)}</p>;
        if ("ul" in b) return <ul key={i} className="medida list-disc space-y-2 pl-6 marker:text-muted">{b.ul.map((t) => <li key={t} className="pl-1">{rico(t)}</li>)}</ul>;
        if ("linhas" in b) return <p key={i} className="medida">{b.linhas.map((t, n) => <span key={t} className="block">{rico(t)}{n < b.linhas.length - 1 && " "}</span>)}</p>;
        if ("citacao" in b) return <blockquote key={i} className="medida space-y-3 rounded-foto bg-surface p-6 text-nota sm:p-8">{b.citacao.map((t) => <p key={t}>{t}</p>)}</blockquote>;
        if ("links" in b) return <ul key={i}>{b.links.map((l) => <li key={l.href}><a href={l.href} target="_blank" rel="noopener" className="link inline-block py-2">{l.texto}</a></li>)}</ul>;
        return <Tabela key={i} {...b.tabela} />;
      })}
    </div>
  );
}
