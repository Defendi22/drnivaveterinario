import type { UnidadeId } from "@/data/clinica";
import { clinica } from "@/data/clinica";
import { BotaoWhats } from "./BotaoWhats";
import { EGato } from "./EGato";
import { Situacao } from "./Situacao";

/** Fecho das páginas internas: painel claro com o "&" da unidade, título, botão e situação. */
export function ChamadaFinal({ titulo, texto, unidade = "cia", mensagem }: { titulo: string; texto?: string; unidade?: UnidadeId; mensagem?: string }) {
  return (
    <section data-unidade={unidade} className="margem secao">
      <div className="flex flex-col gap-10 rounded-foto bg-surface p-7 sm:p-10 md:flex-row md:items-end md:justify-between lg:p-16">
        <div className="max-w-[40rem]">
          <EGato className="text-[2.75rem] text-u" />
          <h2 className="mt-6 text-titulo">{titulo}</h2>
          {texto && <p className="medida mt-4 text-muted">{texto}</p>}
        </div>
        <div className="flex shrink-0 flex-col items-start gap-4 md:max-w-60">
          <BotaoWhats unidade={unidade} mensagem={mensagem} />
          <a href={clinica.telefones[0].href} data-evento="telefone" className="link py-1">Ligar para {clinica.telefones[0].texto}</a>
          <Situacao className="text-nota text-muted" />
        </div>
      </div>
    </section>
  );
}
