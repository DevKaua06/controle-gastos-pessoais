# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primeiro público: recrutadores e avaliadores técnicos que abrem o projeto no portfólio do autor. Eles julgam estrutura, funcionamento e acabamento em poucos minutos de uso: criam uma conta, lançam algumas movimentações e navegam pelos módulos.

Público futuro (não confirmado, depende do resultado): o próprio autor e outras pessoas usando o app para controlar as finanças pessoais de verdade. Por isso as telas são feitas para uso real, não como demonstração.

## Product Purpose

Aplicação web de finanças pessoais: registrar receitas e despesas, organizá-las por categorias e acompanhar saldo, orçamentos mensais e metas por meio de indicadores, gráficos e relatórios. O sucesso imediato é ser um projeto de portfólio bem estruturado, funcional de ponta a ponta e publicado na internet.

## Positioning

Projeto full stack sem backend próprio, em que o banco é a fronteira de segurança: RLS por usuário em todas as tabelas, regras de integridade no PostgreSQL (categoria do mesmo usuário e do mesmo tipo, saldo de metas por trigger, orçamento só em despesa) e totais calculados no banco via RPC, com precisão em centavos.

## Operating Context

- O uso é tanto no celular, para registrar um gasto logo depois de pagar, quanto no computador, para lançar vários de uma vez olhando o extrato e para revisar e organizar.
- Toda a interface, mensagens e moeda estão em português do Brasil (BRL, datas dd/MM/aaaa).
- Navegação: Dashboard, Lançamentos, Categorias, Relatórios, Orçamentos, Metas, Perfil.

## Capabilities and Constraints

- Stack: React + TypeScript (Vite), Tailwind CSS v4, Supabase (Auth + PostgreSQL), Recharts, deploy no Vercel.
- Especificação completa em `SISTEMA_DE_CONTROLE_DE_GASTOS_PESSOAIS.md`, com requisitos RF01–RF20 e RNF01–RNF08.
- Cada usuário começa com 14 categorias padrão (9 de despesa, 5 de receita), criadas pelo banco no cadastro.
- Filtros e ordenação são feitos na consulta ao banco, não no navegador.
- Exportação em CSV e PDF (jsPDF + jspdf-autotable) nos relatórios.

## Brand Commitments

- Nome: Controle de Gastos Pessoais ("CONTROLE DE GASTOS" na marca do menu).
- Identidade visual atual mantida e refinada, por decisão do autor: sidebar azul-marinho, azul primário, verde para receitas, vermelho para despesas, fundo cinza-claro (seção 15.3 da especificação). Variações podem ser testadas e comparadas, mas sem trocar a identidade.

## Evidence on Hand

- Não há usuários, depoimentos, métricas ou dados reais. Nenhuma tela deve inventar números de uso, clientes ou depoimentos.
- Screenshots das etapas em `docs/`.

## Product Principles

1. Funciona de verdade: cada tela grava e lê do banco, com estados de carregamento, vazio e erro tratados.
2. Dinheiro é exato: valores sempre em BRL, somados em centavos, receita e despesa distinguíveis à primeira vista.
3. Registrar é rápido: lançar um gasto leva poucos toques, no celular e no teclado.
4. O banco protege os dados: a interface nunca depende de validação do cliente para segurança.

## Accessibility & Inclusion

Responsivo do celular ao desktop (RNF01). Receita e despesa não podem depender só da cor: usar também sinal, ícone ou rótulo.
