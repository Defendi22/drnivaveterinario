import Link from "next/link";
import { BotaoWhats } from "@/components/BotaoWhats";
import { ChamadaFinal } from "@/components/ChamadaFinal";
import { EGato } from "@/components/EGato";
import { Foto } from "@/components/Foto";
import { Trilha } from "@/components/Trilha";
import { metaPagina } from "@/components/unidades/meta";
import { unidades, type UnidadeId } from "@/data/clinica";
import type { FotoId } from "@/data/fotos";

export const metadata = metaPagina({
  titulo: "Unidades: Cia, Gatos e Fisio",
  descricao: "Conheça as três unidades da Dr. Niva em Itu: Cia para cães e pets exóticos, Gatos só para felinos e Fisio para reabilitação. Veja qual procurar.",
  href: "/unidades", foto: "fachada-cia",
});

const blocos: { id: UnidadeId; foto: FotoId; foco: string; quando: string[] }[] = [
  { id: "cia", foto: "fachada-cia", foco: "[&_img]:object-[18%_60%]!", quando: ["Consulta para cães", "Aves, coelhos, roedores e répteis", "Exames, cirurgia e especialidades"] },
  { id: "gatos", foto: "nemo", foco: "[&_img]:object-[45%_50%]!", quando: ["Consulta para gatos", "Prevenção e tratamento", "Atendimento individual"] },
  { id: "fisio", foto: "fa-3", foco: "[&_img]:object-[50%_72%]!", quando: ["Recuperação pós-cirúrgica", "Saúde articular e dores na coluna", "Controle de peso"] },
];

export default function Unidades() {
  return (
    <>
      <section className="margem pt-2 pb-6 lg:pb-8">
        <Trilha itens={[{ nome: "Unidades", href: "/unidades" }]} />
        <h1 className="mt-7 text-display lg:mt-14">Três unidades, <br className="hidden sm:block" />uma equipe</h1>
        <p className="mt-5 max-w-[46ch] text-sub text-muted lg:mt-7">A Cia atende cães, gatos e pets exóticos. A Gatos é só dos felinos. A Fisio cuida da reabilitação.</p>
      </section>

      {blocos.map((b, i) => {
        const u = unidades[b.id];
        return (
          <section key={b.id} id={b.id} data-unidade={b.id} className="margem py-8 lg:py-12">
            <div className="grade items-center gap-y-7">
              <div className="col-span-4 md:col-span-6 lg:col-span-7">
                <Foto id={b.foto} preload={i === 0} sizes="(min-width: 1024px) 60vw, (min-width: 768px) 70vw, 92vw" className={`aspect-[5/4] md:aspect-[4/5] lg:aspect-[4/3] ${b.foco}`} />
              </div>
              <div className="col-span-4 md:col-span-6 lg:col-span-5 lg:pl-10">
                <h2 className="text-titulo whitespace-nowrap sobe">Dr. Niva <EGato className="text-u" /> {u.palavra}</h2>
                <p className="mt-4 max-w-[36ch] text-muted sobe">{u.resumo}</p>
                <h3 className="mt-7 sobe">Quando procurar</h3>
                <ul className="mt-2 grid gap-1.5 sobe">{b.quando.map((q) => <li key={q}>{q}</li>)}</ul>
                <div className="mt-8 flex flex-col items-start gap-3">
                  <BotaoWhats unidade={b.id}>WhatsApp {u.whatsappTexto}</BotaoWhats>
                  <Link href={u.href} className="link py-2">Conhecer a {u.nome}</Link>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      <ChamadaFinal
        titulo="Ainda em dúvida?"
        texto="Conte pelo WhatsApp qual é o seu pet e o que está acontecendo."
        mensagem="Olá! Quero ajuda para saber qual unidade atende o meu pet."
      />
    </>
  );
}
