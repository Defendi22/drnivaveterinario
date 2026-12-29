import { horarios } from "@/data/clinica";

export function TabelaHorarios({ className = "" }: { className?: string }) {
  return (
    <table className={`w-full max-w-md text-left ${className}`}>
      <caption className="sr-only">Horário de funcionamento</caption>
      <tbody>
        {Object.values(horarios).map((h) => (
          <tr key={h.rotulo}>
            <th scope="row" className="py-1.5 pr-6 font-normal">{h.rotulo}</th>
            <td className="py-1.5 text-right font-medium whitespace-nowrap tabular-nums">{h.abre} às {h.fecha}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
