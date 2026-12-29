import { clinica, linkRota } from "@/data/clinica";
import { classeBotao } from "../BotaoWhats";
import { Mapa } from "../Mapa";
import { TabelaHorarios } from "../TabelaHorarios";

export function Visita() {
  const e = clinica.endereco;
  return (
    <section aria-labelledby="visita" className="margem secao">
      <div className="grade gap-y-8">
        <div className="col-span-4 md:col-span-6 lg:col-span-5">
          <h2 id="visita" className="text-titulo sobe">Venha nos visitar</h2>
          <address className="mt-5 not-italic sobe">{e.rua}<br />{e.bairro}, {e.cidade}/{e.uf}, CEP {e.cep}</address>
          <TabelaHorarios className="mt-6" />
          <ul className="mt-5 flex flex-wrap gap-x-6">
            {clinica.telefones.map((t) => <li key={t.href}><a href={t.href} data-evento="telefone" className="link inline-block py-2">{t.texto}</a></li>)}
          </ul>
          <a href={linkRota} target="_blank" rel="noopener" className={`${classeBotao} mt-5`}>Traçar rota</a>
        </div>
        <Mapa className="col-span-4 min-h-80 rounded-foto md:col-span-6 lg:col-span-7" />
      </div>
    </section>
  );
}
