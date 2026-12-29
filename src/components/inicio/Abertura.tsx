"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { linkWhatsApp, opcoes, unidades, type OpcaoId } from "@/data/clinica";
import { fotos, type Foto } from "@/data/fotos";
import { BotaoWhats } from "../BotaoWhats";
import { EGato } from "../EGato";
import { useEscolha } from "../Escolha";
import { Situacao } from "../Situacao";
import s from "./Abertura.module.css";

/** Primeira tela: "Dr. Niva & quem?". A escolha troca palavra, cor, foto e destino do WhatsApp. */
export function Abertura() {
  const { opcao, escolher } = useEscolha();
  const [anterior, setAnterior] = useState<OpcaoId | null>(null);
  const [todas, setTodas] = useState(false);
  const atual = opcoes.find((o) => o.id === opcao)!;
  const u = unidades[atual.unidade];

  // As outras fotos só baixam depois que a página abriu.
  useEffect(() => {
    const t = setTimeout(() => setTodas(true), 2500);
    return () => clearTimeout(t);
  }, []);

  function trocar(id: OpcaoId) {
    if (id === opcao) return;
    setTodas(true);
    setAnterior(opcao);
    escolher(id);
  }

  return (
    <section data-unidade={atual.unidade} aria-label="Agendar consulta" className="margem pt-4 pb-10 lg:pt-2 lg:pb-16">
      <div className={`grade ${s.palco}`}>
        <h1 className={`${s.titulo} text-display`}>
          <span className={s.linha}>
            <span className={s.entra}>
              Dr. Niva <EGato className={s.gato} />{" "}
              <span className={s.palavra}><span key={u.palavra} className={anterior ? s.desliza : undefined}>{u.palavra}</span></span>
            </span>
          </span>
          <span className={s.linha}><span className={`${s.entra} ${s.segunda}`}>Veterinária em Itu</span></span>
        </h1>

        <div className={s.quadro}>
          {opcoes.map((o) => {
            const f: Foto = fotos[o.foto];
            const ativa = o.id === opcao;
            if (!ativa && !todas) return null;
            return (
              <div key={o.id} aria-hidden={!ativa} className={`${s.foto} ${ativa ? s.ativa : ""} ${ativa && anterior ? s.revela : ""} ${o.id === anterior ? s.fundo : ""}`}>
                <div className={s.dentro}>
                  <Image src={f.src} width={f.w} height={f.h} alt={f.alt}
                    sizes="(min-width: 1024px) 47vw, 92vw" preload={o.id === "cachorro"} fetchPriority={o.id === "cachorro" ? "high" : "low"} loading={o.id === "cachorro" ? undefined : "eager"}
                    className="h-full w-full object-cover" style={{ objectPosition: s2pos[o.id] }} />
                </div>
              </div>
            );
          })}
        </div>

        <div className={s.acao}>
          <p className="max-w-[38ch] text-sub text-muted">Clínica para cães, gatos e pets exóticos, com exames, cirurgia e laboratório próprios desde 2006.</p>
          <fieldset className={`${s.escolha} mt-6 lg:mt-9`}>
            <legend className="mb-3 text-nota font-semibold">Quem vai ser atendido?</legend>
            <div className={s.trilho}>
              {opcoes.map((o) => (
                <label key={o.id} className={s.opcao}>
                  <input type="radio" name="quem" value={o.id} checked={o.id === opcao} onChange={() => trocar(o.id)} className="sr-only" />
                  {o.rotulo}
                </label>
              ))}
            </div>
          </fieldset>
          <noscript>
            <style>{`.${s.escolha}{display:none}`}</style>
            <p className="mt-6 font-semibold">Quem vai ser atendido?</p>
            <ul className="mt-2">
              {opcoes.map((o) => <li key={o.id}><a className="link inline-block py-2" href={linkWhatsApp(o.unidade, o.mensagem)}>{o.rotulo}: WhatsApp {unidades[o.unidade].nome}</a></li>)}
            </ul>
          </noscript>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-4 lg:mt-8">
            <BotaoWhats unidade={atual.unidade} mensagem={atual.mensagem} className="hidden! lg:inline-flex!" />
            <Situacao className="text-nota text-muted" />
          </div>
        </div>
      </div>
    </section>
  );
}

/** Ponto de foco do corte de cada foto do seletor. */
const s2pos: Record<OpcaoId, string> = { cachorro: "50% 46%", gato: "55% 40%", exotico: "50% 55%", reabilitacao: "60% 20%" };
