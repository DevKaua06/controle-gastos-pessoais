---
version: 1
slug: "src-pages-reports-tsx"
primary_target: "src/pages/Reports.tsx"
related_targets: []
---

# Relatórios (rota `/relatorios`)

Modo: Operate. Tela para analisar um período e exportar: resumo mensal, resumo anual, comparação entre meses, receitas e despesas por categoria (§4.5 e §17 da especificação).

Tarefa: escolher o período (Mensal, Anual ou Personalizado, na URL), ler os totais, comparar os meses e baixar CSV (lançamentos do período) ou PDF (resumo, totais e comparação mensal, conforme o usuário pediu).

Restrições: identidade atual (PRODUCT.md, DESIGN.md); totais pelas RPCs; CSV paginado até o fim (limite de 1000 linhas por resposta); jsPDF carregado sob demanda.

## Direction contract

THESIS: O relatório é a tabela comparativa: cada mês numa linha, com receitas, despesas, saldo e variação, e o que está na tela é o que vai para o PDF. Recusa a página de relatório feita de cards soltos e gráficos decorativos.

OWN-WORLD: Shell azul-marinho #0f172a, fundo #f8fafc, superfícies brancas com borda #e2e8f0; azul #2563eb só para ação e linha selecionada; verde #22c55e e vermelho #b91c1c nas barras, texto em -strong (#15803d / #b91c1c); algarismos tabulares, sinais +/−, fonte do sistema; cabeçalhos de tabela em caixa alta pequena (padrão já usado em Lançamentos).

STORY: A pessoa escolhe o período, lê os quatro totais, percorre os meses na tabela vendo onde gastou mais (barras e variação), confere as categorias ao lado e exporta o mesmo conteúdo em PDF, ou os lançamentos em CSV para a planilha.

FIRST VIEWPORT: Barra de controles: seletor Mensal/Anual/Personalizado e o navegador do período à esquerda; Exportar CSV (secundário) e Exportar PDF (primário) à direita. Faixa única de totais (Receitas, Despesas, Saldo, Lançamentos). Abaixo, tabela comparativa (≈2/3) com linha de total, e coluna lateral (≈1/3) com despesas e receitas por categoria em barras.

FORM: Tabela comparativa, posição 3 da lista ordenada (estruturas sorteadas 3, 1, 4; o usuário travou a 3). seed:e742d31b3711d541. Movimento-assinatura: barras finas dentro das células de receitas e despesas, na mesma escala do período inteiro, para que a tabela se leia como um gráfico; no modo mensal, o mês escolhido é a linha destacada entre os 5 anteriores; cada linha abre os lançamentos daquele mês.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
