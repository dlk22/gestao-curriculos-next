export interface Experiencia {
  id: string;
  empresa: string;
  cargo: string;
  periodo: string;
  descricao: string;
}

export interface Formacao {
  id: string;
  instituicao: string;
  curso: string;
  periodo: string;
  descricao: string;
}

export interface Curriculo {
  id: string;
  nome: string;
  cargo: string;
  email: string;
  telefone: string;
  cpf: string;
  resumo: string;
  habilidades: string[];
  experiencias: Experiencia[];
  formacoes: Formacao[];
  imagem: string;
}
