import Link from "next/link";
import { Foto } from "../Foto";

export function Exames() {
  return (
    <section aria-labelledby="exames" className="margem secao">
      <div className="grade items-end gap-y-5">
        <h2 id="exames" className="col-span-4 text-titulo sobe md:col-span-6">Exame e resposta <br className="hidden md:block" />aqui mesmo</h2>
        <div className="col-span-4 md:col-span-6 lg:col-span-5 lg:col-start-8 sobe">
          <p className="medida">O laboratório e os equipamentos de imagem ficam dentro da clínica. O veterinário conversa com você já com o resultado na mão.</p>
        </div>
      </div>
      <div className="grade mt-8 gap-y-8 lg:mt-12">
        <div className="col-span-4 md:col-span-8">
          <Foto id="exame-2" sizes="(min-width: 768px) 62vw, 92vw" className="aspect-[3/2] md:aspect-auto md:h-[clamp(18rem,36vw,32rem)]" />
          <Link href="/especialidades/exames-laboratoriais" className="link mt-4 inline-block py-1">Exames laboratoriais</Link>
        </div>
        <div className="col-span-4">
          <Foto id="imagem-1" sizes="(min-width: 768px) 32vw, 92vw" className="aspect-[3/2] md:aspect-auto md:h-[clamp(18rem,36vw,32rem)] [&_img]:object-[50%_72%]!" />
          <Link href="/especialidades/diagnostico-por-imagem" className="link mt-4 inline-block py-1">Diagnóstico por imagem</Link>
        </div>
      </div>
    </section>
  );
}
