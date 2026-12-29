import Link from "next/link";
import { clinica } from "@/data/clinica";
import { JsonLd } from "./JsonLd";

/** Caminho de navegação das páginas internas + BreadcrumbList. O último item é a página atual. */
export function Trilha({ itens, className = "" }: { itens: { nome: string; href: string }[]; className?: string }) {
  const todos = [{ nome: "Início", href: "/" }, ...itens];
  return (
    <nav aria-label="Você está em" className={`text-nota text-muted ${className}`}>
      <ol className="flex flex-wrap gap-x-2">
        {todos.map((i, n) => (
          <li key={i.href} className="flex gap-x-2">
            {n < todos.length - 1 ? (
              <><Link href={i.href} className="underline decoration-1 underline-offset-4 hover:text-ink">{i.nome}</Link><span aria-hidden="true">/</span></>
            ) : <span aria-current="page">{i.nome}</span>}
          </li>
        ))}
      </ol>
      <JsonLd dados={{
        "@context": "https://schema.org", "@type": "BreadcrumbList",
        itemListElement: todos.map((i, n) => ({ "@type": "ListItem", position: n + 1, name: i.nome, item: `${clinica.site}${i.href === "/" ? "" : i.href}` })),
      }} />
    </nav>
  );
}
