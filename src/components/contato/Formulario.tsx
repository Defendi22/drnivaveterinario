"use client";
import { useRef, useState, useSyncExternalStore, type SyntheticEvent } from "react";
import { linkWhatsApp, listaUnidades, unidades, type UnidadeId } from "@/data/clinica";
import { classeBotao } from "../BotaoWhats";
import { EGato } from "../EGato";
import s from "./Formulario.module.css";

const pets = [
  { id: "cachorro", rotulo: "Cachorro", frase: "um cachorro", sugere: "cia" },
  { id: "gato", rotulo: "Gato", frase: "um gato", sugere: "gatos" },
  { id: "exotico", rotulo: "Pet exótico", frase: "um pet exótico", sugere: "cia" },
] as const satisfies readonly { id: string; rotulo: string; frase: string; sugere: UnidadeId }[];
type PetId = (typeof pets)[number]["id"];

type Campo = "nome" | "pet" | "unidade" | "mensagem";
type Erros = Partial<Record<Campo, string>>;
const ordem: Campo[] = ["nome", "pet", "unidade", "mensagem"];

const campo = "block w-full rounded-2xl border border-muted/75 bg-white px-5 py-3.5 aria-invalid:border-2 aria-invalid:border-ink";
const rotulo = "mb-2.5 block text-nota font-semibold";

const semAssinatura = () => () => {};

/** Monta a mensagem e abre o WhatsApp da unidade escolhida. Nada é enviado nem gravado pelo site. */
export function Formulario() {
  const [nome, setNome] = useState("");
  const [pet, setPet] = useState<PetId | null>(null);
  const [unidade, setUnidade] = useState<UnidadeId | null>(null);
  const [aMao, setAMao] = useState(false);
  const [mensagem, setMensagem] = useState("");
  const [erros, setErros] = useState<Erros>({});
  const [aberto, setAberto] = useState<string | null>(null);
  // Antes de o JavaScript assumir, o envio nativo poria os dados no endereço da página.
  const pronto = useSyncExternalStore(semAssinatura, () => true, () => false);
  const form = useRef<HTMLFormElement>(null);

  const p = pets.find((x) => x.id === pet);
  const destino = unidades[unidade ?? "cia"];
  const sugerida = p !== undefined && !aMao && unidade === p.sugere;
  const vazio = !nome.trim() && !pet && !unidade && !mensagem.trim();
  const texto = `Olá! Sou ${nome.trim() || "…"} e tenho ${p?.frase ?? "…"}. Quero falar com a ${unidade ? destino.nome : "Dr. Niva"}.`;

  function conferir(): Erros {
    const e: Erros = {};
    if (!nome.trim()) e.nome = "Escreva o seu nome.";
    if (!pet) e.pet = "Escolha o tipo de pet.";
    if (!unidade) e.unidade = "Escolha a unidade.";
    else if (unidade === "gatos" && pet && pet !== "gato") e.unidade = "A unidade Gatos atende só gatos. Escolha Cia ou Fisio.";
    if (!mensagem.trim()) e.mensagem = "Conte em poucas palavras do que o seu pet precisa.";
    return e;
  }
  const limpar = (...c: Campo[]) => {
    setErros((e) => (c.some((x) => e[x]) ? { ...e, ...Object.fromEntries(c.map((x) => [x, undefined])) } : e));
    setAberto(null);
  };

  function escolherPet(novo: (typeof pets)[number]) {
    setPet(novo.id);
    // Sugere a unidade; respeita a escolha feita à mão enquanto ela servir para o pet.
    if (!aMao || (unidade === "gatos" && novo.id !== "gato")) {
      setUnidade(novo.sugere);
      setAMao(false);
    }
    limpar("pet", "unidade");
  }

  function enviar(ev: SyntheticEvent) {
    ev.preventDefault();
    const e = conferir();
    setErros(e);
    const primeiro = ordem.find((c) => e[c]);
    if (primeiro) {
      form.current?.querySelector<HTMLElement>(`[name="${primeiro}"]`)?.focus();
      return;
    }
    const link = linkWhatsApp(unidade!, `${texto}\n\n${mensagem.trim()}`);
    window.open(link, "_blank", "noopener");
    setAberto(link);
  }

  const aviso = (c: Campo) =>
    erros[c] && <p id={`erro-${c}`} className="mt-2 text-nota font-semibold">{erros[c]}</p>;

  return (
    <div id="formulario" data-unidade={destino.id} className="grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
      <form ref={form} id="form-contato" noValidate onSubmit={enviar} className="space-y-7">
        <div>
          <label htmlFor="nome" className={rotulo}>Seu nome</label>
          <input id="nome" name="nome" type="text" autoComplete="name" required value={nome} className={campo}
            aria-invalid={!!erros.nome} aria-describedby={erros.nome ? "erro-nome" : undefined}
            onChange={(e) => { setNome(e.target.value); limpar("nome"); }} />
          {aviso("nome")}
        </div>
        <fieldset role="radiogroup" aria-required="true" aria-invalid={!!erros.pet} aria-describedby={erros.pet ? "erro-pet" : undefined}>
          <legend className={rotulo}>Seu pet</legend>
          <div className={s.trilho}>
            {pets.map((x) => (
              <label key={x.id} className={s.opcao}>
                <input type="radio" name="pet" value={x.id} checked={pet === x.id} onChange={() => escolherPet(x)} className="sr-only" />
                {x.rotulo}
              </label>
            ))}
          </div>
          {aviso("pet")}
        </fieldset>
        <fieldset role="radiogroup" aria-required="true" aria-invalid={!!erros.unidade} aria-describedby={erros.unidade ? "erro-unidade" : "ajuda-unidade"}>
          <legend className={rotulo}>Unidade</legend>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <div className={s.trilho}>
              {listaUnidades.map((u) => (
                <label key={u.id} className={s.opcao}>
                  <input type="radio" name="unidade" value={u.id} checked={unidade === u.id} className="sr-only"
                    onChange={() => { setUnidade(u.id); setAMao(true); limpar("unidade"); }} />
                  <span className="sr-only">Dr. Niva &amp; </span>{u.palavra}
                </label>
              ))}
            </div>
            <p id="ajuda-unidade" aria-live="polite" className={`text-nota text-muted ${erros.unidade ? "hidden" : ""}`}>
              {sugerida ? "Sugerida para o seu pet. Você pode trocar." : ""}
            </p>
          </div>
          {aviso("unidade")}
        </fieldset>
        <div>
          <label htmlFor="mensagem" className={rotulo}>Mensagem</label>
          <textarea id="mensagem" name="mensagem" rows={4} required value={mensagem} className={`${campo} resize-y`}
            aria-invalid={!!erros.mensagem} aria-describedby={erros.mensagem ? "erro-mensagem" : undefined}
            onChange={(e) => { setMensagem(e.target.value); limpar("mensagem"); }} />
          {aviso("mensagem")}
        </div>
      </form>

      <div className="flex flex-col justify-between gap-10">
        <div>
          <p className="text-sub font-semibold">Dr. Niva <EGato className="text-u" /> {destino.palavra}</p>
          <div className="mt-4 space-y-3 text-muted wrap-anywhere">
            <p>{vazio ? "Preencha os campos e a sua mensagem aparece aqui, pronta para enviar." : texto}</p>
            {mensagem.trim() && <p className="whitespace-pre-line">{mensagem.trim()}</p>}
          </div>
        </div>
        <div>
          <button type="submit" form="form-contato" disabled={!pronto} className={classeBotao} data-unidade={destino.id}
            data-evento={Object.keys(conferir()).length ? undefined : "whatsapp"}>
            Abrir no WhatsApp
          </button>
          <p className="mt-4 max-w-[44ch] text-nota text-muted">
            O site não grava nem envia nada. A mensagem abre no WhatsApp <span className="whitespace-nowrap">{destino.whatsappTexto}</span> e só sai quando você tocar em enviar.
          </p>
          <p role="status" className="mt-3 text-nota">
            {aberto && <>Se o WhatsApp não abriu, <a href={aberto} target="_blank" rel="noopener" className="link">toque aqui</a>.</>}
          </p>
        </div>
      </div>
    </div>
  );
}
