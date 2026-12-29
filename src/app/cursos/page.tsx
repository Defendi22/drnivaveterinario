import type { Metadata } from "next";
import { BotaoWhats } from "@/components/BotaoWhats";
import { metadados } from "@/components/contato/metadados";
import { EGato } from "@/components/EGato";
import { Foto } from "@/components/Foto";
import { Trilha } from "@/components/Trilha";

export const metadata: Metadata = metadados(
  "/cursos",
  "Cursos de medicina veterinária",
  "Dr. Niva & Cursos: espaço em Itu para treinamentos e palestras em medicina veterinária desde 2022. Avise que quer saber das próximas turmas.",
);

export default function Cursos() {
  return (
    <section className="margem pt-4 pb-[clamp(3.25rem,6.5vw,6.5rem)] lg:pt-6">
      <Trilha itens={[{ nome: "Cursos", href: "/cursos" }]} />
      <div className="grade mt-8 items-center gap-y-8 lg:mt-14">
        <div className="col-span-4 md:col-span-12 lg:col-span-5">
          <h1 className="text-display"><span className="whitespace-nowrap">Dr. Niva <EGato className="text-u" /></span> Cursos</h1>
          <p className="mt-6 max-w-[38ch] text-sub text-muted">
            Desde 2022, um espaço para treinamentos e palestras em medicina veterinária, com temas como procedimentos avançados e cuidados com animais exóticos e silvestres.
          </p>
          <BotaoWhats mensagem="Olá! Quero saber das próximas turmas do Dr. Niva & Cursos." className="mt-8">Quero saber das próximas turmas</BotaoWhats>
          <p className="mt-4 text-nota text-muted">As próximas turmas serão anunciadas aqui.</p>
        </div>
        <div className="col-span-4 md:col-span-12 lg:col-span-7">
          <Foto id="historia-2022" preload sizes="(min-width: 1024px) 55vw, 92vw" />
        </div>
      </div>
    </section>
  );
}
