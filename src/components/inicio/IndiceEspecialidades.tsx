import Link from "next/link";
import { grupos, medicinaFelina, ordemGrupos, porGrupo, type Grupo } from "@/data/especialidades";

const itens = (g: Grupo) => [
  ...porGrupo(g).map((e) => ({ nome: e.nome, href: `/especialidades/${e.slug}` })),
  ...(medicinaFelina.grupo === g ? [{ nome: medicinaFelina.nome, href: medicinaFelina.href }] : []),
];

function Lista({ grupo }: { grupo: Grupo }) {
  return (
    <ul className="pb-3 md:pb-0">
      {itens(grupo).map((i) => (
        <li key={i.href}><Link href={i.href} className="inline-block py-2 text-muted decoration-[1.5px] underline-offset-4 hover:text-ink hover:underline md:py-1.5">{i.nome}</Link></li>
      ))}
    </ul>
  );
}

/** Índice de especialidades: aberto em telas médias e grandes, em grupos recolhidos no celular. */
export function IndiceEspecialidades() {
  return (
    <section aria-labelledby="especialidades" className="margem secao">
      <div className="grade gap-y-8">
        <div className="col-span-4 md:col-span-12 lg:col-span-4">
          <h2 id="especialidades" className="text-titulo sobe">Especialidades</h2>
          <p className="mt-4 max-w-[32ch] text-muted sobe">Da vacina à cirurgia, tudo na mesma clínica.</p>
          <Link href="/especialidades" className="link mt-3 inline-block py-2">Buscar por sintoma</Link>
        </div>
        <div className="col-span-4 md:hidden">
          {ordemGrupos.map((g) => (
            <details key={g} className="group mb-2 rounded-2xl bg-surface px-5">
              <summary className="flex min-h-14 list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
                {grupos[g]}
                <span aria-hidden="true" className="text-sub font-normal transition-transform duration-200 group-open:rotate-45">+</span>
              </summary>
              <Lista grupo={g} />
            </details>
          ))}
        </div>
        <div className="col-span-12 hidden columns-2 gap-8 md:block lg:col-span-8">
          {(["clinica", "diagnostico", "reabilitacao", "especialidades"] as Grupo[]).map((g) => (
            <div key={g} className={`mb-10 break-inside-avoid ${g === "especialidades" ? "break-before-column" : ""}`}>
              <h3 className="mb-2">{grupos[g]}</h3>
              <Lista grupo={g} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
