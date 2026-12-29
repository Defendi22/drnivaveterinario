import Image from "next/image";
import { fotos, type Foto as TFoto, type FotoId } from "@/data/fotos";

type Props = {
  id: FotoId;
  /** Largura ocupada na tela. Ex.: "(min-width: 768px) 40vw, 100vw" */
  sizes: string;
  /** Proporção do quadro, ex.: "aspect-[3/4]". Sem ela, usa a proporção original. */
  className?: string;
  /** Leve movimento de escala ao rolar. Use em uma ou duas fotos por página. */
  deriva?: boolean;
  preload?: boolean;
  legenda?: string;
  /** Substitui o texto alternativo do acervo. Use "" só se a foto for decorativa. */
  alt?: string;
};

/** Foto do acervo real da clínica, com cantos suaves e corte pelo ponto de foco. */
export function Foto({ id, sizes, className = "", deriva, preload, legenda, alt }: Props) {
  const f: TFoto = fotos[id];
  const img = (
    <span className={`block overflow-hidden rounded-foto bg-surface ${className}`}>
      <Image
        src={f.src} width={f.w} height={f.h} alt={alt ?? f.alt} sizes={sizes}
        preload={preload} fetchPriority={preload ? "high" : undefined}
        className={`h-full w-full object-cover ${deriva ? "deriva" : ""}`}
        style={{ objectPosition: f.pos ?? "50% 40%" }}
      />
    </span>
  );
  if (!legenda) return img;
  return (
    <figure>
      {img}
      <figcaption className="mt-3 text-nota text-muted">{legenda}</figcaption>
    </figure>
  );
}
