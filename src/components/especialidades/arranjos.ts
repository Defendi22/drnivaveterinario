import type { FotoId } from "@/data/fotos";

/** Uma foto da página. `col` é a largura em colunas (de 12); `foco`, o ajuste de corte; `filme`, radiografia sem corte sobre ink. */
export type Quadro = { id: FotoId; col?: 3 | 4 | 5 | 6 | 7; foco?: string; filme?: boolean };

export type Arranjo = {
  /** Título da página no Google, sem a marca */
  seo: string;
  /** Título do fecho */
  chamada: string;
  /** Nomes longos usam o tamanho de H2 para caber em duas linhas */
  h1Menor?: boolean;
  /** Troca "O que fazemos" quando a lista não é de serviços */
  lista?: string;
  /** Foto da abertura. Sem ela, entra o "&" na cor da unidade. `baixa` respeita a resolução de fotos pequenas. */
  abertura?: Quadro & { baixa?: boolean };
  /** Fotos seguintes, em fileiras de mesma altura (as colunas somam 12). Uma foto só vai ao lado do texto seguinte. */
  fileiras?: Quadro[][];
};

export const arranjos: Record<string, Arranjo> = {
  "clinica-e-cirurgia": {
    seo: "Clínica geral e cirurgia veterinária em Itu", chamada: "Agende uma consulta",
    abertura: { id: "cc-1" }, fileiras: [[{ id: "cc-4", col: 6, foco: "50% 35%" }, { id: "cc-2", col: 6, foco: "50% 30%" }]],
  },
  ortopedia: {
    seo: "Ortopedia veterinária em Itu", chamada: "Agende com a ortopedia",
    abertura: { id: "heitor-ortopedia-1", foco: "58% 50%" }, fileiras: [[{ id: "ortopedia-2", col: 5 }, { id: "ortopedia-1", col: 7 }]],
  },
  "bypass-ureteral": {
    seo: "Bypass ureteral veterinário em Itu", chamada: "Fale sobre bypass ureteral",
    abertura: { id: "bypass-3", filme: true }, fileiras: [[{ id: "bypass-2" }]],
  },
  odontologia: {
    seo: "Odontologia veterinária em Itu", chamada: "Agende com a odontologia",
    abertura: { id: "odonto-2" },
    fileiras: [
      [{ id: "odonto-1", col: 7, foco: "50% 60%" }, { id: "odonto-5", col: 5, foco: "50% 45%" }],
      [{ id: "odonto-4", col: 6, foco: "38% 50%" }, { id: "odonto-6", col: 6, foco: "50% 60%" }],
    ],
  },
  oftalmologia: {
    seo: "Oftalmologia veterinária em Itu", chamada: "Agende com a oftalmologia",
    abertura: { id: "oftalmo-12", foco: "50% 55%" },
    fileiras: [
      [{ id: "oftalmo-5", col: 5, foco: "50% 75%" }, { id: "oftalmo-1", col: 4, foco: "50% 50%" }, { id: "oftalmo-3", col: 3 }],
      [{ id: "oftalmo-9", col: 3 }, { id: "oftalmo-6", col: 4, foco: "50% 60%" }, { id: "oftalmo-11", col: 5, foco: "50% 30%" }],
    ],
  },
  "cirurgia-de-catarata": {
    seo: "Cirurgia de catarata para cães e gatos em Itu", chamada: "Agende a avaliação do seu pet",
    abertura: { id: "catarata-4", foco: "50% 45%" },
    fileiras: [[{ id: "catarata-5", col: 3 }, { id: "catarata-1", col: 3 }, { id: "catarata-2", col: 3 }, { id: "catarata-3", col: 3 }]],
  },
  cardiologia: {
    seo: "Cardiologia veterinária em Itu", chamada: "Agende com a cardiologia",
    abertura: { id: "cardio-3" }, fileiras: [[{ id: "cardio-2", col: 5, foco: "50% 100%" }, { id: "ecocardiograma", col: 7, foco: "50% 60%" }]],
  },
  dermatologia: {
    seo: "Dermatologia veterinária em Itu", chamada: "Agende com a dermatologia",
    abertura: { id: "dermato-1", foco: "42% 50%" }, fileiras: [[{ id: "dermato-2" }]],
  },
  // endocrino-1 é a mesma foto do retrato do Dr. Bruno, que já aparece em "Quem atende".
  endocrinologia: { seo: "Endocrinologia veterinária em Itu", chamada: "Agende com a endocrinologia", abertura: { id: "endocrino-2" } },
  neurologia: { seo: "Neurologia veterinária em Itu", chamada: "Agende com a neurologia" },
  oncologia: { seo: "Oncologia veterinária em Itu", chamada: "Agende com a oncologia", h1Menor: true, abertura: { id: "bruno" } },
  nutrologia: { seo: "Nutrologia veterinária em Itu", chamada: "Agende com a nutrologia" },
  "exoticos-e-silvestres": {
    seo: "Veterinário de animais exóticos e silvestres em Itu", chamada: "Agende para o seu pet exótico", lista: "Espécies que atendemos",
    abertura: { id: "exotico-7", foco: "50% 55%" },
    fileiras: [
      [{ id: "exotico-8", col: 4 }, { id: "exotico-11", col: 5, foco: "50% 55%" }, { id: "exotico-9", col: 3 }],
      [{ id: "exotico-1", col: 3, foco: "50% 60%" }, { id: "exotico-13", col: 5, foco: "50% 75%" }, { id: "exotico-10", col: 4, foco: "50% 60%" }],
    ],
  },
  "exames-laboratoriais": {
    seo: "Exames laboratoriais veterinários em Itu", chamada: "Tire dúvidas sobre os exames",
    abertura: { id: "exame-2", foco: "96% 50%" }, fileiras: [[{ id: "exame-1", col: 7 }, { id: "laboratorio", col: 5, foco: "80% 50%" }]],
  },
  "diagnostico-por-imagem": {
    seo: "Ultrassom e raio-X veterinário em Itu", chamada: "Fale sobre exames de imagem",
    abertura: { id: "imagem-1", foco: "50% 65%" },
    fileiras: [
      [{ id: "imagem-2", col: 7, foco: "50% 60%" }, { id: "imagem-3", col: 5, foco: "50% 55%" }],
      [{ id: "raio-x-analise", col: 5, foco: "70% 50%" }, { id: "imagem-4", col: 7 }],
    ],
  },
  endoscopia: {
    seo: "Endoscopia veterinária em Itu", chamada: "Fale sobre endoscopia",
    abertura: { id: "endoscopia-1", baixa: true }, fileiras: [[{ id: "endoscopia-2", foco: "50% 20%" }]],
  },
  vacinas: {
    seo: "Vacinas para cães e gatos em Itu", chamada: "Agende a vacinação do seu pet",
    abertura: { id: "vacinas-2", baixa: true, foco: "30% 50%" }, fileiras: [[{ id: "vacinas-1", foco: "50% 0%" }]],
  },
  microchipagem: { seo: "Microchipagem de cães e gatos em Itu", chamada: "Agende a microchipagem" },
  "fisioterapia-e-acupuntura": {
    seo: "Fisioterapia e acupuntura veterinária em Itu", chamada: "Fale sobre fisioterapia",
    abertura: { id: "fa-7", foco: "50% 55%" }, fileiras: [[{ id: "fa-5", col: 3, foco: "50% 60%" }, { id: "fa-3", col: 4, foco: "50% 70%" }, { id: "fa-4", col: 5 }]],
  },
  "ozonioterapia-e-laserterapia": {
    seo: "Ozonioterapia e laserterapia veterinária em Itu", chamada: "Tire dúvidas sobre essas terapias",
    abertura: { id: "laserterapia-sala", foco: "50% 50%" }, fileiras: [[{ id: "laserterapia", foco: "50% 50%" }]],
  },
  // homeopatia-2 é a mesma foto do retrato da Dra. Izabella, que já aparece em "Quem atende".
  homeopatia: {
    seo: "Homeopatia veterinária e medicina integrativa em Itu", chamada: "Fale sobre homeopatia", h1Menor: true,
    abertura: { id: "homeopatia-1", foco: "27% 50%" }, fileiras: [[{ id: "homeopatia-3", foco: "50% 45%" }]],
  },
  "medicina-canabinoide": { seo: "Medicina canabinoide veterinária em Itu", chamada: "Tire dúvidas sobre essa terapia" },
  "celulas-tronco": { seo: "Terapia com células-tronco veterinária em Itu", chamada: "Tire dúvidas sobre essa terapia", lista: "Onde pode ser avaliada" },
};
