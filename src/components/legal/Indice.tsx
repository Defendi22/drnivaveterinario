"use client";
import { useEffect, useState } from "react";

type Item = { id: string; titulo: string };

/** Índice de seções: fica na margem no computador e recolhido no celular. */
export function Indice({ itens, rotulo }: { itens: Item[]; rotulo: string }) {
  const [atual, setAtual] = useState(itens[0]?.id);

  useEffect(() => {
    const alvos = itens.map((i) => document.getElementById(i.id)).filter((e) => e !== null);
    let quadro = 0;
    // A seção atual é a última cujo começo já passou do alto da tela.
    const medir = () => {
      quadro = 0;
      const passou = alvos.filter((e) => e.getBoundingClientRect().top <= innerHeight * 0.25);
      setAtual((passou.at(-1) ?? alvos[0])?.id);
    };
    const aoRolar = () => {
      quadro ||= requestAnimationFrame(medir);
    };
    aoRolar();
    addEventListener("scroll", aoRolar, { passive: true });
    addEventListener("resize", aoRolar);
    return () => {
      cancelAnimationFrame(quadro);
      removeEventListener("scroll", aoRolar);
      removeEventListener("resize", aoRolar);
    };
  }, [itens]);

  const lista = (
    <ol>
      {itens.map((i) => (
        <li key={i.id}>
          <a href={`#${i.id}`} aria-current={atual === i.id ? "true" : undefined}
            className="block py-2.5 leading-snug text-muted decoration-2 underline-offset-4 hover:text-ink hover:underline aria-[current=true]:text-ink lg:py-1.5">
            {i.titulo}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      <details className="group rounded-2xl bg-surface text-nota lg:hidden">
        <summary className="flex min-h-14 list-none items-center justify-between px-5 font-semibold [&::-webkit-details-marker]:hidden">
          {rotulo}
          <span aria-hidden="true" className="text-sub font-normal transition-transform duration-200 group-open:rotate-45">+</span>
        </summary>
        <nav aria-label={rotulo} className="px-5 pb-4">{lista}</nav>
      </details>
      <nav aria-label={rotulo} className="sticky top-28 hidden max-h-[calc(100dvh-8.5rem)] overflow-y-auto pr-4 text-nota lg:block">
        {lista}
      </nav>
    </>
  );
}
