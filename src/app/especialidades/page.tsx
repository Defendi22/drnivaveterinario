import type { Metadata } from "next";
import Link from "next/link";
import { ChamadaFinal } from "@/components/ChamadaFinal";
import { Foto } from "@/components/Foto";
import { Trilha } from "@/components/Trilha";
import { Busca } from "@/components/especialidades/Busca";
import type { ItemBusca } from "@/components/especialidades/procurar";
import { especialidades, grupos, medicinaFelina, ordemGrupos, porGrupo, type Grupo } from "@/data/especialidades";

const titulo = "Especialidades veterinárias em Itu | Dr. Niva";
const description = "Clínica, cirurgia, oftalmologia, cardiologia, pets exóticos, exames, vacinas e reabilitação em Itu. Procure pela especialidade ou pelo sinal do seu pet.";

export const metadata: Metadata = {
  title: { absolute: titulo }, description,
  alternates: { canonical: "/especialidades" },
  openGraph: { type: "website", locale: "pt_BR", siteName: "Dr. Niva", title: titulo, description, url: "/especialidades", images: [{ url: "/fotos/og.jpg" }] },
};

type Item = { nome: string; href: string; resumo: string };
const itensDo = (g: Grupo): Item[] => [
  ...porGrupo(g).map((e) => ({ nome: e.nome, href: `/especialidades/${e.slug}`, resumo: e.resumo })),
  ...(medicinaFelina.grupo === g ? [medicinaFelina] : []),
];

const indice: ItemBusca[] = [
  ...especialidades.map((e) => ({
    nome: e.nome, href: `/especialidades/${e.slug}`, resumo: e.resumo, sinais: e.quando ?? [],
    itens: e.fazemos.map((f) => (f.texto ? `${f.titulo}: ${f.texto}` : f.titulo)), extra: [e.resposta, ...(e.texto ?? [])].join(" "),
  })),
  { nome: medicinaFelina.nome, href: medicinaFelina.href, resumo: medicinaFelina.resumo, sinais: [], itens: [], extra: "" },
];

export default function Especialidades() {
  return (
    <div data-unidade="cia">
      <div className="margem pt-4 lg:pt-2">
        <Trilha itens={[{ nome: "Especialidades", href: "/especialidades" }]} />
        <Busca itens={indice} titulo={<h1 className="text-display">Especialidades</h1>}>
          <Foto id="heitor-ortopedia-1" preload sizes="92vw" className="mt-12 aspect-[4/3] md:aspect-[2/1] lg:mt-16 [&_img]:object-[70%_14%]!" />
          <div className="py-[clamp(3.25rem,6.5vw,6.5rem)]">
            {ordemGrupos.map((g) => (
              <section key={g} className="grade gap-y-6 not-first:mt-[clamp(3.5rem,6.5vw,6.5rem)]">
                <h2 className="col-span-4 text-titulo sobe md:col-span-12 lg:col-span-5">{grupos[g]}</h2>
                <ul className="col-span-4 grid gap-x-8 gap-y-5 sm:grid-cols-2 md:col-span-12 lg:col-span-7 lg:gap-y-7 lg:pt-2">
                  {itensDo(g).map((i) => (
                    <li key={i.href}>
                      <Link href={i.href} className="group block py-1">
                        <span className="font-semibold decoration-[1.5px] underline-offset-4 group-hover:underline">{i.nome}</span>
                        <span className="mt-1 block max-w-[40ch] text-muted">{i.resumo}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </Busca>
      </div>
      <ChamadaFinal titulo="Não sabe qual escolher?" texto="Conte o que está acontecendo. A equipe indica o atendimento certo para o seu pet."
        mensagem="Olá! Quero ajuda para escolher o atendimento do meu pet." />
    </div>
  );
}
