---
version: 1
slug: "src-pages-goals-tsx"
primary_target: "src/pages/Goals.tsx"
related_targets: []
---

# Metas (rota `/metas`)

Modo: Operate. Criar objetivos financeiros, registrar aportes e retiradas e acompanhar o progresso (§4.7 e RF19).

Tarefa: ver as metas em andamento, quanto já guardou e quanto guardar por mês até o prazo; registrar aporte ou retirada; consultar o histórico só quando quiser; ver as concluídas à parte. O usuário pediu explicitamente seções separadas para não poluir: só a seção escolhida aparece.

Restrições: identidade atual (DESIGN.md); current_amount é mantido pelo banco (trigger) a partir de financial_records, nunca gravado pelo cliente; retirada maior que o saldo falha (23514).

## Direction contract

THESIS: Cada meta é um cartão com anel de progresso, quanto já foi guardado do total e quanto guardar por mês até o prazo; histórico e concluídas ficam atrás de uma escolha (aba ou painel), nunca todos na tela ao mesmo tempo. Recusa a página que despeja ritmo, histórico e concluídas de uma vez.

OWN-WORLD: Shell azul-marinho, fundo #f8fafc, cartões brancos com borda line e sombra card; anel de progresso em azul #2563eb sobre trilho slate-100 (verde #15803d quando concluída); valores em algarismos tabulares; aporte com "+" verde e retirada com "−" vermelho no histórico; prazo vencido em vermelho por escrito; fonte do sistema.

STORY: A pessoa abre Metas, vê os cartões em andamento com o percentual no anel e o "Guarde R$ X/mês", registra um aporte em dois toques, abre o histórico de uma meta quando precisa conferir e troca para a aba Concluídas para ver as que já atingiu.

FIRST VIEWPORT: Topo: abas "Em andamento (n) | Concluídas (n)" à esquerda e "Nova meta" à direita. Grade de cartões (2 colunas no desktop, 1 no celular): nome e prazo, "R$ 3.500 de R$ 10.000", linha de ritmo ("Guarde R$ 813/mês até jun/2027", "Faltam R$ 900", "Prazo vencido"), anel com o percentual à direita; ações Aporte (primária), Retirar e Histórico, editar/excluir discretos.

FORM: Cartões com anel, posição 3 da lista ordenada (estruturas sorteadas 4, 5, 3; o usuário escolheu a 3). seed:64f0212310bd62bb. Movimento-assinatura: o anel de progresso com o percentual real no centro (passa de 100% sem quebrar o anel) e a frase de ritmo que traduz o prazo em quanto guardar por mês.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
