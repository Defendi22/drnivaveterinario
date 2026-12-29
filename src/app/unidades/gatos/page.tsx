import { ChamadaFinal } from "@/components/ChamadaFinal";
import { Foto } from "@/components/Foto";
import { AberturaInterna } from "@/components/unidades/AberturaInterna";
import { metaPagina } from "@/components/unidades/meta";
import { Profissionais } from "@/components/unidades/Profissionais";
import { linkWhatsApp, unidades } from "@/data/clinica";

export const metadata = metaPagina({
  titulo: "Dr. Niva & Gatos: clínica só para gatos",
  descricao: "Clínica só para gatos em Itu, com ambiente adaptado, equipe de medicina felina e padrões internacionais Cat Friendly. WhatsApp próprio: (11) 95091-0101.",
  href: "/unidades/gatos", foto: "gatos-2",
});

const u = unidades.gatos;

const temas = [
  { titulo: "Atenção ao comportamento felino", texto: "Profissionais que compreendem as particularidades dos gatos, em um ambiente acolhedor." },
  { titulo: "Ambiente adaptado", texto: "Espaços projetados para o conforto e a segurança dos felinos." },
  { titulo: "Equipamentos e técnicas próprias", texto: "Recursos específicos para as necessidades dos gatos." },
  { titulo: "Prevenção e tratamento", texto: "Conhecimento atualizado sobre saúde felina." },
  { titulo: "Atendimento individual", texto: "Cuidado sensível às necessidades emocionais, que cria vínculo de confiança." },
];

const altura = "aspect-[4/3] md:aspect-auto md:h-[clamp(18rem,38vw,34rem)]";

export default function Gatos() {
  return (
    <div data-unidade="gatos">
      <AberturaInterna
        unidade="gatos" gato
        trilha={[{ nome: "Unidades", href: "/unidades" }, { nome: u.nome, href: u.href }]}
        titulo={<>Uma clínica <br />só para gatos</>}
        apoio="Espaço dedicado à medicina felina, que segue os padrões internacionais Cat Friendly."
        foto="gatos-8" quadro="[&_img]:object-[45%_32%]!"
      />

      <section className="margem secao">
        <div className="grade gap-y-8">
          <h2 className="col-span-4 text-titulo sobe md:col-span-12 lg:col-span-4 lg:text-[length:min(var(--text-titulo),3.05vw)]">Cuidado pensado <br className="hidden lg:block" />para felinos</h2>
          <ul className="col-span-4 grid gap-x-8 gap-y-8 md:col-span-12 md:grid-cols-2 lg:col-span-8 lg:gap-y-11">
            {temas.map((t) => (
              <li key={t.titulo} className="sobe">
                <h3 className="text-sub">{t.titulo}</h3>
                <p className="mt-2 max-w-[40ch] text-muted">{t.texto}</p>
              </li>
            ))}
            <li className="sobe">
              <h3 className="text-sub">WhatsApp próprio</h3>
              <p className="mt-1"><a href={linkWhatsApp("gatos")} target="_blank" rel="noopener" data-evento="whatsapp" data-unidade="gatos" className="link inline-block py-2">{u.whatsappTexto}</a></p>
            </li>
          </ul>
        </div>
      </section>

      <section aria-label="A unidade por dentro" className="margem pb-[clamp(3.25rem,6.5vw,6.5rem)]">
        <div className="grade gap-y-7">
          <div className="col-span-4 md:col-span-7">
            <Foto id="consultorio-gatos" legenda="Consultório com arranhadores e prateleiras" sizes="(min-width: 768px) 60vw, 92vw" className={altura} />
          </div>
          <div className="col-span-4 md:col-span-5">
            <Foto id="gatos-4" legenda="Consulta na unidade Gatos" sizes="(min-width: 768px) 42vw, 92vw" className={`${altura} [&_img]:object-[50%_55%]!`} />
          </div>
        </div>
      </section>

      <Profissionais
        titulo="Quem cuida dos gatos" texto="Duas veterinárias com especialização em clínica médica de felinos."
        vets={[{ id: "bruna", foco: "[&_img]:object-[52%_0%]!" }, { id: "jessica", foco: "[&_img]:object-[56%_0%]!" }]}
      />

      <ChamadaFinal unidade="gatos" titulo="Agende a consulta do seu gato" texto="O WhatsApp (11) 95091-0101 é só da unidade Gatos. A mensagem já vai pronta." />
    </div>
  );
}
