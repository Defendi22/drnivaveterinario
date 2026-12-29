import Link from "next/link";
import { ChamadaFinal } from "@/components/ChamadaFinal";
import { EGato } from "@/components/EGato";
import { Visita } from "@/components/inicio/Visita";
import { AberturaInterna } from "@/components/unidades/AberturaInterna";
import { Album } from "@/components/unidades/Album";
import { metaPagina } from "@/components/unidades/meta";
import { especialidades } from "@/data/especialidades";

export const metadata = metaPagina({
  titulo: "Dr. Niva & Cia: cães, gatos e exóticos",
  descricao: "Clínica veterinária em Itu desde 2006, com consultas, laboratório, exames de imagem, dois centros cirúrgicos e internação diurna. Conheça cada ambiente.",
  href: "/unidades/cia", foto: "fachada-cia",
});

const daCia = especialidades.filter((e) => e.unidade === "cia");

export default function Cia() {
  return (
    <div data-unidade="cia">
      <AberturaInterna
        trilha={[{ nome: "Unidades", href: "/unidades" }, { nome: "Dr. Niva & Cia", href: "/unidades/cia" }]}
        titulo={<span className="whitespace-nowrap">Dr. Niva <EGato className="text-u" /> Cia</span>}
        apoio="Desde 2006 cuidando de cães, gatos e pets exóticos em Itu."
        foto="cc-4" quadro="[&_img]:object-[50%_38%]! lg:[&_img]:object-[50%_17%]!"
      />

      <Album
        titulo="Chegada e consulta"
        texto="Dez salas de atendimento, divididas por espécie e por idade, com um consultório para pets exóticos."
        fotos={[
          { id: "recepcao", legenda: "Recepção", col: 7 },
          { id: "consultorio", legenda: "Consultório", col: 5, meia: true },
          { id: "sala-exoticos", legenda: "Sala de exóticos", col: 5, meia: true },
          { id: "sala-coleta", legenda: "Sala de coleta", col: 7, foco: "[&_img]:object-[30%_40%]!" },
        ]}
      />
      <Album
        titulo="Diagnóstico"
        texto="O laboratório e os equipamentos de imagem ficam dentro da clínica. O veterinário conversa com você já com o resultado na mão."
        fotos={[
          { id: "laboratorio", legenda: "Laboratório", col: 7 },
          { id: "ultrassom", legenda: "Ultrassonografia", col: 5 },
          { id: "sala-raio-x", legenda: "Radiologia digital", col: 4, meia: true, foco: "[&_img]:object-[38%_50%]!" },
          { id: "raio-x-odontologico", legenda: "Raio-X odontológico digital", col: 4, meia: true, foco: "[&_img]:object-[55%_28%]!" },
          { id: "endoscopia-sala", legenda: "Endoscopia", col: 4, meia: true },
          { id: "afericao-pressao", legenda: "Aferição de pressão", col: 5, meia: true },
          { id: "ecocardiograma", legenda: "Ecocardiograma", col: 7, foco: "[&_img]:object-[50%_55%]!" },
        ]}
      />
      <Album
        titulo="Cirurgia e internação"
        texto="Dois centros cirúrgicos para cirurgias gerais, ortopédicas, odontológicas e oftalmológicas. A internação é diurna."
        fotos={[
          { id: "centro-cirurgico", legenda: "Centro cirúrgico", col: 4 },
          { id: "cirurgia-ortopedica", legenda: "Cirurgia ortopédica", col: 4, meia: true, foco: "[&_img]:object-[50%_32%]!" },
          { id: "internacao", legenda: "Internação", col: 4, meia: true, foco: "[&_img]:object-[80%_50%]!" },
        ]}
      />
      <Album
        titulo="Tratamento e vacinas"
        texto="O laser é um apoio na cicatrização, na dor e na inflamação. As vacinas são importadas e ficam em câmaras com controle contínuo de temperatura."
        fotos={[
          { id: "laserterapia-sala", legenda: "Laserterapia", col: 7 },
          { id: "vacinas-importadas", legenda: "Vacinas importadas", col: 5, foco: "[&_img]:object-[50%_28%]!" },
        ]}
      />

      <section className="margem secao">
        <div className="grade gap-y-6">
          <div className="col-span-4 md:col-span-12 lg:col-span-4">
            <h2 className="text-titulo sobe">Especialidades</h2>
            <p className="mt-4 max-w-[32ch] text-muted sobe">Cada uma tem sua página, com o que fazemos na clínica.</p>
            <Link href="/equipe" className="link mt-3 inline-block py-2">Conhecer os veterinários</Link>
          </div>
          <ul className="col-span-4 gap-8 sm:columns-2 md:col-span-12 lg:col-span-8">
            {daCia.map((e) => (
              <li key={e.slug} className="break-inside-avoid">
                <Link href={`/especialidades/${e.slug}`} className="inline-block py-2 decoration-[1.5px] underline-offset-4 hover:underline">{e.nome}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Visita />
      <ChamadaFinal titulo={"Agende na Dr.\u00a0Niva\u00a0&\u00a0Cia"} texto="Diga qual é o seu pet e o que você percebeu. A mensagem já vai pronta, é só completar." />
    </div>
  );
}
