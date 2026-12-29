import Link from "next/link";
import { vetPorId } from "@/data/equipe";
import { Foto } from "../Foto";

/** Quem atende na unidade: título à esquerda e dois retratos do mesmo tamanho. */
export function Profissionais({ titulo, texto, vets }: { titulo: string; texto: string; vets: { id: string; foco: string }[] }) {
  return (
    <section className="margem secao">
      <div className="grade gap-y-8">
        <div className="col-span-4 md:col-span-12 lg:col-span-4">
          <h2 className="text-titulo sobe">{titulo}</h2>
          <p className="mt-4 max-w-[32ch] text-muted sobe">{texto}</p>
          <Link href="/equipe" className="link mt-3 inline-block py-2">Ver a equipe completa</Link>
        </div>
        {vets.map(({ id, foco }) => {
          const v = vetPorId(id);
          return (
            <div key={id} className="col-span-2 md:col-span-6 lg:col-span-4">
              <Foto id={v.foto} sizes="(min-width: 1024px) 38vw, (min-width: 768px) 46vw, 60vw" className={`aspect-[4/5] ${foco}`} />
              <h3 className="mt-5 leading-snug md:text-sub">
                <Link href={`/equipe#${id}`} className="decoration-[1.5px] underline-offset-4 hover:underline">{v.nome}</Link>
              </h3>
              <p className="mt-1 text-nota text-muted">{v.crmv}</p>
              <p className="mt-2 text-nota md:text-corpo">{v.atuacao}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
