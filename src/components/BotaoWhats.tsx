import type { ReactNode } from "react";
import { linkWhatsApp, type UnidadeId } from "@/data/clinica";

export const classeBotao =
  "inline-flex min-h-13 items-center justify-center whitespace-nowrap rounded-full bg-ink px-7 py-3 text-center font-semibold text-white " +
  "transition-transform duration-200 ease-sai hover:scale-[1.02] active:scale-[0.97]";

/** Botão secundário sobre fundo branco, e principal sobre fundo escuro. */
export const classeBotaoInvertido =
  "inline-flex min-h-13 items-center justify-center whitespace-nowrap rounded-full bg-surface px-7 py-3 text-center font-semibold text-ink " +
  "transition-transform duration-200 ease-sai hover:scale-[1.02] active:scale-[0.97]";

type Props = { unidade?: UnidadeId; mensagem?: string; children?: ReactNode; invertido?: boolean; className?: string };

/** Botão principal: abre o WhatsApp da unidade com a mensagem pronta. */
export function BotaoWhats({ unidade = "cia", mensagem, children = "Agendar no WhatsApp", invertido, className = "" }: Props) {
  return (
    <a
      href={linkWhatsApp(unidade, mensagem)} target="_blank" rel="noopener"
      data-unidade={unidade} data-evento="whatsapp"
      className={`${invertido ? classeBotaoInvertido : classeBotao} ${className}`}
    >
      {children}
    </a>
  );
}
