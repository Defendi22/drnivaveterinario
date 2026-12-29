import Link from "next/link";
import { clinica, enderecoLinha, linkRota, linkWhatsApp, listaUnidades, menu } from "@/data/clinica";
import { EGato } from "./EGato";
import { ReverConsentimento } from "./Consentimento";
import { TabelaHorarios } from "./TabelaHorarios";

const legais = [
  { rotulo: "Privacidade", href: "/privacidade" },
  { rotulo: "Cookies", href: "/cookies" },
  { rotulo: "Ética e integridade", href: "/etica" },
];
const mais = [
  { rotulo: "Saúde preventiva", href: "/saude-preventiva" },
  { rotulo: "Cursos", href: "/cursos" },
  { rotulo: "Avaliações", href: "/avaliacoes" },
];
const a = "inline-block py-1.5 decoration-2 underline-offset-4 hover:underline";

export function Rodape() {
  const rt = clinica.responsavelTecnico as { nome: string; crmv: string } | null;
  return (
    <footer className="mt-[clamp(1rem,3vw,3rem)] bg-ink text-white">
      <div className="margem pt-14 pb-28 lg:pt-20 lg:pb-10">
        <div className="grade gap-y-12">
          <div className="col-span-4 md:col-span-6 lg:col-span-4">
            <h2 className="text-nota font-semibold text-white/65">Horários</h2>
            <TabelaHorarios className="mt-4" />
          </div>
          <div className="col-span-4 md:col-span-6 lg:col-span-4">
            <h2 className="text-nota font-semibold text-white/65">Contato</h2>
            <address className="mt-4 not-italic">
              <a href={linkRota} target="_blank" rel="noopener" className={a}>{enderecoLinha}<br />CEP {clinica.endereco.cep}</a>
              <ul>
                {clinica.telefones.map((t) => <li key={t.href}><a href={t.href} data-evento="telefone" className={a}>{t.texto}</a></li>)}
              </ul>
              <ul className="mt-3">
                <li><a href={linkWhatsApp("cia", "Olá!")} target="_blank" rel="noopener" data-evento="whatsapp" data-unidade="cia" className={a}>WhatsApp Cia e Fisio: (11) 95328-8650</a></li>
                <li><a href={linkWhatsApp("gatos", "Olá!")} target="_blank" rel="noopener" data-evento="whatsapp" data-unidade="gatos" className={a}>WhatsApp Gatos: (11) 95091-0101</a></li>
              </ul>
            </address>
          </div>
          <nav aria-label="Rodapé" className="col-span-4 grid grid-cols-2 gap-x-8 md:col-span-12 md:grid-cols-4 lg:col-span-4 lg:grid-cols-2 lg:gap-y-8">
            <ul>{[...listaUnidades.map((u) => ({ rotulo: u.nome, href: u.href })), ...mais].map((l) => <li key={l.href}><Link href={l.href} className={a}>{l.rotulo}</Link></li>)}</ul>
            <ul>
              {menu.slice(1).map((l) => <li key={l.href}><Link href={l.href} className={a}>{l.rotulo}</Link></li>)}
              <li><a href={clinica.instagram} target="_blank" rel="noopener" className={a}>Instagram</a></li>
              <li><a href={clinica.facebook} target="_blank" rel="noopener" className={a}>Facebook</a></li>
            </ul>
          </nav>
        </div>
        <p className="mt-14 flex items-end gap-[0.18em] text-[clamp(3.25rem,9vw,8.5rem)] leading-none font-medium tracking-[-0.06em] whitespace-nowrap lg:mt-20">
          <span>Dr. Niva</span> <EGato className="text-cia" />
        </p>
        <div className="mt-10 flex flex-col gap-4 text-nota lg:flex-row lg:items-end lg:justify-between">
          <p>
            {clinica.razaoSocial} CNPJ {clinica.cnpj}
            {rt && <><br />Responsável técnico: {rt.nome}, {rt.crmv}</>}
          </p>
          <ul className="flex flex-wrap gap-x-6">
            {legais.map((l) => <li key={l.href}><Link href={l.href} className={a}>{l.rotulo}</Link></li>)}
            <li><a href={clinica.ouvidoria} target="_blank" rel="noopener" className={a}>Ouvidoria</a></li>
            <li><ReverConsentimento className={`${a} text-left`} /></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
