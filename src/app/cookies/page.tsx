import type { Metadata } from "next";
import Link from "next/link";
import { classeBotao } from "@/components/BotaoWhats";
import { ReverConsentimento } from "@/components/Consentimento";
import { metadados } from "@/components/contato/metadados";
import { Indice } from "@/components/legal/Indice";
import { Trilha } from "@/components/Trilha";

export const metadata: Metadata = metadados(
  "/cookies",
  "Cookies e consentimento",
  "Quais cookies o site da Dr. Niva usa, para que servem e como mudar a sua escolha. A medição de anúncios só começa depois que você aceita.",
);

const tipos = [
  { nome: "Essenciais", serve: "Mantêm o site funcionando, como a navegação entre páginas.", aqui: "O site não cria cookies essenciais. A sua escolha sobre cookies fica guardada no seu navegador, para não perguntarmos de novo." },
  { nome: "De desempenho", serve: "Mostram como as pessoas usam um site, de forma anônima.", aqui: "Não usamos." },
  { nome: "Funcionais", serve: "Lembram preferências e ativam recursos de outros serviços.", aqui: "O mapa do Google só carrega quando você toca em “Ver no mapa”. A partir daí, o Google pode usar cookies próprios." },
  { nome: "De marketing", serve: "Medem o resultado de anúncios e ajudam a mostrar anúncios relevantes.", aqui: "Usamos só a tag do Google Ads, e só depois que você aceita. Ela conta visitas e toques nos botões de WhatsApp e telefone." },
];

const secoes = [
  { id: "o-que-sao", titulo: "O que são cookies" },
  { id: "tipos", titulo: "Os tipos e o que usamos" },
  { id: "sua-escolha", titulo: "A sua escolha" },
  { id: "navegador", titulo: "No seu navegador" },
];
const h2 = "text-sub font-semibold";

export default function Cookies() {
  return (
    <div className="margem pt-4 pb-[clamp(3.25rem,6.5vw,6.5rem)] lg:pt-6">
      <Trilha itens={[{ nome: "Cookies", href: "/cookies" }]} />
      <header className="mt-8 mb-10 lg:mt-14 lg:mb-20">
        <h1 className="text-titulo">Cookies</h1>
        <p className="medida mt-4 text-sub text-muted">Nenhuma medição começa antes do seu aceite, e você pode mudar de ideia quando quiser.</p>
      </header>
      <div className="grade gap-y-8">
        <div className="col-span-4 md:col-span-12 lg:col-span-4 xl:col-span-3"><Indice itens={secoes} rotulo="Nesta página" /></div>
        <div className="col-span-4 space-y-14 md:col-span-12 lg:col-span-8 lg:col-start-5">
          <section id="o-que-sao">
            <h2 className={h2}>O que são cookies</h2>
            <p className="medida mt-4">São pequenos arquivos de texto que um site guarda no seu computador ou celular. Servem para o site funcionar, lembrar escolhas ou medir visitas.</p>
          </section>
          <section id="tipos">
            <h2 className={h2}>Os tipos e o que usamos</h2>
            <dl className="mt-6 space-y-7">
              {tipos.map((t) => (
                <div key={t.nome} className="grid gap-x-8 gap-y-1 md:grid-cols-[1fr_2.6fr]">
                  <dt className="font-semibold">{t.nome}</dt>
                  <dd className="max-w-[58ch]"><p className="text-muted">{t.serve}</p><p className="mt-1">{t.aqui}</p></dd>
                </div>
              ))}
            </dl>
          </section>
          <section id="sua-escolha">
            <h2 className={h2}>A sua escolha</h2>
            <p className="medida mt-4">Aceitar ou recusar tem o mesmo peso, e o site funciona igual nos dois casos. Se você aceitou e agora recusa, a página recarrega sem a tag de medição.</p>
            <ReverConsentimento className={`${classeBotao} mt-6`}>Rever a minha escolha</ReverConsentimento>
          </section>
          <section id="navegador">
            <h2 className={h2}>No seu navegador</h2>
            <p className="medida mt-4">
              Você também pode apagar ou bloquear cookies nas configurações do navegador. A <Link href="/privacidade#cookies" className="link">Política de Privacidade</Link> traz o passo a passo de cada um.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
