import { Foto } from "@/components/Foto";
import type { FotoId } from "@/data/fotos";

const marcos: { ano: number; titulo: string; texto: string; foto: FotoId; foco?: string }[] = [
  { ano: 1996, titulo: "Família", texto: "Os irmãos Heitor, Nivaldo e William com a mãe, Leda: a convivência com animais vem desde a infância.", foto: "historia-1996" },
  { ano: 2005, titulo: "Início da carreira", texto: "Heitor Fioravanti, ao lado do irmão William, começa na loja da família, no setor de aquarismo.", foto: "historia-2005" },
  { ano: 2006, titulo: "Inauguração da clínica", texto: "Dr. Nivaldo Filho (à esquerda) e Dr. Marcelo no antigo prédio da Dr. Niva.", foto: "historia-2006", foco: "[&_img]:object-[50%_100%]!" },
  { ano: 2018, titulo: "Nova sede", texto: "Mudança para um prédio com mais infraestrutura e nova gestão, do Dr. Heitor Fioravanti.", foto: "fachada-cia" },
  { ano: 2022, titulo: "Dr. Niva & Cursos", texto: "Espaço para treinamentos e palestras.", foto: "historia-2022" },
  { ano: 2023, titulo: "Dr. Niva & Gatos", texto: "Serviço especializado em medicina felina.", foto: "fachada-gatos-2023" },
  { ano: 2025, titulo: "Dr. Niva & Fisio", texto: "Setor de fisioterapia veterinária.", foto: "historia-2025" },
  { ano: 2026, titulo: "Oftalmologia veterinária", texto: "Implantação do serviço, com cirurgias de catarata.", foto: "historia-2026" },
];

/** De 1996 a 2026: ano, texto curto e foto, sempre no mesmo alinhamento. */
export function LinhaDoTempo() {
  return (
    <section className="margem secao">
      <h2 className="text-titulo sobe">De 1996 até hoje</h2>
      <ol className="mt-8 grid gap-y-10 lg:mt-12 lg:gap-y-12">
        {marcos.map((m) => (
          <li key={m.ano} className="grade items-center">
            <div className="col-span-2 md:col-span-7 md:grid md:grid-cols-7 md:items-baseline md:gap-x-6 lg:col-span-8 lg:grid-cols-8">
              <p className="text-titulo font-medium tabular-nums md:col-span-3"><time dateTime={String(m.ano)}>{m.ano}</time></p>
              <div className="mt-1 md:col-span-4 lg:col-span-5">
                <h3 className="leading-snug md:text-sub">{m.titulo}</h3>
                <p className="mt-1.5 max-w-[42ch] text-nota text-muted md:text-corpo">{m.texto}</p>
              </div>
            </div>
            <div className="col-span-2 md:col-span-5 lg:col-span-4">
              <Foto id={m.foto} sizes="(min-width: 1024px) 31vw, (min-width: 768px) 40vw, 50vw" className={`aspect-[1/1] sm:aspect-[3/2] ${m.foco ?? ""}`} />
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
