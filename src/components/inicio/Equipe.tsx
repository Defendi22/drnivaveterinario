import Link from "next/link";
import { equipe } from "@/data/equipe";
import { Foto } from "../Foto";

export function Equipe() {
  return (
    <section aria-labelledby="equipe" className="margem secao">
      <div className="grade items-center gap-y-8">
        <div className="col-span-4 md:col-span-12 lg:col-span-7">
          <Foto id="equipe" sizes="(min-width: 1024px) 55vw, 92vw" className="aspect-[4/3] [&_img]:origin-left [&_img]:scale-[1.06]" />
        </div>
        <div className="col-span-4 md:col-span-12 lg:col-span-5 lg:pl-8">
          <h2 id="equipe" className="text-titulo sobe">Quem cuida do seu pet</h2>
          <ul className="mt-6 grid gap-y-2.5 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-1">
            {equipe.map((v) => (
              <li key={v.id} className="leading-snug">
                <span className="font-semibold">{v.nome}</span>{" "}
                <span className="block text-nota text-muted lg:inline">{v.areas[0]}{v.areas[1] && `, ${v.areas[1].toLowerCase()}`}</span>
              </li>
            ))}
          </ul>
          <Link href="/equipe" className="link mt-5 inline-block py-2">Ver formação e CRMV</Link>
        </div>
      </div>
    </section>
  );
}
