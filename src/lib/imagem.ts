/** Aponta para as versões leves geradas por `scripts/fotos.mjs`: /fotos/heitor.jpg vira /leves/heitor-640.webp */
export default function imagem({ src, width }: { src: string; width: number }) {
  return `/leves/${src.split("/").pop()!.replace(/\.\w+$/, "")}-${width}.webp`;
}
