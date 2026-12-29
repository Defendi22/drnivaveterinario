const fases = [
  {
    nome: "Filhotes, até 1 ano", visita: "Pelo menos 4 visitas nessa fase", anos: ["0"], pontos: 4,
    texto: "A primeira consulta avalia peso, pelagem, dentição e sinais de problemas congênitos, define o calendário de vacinas e orienta sobre alimentação, higiene, exercício e comportamento. Também ajuda o filhote a se acostumar com a clínica.",
    itens: ["Nutrição", "Imunização", "Vermifugação", "Castração", "Controle de ectoparasitas"],
  },
  {
    nome: "Adultos, de 1 a 6 anos", visita: "Avaliação anual", anos: ["1", "2", "3", "4", "5", "6"], pontos: 1,
    texto: "Exame físico e testes laboratoriais ajudam a identificar cedo doenças cardíacas, renais e articulares.",
    itens: ["Peso", "Saúde bucal", "Exames laboratoriais", "Imunização", "Vermifugação", "Controle de ectoparasitas"],
  },
  {
    nome: "Idosos, a partir de 7 anos", visita: "Avaliação semestral", anos: ["7", "8", "9", "10", "11", "12"], pontos: 2,
    texto: "Pressão arterial, exames de sangue e manejo da dor articular ajudam a acompanhar doenças crônicas e mudanças de comportamento.",
    itens: ["Nutrição", "Pressão arterial", "Exames laboratoriais", "Saúde bucal", "Imunização"],
  },
];

/** Três fases lado a lado. No alto, a régua de idade: cada ponto é uma visita recomendada naquele ano de vida. */
export function Fases() {
  return (
    <ul className="grid gap-x-[clamp(1rem,2vw,2rem)] gap-y-14 md:grid-cols-3">
      {fases.map((f) => (
        <li key={f.nome}>
          <div aria-hidden="true" className="grid grid-cols-6 items-end md:h-24">
            {f.anos.map((a) => (
              <div key={a}>
                <div className="flex flex-col gap-1.5">
                  {Array.from({ length: f.pontos }, (_, i) => <span key={i} className="size-2 rounded-full bg-u" />)}
                </div>
                <p className="mt-2.5 text-nota text-muted tabular-nums">{a}</p>
              </div>
            ))}
          </div>
          <h3 className="mt-7 text-sub">{f.nome}</h3>
          <p className="mt-1 text-muted">{f.visita}</p>
          <p className="mt-5 max-w-[44ch] lg:min-h-[13rem]">{f.texto}</p>
          <p className="mt-6 text-nota font-semibold">O que acompanhamos</p>
          <ul className="mt-2 space-y-1 text-muted">
            {f.itens.map((i) => <li key={i}>{i}</li>)}
          </ul>
        </li>
      ))}
    </ul>
  );
}
