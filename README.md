# Documentação Técnica — Lacrei Acolhe

## 1. Visão geral

O Lacrei Acolhe é uma aplicação web demonstrativa de busca de profissionais de saúde. Sua estrutura foi desenvolvida utilizando Next.js, React e TypeScript, com foco em organização, reutilização de componentes e experiência do usuário.

## 2. Arquitetura do projeto

A aplicação utiliza o padrão de organização por componentes, separando páginas, elementos visuais, dados e configurações.

```text
src/
├── app/
│   ├── buscar/
│   │   └── page.tsx
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│   ├── Header/
│   ├── Footer/
│   ├── Home/
│   └── SearchProfessionals/
│
├── data/
│   └── professionals.ts
│
├── lib/
│   └── StyledComponentsRegistry.tsx
│
├── styles/
│   ├── GlobalStyles.ts
│   └── theme.ts
│
└── test/
    ├── setup.ts
    └── render.tsx
```

*Estrutura ilustrativa: atualizar caso os diretórios reais sejam diferentes.*

## 3. Tecnologias e responsabilidades

| Tecnologia | Responsabilidade |
|---|---|
| Next.js | Roteamento e estrutura da aplicação |
| React | Construção dos componentes |
| TypeScript | Tipagem e segurança do código |
| Styled-Components | Estilização dos componentes |
| Lucide React | Ícones da interface |
| Vitest | Execução dos testes |
| Testing Library | Testes de componentes |

## 4. Rotas da aplicação

| Rota | Descrição |
|---|---|
| `/` | Página inicial |
| `/buscar` | Busca e listagem de profissionais |

## 5. Componentização

- **Header:** navegação principal e menu responsivo.
- **Footer:** informações institucionais e links.
- **Home:** apresentação da plataforma e chamadas para ação.
- **SearchProfessionals:** filtros, resultados e visualização dos detalhes dos profissionais.

## 6. Gerenciamento de dados

Os profissionais são representados por dados simulados em `src/data/professionals.ts`.

A busca utiliza filtros no próprio Front-end, considerando informações como nome, especialidade e modalidade de atendimento.

Não há integração com banco de dados ou API externa nesta versão demonstrativa.

## 7. Estilização

O projeto utiliza Styled-Components e um tema centralizado para organizar:

- Cores.
- Tipografia.
- Espaçamentos.
- Bordas.
- Sombras.
- Breakpoints responsivos.

O `ThemeProvider` disponibiliza o tema aos componentes, enquanto o `StyledComponentsRegistry` auxilia na integração com a renderização do Next.js.

## 8. Testes

A estrutura de testes utiliza Vitest e React Testing Library.

Os testes podem verificar:

- Renderização dos componentes.
- Funcionamento dos filtros.
- Exibição dos resultados.
- Navegação e elementos da interface.

## 9. Acessibilidade e responsividade

O desenvolvimento considera:

- HTML semântico.
- Navegação por teclado.
- Indicadores de foco.
- Contraste de cores.
- Layout adaptável.
- Preferência por redução de movimento.

## 10. Decisões técnicas

- Utilização de componentes independentes para facilitar manutenção.
- Centralização dos estilos em um tema compartilhado.
- Uso de dados locais para simular a experiência de busca.
- TypeScript para reduzir erros relacionados aos tipos.
- Testes automatizados para apoiar a validação dos componentes.

## 11. Inteligência artificial

A inteligência artificial foi utilizada como ferramenta de apoio ao planejamento, desenvolvimento, identificação de problemas, revisão de código e documentação.

As sugestões foram avaliadas e adaptadas durante a implementação.

## 12. Considerações finais

O Lacrei Acolhe demonstra a aplicação de conceitos de desenvolvimento Front-end moderno, organização de código, responsividade, acessibilidade e qualidade de software.
