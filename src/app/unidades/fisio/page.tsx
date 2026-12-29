import Link from "next/link";
import { ChamadaFinal } from "@/components/ChamadaFinal";
import { Foto } from "@/components/Foto";
import { AberturaInterna } from "@/components/unidades/AberturaInterna";
import { metaPagina } from "@/components/unidades/meta";
import { Profissionais } from "@/components/unidades/Profissionais";
import { unidades } from "@/data/clinica";

export const metadata = metaPagina({
  titulo: "Fisioterapia veterinária em Itu",
  descricao: "Reabilitação para pets em Itu: hidroesteira aquecida com ozonioterapia, acupuntura, laser, magnetoterapia e cinesioterapia. Agende pelo WhatsApp.",
  href: "/unidades/fisio", foto: "fisio-1",
});

const u = unidades.fisio;

const indicacoes = [
  "Recuperação pós-cirúrgica, ganho de força e massa muscular",
  "Saúde articular e dores na coluna",
  "Controle de peso e condicionamento físico",
];

const terapias = [
  { titulo: "Acupuntura e laserterapia", texto: "Apoio no alívio da dor e na modulação da inflamação.", href: "/especialidades/ozonioterapia-e-laserterapia", link: "Laser e ozônio" },
  { titulo: "Magnetoterapia e cinesioterapia", texto: "Estímulo muscular, reabilitação e melhora da mobilidade.", href: "/especialidades/fisioterapia-e-acupuntura", link: "Fisioterapia e acupuntura" },
  { titulo: "Homeopatia e medicina integrativa", texto: "Cuidado global, junto das técnicas convencionais.", href: "/especialidades/homeopatia", link: "Homeopatia" },
];

export default function Fisio() {
  return (
    <div data-unidade="fisio">
      <AberturaInterna
        unidade="fisio" gato
        trilha={[{ nome: "Unidades", href: "/unidades" }, { nome: u.nome, href: u.href }]}
        titulo={<>Fisioterapia <br />veterinária em Itu</>}
        apoio="Reabilitação e terapias complementares para mais mobilidade e qualidade de vida."
        foto="fisio-1" quadro="[&_img]:object-[72%_5%]!"
      />

      <section className="margem secao">
        <div className="grid gap-8 rounded-foto bg-surface p-4 md:grid-cols-[5fr_7fr] md:gap-6 md:p-5 xl:grid-cols-2 lg:gap-10 xl:gap-14">
          <Foto id="fisio-4" sizes="(min-width: 768px) 46vw, 88vw" className="aspect-[5/4] md:aspect-[4/5] lg:aspect-[1/1] [&_img]:object-[50%_52%]!" />
          <div className="flex flex-col justify-center px-3 pb-6 md:py-8 md:pr-0 md:pl-0 xl:pr-12">
            <h2 className="text-titulo sobe">Hidroesteira aquecida com ozonioterapia</h2>
            <p className="medida mt-5 sobe">Une a água aquecida ao ozônio em um exercício confortável e de baixo impacto.</p>
            <h3 className="mt-7 sobe">Indicações</h3>
            <ul className="mt-2 grid gap-2 text-muted sobe">{indicacoes.map((i) => <li key={i}>{i}</li>)}</ul>
          </div>
        </div>
      </section>

      <section className="margem secao">
        <div className="grade items-center gap-y-8">
          <div className="col-span-4 md:col-span-6">
            <Foto id="fisio-7" sizes="(min-width: 768px) 50vw, 92vw" className="aspect-[5/4] md:aspect-[4/5] lg:aspect-[1/1] [&_img]:object-[35%_40%]!" />
          </div>
          <div className="col-span-4 md:col-span-6 lg:pl-10">
            <h2 className="text-titulo sobe">Outras terapias</h2>
            <ul className="mt-7 grid gap-7">
              {terapias.map((t) => (
                <li key={t.titulo} className="sobe">
                  <h3 className="text-sub">{t.titulo}</h3>
                  <p className="mt-1.5 max-w-[44ch] text-muted">{t.texto}</p>
                  <Link href={t.href} className="link inline-block py-2 text-nota">{t.link}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Profissionais
        titulo="Quem vai atender" texto="Fisioterapia, acupuntura e medicina integrativa."
        vets={[{ id: "mariele", foco: "[&_img]:object-[48%_6%]!" }, { id: "izabella", foco: "[&_img]:object-[56%_8%]!" }]}
      />

      <ChamadaFinal unidade="fisio" titulo="Vamos falar de reabilitação?" texto="Conte se foi cirurgia, dor ou dificuldade para andar." />
    </div>
  );
}
