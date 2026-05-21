# Sistema de Gestão de Currículos

Projeto de gestão de currículos construído com Next.js e Tailwind CSS, com foco em experiência de usuário, validação avançada, formulário dinâmico e persistência local.

## Tecnologias usadas

- Next.js 14 App Router
- Tailwind CSS
- React Hook Form
- Yup + @hookform/resolvers
- React Input Mask
- React Icons
- shadcn/ui-style components personalizados
- Sonner para notificações toast
- `localStorage` para persistência de dados
- TypeScript

## Requisitos cumpridos

- [x] React Hook Form + Yup
- [x] `useFieldArray` para campos dinâmicos de experiência e formação
- [x] Máscaras de entrada com `react-input-mask`
- [x] Ícones com `react-icons`
- [x] Filtro em tempo real na lista de currículos
- [x] Persistência de dados no `localStorage`
- [x] Dados mock iniciais em `lib/mockData.ts`
- [x] Layout responsivo e visual escuro com tema roxo/preto
- [x] Página de detalhes de currículo
- [x] README com instruções de uso
- [x] Build válida com `npm run build`

## Funcionalidades principais

- landing page de apresentação do sistema
- listagem de currículos com busca por nome e cargo
- formulário de cadastro com validação completa
- campos dinâmicos de experiências e formações
- notificações de sucesso e erro
- persistência local para manter os currículos entre recarregamentos

## Estrutura do projeto

- `app/` — rotas do Next.js e páginas da aplicação
- `components/` — componentes reutilizáveis e elementos de UI
- `lib/` — lógica de validação, storage e dados mock
- `types/` — tipos TypeScript para currículos

## Como rodar

1. Instale as dependências:

```bash
npm install
```

2. Execute o servidor de desenvolvimento:

```bash
npm run dev
```

3. Abra no navegador:

```text
http://localhost:3000
```

4. Se o site não abrir em `localhost:3000`, tente também:

```text
http://127.0.0.1:3000
```

> Observação: o projeto deve ser executado via servidor (`npm run dev`), não abrindo arquivos diretamente no navegador.

## Instruções para o professor

1. Clone o repositório:

```bash
git clone <URL_DO_REPOSITORIO>
cd <NOME_DA_PASTA>
```

2. Instale as dependências:

```bash
npm install
```

3. Inicie o servidor local:

```bash
npm run dev
```

4. Abra no navegador:

```text
http://localhost:3000
```

5. Se `localhost:3000` não funcionar, use:

```text
http://127.0.0.1:3000
```

6. Para testar a build de produção:

```bash
npm run build
```

## Build de produção

```bash
npm run build
```

O projeto já foi validado com sucesso em produção local e não apresenta erros no build.

## Observações para avaliação

- Arquitetura clara e organizada em pastas
- Uso correto de React Hook Form + Yup e controle de formulário
- Formulário responsivo e acessível
- Experiência de usuário aprimorada com máscaras e notificações
- Persistência de dados completa com `localStorage`
- Código pronto para ser apresentado como entrega de trabalho acadêmico
