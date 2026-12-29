import Link from "next/link";
import { especialidadePorSlug } from "@/data/especialidades";
import { BotaoWhats } from "../BotaoWhats";
import { Foto } from "../Foto";

const catarata = especialidadePorSlug("cirurgia-de-catarata")!;

export function Catarata() {
  return (
    <section aria-labelledby="catarata" className="margem secao">
      <div className="grid gap-8 rounded-foto bg-surface p-4 md:grid-cols-2 md:gap-6 md:p-5 lg:gap-14">
        <Foto id="catarata-4" sizes="(min-width: 768px) 46vw, 88vw" className="aspect-[5/4] md:aspect-[4/5] lg:aspect-[1/1] [&_img]:object-[60%_30%]!" />
        <div className="flex flex-col justify-center px-3 pb-6 md:py-8 md:pr-8 md:pl-0 lg:pr-16">
          <h2 id="catarata" className="text-titulo sobe">Catarata tem cirurgia</h2>
          <p className="medida mt-5 sobe">A catarata deixa o cristalino opaco e evolui para a perda da visão. O tratamento é cirúrgico, e o tempo conta: quanto antes o diagnóstico, melhores os resultados visuais.</p>
          <p className="medida mt-4 text-muted sobe">Fazemos o diagnóstico, os exames pré-operatórios, a cirurgia e o acompanhamento.</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 sobe">
            <BotaoWhats unidade={catarata.unidade} mensagem={catarata.mensagem}>Perguntar no WhatsApp</BotaoWhats>
            <Link href={`/especialidades/${catarata.slug}`} className="link py-2">Entenda a cirurgia</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
