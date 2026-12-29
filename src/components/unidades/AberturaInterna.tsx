import type { ReactNode } from "react";
import type { UnidadeId } from "@/data/clinica";
import type { FotoId } from "@/data/fotos";
import { BotaoWhats } from "../BotaoWhats";
import { EGato } from "../EGato";
import { Foto } from "../Foto";
import { Situacao } from "../Situacao";
import { Trilha } from "../Trilha";

type Props = {
  trilha: { nome: string; href: string }[];
  titulo: ReactNode;
  apoio: string;
  foto: FotoId;
  /** Ajuste do corte ou da proporção da foto */
  quadro?: string;
  unidade?: UnidadeId;
  mensagem?: string;
  /** "&" gato na cor da unidade antes do título, quando ele não faz parte do H1 */
  gato?: boolean;
};

const altura = "aspect-[5/4] md:aspect-[16/11] lg:aspect-auto lg:h-[clamp(32rem,calc(100dvh-11rem),46rem)]";

/** Abertura das páginas internas, na mesma lógica da página inicial: texto à esquerda, foto grande à direita. */
export function AberturaInterna({ trilha, titulo, apoio, foto, quadro = "", unidade = "cia", mensagem, gato }: Props) {
  return (
    <section data-unidade={unidade} className="margem pt-2 pb-8 lg:pb-12">
      <Trilha itens={trilha} />
      <div className="grade mt-7 gap-y-6 lg:mt-5 lg:grid-rows-[1fr_auto_auto_1fr] lg:gap-y-8">
        <div className="col-span-4 md:col-span-12 lg:col-span-6 lg:row-start-2">
          {gato && <p aria-hidden="true" className="mb-5 leading-none"><EGato className="text-[3.5rem] text-u lg:text-[4.75rem]" /></p>}
          <h1 className="text-display lg:text-[length:min(var(--text-display),5.8vw,5.2rem)]">{titulo}</h1>
        </div>
        <div className="col-span-4 md:col-span-12 lg:col-span-6 lg:col-start-7 lg:row-span-full">
          <Foto id={foto} preload sizes="(min-width: 1024px) 60vw, 92vw" className={`${altura} ${quadro}`} />
        </div>
        <div className="col-span-4 md:col-span-12 lg:col-span-6 lg:row-start-3">
          <p className="max-w-[38ch] text-sub text-muted">{apoio}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4 lg:mt-9">
            <BotaoWhats unidade={unidade} mensagem={mensagem} className="hidden! lg:inline-flex!" />
            <Situacao className="text-nota text-muted" />
          </div>
        </div>
      </div>
    </section>
  );
}
