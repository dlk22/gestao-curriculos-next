import type { Curriculo } from '../types/curriculo';

export const initialCurriculos: Curriculo[] = [
  {
    id: '1',
    nome: 'Ana Clara Martins',
    cargo: 'Analista de Recursos Humanos',
    email: 'ana.martins@example.com',
    telefone: '(11) 98765-4321',
    cpf: '123.456.789-09',
    resumo: 'Profissional com 5 anos de experiência em recrutamento e seleção, com foco em cultura organizacional e desenvolvimento de pessoas.',
    habilidades: ['Recrutamento', 'Onboarding', 'Comunicação', 'People Analytics'],
    experiencias: [
      {
        id: 'e1',
        empresa: 'Genesys RH',
        cargo: 'Analista de RH',
        periodo: '2021 - 2024',
        descricao: 'Coordenação de processos seletivos para vagas de TI e administrativa, melhoria de indicadores de turnover.',
      },
    ],
    formacoes: [
      {
        id: 'f1',
        instituicao: 'Universidade Federal',
        curso: 'Psicologia organizacional',
        periodo: '2017 - 2020',
        descricao: 'Estudos de comportamento humano, clima organizacional e avaliação de competências.',
      },
    ],
    imagem: '/avatars/avatar-1.svg',
  },
  {
    id: '2',
    nome: 'Gabriel Souza',
    cargo: 'Desenvolvedor Front-end',
    email: 'gabriel.souza@example.com',
    telefone: '(21) 99876-5432',
    cpf: '987.654.321-00',
    resumo: 'Especialista em React e Next.js com experiência em projetos responsivos e interfaces acessíveis.',
    habilidades: ['React', 'Next.js', 'Tailwind', 'UI/UX'],
    experiencias: [
      {
        id: 'e2',
        empresa: 'Agile Studio',
        cargo: 'Front-end Developer',
        periodo: '2022 - 2025',
        descricao: 'Desenvolvimento de dashboards, melhoria de performance e entrega de experiências mobile-first.',
      },
    ],
    formacoes: [
      {
        id: 'f2',
        instituicao: 'Faculdade Criarte',
        curso: 'Análise e Desenvolvimento de Sistemas',
        periodo: '2018 - 2021',
        descricao: 'Foco em desenvolvimento web, padrões de projeto e arquitetura de software.',
      },
    ],
    imagem: '/avatars/avatar-2.svg',
  },
];
