import Link from "next/link";
import { Foto } from "../Foto";

export function Exoticos() {
  return (
    <section aria-labelledby="exoticos" className="margem secao">
      <div className="grade items-center gap-y-10">
        <div className="col-span-4 md:col-span-12 lg:col-span-4">
          <h2 id="exoticos" className="text-titulo sobe">Do hamster ao papagaio</h2>
          <p className="medida mt-5 sobe">Também atendemos aves, roedores, coelhos, répteis, anfíbios e peixes de água doce, em um consultório próprio para eles.</p>
          <Link href="/especialidades/exoticos-e-silvestres" className="link mt-4 inline-block py-2">Pets exóticos e silvestres</Link>
        </div>
        <div className="col-span-3 md:col-span-7 lg:col-span-5 lg:col-start-5 lg:pl-8">
          <Foto id="exotico-7" sizes="(min-width: 1024px) 38vw, (min-width: 768px) 55vw, 70vw" className="aspect-[4/5]" />
        </div>
        <div className="col-span-3 col-start-2 self-end md:col-span-5 md:col-start-8 lg:col-span-3 lg:col-start-10">
          <Foto id="exotico-8" sizes="(min-width: 1024px) 24vw, (min-width: 768px) 38vw, 70vw" className="aspect-[4/5]" />
        </div>
      </div>
    </section>
  );
}
