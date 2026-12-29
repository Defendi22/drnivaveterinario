"use client";
import { useState } from "react";
import { Foto } from "@/components/Foto";
import { equipe, type Area, type Vet } from "@/data/equipe";

/** Corte de cada retrato (4:5), centrado no rosto. */
const foco: Record<string, string> = {
  heitor: "[&_img]:object-[46%_0%]!", marcelo: "[&_img]:object-[56%_0%]!", bruno: "[&_img]:object-[52%_0%]!",
  bruna: "[&_img]:object-[52%_0%]!", paula: "[&_img]:object-[48%_4%]!", jessica: "[&_img]:object-[56%_0%]!",
  rodrigo: "[&_img]:object-[48%_0%]!", izabella: "[&_img]:object-[56%_8%]!", thais: "[&_img]:object-[62%_8%]!",
  jonathas: "[&_img]:object-[48%_0%]!", mariele: "[&_img]:object-[48%_6%]!",
};

/** Como a área entra na frase do resultado. */
const frase: Partial<Record<Area, string>> = {
  "Exóticos": "para pets exóticos", "Imagem": "em diagnóstico por imagem", "Integrativa": "em medicina integrativa",
};

const areas = [...new Set(equipe.flatMap((v) => v.areas))].sort((a, b) => a.localeCompare(b, "pt-BR"));

/** Todos aparecem de início (e sem JavaScript); o filtro só reduz a lista. */
export function Retratos() {
  const [area, setArea] = useState<Area | null>(null);
  const lista = area ? equipe.filter((v) => v.areas.includes(area)) : equipe;

  return (
    <>
      <noscript><style>{"#filtro-equipe{display:none}"}</style></noscript>
      <div id="filtro-equipe" className="mb-8">
        <div role="group" aria-label="Filtrar por área" className="flex flex-wrap gap-2">
          {[null, ...areas].map((a) => (
            <button
              key={a ?? "todas"} type="button" aria-pressed={area === a} onClick={() => setArea(a)}
              className="min-h-11 rounded-full bg-surface px-4 text-nota font-semibold transition-transform duration-200 ease-sai active:scale-[0.97] aria-pressed:bg-ink aria-pressed:text-white"
            >
              {a ?? "Todas as áreas"}
            </button>
          ))}
        </div>
        <p role="status" className="mt-5 text-nota text-muted">
          {lista.length} {lista.length === 1 ? "veterinário" : "veterinários"}{area ? ` ${frase[area] ?? `em ${area.toLowerCase()}`}` : ""}
        </p>
      </div>
      <ul className="grid grid-cols-2 gap-x-[clamp(1rem,2vw,2rem)] gap-y-10 lg:grid-cols-3 lg:gap-y-14">
        {lista.map((v) => <Ficha key={v.id} v={v} />)}
      </ul>
    </>
  );
}

function Ficha({ v }: { v: Vet }) {
  return (
    <li id={v.id}>
      <Foto id={v.foto} sizes="(min-width: 1024px) 38vw, 56vw" className={`aspect-[4/5] ${foco[v.id]}`} />
      <h3 className="mt-4 leading-snug md:mt-5 md:text-sub">{v.nome}</h3>
      <p className="mt-1 text-nota text-muted">{v.crmv}</p>
      <p className="mt-2 text-nota md:text-corpo">{v.atuacao}</p>
      <details className="group mt-1">
        <summary className="link inline-flex min-h-11 list-none items-center text-nota [&::-webkit-details-marker]:hidden">
          <span className="group-open:hidden">Formação completa</span><span className="hidden group-open:inline">Fechar formação</span>
          <span className="sr-only"> de {v.nome}</span>
        </summary>
        <ul className="grid gap-2 pt-1 text-nota text-muted">{v.formacao.map((f) => <li key={f}>{f}</li>)}</ul>
      </details>
    </li>
  );
}
