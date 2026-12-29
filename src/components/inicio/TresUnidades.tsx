import Link from "next/link";
import { listaUnidades, type UnidadeId } from "@/data/clinica";
import { EGato } from "../EGato";
import { Foto } from "../Foto";

const quadro: Record<UnidadeId, { col: string; foco: string; sizes: string }> = {
  cia: { col: "md:col-span-5", foco: "[&_img]:object-[38%_60%]!", sizes: "(min-width: 768px) 50vw, 92vw" },
  gatos: { col: "md:col-span-4", foco: "[&_img]:object-[52%_40%]!", sizes: "(min-width: 768px) 60vw, 92vw" },
  fisio: { col: "md:col-span-3", foco: "[&_img]:object-[45%_55%]!", sizes: "(min-width: 768px) 24vw, 92vw" },
};

export function TresUnidades() {
  return (
    <section aria-labelledby="unidades" className="margem secao">
      <h2 id="unidades" className="text-titulo sobe">Três unidades, uma equipe</h2>
      <ul className="grade mt-8 gap-y-10 lg:mt-12">
        {listaUnidades.map((u) => (
          <li key={u.id} data-unidade={u.id} className={`col-span-4 ${quadro[u.id].col} sobe`}>
            <Link href={u.href} className="group block">
              <Foto id={u.foto} sizes={quadro[u.id].sizes} className={`h-64 md:h-[clamp(20rem,33vw,29rem)] ${quadro[u.id].foco}`} />
              <h3 className="mt-5 text-sub decoration-[1.5px] underline-offset-4 group-hover:underline">Dr. Niva <EGato className="text-u" /> {u.palavra}</h3>
              <p className="mt-1 max-w-[36ch] text-muted">{u.resumo}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
