import Link from "next/link";
import { Foto } from "../Foto";

export function Historia() {
  return (
    <section aria-labelledby="historia" className="margem secao">
      <div className="grade items-end gap-y-10">
        <div className="order-2 col-span-4 md:order-1 md:col-span-5 lg:pr-10">
          <Foto id="historia-1996" sizes="220px" className="w-44 lg:w-56" />
          <h2 id="historia" className="mt-8 text-titulo sobe">Uma família de Itu</h2>
          <p className="medida mt-5 sobe">Em 1996, Nivaldo e Leda abriram a AgroNiva. Dez anos depois nasceu a clínica, com estrutura simples e um propósito: técnica de qualidade e cuidado humanizado.</p>
          <blockquote className="mt-5 text-muted sobe"><p>“Cresci cercado por animais, isso influenciou diretamente minha escolha.” Heitor Fioravanti</p></blockquote>
          <Link href="/sobre" className="link mt-4 inline-block py-2">Conhecer nossa história</Link>
        </div>
        <div className="order-1 col-span-4 md:order-2 md:col-span-7">
          <Foto id="historia-2006" legenda="Dr. Nivaldo Filho e Dr. Marcelo em frente ao primeiro prédio, em 2006." sizes="(min-width: 768px) 55vw, 92vw" className="aspect-[3/2] [&_img]:object-[50%_100%]!" />
        </div>
      </div>
    </section>
  );
}
