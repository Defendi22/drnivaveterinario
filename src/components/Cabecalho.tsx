"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { clinica, menu } from "@/data/clinica";
import { BotaoWhats } from "./BotaoWhats";
import { useDestino } from "./Escolha";

export function Cabecalho() {
  const caminho = usePathname();
  const destino = useDestino();
  const det = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (det.current) det.current.open = false;
  }, [caminho]);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || !det.current?.open) return;
      det.current.open = false;
      det.current.querySelector("summary")?.focus();
    };
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, []);

  const atual = (href: string) => (caminho === href || caminho.startsWith(`${href}/`) ? "page" : undefined);

  return (
    <header className="margem sticky top-0 z-40 flex items-center justify-between gap-6 bg-ground py-3.5 lg:py-4">
      <Link href="/" className="shrink-0">
        <Image src="/marca/letreiro.png" width={760} height={175} alt="Dr. Niva & Cia, página inicial" sizes="190px" loading="eager" className="h-9 w-auto lg:h-11" />
      </Link>
      <nav aria-label="Principal" className="hidden items-center gap-x-8 lg:flex">
        {menu.map((m) => (
          <Link key={m.href} href={m.href} aria-current={atual(m.href)}
            className="py-2 text-nota font-medium decoration-[1.5px] underline-offset-8 hover:underline aria-[current=page]:underline">
            {m.rotulo}
          </Link>
        ))}
        <BotaoWhats {...destino} className="min-h-11! px-5! text-nota" />
      </nav>
      <details ref={det} className="group lg:hidden">
        <summary className="flex min-h-11 list-none items-center rounded-full bg-surface px-5 font-semibold [&::-webkit-details-marker]:hidden">
          <span className="group-open:hidden">Menu</span><span className="hidden group-open:inline">Fechar</span>
        </summary>
        <nav aria-label="Principal" className="margem absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-y-auto bg-ground pt-6 pb-32">
          <ul>
            {menu.map((m) => (
              <li key={m.href}>
                <Link href={m.href} aria-current={atual(m.href)} className="block py-2.5 text-titulo font-medium aria-[current=page]:text-muted">{m.rotulo}</Link>
              </li>
            ))}
          </ul>
          <p className="mt-8">{clinica.telefones.map((t) => (
            <a key={t.href} href={t.href} data-evento="telefone" className="mr-6 inline-block py-2 font-semibold">{t.texto}</a>
          ))}</p>
        </nav>
      </details>
    </header>
  );
}

/** Barra fixa do celular. */
export function BarraMovel() {
  const destino = useDestino();
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 flex gap-3 bg-ground px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden">
      <BotaoWhats {...destino} className="flex-[2]">WhatsApp</BotaoWhats>
      <a href={clinica.telefones[0].href} data-evento="telefone" className="inline-flex min-h-13 flex-1 items-center justify-center rounded-full bg-surface font-semibold active:scale-[0.97]">Ligar</a>
    </div>
  );
}
