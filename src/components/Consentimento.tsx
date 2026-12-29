"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

const CHAVE = "drniva-consentimento-v1";
const ABRIR = "drniva:rever-consentimento";
const ADS = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;

type Gtag = (...a: unknown[]) => void;
const janela = () => window as unknown as { dataLayer?: unknown[]; gtag?: Gtag };

function carregarAds() {
  if (!ADS || janela().gtag) return;
  const w = janela();
  w.dataLayer = w.dataLayer ?? [];
  // O gtag lê o objeto `arguments`, não um array.
  w.gtag = function () { w.dataLayer!.push(arguments); }; // eslint-disable-line prefer-rest-params
  w.gtag("js", new Date());
  w.gtag("config", ADS);
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${ADS}`;
  document.head.append(s);
}

function ler(): string | null {
  try { return localStorage.getItem(CHAVE); } catch { return null; }
}

/** Nada de medição antes do aceite. O aviso só aparece quando existe uma tag configurada. */
export function Consentimento() {
  const [aberto, setAberto] = useState(false);

  useEffect(() => {
    const v = ler();
    if (v === "aceito") carregarAds();
    const t = !v && ADS ? setTimeout(() => setAberto(true), 1200) : undefined;
    const abrir = () => setAberto(true);
    const medir = (e: MouseEvent) => {
      const el = (e.target as Element | null)?.closest?.<HTMLElement>("[data-evento]");
      if (el) janela().gtag?.("event", `clique_${el.dataset.evento}`, { unidade: el.dataset.unidade ?? "geral" });
    };
    addEventListener(ABRIR, abrir);
    addEventListener("click", medir);
    return () => { clearTimeout(t); removeEventListener(ABRIR, abrir); removeEventListener("click", medir); };
  }, []);

  function decidir(v: "aceito" | "recusado") {
    const antes = ler();
    try { localStorage.setItem(CHAVE, v); } catch {}
    setAberto(false);
    if (v === "aceito") carregarAds();
    else if (antes === "aceito") location.reload();
  }

  if (!aberto) return null;
  const b = "min-h-12 flex-1 rounded-full px-6 font-semibold active:scale-[0.97]";
  return (
    <section aria-label="Cookies" className="fixed inset-x-4 bottom-24 z-50 rounded-foto bg-white p-6 text-ink shadow-[0_12px_40px_rgb(20_33_42/0.22)] sm:left-auto sm:w-[26rem] lg:right-6 lg:bottom-6">
      <p className="text-nota">
        Usamos cookies de medição de anúncios só se você aceitar. Os essenciais mantêm o site funcionando.{" "}
        <Link href="/cookies" className="underline underline-offset-4">Saiba mais</Link>
      </p>
      <div className="mt-5 flex gap-3">
        <button type="button" className={`${b} bg-ink text-white`} onClick={() => decidir("recusado")}>Recusar</button>
        <button type="button" className={`${b} bg-ink text-white`} onClick={() => decidir("aceito")}>Aceitar</button>
      </div>
    </section>
  );
}

export function ReverConsentimento({ className = "", children = "Rever cookies" }: { className?: string; children?: string }) {
  return <button type="button" className={className} onClick={() => dispatchEvent(new Event(ABRIR))}>{children}</button>;
}
