import * as yup from 'yup';

const experienceSchema = yup.object({
  empresa: yup.string().required('Nome da empresa é obrigatório'),
  cargo: yup.string().required('Cargo é obrigatório'),
  periodo: yup.string().required('Período é obrigatório'),
  descricao: yup.string().min(10, 'Descrição precisa ter ao menos 10 caracteres').required('Descrição é obrigatória'),
});

const formationSchema = yup.object({
  instituicao: yup.string().required('Instituição é obrigatória'),
  curso: yup.string().required('Curso é obrigatório'),
  periodo: yup.string().required('Período é obrigatório'),
  descricao: yup.string().min(10, 'Descrição precisa ter ao menos 10 caracteres').required('Descrição é obrigatória'),
});

export const curriculoSchema = yup.object({
  nome: yup.string().required('Nome é obrigatório').min(3, 'Nome precisa ter ao menos 3 caracteres'),
  cargo: yup.string().required('Cargo desejado é obrigatório').min(3, 'Cargo precisa ter ao menos 3 caracteres'),
  email: yup.string().required('E-mail é obrigatório').email('Formato de e-mail inválido'),
  telefone: yup.string().required('Telefone é obrigatório').min(14, 'Telefone incompleto'),
  cpf: yup.string().required('CPF é obrigatório').min(14, 'CPF incompleto'),
  resumo: yup.string().required('Resumo profissional é obrigatório').min(20, 'Resumo precisa ter ao menos 20 caracteres'),
  habilidades: yup.string().required('Habilidades são obrigatórias').min(5, 'Liste ao menos uma habilidade'),
  experiencias: yup.array().of(experienceSchema).min(1, 'Adicione ao menos uma experiência profissional'),
  formacoes: yup.array().of(formationSchema).min(1, 'Adicione ao menos uma formação acadêmica'),
});
