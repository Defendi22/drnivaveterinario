"use client";
import { usePathname } from "next/navigation";
import { createContext, useContext, useState, type ReactNode } from "react";
import { especialidadePorSlug } from "@/data/especialidades";
import { opcoes, type OpcaoId, type UnidadeId } from "@/data/clinica";

const Ctx = createContext<{ opcao: OpcaoId; escolher: (o: OpcaoId) => void }>({ opcao: "cachorro", escolher: () => {} });

/** Guarda quem vai ser atendido ("Dr. Niva & quem?"), para o cabeçalho e a barra do celular acompanharem. */
export function EscolhaProvider({ children }: { children: ReactNode }) {
  const [opcao, escolher] = useState<OpcaoId>("cachorro");
  return <Ctx.Provider value={{ opcao, escolher }}>{children}</Ctx.Provider>;
}

export const useEscolha = () => useContext(Ctx);

/** Unidade e mensagem em vigor: a da página de unidade; na página inicial, a do seletor. */
export function useDestino(): { unidade: UnidadeId; mensagem?: string } {
  const caminho = usePathname();
  const { opcao } = useEscolha();
  if (caminho.startsWith("/unidades/gatos")) return { unidade: "gatos" };
  if (caminho.startsWith("/unidades/fisio")) return { unidade: "fisio" };
  if (caminho.startsWith("/especialidades/")) {
    const e = especialidadePorSlug(caminho.split("/")[2]);
    if (e) return { unidade: e.unidade, mensagem: e.mensagem };
  }
  if (caminho === "/") {
    const o = opcoes.find((x) => x.id === opcao)!;
    return { unidade: o.unidade, mensagem: o.mensagem };
  }
  return { unidade: "cia" };
}
