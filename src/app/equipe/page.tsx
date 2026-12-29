import { ChamadaFinal } from "@/components/ChamadaFinal";
import { Retratos } from "@/components/equipe/Retratos";
import { AberturaInterna } from "@/components/unidades/AberturaInterna";
import { metaPagina } from "@/components/unidades/meta";

export const metadata = metaPagina({
  titulo: "Equipe de veterinários",
  descricao: "Conheça os onze veterinários da Dr. Niva em Itu, com CRMV, áreas de atuação e formação completa. Filtre por área e encontre quem cuida do seu pet.",
  href: "/equipe", foto: "equipe",
});

const mensagem = "Olá! Quero agendar uma consulta com um veterinário da equipe.";

export default function Equipe() {
  return (
    <>
      <AberturaInterna
        trilha={[{ nome: "Equipe", href: "/equipe" }]}
        titulo={<>Onze veterinários, <br />muitas áreas</>}
        apoio="Conheça cada um pelo nome, com CRMV, área de atuação e formação."
        foto="equipe" quadro="lg:h-auto! lg:aspect-[6/5]! lg:my-auto [&_img]:origin-left [&_img]:scale-[1.06]" mensagem={mensagem}
      />
      <section className="margem secao">
        <h2 className="mb-6 text-titulo sobe">Procure pela área</h2>
        <Retratos />
      </section>
      <ChamadaFinal titulo="Quer consultar com um deles?" texto="Escreva o nome do veterinário ou a área que você procura." mensagem={mensagem} />
    </>
  );
}
