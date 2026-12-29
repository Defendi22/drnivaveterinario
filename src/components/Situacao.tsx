"use client";
import { useEffect, useState } from "react";
import { situacao, type Situacao as TSituacao } from "@/lib/horario";

/** "Aberto agora, até 20:00". Antes do cálculo, ou se ele falhar, mostra só o horário. */
export function Situacao({ className = "" }: { className?: string }) {
  const [s, setS] = useState<TSituacao | null>(null);
  useEffect(() => {
    const calcular = () => {
      try { setS(situacao(new Date())); } catch { setS(null); }
    };
    const inicio = setTimeout(calcular, 0);
    const t = setInterval(calcular, 60_000);
    return () => { clearTimeout(inicio); clearInterval(t); };
  }, []);
  return (
    <p className={`flex items-center gap-2.5 ${className}`}>
      {s && (
        <span aria-hidden="true" className={`size-2.5 shrink-0 rounded-full ${s.aberto ? "bg-fisio" : "border-2 border-current"}`} />
      )}
      {s ? s.texto : "Aberto todos os dias a partir das 07:30"}
    </p>
  );
}
