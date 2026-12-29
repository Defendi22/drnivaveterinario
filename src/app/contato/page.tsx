import type { Metadata } from "next";
import { classeBotaoInvertido } from "@/components/BotaoWhats";
import { Formulario } from "@/components/contato/Formulario";
import { metadados } from "@/components/contato/metadados";
import { EGato } from "@/components/EGato";
import { Foto } from "@/components/Foto";
import { Visita } from "@/components/inicio/Visita";
import { Situacao } from "@/components/Situacao";
import { Trilha } from "@/components/Trilha";
import { clinica, linkWhatsApp, listaUnidades } from "@/data/clinica";

export const metadata: Metadata = metadados(
  "/contato",
  "Contato, horários e endereço",
  "Fale com a Dr. Niva em Itu pelo WhatsApp de cada unidade ou por telefone. Veja endereço, rota, horários e o canal de ética e ouvidoria.",
);

export default function Contato() {
  return (
    <>
      <section className="margem pt-4 pb-10 lg:pt-6 lg:pb-16">
        <Trilha itens={[{ nome: "Contato", href: "/contato" }]} />
        <div className="grade mt-8 items-center gap-y-10 lg:mt-10">
          <div className="col-span-4 md:col-span-12 lg:col-span-6 lg:pr-12">
            <h1 className="text-display">Fale com <br className="hidden lg:block" />a clínica</h1>
            <p className="mt-5 max-w-[38ch] text-sub text-muted">Escolha a unidade. A conversa abre no WhatsApp com a mensagem pronta.</p>
            <Situacao className="mt-4 text-nota text-muted" />
            <h2 className="sr-only">WhatsApp de cada unidade</h2>
            <ul className="mt-9 space-y-6 lg:mt-12">
              {listaUnidades.map((u) => (
                <li key={u.id} data-unidade={u.id} className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sub font-semibold">Dr. Niva <EGato className="text-u" /> {u.palavra}</p>
                    <p className="text-muted tabular-nums">{u.whatsappTexto}</p>
                  </div>
                  <a href={linkWhatsApp(u.id)} target="_blank" rel="noopener" data-evento="whatsapp" data-unidade={u.id} className="link shrink-0 py-2.5">
                    Abrir WhatsApp<span className="sr-only"> da {u.nome}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-4 md:col-span-12 lg:col-span-6">
            <Foto id="thais" preload sizes="(min-width: 1024px) 47vw, 92vw" className="aspect-square md:aspect-[4/3] lg:aspect-auto lg:h-[clamp(34rem,calc(100dvh-12rem),44rem)] [&_img]:object-[50%_60%]! md:[&_img]:object-[50%_48%]! lg:[&_img]:object-[50%_60%]!" />
          </div>
        </div>
      </section>

      <section aria-labelledby="mensagem-pronta" className="margem secao">
        <div className="rounded-foto bg-surface p-6 sm:p-10 lg:p-16">
          <h2 id="mensagem-pronta" className="mb-9 text-titulo lg:mb-12">Monte a sua mensagem</h2>
          <noscript>
            <style>{"#formulario{display:none}"}</style>
            <p className="medida">O formulário precisa de JavaScript. Use os links das unidades, no alto desta página, ou ligue para {clinica.telefones[0].texto}.</p>
          </noscript>
          <Formulario />
        </div>
      </section>

      <Visita />

      <section id="ouvidoria" aria-labelledby="ouvidoria-t" className="margem secao">
        <div className="grade gap-y-5">
          <h2 id="ouvidoria-t" className="col-span-4 text-titulo sobe md:col-span-12 lg:col-span-5">Canal de Ética <br className="hidden lg:block" />e Ouvidoria</h2>
          <div className="col-span-4 md:col-span-10 lg:col-span-7">
            <p className="medida text-muted sobe">
              Canal independente e confidencial para relatos feitos de boa-fé sobre possíveis violações ao Código de Ética, ao Manual de Boas Práticas e às políticas internas. As manifestações são tratadas com seriedade, imparcialidade e proteção contra retaliação.
            </p>
            <a href={clinica.ouvidoria} target="_blank" rel="noopener" className={`${classeBotaoInvertido} mt-7`}>Abrir formulário da ouvidoria</a>
          </div>
        </div>
      </section>
    </>
  );
}
