import type { FotoId } from "./fotos";

/** Dados oficiais da clínica. Edite aqui: o site inteiro lê deste arquivo. */
export const clinica = {
  nome: "Dr. Niva",
  razaoSocial: "Dr. Niva Veterinário Ltda.",
  cnpj: "38.712.382/0001-59",
  site: "https://drnivaveterinario.com.br",
  endereco: {
    rua: "Av. Dr. Otaviano Pereira Mendes, 12",
    bairro: "Liberdade",
    cidade: "Itu",
    uf: "SP",
    cep: "13301-000",
  },
  telefones: [
    { texto: "(11) 4013-5453", href: "tel:+551140135453" },
    { texto: "(11) 99661-6043", href: "tel:+5511996616043" },
  ],
  instagram: "https://www.instagram.com/dr.nivaveterinario/",
  facebook: "https://www.facebook.com/dr.nivaveterinario",
  ouvidoria:
    "https://docs.google.com/forms/d/e/1FAIpQLSeuMKlA57ixnoSNYUH_NXuK_9Xm9yYrKz1_b92wX6216Uipog/viewform",
  googleAvaliacoes: "https://www.google.com/maps?cid=17022431331727481292",
  /**
   * OBRIGATÓRIO antes de publicar (Resolução CFMV 1649/2025, art. 4º, § 3º).
   * Exemplo: { nome: "Dr. Fulano de Tal", crmv: "CRMV-SP 00000" }
   */
  responsavelTecnico: null as { nome: string; crmv: string } | null,
} as const;

export const enderecoLinha = `${clinica.endereco.rua}, ${clinica.endereco.bairro}, ${clinica.endereco.cidade}/${clinica.endereco.uf}`;
const destino = encodeURIComponent(
  `Dr. Niva Veterinário, ${enderecoLinha}, ${clinica.endereco.cep}`,
);
export const linkRota = `https://www.google.com/maps/dir/?api=1&destination=${destino}`;
export const linkMapaEmbed = `https://www.google.com/maps?q=${destino}&output=embed`;

/** Horários em HH:MM, fuso America/Sao_Paulo. */
export const horarios = {
  semana: { rotulo: "Segunda a sexta", abre: "07:30", fecha: "20:00" },
  sabado: { rotulo: "Sábado", abre: "07:30", fecha: "17:00" },
  domingo: { rotulo: "Domingo e feriados", abre: "07:30", fecha: "12:00" },
} as const;

export type UnidadeId = "cia" | "gatos" | "fisio";

export type Unidade = {
  id: UnidadeId;
  /** Palavra depois do "&" */
  palavra: string;
  nome: string;
  href: string;
  whatsapp: string;
  whatsappTexto: string;
  mensagem: string;
  resumo: string;
  foto: FotoId;
  logo: { src: string; w: number; h: number };
};

export const unidades: Record<UnidadeId, Unidade> = {
  cia: {
    id: "cia",
    palavra: "Cia",
    nome: "Dr. Niva & Cia",
    href: "/unidades/cia",
    whatsapp: "5511953288650",
    whatsappTexto: "(11) 95328-8650",
    mensagem: "Olá! Quero agendar uma consulta para o meu pet.",
    resumo: "Clínica geral, cirurgia, especialidades e pets exóticos.",
    foto: "fachada-cia",
    logo: { src: "/marca/logo-cia.png", w: 900, h: 287 },
  },
  gatos: {
    id: "gatos",
    palavra: "Gatos",
    nome: "Dr. Niva & Gatos",
    href: "/unidades/gatos",
    whatsapp: "5511950910101",
    whatsappTexto: "(11) 95091-0101",
    mensagem: "Olá! Quero agendar uma consulta para o meu gato.",
    resumo: "Medicina felina em um espaço totalmente dedicado aos gatos.",
    foto: "gatos-2",
    logo: { src: "/marca/logo-gatos.png", w: 374, h: 104 },
  },
  fisio: {
    id: "fisio",
    palavra: "Fisio",
    nome: "Dr. Niva & Fisio",
    href: "/unidades/fisio",
    whatsapp: "5511953288650",
    whatsappTexto: "(11) 95328-8650",
    mensagem: "Olá! Quero saber sobre fisioterapia para o meu pet.",
    resumo: "Hidroesteira aquecida, acupuntura, laser e reabilitação.",
    foto: "fisio-4",
    logo: { src: "/marca/logo-fisio.png", w: 790, h: 482 },
  },
};

export const listaUnidades = [unidades.cia, unidades.gatos, unidades.fisio];

export function linkWhatsApp(unidade: UnidadeId, mensagem?: string) {
  const u = unidades[unidade];
  return `https://wa.me/${u.whatsapp}?text=${encodeURIComponent(mensagem ?? u.mensagem)}`;
}

/** Opções do seletor da primeira tela: "Dr. Niva & quem?" */
export const opcoes = [
  { id: "cachorro", rotulo: "Meu cachorro", unidade: "cia", foto: "endocrino-1", mensagem: "Olá! Quero agendar uma consulta para o meu cachorro." },
  { id: "gato", rotulo: "Meu gato", unidade: "gatos", foto: "jessica", mensagem: "Olá! Quero agendar uma consulta para o meu gato." },
  { id: "exotico", rotulo: "Meu pet exótico", unidade: "cia", foto: "exotico-1", mensagem: "Olá! Quero agendar uma consulta para o meu pet exótico." },
  { id: "reabilitacao", rotulo: "Reabilitação", unidade: "fisio", foto: "fisio-1", mensagem: "Olá! Quero saber sobre fisioterapia para o meu pet." },
] as const satisfies readonly { id: string; rotulo: string; unidade: UnidadeId; foto: FotoId; mensagem: string }[];

export type OpcaoId = (typeof opcoes)[number]["id"];

export const menu = [
  { rotulo: "Unidades", href: "/unidades" },
  { rotulo: "Especialidades", href: "/especialidades" },
  { rotulo: "Equipe", href: "/equipe" },
  { rotulo: "Sobre", href: "/sobre" },
  { rotulo: "Contato", href: "/contato" },
] as const;

export const depoimentos = [
  { texto: "Excelente atendimento da Dra. Bruna e equipe. Atendimento impecável ao longo desses anos como cliente.", autor: "Bruna Helena" },
  { texto: "Atendimento sempre excelente desde a recepção, à enfermagem e aos médicos, recomendo!", autor: "Luiza Teochi" },
  { texto: "Cuidaram muito bem da minha filha, recomendo!!", autor: "Maria Fernanda Teixeira" },
  { texto: "Ótimo atendimento, recomendo!", autor: "Kleber Luciano Dos Santos" },
  { texto: "Atendimento excelente.", autor: "Paula Barrotti" },
] as const;

/** Atualize os dois campos juntos. */
export const avaliacoesGoogle = { total: "1.302", data: "dezembro de 2026" } as const;
