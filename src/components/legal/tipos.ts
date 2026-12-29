export type Bloco =
  | { p: string }
  | { ul: string[] }
  | { linhas: string[] }
  | { citacao: string[] }
  | { links: { texto: string; href: string }[] }
  | { tabela: { cab: string[]; linhas: [string, string[]][] } };

export type Secao = { id: string; titulo: string; blocos: Bloco[] };

export type Documento = {
  titulo: string;
  /** Título como aparece no cabeçalho do PDF */
  tituloOriginal: string;
  data: string;
  pdf: string;
  secoes: Secao[];
};
