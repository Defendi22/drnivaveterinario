import type { Metadata } from "next";
import Link from "next/link";
import { BotaoWhats } from "@/components/BotaoWhats";
import { ChamadaFinal } from "@/components/ChamadaFinal";
import { metadados } from "@/components/contato/metadados";
import { Foto } from "@/components/Foto";
import { Fases } from "@/components/preventiva/Fases";
import { Trilha } from "@/components/Trilha";

export const metadata: Metadata = metadados(
  "/saude-preventiva",
  "Saúde preventiva para cães e gatos",
  "Consultas, vacinas e exames de rotina para filhotes, adultos e idosos em Itu. Veja quantas visitas a Dr. Niva recomenda em cada fase da vida.",
);
const mensagem = "Olá! Quero agendar uma consulta de rotina para o meu pet.";

export default function SaudePreventiva() {
  return (
    <>
      <section className="margem pt-4 pb-10 lg:pt-6 lg:pb-16">
        <Trilha itens={[{ nome: "Saúde preventiva", href: "/saude-preventiva" }]} />
        <div className="grade mt-8 items-center gap-y-10 lg:mt-10">
          <div className="col-span-4 md:col-span-12 lg:col-span-6 lg:pr-6">
            <h1 className="text-display lg:text-[min(var(--text-display),5.4vw)]">Cuidado em cada fase da vida</h1>
            <p className="mt-5 max-w-[38ch] text-sub text-muted">Consultas, vacinas e exames de rotina para acompanhar seu pet do primeiro ano à velhice.</p>
            <BotaoWhats mensagem={mensagem} className="mt-8" />
          </div>
          <div className="col-span-4 md:col-span-12 lg:col-span-6">
            <Foto id="nemo" preload sizes="(min-width: 1024px) 80vw, 92vw" className="aspect-[3/2] lg:aspect-auto lg:h-[clamp(32rem,calc(100dvh-12rem),44rem)] [&_img]:object-[52%_50%]!" />
          </div>
        </div>
      </section>

      <section aria-labelledby="fases" className="margem secao">
        <div className="grade gap-y-3">
          <h2 id="fases" className="col-span-4 text-titulo sobe md:col-span-12 lg:col-span-7">Quando trazer o seu pet</h2>
          <p className="col-span-4 max-w-[40ch] self-end text-muted sobe md:col-span-8 lg:col-span-4 lg:col-start-9">Na régua, a idade em anos. Cada ponto é uma visita recomendada naquele ano.</p>
        </div>
        <div className="mt-12 lg:mt-16"><Fases /></div>
      </section>

      <section aria-labelledby="rotina" className="margem secao">
        <div className="grade items-center gap-y-8">
          <div className="col-span-4 md:col-span-12 lg:col-span-7">
            <Foto id="heitor-ortopedia" sizes="(min-width: 1024px) 55vw, 92vw" className="aspect-[3/2]" />
          </div>
          <div className="col-span-4 md:col-span-12 lg:col-span-5 lg:pl-8">
            <h2 id="rotina" className="text-titulo sobe">Vacinas e exames de rotina</h2>
            <p className="medida mt-6 text-muted sobe">Vacinas importadas para cães e gatos, guardadas em câmaras com controle contínuo de temperatura.</p>
            <Link href="/especialidades/vacinas" className="link mt-1 inline-block py-2">Vacinas</Link>
            <p className="medida mt-6 text-muted sobe">Hemograma, urina, fezes e função renal e hepática, no laboratório da própria clínica.</p>
            <Link href="/especialidades/exames-laboratoriais" className="link mt-1 inline-block py-2">Exames laboratoriais</Link>
          </div>
        </div>
      </section>

      <ChamadaFinal titulo="Marque a próxima visita" texto="Diga a idade do seu pet. A equipe orienta quais consultas, vacinas e exames cabem agora." mensagem={mensagem} />
    </>
  );
}
