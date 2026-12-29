"use client";
import Link from "next/link";
import { useRef, useState, type ReactNode } from "react";
import { BotaoWhats } from "@/components/BotaoWhats";
import { procurar, type ItemBusca } from "./procurar";

const exemplos = ["tosse", "coceira", "vômito", "mancando"];

/** Campo de busca do índice. Vazio, mostra a lista completa (vinda do servidor). Sem JavaScript, o campo some. */
export function Busca({ itens, titulo, children }: { itens: ItemBusca[]; titulo: ReactNode; children: ReactNode }) {
  const [texto, setTexto] = useState("");
  const campo = useRef<HTMLInputElement>(null);
  const termo = texto.trim();
  const achados = termo ? procurar(itens, termo) : [];
  const limpar = () => { setTexto(""); campo.current?.focus(); };

  return (
    <>
      <noscript><style>{`[data-busca]{display:none}`}</style></noscript>
      <div className="mt-6 lg:mt-14">
        {titulo}
        <noscript><p className="mt-5 max-w-[46ch] text-sub text-muted">Clínica e cirurgia, especialidades clínicas, diagnóstico e prevenção, reabilitação e terapias integrativas.</p></noscript>
        <form role="search" data-busca className="mt-5 lg:mt-7" onSubmit={(ev) => { ev.preventDefault(); document.getElementById("resultado")?.scrollIntoView({ block: "start" }); }}>
          <label htmlFor="busca" className="block text-sub text-muted">Procure pelo nome ou pelo sinal que você notou no seu pet.</label>
          <div className="relative mt-7 max-w-[46rem]">
            <input ref={campo} id="busca" type="text" inputMode="search" enterKeyHint="search" autoComplete="off" placeholder="Nome ou sinal" value={texto}
              onChange={(ev) => setTexto(ev.target.value)} onKeyDown={(ev) => { if (ev.key === "Escape") setTexto(""); }}
              className="h-16 w-full rounded-full bg-surface px-7 pr-28 text-sub placeholder:text-muted placeholder:opacity-100 lg:h-[4.5rem] lg:px-9" />
            {texto && <button type="button" onClick={limpar} className="absolute inset-y-2 right-2 rounded-full px-5 text-nota font-semibold hover:bg-white">Limpar</button>}
          </div>
          <p className="max-sm:-ml-3 mt-4 flex flex-wrap items-center gap-x-1 text-nota text-muted">
            <span className="mr-1 max-sm:w-full max-sm:pl-3">Por exemplo:</span>
            {exemplos.map((x) => (
              <button key={x} type="button" aria-pressed={termo === x} onClick={() => setTexto(x)}
                className="min-h-11 rounded-full px-3 font-semibold text-ink underline decoration-ink/25 decoration-[1.5px] underline-offset-4 hover:decoration-current aria-pressed:decoration-u aria-pressed:decoration-2">{x}</button>
            ))}
          </p>
        </form>
      </div>

      <div id="resultado" data-busca className="scroll-mt-24">
        <p role="status" className={termo ? "mt-12 text-sub font-semibold" : "sr-only"}>
          {!termo ? "" : achados.length === 0 ? `Nada encontrado para “${termo}”.` : achados.length === 1 ? `Uma especialidade para “${termo}”` : `${achados.length} especialidades para “${termo}”`}
        </p>
        {achados.length > 0 && (
          <ul className="mt-7 grid max-w-[64rem] gap-x-8 gap-y-8 pb-[clamp(3.25rem,6.5vw,6.5rem)] sm:grid-cols-2">
            {achados.map((x) => (
              <li key={x.href}>
                <Link href={x.href} className="group block py-1">
                  <span className="block text-sub font-semibold decoration-[1.5px] underline-offset-4 group-hover:underline">{x.nome}</span>
                  <span className="mt-1 block max-w-[42ch] text-muted">{x.resumo}</span>
                  {(x.sinal || x.item) && <span className="mt-2 block text-nota">{x.sinal ? `Sinal: ${x.sinal.toLowerCase()}` : x.item}</span>}
                </Link>
              </li>
            ))}
          </ul>
        )}
        {termo && achados.length === 0 && (
          <div className="pt-3 pb-[clamp(3.25rem,6.5vw,6.5rem)]">
            <p className="medida text-muted">Conte o que está acontecendo com o seu pet. A equipe indica o atendimento certo.</p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <BotaoWhats mensagem={`Olá! Procurei por “${termo}” no site e quero ajuda para escolher o atendimento do meu pet.`}>Perguntar no WhatsApp</BotaoWhats>
              <button type="button" onClick={limpar} className="link min-h-11">Ver todas as especialidades</button>
            </div>
          </div>
        )}
      </div>

      <div hidden={!!termo}>{children}</div>
    </>
  );
}
