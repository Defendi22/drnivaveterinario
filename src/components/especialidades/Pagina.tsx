import type { ReactNode } from "react";
import Link from "next/link";
import { BotaoWhats } from "@/components/BotaoWhats";
import { ChamadaFinal } from "@/components/ChamadaFinal";
import { EGato } from "@/components/EGato";
import { Foto } from "@/components/Foto";
import { Situacao } from "@/components/Situacao";
import { Trilha } from "@/components/Trilha";
import { linkWhatsApp } from "@/data/clinica";
import { vetPorId } from "@/data/equipe";
import { porGrupo, type Especialidade } from "@/data/especialidades";
import type { Arranjo, Quadro } from "./arranjos";

const cols = { 3: "md:col-span-3", 4: "md:col-span-4", 5: "md:col-span-5", 6: "md:col-span-6", 7: "md:col-span-7" };
const minuscula = (t: string) => t[0].toLowerCase() + t.slice(1);

/** Evita quebra de linha dentro de palavras com hífen ("raio-X"). */
const semPartir = (t: string) => t.split(/(\S+-\S+)/).map((p, i) => (i % 2 ? <span key={i} className="whitespace-nowrap">{p}</span> : p));

/** Página de especialidade: abertura, sinais e serviços, fotos em fileiras, quem atende, relacionadas e fecho. */
export function Pagina({ e, a }: { e: Especialidade; a: Arranjo }) {
  // Uma foto só não faz fileira: ela divide a linha com o texto que vem depois.
  const sozinha = a.fileiras?.length === 1 && a.fileiras[0].length === 1 ? a.fileiras[0][0] : undefined;
  const equipeAoLado = sozinha && e.vets.length === 1;
  return (
    <div data-unidade={e.unidade}>
      <Abertura e={e} a={a} />
      <Conteudo e={e} titulo={a.lista ?? "O que fazemos"} />
      {!sozinha && a.fileiras && <Fileiras fileiras={a.fileiras} />}
      {equipeAoLado ? <ComFoto q={sozinha}><QuemAtende e={e} /></ComFoto> : e.vets.length > 0 && <section className="margem secao"><QuemAtende e={e} largo /></section>}
      {sozinha && !equipeAoLado ? <ComFoto q={sozinha}><Relacionadas e={e} /></ComFoto> : <section className="margem secao"><Relacionadas e={e} largo /></section>}
      <ChamadaFinal titulo={a.chamada} unidade={e.unidade} mensagem={e.mensagem} />
    </div>
  );
}

function Imagem({ q, sizes, className, preload }: { q: Quadro; sizes: string; className: string; preload?: boolean }) {
  return (
    <div style={q.foco ? ({ "--foco": q.foco } as React.CSSProperties) : undefined}>
      <Foto id={q.id} sizes={sizes} preload={preload}
        className={`${className} ${q.foco ? "[&_img]:object-[var(--foco)]!" : ""} ${q.filme ? "bg-ink! [&_img]:object-contain! [&_img]:mix-blend-screen" : ""}`} />
    </div>
  );
}

function Abertura({ e, a }: { e: Especialidade; a: Arranjo }) {
  const f = a.abertura;
  return (
    <section className="margem pt-4 pb-10 lg:pt-2 lg:pb-16">
      <div className="grade gap-y-8">
        <div className="col-span-4 flex flex-col md:col-span-12 lg:col-span-6">
          <Trilha itens={[{ nome: "Especialidades", href: "/especialidades" }, { nome: e.nome, href: `/especialidades/${e.slug}` }]} />
          <div className="mt-6 lg:my-auto lg:py-10">
            <h1 className={a.h1Menor ? "text-titulo" : "text-display lg:text-[min(var(--text-display),5.8vw)]"}>{e.nome}</h1>
            <p className="mt-5 max-w-[38ch] text-sub text-muted lg:mt-7">{semPartir(e.resposta)}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4 lg:mt-9">
              <BotaoWhats unidade={e.unidade} mensagem={e.mensagem} />
              <Situacao className="text-nota text-muted" />
            </div>
          </div>
        </div>
        <div className="col-span-4 md:col-span-12 lg:col-span-6">
          {f ? (
            <div className={f.baixa ? "max-w-[38rem] lg:ml-auto" : ""}>
              <Imagem q={f} preload sizes="(min-width: 1024px) 47vw, 92vw"
                className={`aspect-[5/4] md:aspect-[16/11] lg:aspect-auto ${f.baixa ? "lg:h-[clamp(30rem,calc(100dvh-8rem),36rem)]" : "lg:h-[clamp(34rem,calc(100dvh-8rem),48rem)]"}`} />
            </div>
          ) : (
            <div className="flex justify-end lg:h-[clamp(30rem,calc(100dvh-8rem),42rem)] lg:items-center lg:justify-center">
              <EGato className="text-[7.5rem] text-u md:text-[12rem] lg:text-[clamp(18rem,27vw,25rem)]" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/** Duas partes: sinais (ou o texto de apoio) à esquerda, lista à direita. */
function Conteudo({ e, titulo }: { e: Especialidade; titulo: string }) {
  const texto = e.texto?.map((t) => <p key={t} className="medida mt-5">{t}</p>);
  const lista = (
    <ul className={`grid gap-x-8 gap-y-6 ${e.fazemos.length > 3 ? "sm:grid-cols-2" : ""}`}>
      {e.fazemos.map((f) => (
        <li key={f.titulo}>
          <h3>{semPartir(f.titulo)}</h3>
          {f.texto && <p className="mt-1 max-w-[46ch] text-muted">{semPartir(f.texto)}</p>}
        </li>
      ))}
    </ul>
  );
  if (!e.quando) {
    return (
      <section className="margem secao">
        <div className="grade gap-y-8">
          <div className="col-span-4 md:col-span-12 lg:col-span-5 sobe"><h2 className="text-titulo">{titulo}</h2>{texto}</div>
          <div className="col-span-4 md:col-span-12 lg:pt-3 lg:col-span-6 lg:col-start-7">{lista}</div>
        </div>
      </section>
    );
  }
  return (
    <section className="margem secao">
      <div className="grade gap-y-14">
        <div className="col-span-4 md:col-span-5">
          <h2 className="text-titulo sobe">Quando procurar</h2>
          <p className="mt-4 max-w-[34ch] text-muted">Toque no sinal que você notou e a mensagem do WhatsApp já vai pronta.</p>
          <ul className="mt-5">
            {e.quando.map((q) => (
              <li key={q}>
                <a href={linkWhatsApp(e.unidade, `${e.mensagem} Sinal que notei: ${minuscula(q)}.`)} target="_blank" rel="noopener" data-evento="whatsapp" data-unidade={e.unidade}
                  className="group inline-flex min-h-11 items-center gap-3.5 py-1.5 text-sub">
                  <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-u" />
                  <span className="decoration-[1.5px] underline-offset-4 group-hover:underline">{q}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="col-span-4 md:col-span-7 lg:col-span-6 lg:col-start-7">
          <h2 className="mb-7 text-titulo sobe">{titulo}</h2>
          {texto}
          {lista}
        </div>
      </div>
    </section>
  );
}

function Fileiras({ fileiras }: { fileiras: Quadro[][] }) {
  return (
    <div className="margem secao grid gap-[clamp(1rem,2vw,2rem)]">
      {fileiras.map((fila) => (
        <div key={fila[0].id} className="grade gap-y-4">
          {fila.map((q, i) => {
            const inteira = fila.length === 3 && i === 0;
            const col = q.col ?? 6;
            return (
              <div key={q.id} className={`${inteira ? "col-span-4" : "col-span-2"} ${cols[col]}`}>
                <Imagem q={q} sizes={`(min-width: 768px) ${Math.ceil(col * 7.8)}vw, ${inteira ? 92 : 45}vw`}
                  className={`${inteira ? "aspect-[3/2]" : "aspect-[4/5]"} md:aspect-auto ${col === 6 ? "md:h-[clamp(20rem,43vw,38rem)]" : "md:h-[clamp(17rem,35vw,31rem)]"}`} />
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}

/** Foto única ao lado de um bloco de texto. */
function ComFoto({ q, children }: { q: Quadro; children: ReactNode }) {
  return (
    <section className="margem secao">
      <div className="grade items-center gap-y-10">
        <div className="col-span-4 md:col-span-6 lg:col-span-7"><Imagem q={q} sizes="(min-width: 1024px) 55vw, (min-width: 768px) 46vw, 92vw" className={q.filme ? "aspect-[3/2]" : "aspect-[4/3] md:aspect-square lg:aspect-[3/2]"} /></div>
        <div className="col-span-4 md:col-span-6 lg:col-span-5 lg:pl-8">{children}</div>
      </div>
    </section>
  );
}

function QuemAtende({ e, largo }: { e: Especialidade; largo?: boolean }) {
  const varios = e.vets.length > 1;
  const cabeca = (
    <>
      <h2 className="text-titulo sobe">Quem atende</h2>
      <Link href="/equipe" className="link mt-3 inline-block py-2">Ver formação</Link>
    </>
  );
  const lista = (
    <ul className={`grid gap-x-8 gap-y-9 ${varios ? "sm:grid-cols-2" : ""}`}>
      {e.vets.map((id) => {
        const v = vetPorId(id);
        return (
          <li key={id} className="flex items-start gap-5">
            <Foto id={v.foto} sizes="120px" className={`shrink-0 ${varios ? "size-20" : "size-24 lg:size-28"}`} />
            <div>
              <h3 className="leading-snug">{v.nome}</h3>
              <p className="mt-0.5 text-nota">{v.crmv}</p>
              <p className="mt-1.5 max-w-[40ch] text-nota text-muted">{v.atuacao}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
  return largo ? <LadoALado cabeca={cabeca}>{lista}</LadoALado> : <><h2 className="mb-7 text-titulo sobe">Quem atende</h2>{lista}<Link href="/equipe" className="link mt-6 inline-block py-2">Ver formação</Link></>;
}

function Relacionadas({ e, largo }: { e: Especialidade; largo?: boolean }) {
  const cabeca = (
    <>
      <h2 className="text-titulo sobe">Especialidades relacionadas</h2>
      <Link href="/especialidades" className="link mt-3 inline-block py-2">Ver todas</Link>
    </>
  );
  const lista = (
    <ul className={`grid gap-x-8 ${largo ? "sm:grid-cols-2" : "mt-4 sm:max-lg:grid-cols-1 lg:grid-cols-2"}`}>
      {porGrupo(e.grupo).filter((x) => x.slug !== e.slug).map((x) => (
        <li key={x.slug}><Link href={`/especialidades/${x.slug}`} className="inline-block py-2.5 text-muted decoration-[1.5px] underline-offset-4 hover:text-ink hover:underline md:py-2">{x.nome}</Link></li>
      ))}
    </ul>
  );
  return largo ? <LadoALado cabeca={cabeca}>{lista}</LadoALado> : <>{cabeca}{lista}</>;
}

function LadoALado({ cabeca, children }: { cabeca: ReactNode; children: ReactNode }) {
  return (
    <div className="grade gap-y-7">
      <div className="col-span-4 md:col-span-12 lg:col-span-5">{cabeca}</div>
      <div className="col-span-4 md:col-span-12 lg:col-span-6 lg:pt-2 lg:col-start-7">{children}</div>
    </div>
  );
}
