import type { FotoId } from "./fotos";

export type Area =
  | "Clínica geral" | "Cirurgia" | "Medicina felina" | "Exóticos" | "Oftalmologia" | "Imagem"
  | "Oncologia" | "Endocrinologia" | "Odontologia" | "Cardiologia" | "Fisioterapia" | "Integrativa";

export type Vet = {
  id: string;
  nome: string;
  crmv: string;
  foto: FotoId;
  atuacao: string;
  /** Rótulos do filtro da página Equipe */
  areas: Area[];
  formacao: string[];
};

export const equipe: Vet[] = [
  {
    id: "heitor",
    nome: "Dr. Heitor Fioravanti",
    crmv: "CRMV-SP 33648",
    foto: "heitor",
    atuacao: "Clínica e cirurgia geral, ortopedia e oftalmologia de cães, gatos e exóticos. Proprietário da clínica.",
    areas: ["Clínica geral", "Cirurgia", "Oftalmologia", "Exóticos"],
    formacao: [
      "Médico-veterinário pela UNESP/Araçatuba",
      "Residência em Clínica e Cirurgia de Pequenos Animais pela USP/SP",
      "Externship no Hospital Veterinário da Universidade da Georgia/EUA",
      "Especializado em Clínica e Cirurgia de Pets Exóticos e Silvestres pela Famesp/SP",
      "Aperfeiçoamento em Endoscopia Digestiva Alta e Microcirurgia pelo CETAC/SP",
      "Aperfeiçoamento em Ortopedia pela UNESP/Jaboticabal",
      "Capacitação em SIDUS (bypass urinário) pela Tradevet, Curitiba",
      "Especializado em Oftalmologia pela UFAPE/SP",
      "Preceptor da Especialização em Oftalmologia da UFAPE/SP",
      "Especializando em Medicina Felina pela Faculdade Anhanguera",
    ],
  },
  {
    id: "marcelo",
    nome: "Dr. Marcelo Moreira Pinheiro",
    crmv: "CRMV-SP 5069",
    foto: "marcelo",
    atuacao: "Clínica médica e ultrassonografia.",
    areas: ["Clínica geral", "Imagem"],
    formacao: [
      "Médico-veterinário pela UNESP/Botucatu",
      "Especialização em Ultrassonografia pelo Inbrapec",
      "Curso de Ultrassonografia Ocular",
      "Atualização em Ultrassonografia pela UNESP/Jaboticabal",
      "Especializando em Nefrologia e Urologia Veterinária pela Unyleya",
    ],
  },
  {
    id: "bruno",
    nome: "Dr. Bruno Cesar Abufares",
    crmv: "CRMV-SP 16006",
    foto: "bruno",
    atuacao: "Clínica médica, oncologia e endocrinologia.",
    areas: ["Clínica geral", "Oncologia", "Endocrinologia"],
    formacao: [
      "Médico-veterinário pela Universidade Bandeirantes de São Paulo",
      "Residência pela USP/SP",
      "Especialização em Oncologia pelo Instituto Bioethicus, Botucatu",
      "Especialização em Endocrinologia pela Unyleya",
    ],
  },
  {
    id: "bruna",
    nome: "Dra. Bruna Benk",
    crmv: "CRMV-SP 55555",
    foto: "bruna",
    atuacao: "Medicina felina e odontologia.",
    areas: ["Medicina felina", "Odontologia"],
    formacao: [
      "Médica-veterinária pela Universidade São Judas Tadeu",
      "Especialização em Clínica Médica de Felinos pela Equalis",
      "Curso Cat-Friendly Practice Veterinarian",
      "Especialização em Odontologia pela Unyleya",
    ],
  },
  {
    id: "paula",
    nome: "Dra. Paula Fernanda Ferreira",
    crmv: "CRMV-SP 62520",
    foto: "paula",
    atuacao: "Clínica de cães, gatos, pets exóticos e silvestres.",
    areas: ["Clínica geral", "Exóticos", "Imagem", "Cirurgia"],
    formacao: [
      "Médica-veterinária pela UniMAX",
      "Especializada em Medicina de Animais Exóticos e Silvestres pela Unyleya",
      "Especializada em Diagnóstico por Imagem pela Unyleya",
      "Especializada em Cirurgia de Pequenos Animais pelo Projeto Cirurgião",
      "Especializanda em Pets Exóticos e Silvestres pelo Ibravet",
    ],
  },
  {
    id: "jessica",
    nome: "Dra. Jéssica Souza",
    crmv: "CRMV-SP 46930",
    foto: "jessica",
    atuacao: "Medicina felina.",
    areas: ["Medicina felina"],
    formacao: [
      "Médica-veterinária pela UniMAX",
      "Aperfeiçoamento em Medicina Felina pela CLIMEV",
      "Especialização em Clínica Médica de Felinos pela Equalis",
    ],
  },
  {
    id: "rodrigo",
    nome: "Dr. Rodrigo Guitte Concato",
    crmv: "CRMV-SP 69540",
    foto: "rodrigo",
    atuacao: "Clínica de pets exóticos, cães e gatos.",
    areas: ["Exóticos", "Clínica geral"],
    formacao: [
      "Médico-veterinário pelo Centro Universitário Cruzeiro do Sul",
      "Especialização em Clínica de Cães e Gatos pela RCVet",
      "Especializando em Medicina de Pets Exóticos e Silvestres pelo Ibravet",
    ],
  },
  {
    id: "izabella",
    nome: "Dra. Izabella Andrade dos Reis",
    crmv: "CRMV-SP 28577",
    foto: "izabella",
    atuacao: "Clínica médica, homeopatia, acupuntura e medicina integrativa de cães, gatos e pets exóticos.",
    areas: ["Clínica geral", "Integrativa", "Fisioterapia", "Exóticos"],
    formacao: [
      "Médica-veterinária pela PUC Minas",
      "Residência em Clínica Cirúrgica pela UFLA, Minas Gerais",
      "Especialização em Acupuntura pelo Instituto Jacqueline Pecker",
      "Especialização em Homeopatia pelo HD Science",
      "Especializando em Medicina Felina pelo Centro Universitário Anhanguera",
    ],
  },
  {
    id: "thais",
    nome: "Dra. Thais Esparrachiari",
    crmv: "CRMV-SP 22207",
    foto: "thais",
    atuacao: "Cardiologia.",
    areas: ["Cardiologia"],
    formacao: ["Médica-veterinária pela FESB", "Especialização em Cardiologia pela ANCLIVEPA"],
  },
  {
    id: "jonathas",
    nome: "Dr. Jonathas Alves Viana",
    crmv: "CRMV-SP 49314",
    foto: "jonathas",
    atuacao: "Clínica de cães, gatos, pets exóticos e silvestres.",
    areas: ["Clínica geral", "Exóticos"],
    formacao: [
      "Médico-veterinário pela Universidade Metodista de São Paulo",
      "Especialização em Clínica Médica e Cirúrgica de Animais Selvagens pelo Qualitas",
      "Especializando em Cardiologia pela Unyleya",
    ],
  },
  {
    id: "mariele",
    nome: "Dra. Mariele Ribeiro",
    crmv: "CRMV-SP 40517",
    foto: "mariele",
    atuacao: "Fisioterapia e reprodução animal.",
    areas: ["Fisioterapia"],
    formacao: [
      "Médica-veterinária pela UNIFAJ",
      "Especialização em Fisiatria, Fisioterapia e Reabilitação Animal pelo Instituto Bioethicus, Botucatu",
      "Aperfeiçoamento em Reprodução Canina pela UNESP/Jaboticabal",
    ],
  },
];

export const vetPorId = (id: string) => {
  const v = equipe.find((x) => x.id === id);
  if (!v) throw new Error(`Veterinário não encontrado: ${id}`);
  return v;
};
