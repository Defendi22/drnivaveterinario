import type { FotoId } from "@/data/fotos";
import { Foto } from "../Foto";

/** `col`: colunas (de 12) no desktop; cada fileira soma 12. `meia`: ocupa meia largura no celular. */
export type Quadro = { id: FotoId; legenda: string; col: 4 | 5 | 7; meia?: boolean; foco?: string };

const largura = { 4: "md:col-span-4", 5: "md:col-span-5", 7: "md:col-span-7" };

/** Um grupo de ambientes: título, uma frase e fotos em fileiras da mesma altura. */
export function Album({ titulo, texto, fotos }: { titulo: string; texto: string; fotos: Quadro[] }) {
  return (
    <section className="margem secao">
      <div className="grade items-end gap-y-4">
        <h2 className="col-span-4 text-titulo sobe md:col-span-6">{titulo}</h2>
        <p className="medida col-span-4 text-muted sobe md:col-span-6 lg:col-span-5 lg:col-start-8">{texto}</p>
      </div>
      <ul className="grade mt-8 gap-y-7 lg:mt-10 lg:gap-y-9">
        {fotos.map((f) => (
          <li key={f.id} className={`${f.meia ? "col-span-2" : "col-span-4"} ${largura[f.col]}`}>
            <Foto id={f.id} legenda={f.legenda} sizes={`(min-width: 768px) ${f.col * 9}vw, ${f.meia ? 70 : 92}vw`}
              className={`${f.meia ? "h-44" : "h-60"} md:h-[clamp(14rem,27vw,24rem)] ${f.foco ?? ""}`} />
          </li>
        ))}
      </ul>
    </section>
  );
}
