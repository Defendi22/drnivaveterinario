import { ChamadaFinal } from "@/components/ChamadaFinal";
import { LinhaDoTempo } from "@/components/sobre/LinhaDoTempo";
import { AberturaInterna } from "@/components/unidades/AberturaInterna";
import { metaPagina } from "@/components/unidades/meta";

export const metadata = metaPagina({
  titulo: "Nossa história desde 1996",
  descricao: "Da loja da família, em 1996, à clínica com três unidades em Itu: conheça a história da Dr. Niva, a estrutura, a missão, a visão e os valores.",
  href: "/sobre", foto: "historia-2006",
});

const estrutura: { forte: string; resto?: string }[] = [
  { forte: "Dez salas de atendimento", resto: "Divididas por espécie e por idade" },
  { forte: "Dois centros cirúrgicos", resto: "Para cirurgias gerais, ortopédicas, odontológicas e oftalmológicas" },
  { forte: "Laboratório clínico completo" },
  { forte: "Ultrassom, raio-X digital e endoscopia" },
  { forte: "Atendimento de cães, gatos e pets exóticos" },
  { forte: "Internação diurna" },
];

const valores = ["Cuidado com a vida", "Empatia", "Responsabilidade profissional", "Integridade", "Diversidade e respeito", "Proteção de dados e privacidade"];

export default function Sobre() {
  return (
    <>
      <AberturaInterna
        trilha={[{ nome: "Sobre", href: "/sobre" }]}
        titulo={<>Duas décadas <br />de cuidado</>}
        apoio="Há 20 anos, a Clínica Dr. Niva cuida dos animais de Itu e região, unindo tradição familiar e evolução constante."
        foto="heitor-ortopedia" quadro="[&_img]:object-[52%_50%]!"
      />

      <section className="margem secao">
        <div className="grade gap-y-6">
          <h2 className="col-span-4 text-titulo sobe md:col-span-12 lg:col-span-5">Uma família de Itu</h2>
          <div className="col-span-4 max-w-[62ch] space-y-5 md:col-span-10 lg:col-span-6 lg:col-start-7">
            <p className="sobe">O vínculo com os animais vem de antes da clínica. A família já atuava no setor com a AgroNiva, fundada pelos pais, Nivaldo e Leda, em 1996. Foi nesse ambiente que surgiu a vocação. “Cresci cercado por animais, isso influenciou diretamente minha escolha”, conta o veterinário Heitor Fioravanti.</p>
            <p className="sobe">A clínica nasceu em 2006, com estrutura simples e um propósito definido: oferecer atendimento técnico de qualidade aliado ao cuidado humanizado. Em 2018, começou uma nova fase, com a modernização da gestão e da estrutura.</p>
            <p className="sobe">Hoje, o espaço reúne diversas especialidades para cães, gatos e pets exóticos, com uma unidade exclusiva para felinos. A equipe se atualiza continuamente e mantém ações educativas com a comunidade.</p>
          </div>
        </div>
      </section>

      <LinhaDoTempo />

      <section className="margem secao">
        <div className="grade gap-y-7">
          <h2 className="col-span-4 text-titulo sobe md:col-span-12 lg:col-span-4">A estrutura de hoje</h2>
          <ul className="col-span-4 grid gap-x-8 gap-y-6 md:col-span-12 md:grid-cols-2 lg:col-span-8 lg:gap-y-9">
            {estrutura.map((e) => (
              <li key={e.forte} className="sobe">
                <p className="text-sub font-semibold">{e.forte}</p>
                {e.resto && <p className="mt-1.5 max-w-[38ch] text-muted">{e.resto}</p>}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="margem secao">
        <div className="grid gap-x-[clamp(1.5rem,4vw,4rem)] gap-y-10 md:grid-cols-3">
          <div>
            <h2 className="text-titulo sobe">Missão</h2>
            <p className="mt-4 text-muted sobe">Oferecer atendimento veterinário humanizado, com ética, acolhimento e excelência técnica, promovendo o bem-estar animal e a confiança dos tutores.</p>
          </div>
          <div>
            <h2 className="text-titulo sobe">Visão</h2>
            <p className="mt-4 text-muted sobe">Ser referência em cuidado veterinário empático e responsável, reconhecida pela qualidade no atendimento, compromisso com a vida e dedicação à ética profissional.</p>
          </div>
          <div>
            <h2 className="text-titulo sobe">Valores</h2>
            <ul className="mt-4 grid gap-1.5 text-muted sobe">{valores.map((v) => <li key={v}>{v}</li>)}</ul>
          </div>
        </div>
      </section>

      <ChamadaFinal titulo="Venha conhecer a clínica" texto="Estamos na Av. Dr. Otaviano Pereira Mendes, 12, em Itu. Abrimos todos os dias a partir das 07:30." />
    </>
  );
}
