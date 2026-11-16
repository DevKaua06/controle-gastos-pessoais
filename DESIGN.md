---
name: Controle de Gastos Pessoais
description: Finanças pessoais em BRL, com shell azul-marinho, cartões brancos e receita e despesa legíveis sem depender da cor.
colors:
  background: "#f8fafc"
  surface: "#ffffff"
  sidebar: "#0f172a"
  primary: "#2563eb"
  primary-hover: "#1d4ed8"
  primary-soft: "#eff4ff"
  income: "#16a34a"
  income-strong: "#15803d"
  income-soft: "#ecfdf3"
  expense: "#dc2626"
  expense-strong: "#b91c1c"
  expense-soft: "#fef2f2"
  content: "#1e293b"
  muted: "#64748b"
  line: "#e2e8f0"
  line-strong: "#cbd5e1"
  chart-income: "#22c55e"
  chart-expense: "#b91c1c"
  chart-balance: "#2563eb"
  category-other: "#94a3b8"
typography:
  display:
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.025em"
    fontFeature: "tnum"
  headline:
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.333
    letterSpacing: "-0.025em"
  title:
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.5
  title-lg:
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 600
    lineHeight: 1.556
  body:
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.429
  label:
    fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.333
rounded:
  sm: "4px"
  md: "6px"
  lg: "8px"
  xl: "12px"
  2xl: "16px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "20px"
  2xl: "24px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    padding: "0 16px"
    height: "40px"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.content}"
    rounded: "{rounded.lg}"
    padding: "0 16px"
    height: "40px"
  button-secondary-hover:
    backgroundColor: "{colors.background}"
  button-ghost:
    textColor: "{colors.muted}"
    rounded: "{rounded.lg}"
    padding: "0 16px"
    height: "40px"
  button-ghost-hover:
    backgroundColor: "{colors.background}"
    textColor: "{colors.content}"
  button-danger:
    backgroundColor: "{colors.expense}"
    textColor: "{colors.surface}"
    rounded: "{rounded.lg}"
    padding: "0 16px"
    height: "40px"
  button-danger-ghost:
    textColor: "{colors.expense}"
    rounded: "{rounded.lg}"
    padding: "0 16px"
    height: "40px"
  button-danger-ghost-hover:
    backgroundColor: "{colors.expense-soft}"
    textColor: "{colors.expense-strong}"
  button-sm:
    padding: "0 12px"
    height: "32px"
  input:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.content}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    padding: "0 12px"
    height: "40px"
  icon-button:
    textColor: "{colors.muted}"
    rounded: "{rounded.lg}"
    size: "36px"
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.2xl}"
    padding: "20px"
  stat-card-value:
    typography: "{typography.display}"
    textColor: "{colors.content}"
  nav-item:
    textColor: "{colors.line-strong}"
    typography: "{typography.body}"
    rounded: "{rounded.lg}"
    padding: "10px 12px"
  nav-item-active:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
  segment-option-selected:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.content}"
    rounded: "{rounded.md}"
    height: "32px"
  month-chip-selected:
    backgroundColor: "{colors.primary-soft}"
    textColor: "{colors.primary}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    height: "40px"
  modal:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.2xl}"
    padding: "20px"
  chart-tooltip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.content}"
    rounded: "{rounded.xl}"
    padding: "10px 12px"
  category-tile:
    rounded: "{rounded.xl}"
    size: "40px"
---

# Design System: Controle de Gastos Pessoais

## Overview

**Creative North Star: "O Extrato Bem Organizado"**

O sistema é um extrato bancário passado a limpo: um shell azul-marinho fixo emoldura um chão cinza-claro onde cartões brancos, de cantos suaves e sombra quase imperceptível, carregam números. A densidade é de ferramenta de uso diário, não de vitrine: texto em 14px, controles de 40px, colunas que alinham porque os algarismos são tabulares. A personalidade vem da exatidão, não do ornamento.

A cor trabalha com papéis rígidos. Azul é ação, seleção e foco; verde e vermelho são receita e despesa, sempre acompanhados de sinal (+/−), ícone ou rótulo; cada categoria fala com a própria cor, escolhida pelo usuário. Fora disso, a interface é cinza-ardósia. Nos gráficos, as cores de série são um par próprio, separado por luminosidade, para continuar legível com daltonismo.

O movimento é curto (150–220ms) e só acompanha mudança de estado: folhas que sobem, avisos que entram, opacidade que baixa durante o recarregamento. `prefers-reduced-motion` reduz tudo a 1ms.

**Key Characteristics:**
- Shell azul-marinho (sidebar) + chão cinza-claro + cartões brancos com borda fina.
- Dinheiro sempre por `<Money>`: algarismos tabulares, sinal + ou −, zero neutro.
- Azul primário reservado a ação, item ativo, mês selecionado, foco e marca.
- Identidade da categoria = a cor dela (bolinha, ladrilho tingido, fatia da rosca).
- Fonte do sistema em toda parte, hierarquia por peso 600 e tamanho, sem segunda família.
- Gráficos que também são controles: o gráfico de 6 meses é o seletor de mês.

## Colors

Uma paleta ardósia neutra com um único acento azul e um par semântico verde/vermelho que nunca aparece sozinho, sem sinal ou rótulo.

### Primary
- **Azul Ação** (primary): botão principal, item ativo do menu, link de texto, mês selecionado, anel de foco, cursor de texto e seleção (a 18% de opacidade). Escurece para **Azul Pressionado** (primary-hover) no hover.
- **Azul Névoa** (primary-soft): fundo do chip de mês selecionado, do botão "Mês atual" no hover e do ícone de boas-vindas.

### Secondary (semânticas de dinheiro)
- **Verde Receita** (income) e **Vermelho Despesa** (expense): cores de ícone e de estado (ícones de aviso, borda e mensagem de erro do campo, botão de perigo). Não são a cor do valor em texto.
- **Verde Receita Forte** (income-strong) e **Vermelho Despesa Forte** (expense-strong): a cor de todo valor monetário tipado e das variações percentuais "boa/ruim" nos indicadores. São as versões com contraste de texto.
- **Verde Lavado** (income-soft) e **Rosa Lavado** (expense-soft): fundos de realce (hover do botão perigo-fantasma, ícone do estado de erro).

### Tertiary (séries de gráfico)
- **Verde Série** (chart-income), **Carmim Série** (chart-expense) e **Azul Série** (chart-balance): barras de receitas x despesas e área do saldo acumulado. O par verde-claro/vermelho-escuro foi validado no validador de paleta da skill dataviz (ΔE 20,4 em deuteranopia), porque o par de texto income/expense falhou (ΔE 5,0).
- **Cinza Outras** (category-other): a fatia "Outras" que agrupa o que fica além das cinco maiores categorias da rosca.
- **Cores das categorias**: definidas pelo usuário (paleta sugerida de 12 tons em `categoryColors.ts`). Vivem fora dos tokens porque são dados.

### Neutral
- **Marinho Noturno** (sidebar): fundo do menu lateral, do painel de marca da autenticação e, a 45–60% de opacidade, do véu atrás de modais e do menu móvel.
- **Ardósia Tinta** (content): todo texto principal, títulos e valores sem tipo.
- **Ardósia Média** (muted): texto secundário, rótulos de eixo, ícones em repouso, placeholders.
- **Névoa Clara** (background): chão da aplicação e fundo de hover de linhas e botões neutros.
- **Branco Papel** (surface): cartões, painéis, campos, modais, tooltips.
- **Linha Fina** (line) e **Linha Firme** (line-strong): bordas e divisores em repouso; a firme aparece no hover de campos e botões secundários, nas bordas tracejadas de "sem categoria" e na barra de rolagem.

### Named Rules
**The Sign-Not-Just-Color Rule.** Receita e despesa nunca dependem só da cor: todo valor tipado leva sinal + ou −, toda variação leva seta, todo gráfico tem legenda ou tabela para leitor de tela.

**The Zero Is Neutral Rule.** Um valor zero não tem sinal nem cor de receita/despesa, mesmo quando tipado.

**The Two Greens Rule.** Texto usa os tons `-strong`; gráficos usam os tons `chart-*`. O par income/expense lado a lado como séries é proibido (ΔE 5,0 em deuteranopia).

**The Blue Means Act Rule.** Na interface, o azul primário marca ação, seleção, foco e a marca (quadrado do logo, avatar, ícones do painel de marca). Como série de gráfico aparece só no saldo (chart-balance). Texto corrido, títulos e valores ficam em ardósia. **Exceção nomeada:** em barras de progresso de status (orçamentos e anel das metas) o azul significa "dentro do limite / em andamento", porque o trio azul / âmbar (`warning` #f59e0b) / vermelho (`chart-expense`) foi validado para daltonismo (ΔE 26,6 em deuteranopia); o par verde/vermelho não passaria. A palavra do selo ("Dentro do limite") continua em verde, e a cor nunca é a única informação.

## Typography

**Display Font:** system-ui (com -apple-system, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif)
**Body Font:** a mesma pilha do sistema
**Label/Mono Font:** nenhuma família separada; números usam `tabular-nums`

**Character:** Uma única família nativa de cada plataforma, por compromisso de produto: a aplicação parece pertencer ao aparelho. A hierarquia vem só de tamanho e do peso 600, com tracking levemente negativo nos números grandes.

### Hierarchy
- **Display** (600, 1.75rem, 1.25, tracking -0.025em): o valor de cada indicador do mês (Receitas, Despesas, Saldo). Sempre um `<Money>`.
- **Headline** (600, 1.5rem a partir de sm e 1.25rem no celular, tracking -0.025em): o mês em foco no seletor ‹ mês › e o título das telas de autenticação (1.5rem). O painel de marca da autenticação usa 1.875rem como única exceção.
- **Title** (600, 1rem): título de painel, de estado vazio e de estado de erro. **Title-lg** (600, 1.125rem) é o título da página no cabeçalho e o título de modal.
- **Body** (400 ou 500, 0.875rem, 1.429): todo texto de interface, campos, botões, linhas de lista. Descrições em parágrafo limitadas a `max-w-sm`/`max-w-xl`.
- **Label** (500, 0.75rem): legendas auxiliares, chips de mês, mensagens de campo. Em cabeçalhos de coluna da tabela e de grupos de dia vai em maiúsculas com tracking 0.025em.

### Named Rules
**The Tabular Money Rule.** Todo número que pode ser comparado (valores, datas, percentuais, contagens, paginação) usa algarismos tabulares, para que colunas e cartões alinhem.

**The One Family Rule.** Não há fonte de título separada. Destaque é peso 600 e tamanho, nunca outra família.

## Layout

O app é um shell de duas colunas: sidebar fixa de 256px a partir de `md` (768px), substituída abaixo disso por um menu em gaveta (288px, até 85% da largura) aberto pelo botão do cabeçalho. O cabeçalho é fixo no topo, com 64px de altura, branco a 90% com desfoque. O conteúdo fica centralizado em até 72rem, com 16px de margem no celular e 24px a partir de `sm`.

O ritmo vertical entre blocos é 20px (`space-y-5`); a grade dos indicadores usa 16px de vão, as grades de painéis 20px. Cartões têm 20px de padding interno. No Dashboard, a partir de `lg` (1024px): três indicadores iguais; depois dois painéis meio a meio (rosca + barras); depois 3/5 + 2/5 (evolução do saldo + últimos lançamentos). Abaixo de `lg` tudo empilha.

Quebras que mudam o componente, não só a grade:
- **sm (640px):** modal vira caixa centralizada (abaixo, folha presa à base); avisos passam do topo para o canto inferior direito.
- **md (768px):** sidebar fixa substitui a gaveta.
- **lg (1024px):** lançamentos viram tabela (abaixo, lista agrupada por dia com toque para editar); autenticação vira tela dividida com o painel de marca.
- **Container 26rem:** a rosca de categorias fica ao lado da lista quando o próprio painel tem largura; senão fica acima.
- **pointer-fine / pointer-coarse:** ações de linha (editar, excluir) ficam escondidas até hover/foco só com ponteiro fino; em toque estão sempre visíveis. Textos de instrução trocam "Clique" por "Toque".

## Elevation & Depth

Profundidade por camadas tonais com sombra mínima. Cartões e painéis em repouso ficam no plano com uma sombra de 1–3px em ardósia a 4% e borda de 1px (line); camadas que flutuam sobre o conteúdo (modal, aviso, tooltip de gráfico) usam a sombra difusa. Não há elevação por hover.

### Shadow Vocabulary
- **Card** (`box-shadow: 0 1px 2px rgb(15 23 42 / 0.04), 0 1px 3px rgb(15 23 42 / 0.04)`): cartões, painéis, lista e tabela de lançamentos, botão primário, opção selecionada do controle segmentado.
- **Float** (`box-shadow: 0 8px 24px -6px rgb(15 23 42 / 0.18), 0 2px 6px rgb(15 23 42 / 0.06)`): modal, aviso (toast), tooltip de gráfico.

### Named Rules
**The Flat Card Rule.** Cartões são separados do chão pela borda line e pelo branco, não pela sombra. A sombra card é quase invisível de propósito; a float é exclusiva do que está por cima.

## Shapes

Cantos suaves em degraus que crescem com o tamanho do objeto: 4px para amostras de cor (legenda, tooltip), 6px para opções do controle segmentado, chips de mês e esqueletos, 8px para todo controle interativo (botões, campos, itens de menu, botões de ícone), 12px para ladrilhos de categoria, tooltips e avisos, 16px para cartões, painéis e modais (só os cantos de cima na folha do celular). Bolinhas de categoria e avatar são círculos. Bordas são de 1px sólidas; tracejadas só para "ausência" (sem categoria, estado vazio).

## Components

### Buttons
Contidos e firmes, sem enfeite.
- **Shape:** cantos suaves (8px); altura 40px (`md`) ou 32px (`sm`); texto 14px peso 500; ícone de 16px com 8px de vão.
- **Primary:** fundo primary, texto branco, sombra card; hover primary-hover.
- **Secondary:** fundo surface, borda line, texto content; hover borda line-strong e fundo background.
- **Ghost:** texto muted sem fundo; hover fundo background e texto content.
- **Danger / Danger-ghost:** fundo expense com texto branco (hover 95% de brilho); ou texto expense sem fundo, hover expense-soft com texto expense-strong.
- **Focus / Loading / Disabled:** contorno de 2px primary a 2px de distância; carregando mostra spinner e desabilita; desabilitado a 60% de opacidade.
- **Icon button:** 36px, ícone de 18px, muted; hover fundo cinza-trilho e texto content, ou expense-soft com expense no tom perigo. Sempre com rótulo acessível e title.

### Chips (Controle segmentado e chips de mês)
- **Style:** trilho cinza-claro (slate-100) com 4px de respiro; opções de 32px (28px no `sm`), 6px de canto.
- **State:** selecionada vira superfície branca com sombra card; a opção pode trazer a própria cor ativa (receita/despesa). Setas ←/→ percorrem as opções.
- **Chip de mês:** sob o gráfico de 6 meses; selecionado em primary-soft com texto primary, demais muted com hover background.

### Cards / Containers
- **Corner Style:** 16px.
- **Background:** surface sobre background.
- **Shadow Strategy:** card (ver Elevation & Depth).
- **Border:** 1px line.
- **Internal Padding:** 20px. O **Panel** tem cabeçalho com título (title), subtítulo muted e ação opcional à direita, 16px acima do conteúdo.
- **Stat card:** rótulo muted 14px/500, valor em display, variação vs. mês anterior com seta e sinal em income-strong/expense-strong (ou muted quando igual ou sem dados), rodapé opcional separado por borda line.

### Inputs / Fields
- **Style:** 40px, fundo surface, borda 1px line, 8px de canto, padding 12px (36px à esquerda com ícone ou "R$"); rótulo 14px/500 acima, com 6px de vão.
- **Focus:** contorno de 2px primary sobreposto à borda (offset -1px); hover borda line-strong.
- **Error / Disabled:** borda expense e mensagem 12px expense abaixo, ligada por `aria-describedby`; desabilitado com fundo background e texto muted. Select segue a mesma pele com chevron muted à direita.

### Navigation
- **Sidebar:** fundo sidebar, texto ardósia-300, marca "CONTROLE DE GASTOS" em 14px/600 maiúsculas ao lado de um quadrado primary de 32px. Itens de 14px/500 com ícone de 20px, 10px × 12px de padding, 8px de canto; ativo em primary com texto branco, hover branco a 5%. "Sair" separado por divisor branco a 10%.
- **Cabeçalho:** título da página (title-lg), avatar circular com a inicial em primary sobre primary a 10%.
- **Celular:** a mesma sidebar em gaveta sobre véu sidebar a 60%, fecha com Esc, clique fora ou ao navegar.

### Modal
`<dialog>` nativo: o navegador cuida de foco, Esc e fundo inerte. A partir de `sm`, caixa centralizada de até 28rem/32rem com 16px de canto; abaixo, folha presa à base com cantos de cima de 16px, até 92% da altura, respeitando a área segura. Entra com sheet-in (220ms, subida de 16px); véu sidebar a 45% com fade-in (160ms). Rodapé com botões separado por borda line sobre background a 60%; no celular os botões empilham com a ação principal em cima.

### Money
Todo valor monetário passa por `<Money>`: BRL formatado, algarismos tabulares, sem quebra de linha. Com tipo, leva "+ " ou "− " (sinal de menos verdadeiro) e a cor `-strong`; o leitor de tela ouve "Receita de"/"Despesa de". Zero é neutro.

### Category Identity
- **Bolinha** (10px, círculo na cor da categoria): ao lado do nome em tabelas e listas da rosca.
- **Ladrilho** (40px, ou 36px em listas densas; 12px de canto): fundo a cor da categoria a 14% sobre branco, inicial em 600 na cor da categoria a 62% sobre marinho (`color-mix` em oklab), o que mantém contraste em amarelos e verdes claros.
- **Sem categoria:** bolinha ou ladrilho com borda tracejada line-strong e texto muted em itálico.

### Gráficos (Recharts)
Grade só horizontal em line, eixos sem traço com rótulos muted de 12px e valores compactos, sem animação de entrada. Tooltip em cartão surface, 12px de canto, sombra float: texto sempre nas cores de texto, a cor da série só na amostra de 10px ao lado. Todo gráfico tem uma tabela equivalente só para leitor de tela. Na rosca, passar o mouse numa fatia ou linha da lista esmaece as demais a 35%.

### Seletor de 6 meses (assinatura)
O gráfico de barras receitas x despesas também é o seletor de mês do Dashboard. As barras do mês selecionado ficam em opacidade plena e as demais a 35%; clicar numa barra ou no chip de mês sob ela navega até aquele mês (o mês vai para a URL). Os chips ficam alinhados à faixa de cada mês e garantem o mesmo gesto pelo teclado, com `aria-current="date"` no selecionado.

### Tabela comparativa com barras (Relatórios)
A tabela mês a mês é o próprio gráfico: dentro das células de receitas e despesas, abaixo do valor, uma barra de 6px (trilho slate-100, preenchimento chart-income / chart-expense) na mesma escala do período inteiro, crescendo da esquerda. O mês escolhido é a linha com fundo primary-soft e nome em primary (`aria-current="date"`); meses sem lançamentos ficam em muted, sem barras, sem variação ("—") e sem link. A variação das despesas segue a Sign-Not-Just-Color Rule (seta + sinal; subir é expense-strong, cair é income-strong). Rodapé em `line-strong`: "Total do período" ou, no modo mensal, "Média de 6 meses". Abaixo de `lg` a tabela vira um cartão por mês com o mesmo par de barras.

### PDF exportado
O PDF repete a tela (totais + comparação mensal) em A4 com Helvetica: faixa de cabeçalho sidebar com a marca em caixa alta e o título "Relatório · período", linha muted com nome e data de geração, tabela de totais e a tabela comparativa com cabeçalho sidebar, linhas alternadas background, barras finas sob as células de valor, mês escolhido em negrito sobre primary-soft e numeração de página. Fontes padrão do PDF não têm "−", então o sinal vira hífen e "sem comparação" vira travessão ("—").

### Tabela de orçamento e selo de situação
Cinco colunas rotuladas: Categoria, Limite, Gasto (valor + barra de 6px), Restante e Situação. Restante em income-strong quando sobra, neutro em zero e "− R$ X" em expense-strong quando estoura; o rótulo é sempre "Restante", sem trocar para "Excedeu" (evita negativa dupla). O selo diz a situação em palavras, com ícone: "Dentro do limite" (income-soft/strong), "Atenção" a partir de 80% do limite, inclusive exatamente no limite (warning-soft/strong), "Estourou R$ X" acima do limite (expense-soft/strong). A barra usa azul / warning / chart-expense. Estourados primeiro. Abaixo de `lg`, um cartão por orçamento com os mesmos rótulos. O aviso do Dashboard usa a mesma regra e a mesma ordem.

### Cartão de meta com anel
Cartão flat com nome, prazo ("Prazo: jun/2027" ou "Sem prazo"), "R$ guardado de R$ desejado", uma frase de ritmo ("Guarde R$ X/mês até …", "Faltam R$ X", "Prazo vencido" em expense-strong, "Meta atingida" em income-strong) e um anel de 88px (traço de 8px, primary; income-strong quando concluída) com o percentual real no centro, o arco limitado a 100%. Ações: Aporte (primária, some quando concluída), Retirar (secundária) e Histórico (ghost, abre modal). Abas "Em andamento / Concluídas" mostram uma seção de cada vez.

### Avisos (toast)
Cartão surface de até 24rem, 12px de canto, sombra float, ícone de 20px na cor do tipo (income, expense ou primary) e botão de fechar. No topo no celular, no canto inferior direito a partir de `sm`; entram com toast-in (220ms) e saem após 4,5s.

## Do's and Don'ts

### Do:
- **Do** passe todo valor de dinheiro por `<Money>`, com sinal +/− e algarismos tabulares.
- **Do** use income-strong (#15803d) e expense-strong (#b91c1c) para valores em texto, e chart-income/chart-expense para séries de gráfico.
- **Do** mostre a categoria pela cor dela: bolinha de 10px, ladrilho tingido com `color-mix` ou fatia da rosca.
- **Do** dê a todo gráfico uma tabela `sr-only` equivalente e um tooltip em que a cor fica só na amostra.
- **Do** esconda ações de linha atrás de hover apenas com `pointer-fine`, e mantenha-as visíveis em toque.
- **Do** mantenha o movimento entre 150ms e 220ms, atrelado a mudança de estado, e deixe `prefers-reduced-motion` anulá-lo.
- **Do** use 8px de canto em controles e 16px em cartões, borda line e sombra card.
- **Do** troque de estrutura nas quebras certas: sidebar em `md`, tabela de lançamentos em `lg`, modal centralizado em `sm`.

### Don't:
- **Don't** diferencie receita e despesa só pela cor.
- **Don't** pinte zero de verde ou vermelho, nem lhe dê sinal.
- **Don't** use o par income (#16a34a) / expense (#dc2626) como séries vizinhas de gráfico (ΔE 5,0 em deuteranopia).
- **Don't** use o azul primário em texto corrido, títulos ou valores monetários; fora da marca e do saldo nos gráficos, ele é só ação, seleção e foco.
- **Don't** use a sombra float em cartões em repouso, nem eleve cartões no hover.
- **Don't** introduza uma segunda família tipográfica.
- **Don't** pinte o texto de tooltips ou legendas com a cor da série.
