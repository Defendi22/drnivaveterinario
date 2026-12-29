"use client";
import Image from "next/image";
import { useState } from "react";
import { enderecoLinha, linkMapaEmbed } from "@/data/clinica";
import { fotos } from "@/data/fotos";

/** Mostra a fachada; o Google Maps só é carregado depois do clique (LGPD e desempenho). */
export function Mapa({ className = "" }: { className?: string }) {
  const [aberto, setAberto] = useState(false);
  const f = fotos["fachada-cia"];
  return (
    <div className={`relative overflow-hidden bg-surface ${className}`}>
      {aberto ? (
        <iframe src={linkMapaEmbed} title={`Mapa: ${enderecoLinha}`} className="absolute inset-0 h-full w-full border-0" referrerPolicy="no-referrer-when-downgrade" />
      ) : (
        <button type="button" onClick={() => setAberto(true)} className="absolute inset-0 text-left">
          <Image src={f.src} width={f.w} height={f.h} alt={f.alt} sizes="(min-width: 768px) 55vw, 92vw" className="h-full w-full object-cover object-[42%_60%]" />
          <span className="absolute inset-x-3 bottom-3 flex flex-col items-start rounded-2xl bg-white p-4 sm:right-auto sm:max-w-sm sm:p-5">
            <span className="link">Ver no mapa</span>
            <span className="mt-1 text-nota text-muted">Ao abrir, o Google Maps pode usar cookies.</span>
          </span>
        </button>
      )}
    </div>
  );
}
