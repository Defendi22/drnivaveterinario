import type { Metadata } from "next";
import Link from "next/link";
import { BotaoWhats } from "@/components/BotaoWhats";
import { EGato } from "@/components/EGato";
import { clinica, menu } from "@/data/clinica";

export const metadata: Metadata = { title: "Página não encontrada", robots: { index: false } };

export default function NaoEncontrada() {
  return (
    <section className="margem secao">
      <div className="grade items-center gap-y-10">
        <div className="col-span-4 md:col-span-7">
          <h1 className="text-display">Esta página não existe</h1>
          <p className="mt-6 max-w-[38ch] text-sub text-muted">O endereço mudou ou foi digitado errado. Siga por um destes caminhos ou fale com a clínica.</p>
          <ul className="mt-6 flex max-w-[34rem] flex-wrap gap-x-7">
            {[{ rotulo: "Início", href: "/" }, ...menu].map((m) => (
              <li key={m.href}><Link href={m.href} className="link inline-block py-2.5">{m.rotulo}</Link></li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
            <BotaoWhats mensagem="Olá! Não encontrei o que procurava no site e preciso de ajuda.">Falar no WhatsApp</BotaoWhats>
            <a href={clinica.telefones[0].href} data-evento="telefone" className="link py-2">Ligar para {clinica.telefones[0].texto}</a>
          </div>
        </div>
        <div aria-hidden="true" className="order-first col-span-4 md:order-none md:col-span-5 md:justify-self-end">
          <EGato className="h-36! align-bottom! text-u md:h-[min(62vh,40vw)]!" />
        </div>
      </div>
    </section>
  );
}
