import type { UnidadeId } from "./clinica";
import type { FotoId } from "./fotos";

export type Grupo = "clinica" | "especialidades" | "diagnostico" | "reabilitacao";

export const grupos: Record<Grupo, string> = {
  clinica: "Clínica e cirurgia",
  especialidades: "Especialidades clínicas",
  diagnostico: "Diagnóstico e prevenção",
  reabilitacao: "Reabilitação e terapias integrativas",
};

export type Especialidade = {
  slug: string;
  /** Endereço no site antigo, usado nos redirecionamentos 301 */
  antigo: string;
  nome: string;
  grupo: Grupo;
  /** Descrição curta para índices (até ~100 caracteres) */
  resumo: string;
  /** Resposta direta, logo abaixo do H1 */
  resposta: string;
  /** Sinais de alerta. Só existe quando a clínica os publicou. */
  quando?: string[];
  /** Introdução opcional antes da lista */
  texto?: string[];
  fazemos: { titulo: string; texto?: string }[];
  fotos: FotoId[];
  /** ids de src/data/equipe.ts, só quando a área consta na ficha */
  vets: string[];
  unidade: UnidadeId;
  mensagem: string;
  descricaoSeo: string;
};

export const especialidades: Especialidade[] = [
  // ── Clínica e cirurgia ──
  {
    slug: "clinica-e-cirurgia", antigo: "/clinicocirurgico", nome: "Clínica e cirurgia", grupo: "clinica",
    resumo: "Atendimento do diagnóstico à recuperação, com dois centros cirúrgicos.",
    resposta: "Atendimento do diagnóstico à recuperação, com dois centros cirúrgicos equipados.",
    fazemos: [
      { titulo: "Consulta clínica", texto: "Avaliação de cães, gatos e pets exóticos." },
      { titulo: "Cirurgias gerais" },
      { titulo: "Cirurgias ortopédicas" },
      { titulo: "Cirurgias odontológicas" },
      { titulo: "Cirurgias oftalmológicas" },
    ],
    fotos: ["cc-1", "cc-4", "cc-2"], vets: ["heitor", "marcelo", "bruno", "paula", "izabella"], unidade: "cia",
    mensagem: "Olá! Quero agendar uma consulta para o meu pet.",
    descricaoSeo: "Clínica geral e cirurgia veterinária em Itu, do diagnóstico à recuperação, com dois centros cirúrgicos e internação diurna na Dr. Niva.",
  },
  {
    slug: "ortopedia", antigo: "/ortopedia", nome: "Ortopedia", grupo: "clinica",
    resumo: "Fraturas, ligamentos, luxações e problemas de coluna e articulações.",
    resposta: "Tratamento clínico e cirúrgico de ossos, ligamentos, coluna e articulações.",
    quando: ["Dificuldade para andar", "Mancar", "Dor na coluna", "Dor nas articulações"],
    fazemos: [
      { titulo: "Fraturas" },
      { titulo: "Rupturas de ligamento" },
      { titulo: "Luxações patelar e coxofemoral" },
      { titulo: "Problemas de coluna e articulações" },
      { titulo: "Acompanhamento pós-operatório" },
    ],
    fotos: ["ortopedia-2", "heitor-ortopedia-1", "ortopedia-1"], vets: ["heitor"], unidade: "cia",
    mensagem: "Olá! Quero agendar uma avaliação de ortopedia para o meu pet.",
    descricaoSeo: "Ortopedia veterinária em Itu: tratamento de fraturas, ligamentos, luxações e problemas de coluna em cães e gatos na Dr. Niva.",
  },
  {
    slug: "bypass-ureteral", antigo: "/bypass", nome: "Bypass ureteral", grupo: "clinica",
    resumo: "Procedimento minimamente invasivo para obstrução do ureter.",
    resposta: "Procedimento minimamente invasivo para tratar a obstrução do ureter.",
    texto: ["A obstrução ureteral causa dor intensa e risco grave aos rins. Por isso, exige diagnóstico rápido."],
    fazemos: [
      { titulo: "Diagnóstico da obstrução" },
      { titulo: "Bypass ureteral" },
    ],
    fotos: ["bypass-2", "bypass-3"], vets: ["heitor"], unidade: "cia",
    mensagem: "Olá! Quero saber sobre bypass ureteral para o meu pet.",
    descricaoSeo: "Bypass ureteral veterinário em Itu: procedimento minimamente invasivo para obstrução do ureter em cães e gatos na Dr. Niva.",
  },
  {
    slug: "odontologia", antigo: "/odontologia", nome: "Odontologia", grupo: "clinica",
    resumo: "Limpeza, tratamento periodontal, canal, extrações e raio-X odontológico.",
    resposta: "Da limpeza à cirurgia bucomaxilofacial, com raio-X odontológico digital.",
    fazemos: [
      { titulo: "Profilaxia e tratamento periodontal", texto: "Com raio-X odontológico." },
      { titulo: "Dentes de leite retidos" },
      { titulo: "Fraturas dentárias" },
      { titulo: "Tratamento de canal" },
      { titulo: "Extrações" },
      { titulo: "Gengivite-estomatite felina" },
      { titulo: "Cirurgia bucomaxilofacial" },
      { titulo: "Reparo de fraturas de maxilar ou mandíbula" },
    ],
    fotos: ["odonto-1", "odonto-2", "odonto-5", "odonto-6", "odonto-4"], vets: ["bruna"], unidade: "cia",
    mensagem: "Olá! Quero agendar uma avaliação de odontologia para o meu pet.",
    descricaoSeo: "Odontologia veterinária em Itu para cães e gatos: limpeza, tratamento periodontal, canal, extrações e raio-X odontológico na Dr. Niva.",
  },
  // ── Especialidades clínicas ──
  {
    slug: "oftalmologia", antigo: "/oftalmologia", nome: "Oftalmologia", grupo: "especialidades",
    resumo: "Consultas, exames e microcirurgia dos olhos, inclusive de pets exóticos.",
    resposta: "Consultas, exames e cirurgias dos olhos de cães, gatos e pets exóticos.",
    quando: ["Vermelhidão", "Lacrimejamento excessivo", "Coceira", "Opacidade", "Mudança no comportamento visual"],
    fazemos: [
      { titulo: "Consulta oftalmológica" },
      { titulo: "Ultrassom ocular e eletrorretinografia" },
      { titulo: "Cirurgia de catarata" },
      { titulo: "Cirurgias de glaucoma e olho seco" },
      { titulo: "Microcirurgia da superfície ocular" },
      { titulo: "PACK-Crosslinking", texto: "Para úlceras de córnea." },
    ],
    fotos: ["oftalmo-12", "oftalmo-1", "oftalmo-5", "oftalmo-4", "oftalmo-3", "oftalmo-6", "oftalmo-2", "oftalmo-9", "oftalmo-11", "oftalmo-10"],
    vets: ["heitor"], unidade: "cia",
    mensagem: "Olá! Quero agendar uma consulta de oftalmologia para o meu pet.",
    descricaoSeo: "Oftalmologia veterinária em Itu: consultas, ultrassom ocular, eletrorretinografia e cirurgias de catarata e glaucoma na Dr. Niva.",
  },
  {
    slug: "cirurgia-de-catarata", antigo: "/catarata", nome: "Cirurgia de catarata", grupo: "especialidades",
    resumo: "Diagnóstico, exames pré-operatórios, cirurgia e acompanhamento.",
    resposta: "A catarata é a opacidade do cristalino e evolui para a perda da visão. O tratamento é cirúrgico.",
    texto: [
      "A catarata pode ser hereditária, senil ou secundária a traumas e doenças hormonais, como o diabetes mellitus.",
      "Quanto antes o diagnóstico e a cirurgia, melhores os resultados visuais.",
    ],
    fazemos: [
      { titulo: "Diagnóstico" },
      { titulo: "Exames pré-operatórios" },
      { titulo: "Cirurgia" },
      { titulo: "Acompanhamento pós-operatório" },
    ],
    fotos: ["catarata-4", "catarata-1", "catarata-3", "catarata-2", "catarata-5"], vets: ["heitor"], unidade: "cia",
    mensagem: "Olá! Quero saber sobre cirurgia de catarata para o meu pet.",
    descricaoSeo: "Cirurgia de catarata para cães e gatos em Itu, com diagnóstico, exames pré-operatórios e acompanhamento na Dr. Niva.",
  },
  {
    slug: "cardiologia", antigo: "/cardio", nome: "Cardiologia", grupo: "especialidades",
    resumo: "Consulta, ecocardiograma, eletrocardiograma e pressão arterial.",
    resposta: "Consulta e exames do coração no mesmo lugar.",
    quando: ["Cansaço fácil", "Tosse frequente", "Prostração"],
    fazemos: [
      { titulo: "Consulta cardiológica" },
      { titulo: "Ecocardiograma" },
      { titulo: "Eletrocardiograma" },
      { titulo: "Aferição de pressão arterial" },
    ],
    fotos: ["cardio-3", "cardio-2", "ecocardiograma"], vets: ["thais"], unidade: "cia",
    mensagem: "Olá! Quero agendar uma consulta de cardiologia para o meu pet.",
    descricaoSeo: "Cardiologia veterinária em Itu: consulta, ecocardiograma, eletrocardiograma e aferição de pressão para cães e gatos na Dr. Niva.",
  },
  {
    slug: "dermatologia", antigo: "/dermatologia", nome: "Dermatologia", grupo: "especialidades",
    resumo: "Testes alérgicos e tratamento de atopia, alergias, piodermites e alopecias.",
    resposta: "Diagnóstico e tratamento de doenças de pele e alergias.",
    quando: ["Coceira constante", "Vermelhidão", "Feridas", "Queda exagerada de pelos"],
    fazemos: [
      { titulo: "Testes alérgicos" },
      { titulo: "Atopia" },
      { titulo: "Alergias alimentares e ambientais" },
      { titulo: "Piodermites" },
      { titulo: "Alopecias" },
    ],
    fotos: ["dermato-1", "dermato-2"], vets: [], unidade: "cia",
    mensagem: "Olá! Quero agendar uma consulta de dermatologia para o meu pet.",
    descricaoSeo: "Dermatologia veterinária em Itu: testes alérgicos e tratamento de atopia, alergias, piodermites e alopecias na Dr. Niva.",
  },
  {
    slug: "endocrinologia", antigo: "/endocrinologia", nome: "Endocrinologia", grupo: "especialidades",
    resumo: "Diabetes, tireoide, síndrome de Cushing e obesidade.",
    resposta: "Diagnóstico e tratamento de doenças hormonais e metabólicas.",
    quando: ["Alteração de peso", "Sede excessiva", "Cansaço", "Mudanças na pele", "Mudanças no apetite"],
    fazemos: [
      { titulo: "Diabetes" },
      { titulo: "Hipotireoidismo e hipertireoidismo" },
      { titulo: "Síndrome de Cushing" },
      { titulo: "Hipoadrenocorticismo" },
      { titulo: "Obesidade" },
    ],
    fotos: ["endocrino-2", "endocrino-1"], vets: ["bruno"], unidade: "cia",
    mensagem: "Olá! Quero agendar uma consulta de endocrinologia para o meu pet.",
    descricaoSeo: "Endocrinologia veterinária em Itu: tratamento de diabetes, doenças da tireoide, síndrome de Cushing e obesidade na Dr. Niva.",
  },
  {
    slug: "neurologia", antigo: "/neurologia", nome: "Neurologia", grupo: "especialidades",
    resumo: "Convulsões, paralisias e outras doenças do sistema nervoso.",
    resposta: "Diagnóstico e tratamento de doenças do sistema nervoso.",
    quando: ["Convulsões", "Perda de equilíbrio", "Fraqueza nas patas", "Dificuldade para caminhar", "Mudança de comportamento"],
    fazemos: [
      { titulo: "Crises convulsivas" },
      { titulo: "Tumores do sistema nervoso" },
      { titulo: "Paralisias" },
      { titulo: "Plano individual", texto: "Para controlar a dor e reabilitar a mobilidade." },
    ],
    fotos: [], vets: [], unidade: "cia",
    mensagem: "Olá! Quero agendar uma consulta de neurologia para o meu pet.",
    descricaoSeo: "Neurologia veterinária em Itu: diagnóstico e tratamento de convulsões, paralisias e perda de equilíbrio em cães e gatos na Dr. Niva.",
  },
  {
    slug: "oncologia", antigo: "/oncologia", nome: "Oncologia e cuidados paliativos", grupo: "especialidades",
    resumo: "Consulta oncológica, quimioterapia, cirurgia e cuidados paliativos.",
    resposta: "Do diagnóstico ao tratamento do câncer, com atenção à dor e ao conforto.",
    fazemos: [
      { titulo: "Consulta oncológica", texto: "Avaliação, estadiamento e planejamento do tratamento." },
      { titulo: "Quimioterapia e eletroquimioterapia", texto: "Com controle dos efeitos colaterais." },
      { titulo: "Cirurgia oncológica e reconstrutiva", texto: "Margens de segurança e reconstrução dos tecidos." },
      { titulo: "Cuidados paliativos", texto: "Controle da dor, conforto físico e apoio em fases avançadas da doença." },
    ],
    fotos: ["bruno"], vets: ["bruno"], unidade: "cia",
    mensagem: "Olá! Quero agendar uma consulta de oncologia para o meu pet.",
    descricaoSeo: "Oncologia veterinária em Itu: consulta, quimioterapia, eletroquimioterapia, cirurgia e cuidados paliativos na Dr. Niva.",
  },
  {
    slug: "nutrologia", antigo: "/nutrologia", nome: "Nutrologia", grupo: "especialidades",
    resumo: "Dieta e suplementação calculadas para cada animal.",
    resposta: "Dieta e suplementação calculadas para cada animal.",
    fazemos: [
      { titulo: "Cálculo individual de dieta e suplementação" },
      { titulo: "Programas de emagrecimento" },
      { titulo: "Ganho de massa muscular" },
      { titulo: "Apoio em alergias alimentares" },
      { titulo: "Apoio em doenças inflamatórias" },
    ],
    fotos: [], vets: [], unidade: "cia",
    mensagem: "Olá! Quero agendar uma consulta de nutrologia para o meu pet.",
    descricaoSeo: "Nutrologia veterinária em Itu: cálculo individual de dieta, emagrecimento e apoio em alergias alimentares na Dr. Niva.",
  },
  {
    slug: "exoticos-e-silvestres", antigo: "/exoticosilvestre", nome: "Pets exóticos e silvestres", grupo: "especialidades",
    resumo: "Aves, roedores, coelhos, répteis, anfíbios e peixes de água doce.",
    resposta: "Atendimento de aves, roedores, coelhos, répteis, anfíbios e peixes de água doce.",
    fazemos: [
      { titulo: "Aves", texto: "Calopsitas, papagaios, periquitos, canários, galinhas, tucanos e trinca-ferros (picharros)." },
      { titulo: "Roedores", texto: "Twisters, hamsters e porquinhos-da-índia." },
      { titulo: "Lagomorfos", texto: "Coelhos." },
      { titulo: "Répteis", texto: "Cobras e lagartos." },
      { titulo: "Anfíbios e peixes de água doce" },
    ],
    fotos: ["exotico-7", "exotico-1", "exotico-8", "exotico-11", "exotico-3", "exotico-13", "exotico-9", "exotico-6", "exotico-15", "exotico-2", "exotico-16", "exotico-5", "exotico-10"],
    vets: ["heitor", "paula", "rodrigo", "jonathas", "izabella"], unidade: "cia",
    mensagem: "Olá! Quero agendar uma consulta para o meu pet exótico.",
    descricaoSeo: "Veterinário de animais exóticos em Itu: aves, roedores, coelhos, répteis, anfíbios e peixes de água doce na Dr. Niva.",
  },
  // ── Diagnóstico e prevenção ──
  {
    slug: "exames-laboratoriais", antigo: "/exames-laboratoriais", nome: "Exames laboratoriais", grupo: "diagnostico",
    resumo: "Laboratório próprio: rotina, bioquímica, hormônios e testes rápidos.",
    resposta: "Laboratório clínico completo dentro da clínica.",
    fazemos: [
      { titulo: "Rotina", texto: "Hemograma completo, exames de urina e fezes, relação proteína:creatinina urinária (UPC) e eletrólitos." },
      { titulo: "Bioquímica", texto: "Função renal e hepática, glicemia, frutosamina, colesterol e triglicerídeos." },
      { titulo: "Hormônios", texto: "T4, TSH, cortisol, supressão por dexametasona e estimulação por ACTH." },
      { titulo: "Testes rápidos", texto: "FIV, FeLV, giárdia, parvovirose, cinomose, panleucopenia, erliquiose, babesiose e dirofilariose." },
      { titulo: "Pets exóticos", texto: "Análises bioquímicas para aves, roedores, répteis e anfíbios." },
    ],
    fotos: ["exame-2", "exame-1", "laboratorio"], vets: [], unidade: "cia",
    mensagem: "Olá! Quero saber sobre exames laboratoriais para o meu pet.",
    descricaoSeo: "Exames laboratoriais veterinários em Itu: hemograma, bioquímica, hormônios e testes rápidos no laboratório próprio da Dr. Niva.",
  },
  {
    slug: "diagnostico-por-imagem", antigo: "/diagimagem", nome: "Diagnóstico por imagem", grupo: "diagnostico",
    resumo: "Ultrassonografia e radiologia digital dentro da clínica.",
    resposta: "Ultrassonografia e radiologia com equipamentos próprios, dentro da clínica.",
    texto: ["Ter os aparelhos aqui agiliza o laudo e evita deslocamentos."],
    fazemos: [
      { titulo: "Ultrassonografia" },
      { titulo: "Radiologia digital" },
      { titulo: "Raio-X odontológico digital" },
    ],
    fotos: ["imagem-2", "imagem-3", "imagem-1", "imagem-4", "raio-x-analise"], vets: ["marcelo", "paula"], unidade: "cia",
    mensagem: "Olá! Quero saber sobre ultrassom ou raio-X para o meu pet.",
    descricaoSeo: "Ultrassom e raio-X veterinário em Itu, com equipamentos próprios dentro da clínica Dr. Niva.",
  },
  {
    slug: "endoscopia", antigo: "/endoscopia", nome: "Endoscopia", grupo: "diagnostico",
    resumo: "Investigação gastrointestinal, biópsias e retirada de objetos.",
    resposta: "Investigação do estômago e do intestino com equipamento próprio.",
    quando: ["Vômitos frequentes", "Ingestão de objetos"],
    fazemos: [
      { titulo: "Retirada de corpos estranhos", texto: "Sem cortes, quando o caso permite." },
      { titulo: "Biópsias gástricas e intestinais" },
      { titulo: "Investigação gastrointestinal" },
    ],
    fotos: ["endoscopia-1", "endoscopia-2"], vets: ["heitor"], unidade: "cia",
    mensagem: "Olá! Quero saber sobre endoscopia para o meu pet.",
    descricaoSeo: "Endoscopia veterinária em Itu: retirada de corpos estranhos, biópsias e investigação gastrointestinal na Dr. Niva.",
  },
  {
    slug: "vacinas", antigo: "/vacinas", nome: "Vacinas", grupo: "diagnostico",
    resumo: "Vacinas importadas, conservadas com controle contínuo de temperatura.",
    resposta: "Vacinas importadas para cães e gatos, conservadas com controle contínuo de temperatura.",
    fazemos: [
      { titulo: "Vacinas importadas", texto: "Para cães e gatos." },
      { titulo: "Câmaras de conservação", texto: "Com controle contínuo de temperatura." },
      { titulo: "Protocolo de qualidade", texto: "Do recebimento à aplicação." },
    ],
    fotos: ["vacinas-2", "vacinas-1"], vets: [], unidade: "cia",
    mensagem: "Olá! Quero agendar a vacinação do meu pet.",
    descricaoSeo: "Vacinas importadas para cães e gatos em Itu, com conservação controlada do recebimento à aplicação na Dr. Niva.",
  },
  {
    slug: "microchipagem", antigo: "/microchipagem", nome: "Microchipagem", grupo: "diagnostico",
    resumo: "Identificação permanente, com um chip do tamanho de um grão de arroz.",
    resposta: "Um microchip do tamanho de um grão de arroz identifica seu pet por um número único.",
    texto: ["Diferente da coleira, o microchip não se perde nem se desgasta."],
    fazemos: [
      { titulo: "Aplicação sob a pele", texto: "Em geral na região do pescoço. O procedimento é rápido." },
      { titulo: "Na consulta ou na castração", texto: "Pode ser feito junto de um atendimento já marcado." },
      { titulo: "Registro em banco de dados", texto: "O número fica ligado ao contato do tutor e é lido em clínicas e abrigos." },
    ],
    fotos: [], vets: [], unidade: "cia",
    mensagem: "Olá! Quero saber sobre microchipagem para o meu pet.",
    descricaoSeo: "Microchipagem de cães e gatos em Itu: identificação permanente, feita na consulta ou junto da castração na Dr. Niva.",
  },
  // ── Reabilitação e terapias integrativas ──
  {
    slug: "fisioterapia-e-acupuntura", antigo: "/fisioterapia-e-acupuntura", nome: "Fisioterapia e acupuntura", grupo: "reabilitacao",
    resumo: "Planos individuais com exercícios, acupuntura e hidroterapia.",
    resposta: "Planos individuais para condições crônicas, ortopédicas e neurológicas.",
    fazemos: [
      { titulo: "Acupuntura" },
      { titulo: "Terapias manuais" },
      { titulo: "Exercícios" },
      { titulo: "Eletroterapia" },
      { titulo: "Hidroterapia" },
    ],
    fotos: ["fa-3", "fa-7", "fa-5", "fa-4"], vets: ["mariele", "izabella"], unidade: "fisio",
    mensagem: "Olá! Quero saber sobre fisioterapia e acupuntura para o meu pet.",
    descricaoSeo: "Fisioterapia e acupuntura veterinária em Itu: hidroterapia, exercícios e eletroterapia em planos individuais na Dr. Niva & Fisio.",
  },
  {
    slug: "ozonioterapia-e-laserterapia", antigo: "/ozonioterapia-e-laserterapia", nome: "Ozonioterapia e laserterapia", grupo: "reabilitacao",
    resumo: "Recursos de apoio na cicatrização, na dor e na inflamação.",
    resposta: "Recursos de apoio no tratamento de feridas, dor e inflamação, sempre após avaliação.",
    texto: ["Podem ser usados sozinhos ou com outros tratamentos."],
    fazemos: [
      { titulo: "Ozonioterapia", texto: "O ozônio medicinal pode ser aplicado por via intravenosa, retal ou tópica e em banhos, como apoio no tratamento de feridas, infecções e inflamações." },
      { titulo: "Laserterapia", texto: "O laser de baixa intensidade é um recurso não invasivo usado como apoio na cicatrização, na dor e na inflamação." },
    ],
    fotos: ["laserterapia-sala", "laserterapia"], vets: [], unidade: "fisio",
    mensagem: "Olá! Quero saber sobre ozonioterapia e laserterapia para o meu pet.",
    descricaoSeo: "Ozonioterapia e laserterapia veterinária em Itu, como apoio na cicatrização, na dor e na inflamação, após avaliação na Dr. Niva.",
  },
  {
    slug: "homeopatia", antigo: "/homeopatia", nome: "Homeopatia e medicina integrativa", grupo: "reabilitacao",
    resumo: "Apoio em dores crônicas, alergias e ansiedade.",
    resposta: "Terapias complementares como apoio ao tratamento, com foco em qualidade de vida.",
    fazemos: [
      { titulo: "Apoio em dores crônicas" },
      { titulo: "Apoio em alergias" },
      { titulo: "Apoio em ansiedade" },
    ],
    fotos: ["homeopatia-1", "homeopatia-3", "homeopatia-2"], vets: ["izabella"], unidade: "fisio",
    mensagem: "Olá! Quero saber sobre homeopatia e medicina integrativa para o meu pet.",
    descricaoSeo: "Homeopatia e medicina integrativa veterinária em Itu, como apoio em dores crônicas, alergias e ansiedade na Dr. Niva.",
  },
  {
    slug: "medicina-canabinoide", antigo: "/medicina-canabinoide", nome: "Medicina canabinoide", grupo: "reabilitacao",
    resumo: "Derivados canabinoides como apoio no manejo da dor.",
    resposta: "Derivados canabinoides como apoio no manejo da dor e de processos inflamatórios.",
    fazemos: [
      { titulo: "Avaliação do paciente" },
      { titulo: "Protocolo ajustado a cada paciente" },
    ],
    fotos: [], vets: [], unidade: "fisio",
    mensagem: "Olá! Quero saber sobre medicina canabinoide para o meu pet.",
    descricaoSeo: "Medicina canabinoide veterinária em Itu, como apoio no manejo da dor, com protocolo ajustado a cada paciente na Dr. Niva.",
  },
  {
    slug: "celulas-tronco", antigo: "/terapia-com-celulas-tronco", nome: "Terapia com células-tronco", grupo: "reabilitacao",
    resumo: "Avaliada caso a caso em lesões articulares e doenças degenerativas.",
    resposta: "Abordagem que busca estimular a reparação de tecidos e reduzir a inflamação, avaliada caso a caso.",
    texto: ["O processamento das células segue a necessidade de cada paciente."],
    fazemos: [
      { titulo: "Lesões articulares" },
      { titulo: "Doenças degenerativas" },
      { titulo: "Problemas musculoesqueléticos" },
    ],
    fotos: [], vets: [], unidade: "fisio",
    mensagem: "Olá! Quero saber sobre terapia com células-tronco para o meu pet.",
    descricaoSeo: "Terapia com células-tronco veterinária em Itu, avaliada caso a caso em lesões articulares e doenças degenerativas na Dr. Niva.",
  },
];

export const ordemGrupos: Grupo[] = ["clinica", "especialidades", "diagnostico", "reabilitacao"];
export const porGrupo = (g: Grupo) => especialidades.filter((e) => e.grupo === g);
export const especialidadePorSlug = (slug: string) => especialidades.find((e) => e.slug === slug);

/** Aparece no índice, mas leva à unidade Gatos (não tem página própria). */
export const medicinaFelina = {
  nome: "Medicina felina",
  grupo: "especialidades" as Grupo,
  href: "/unidades/gatos",
  resumo: "Atendimento de gatos em uma unidade só para eles.",
};
