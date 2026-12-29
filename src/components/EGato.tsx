/** O "&" em forma de gato do logotipo. Herda a cor do texto. No máximo um grande por tela. */
export function EGato({ className = "" }: { className?: string }) {
  return (
    <>
      <span aria-hidden="true" className={`e-gato ${className}`} />
      <span className="sr-only">&amp;</span>
    </>
  );
}
