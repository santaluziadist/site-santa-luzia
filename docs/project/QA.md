# QA — baseline de retomada, 15/12/2026
Candidato 087f146f2ed9eb6b8118c128e1682b3c503fdb26, branch plan, preview https://site-santa-luzia-9h5ydwjij-sl-574b.vercel.app .
Evidência: https://github.com/santaluziadist/site-santa-luzia/actions/runs/49308917907 ; job 151720848345, concluído com sucesso em 14/12/2026. Capturas JPEG recuperadas dos logs, não uma nova sessão de navegação. Revisão visual manual das capturas 1366×607 e 390×844, com pausa acionada pelo teste. Não é auditoria independente.

| Verificação | Resultado |
|---|---|
| Build FFmpeg: 240 quadros 720×1280, 40 atlas | passou |
| Playwright Chromium: 1440, 1366, 1024, 768, 390 | passou nos asserts existentes |
| Estado de quatro produtos, navegação por indicadores, pausa, ida/volta scroll, menu mobile, ausência de erros JS e overflow | passou nos asserts existentes |
| Reduced motion: camada journey oculta | passou no assert existente |
| Revisão visual 1366×607 e 390×844 | realizada; problemas abaixo |
| 320, página inteira, contraste/zoom/foco completo, CTA externo, axe, Lighthouse, métricas de campo, gestos reais | não testado nesta rodada |
| Aceite visual humano | pendente |

## Crítica visual antes de nova implementação
Pontos fortes: oferta compreensível; identidade reconhecível; motor de jornada permanece; interface mais leve sem três cards.
| ID | Gravidade | Local / evidência | Impacto / hipótese de correção |
|---|---|---|---|
| H01 | alta | desktop 1366: produto ainda tem um retângulo branco visível, mesmo após remover cards CSS | contradiz a proposta de vitrine sem caixa; investigar alfa/fundo do ativo e composição antes de adicionar efeitos |
| H02 | média | desktop 1366: embalagem encontra/ultrapassa a linha que separa a imagem dos dados | acabamento inconsistente; revisar dimensões, enquadramento e área reservada |
| H03 | alta | mobile 390: grande intervalo vertical antes do título; animação pequena no topo; CTA perto do final da dobra | comunicação demora a aparecer; reorganizar hierarquia e proporções no protótipo, preservando animação |
| H04 | alta | desktop: layout ainda repete texto à esquerda, jornada central, vitrine à direita | mudança de acabamento não resolve integralmente o pedido de nova direção; explorar conceitos que eliminem competição visual |
| H05 | a verificar | código: CTA catálogo aponta para https://www.santaluziadist.com.br/ | confirmar se o destino é efetivamente catálogo, sem presumir falha |
| H06 | a verificar | testes atuais não demonstram foco completo, 320px, contraste, desempenho real nem ausência de falhas de rede | completar matriz de evidência antes do aceite |
Sem nota ponderada final: evidências críticas ainda incompletas. Nenhuma correção visual executada neste checkpoint; não afirmar que problemas foram resolvidos.

## F09 — Refinamento do piloto D
Baseline f9ea802f95e6a733aaea5256ac3b7b2493a15971; execução Chromium 49539994192: seis larguras 1440,1366,1024,768,390,320 e reduced motion passaram. Capturas 1366×607 e 390×844 revisadas, além da captura do usuário 1366×768.
| ID | Gravidade | Evidência/impacto | Correção implementada | Reteste |
|---|---|---|---|---|
| D01 | Alta | Assunto inicial pequeno e alto em desktop e mobile | Escala óptica 1,65/1,72 da região, centro no assunto a 32% da fonte, limite de corredor e suavização até quadro 30 | CI pendente |
| D02 | Alta | Luz quase imperceptível | Duas luzes azuladas com maior amplitude e contraste, indicador de scroll animado, pausa e reduced motion | CI pendente |
| D03 | Média | Tipografia apertada, grandes vazios | Tracking menos negativo, ajuste diagonal, copy mais larga, CTAs e faixa inferior refinados | CI pendente |
| D04 | Média | Seleção de nav sem continuidade | Sublinhado móvel por transform e feedback de hover | CI pendente |
| D05 | Alta | Mobile com espaço morto e assunto pequeno | Título agrupado, cena ampliada, distribuição vertical centralizada | CI pendente |
Preservados mídia, 240 frames, 720×1280, sequência, mapeamento linear, markup/JS das demais seções. Adicionados asserts de centro óptico, escala e movimento ambiente efetivo com pausa; inspeção visual após renderização ainda necessária. Lighthouse/axe não executados.

## F09 — rodada 2, critérios perceptíveis
Baseline 83f5354932deb2c8b1d0edbf72b148f62ea67a1a: CI 49551796537 concluiu com sucesso, mas usuário identificou movimento quase imperceptível, entrada sem impacto, tipografia deficiente e mídia pouco nítida. Testes anteriores de estilo computado não comprovavam percepção visual. Causa concreta: Hero declarava Inter sem carregar a fonte (fallback Arial), animação de entrada iniciava antes da primeira cena/fontes; luzes com baixa amplitude; fonte de vídeo 720p e recompressão.
| ID | Correção | Evidência exigida |
|---|---|---|
| D06 | Entrada em sequência após primeira pintura/fontes ou fallback de 950 ms | animationstart real, fim da animação, conteúdo visível, reduced motion |
| D07 | Três planos de luz com deslocamento e variação de opacidade perceptíveis | comparar pixels de duas capturas a 2,2 s, fora do centro; pausa em todas as camadas |
| D08 | Inter variável local, pesos/escala legíveis e consistentes | fonte efetivamente carregada, tamanho e renderização em 7 viewports |
| D09 | Extração nativa com compressão de maior qualidade, realce leve e canvas com maior teto de DPR | 240 quadros, payload registrado, scroll reversível; qualidade da fonte continua limitante |
A nova métrica de pixels é um sinal objetivo de movimento, não certificação de estética ou fluidez. A fonte original precisa de nova renderização 1080p ou superior para ganhar detalhes reais. Sem introduzir efeitos autônomos no vídeo nem alterar seu conteúdo ou cronologia. Retestes pendentes.

## Header Glass — F09
Wireframe header-glass-prototipo.html aprovado. Implementação do menu flutuante central com logo/contato independentes, vidro CSS, marcador translúcido deslizante, compactação após 48px, menu mobile até 1000px e pausa/reflexo reduzido. Mantidos conteúdo e motor da jornada byte a byte. CI anterior 49553259260 passou nos sete viewports e diferença de pixels (33,5% acima do limiar, média 4,32), mas falhou em reduced motion por especificidade do seletor das luzes; corrigido nesta rodada. Testes novos verificam sobreposição do header, menu, foco, compactação/retorno e preferência de movimento. Validação final pendente.

## F09 — ações e faixa de transição
Header Glass c525ce089e1b570c5f9fb41a6cfcca009a278ff4: CI 49556291115 concluído com sucesso. Usuário solicitou refinar CTAs, retirar setas decorativas e organizar a faixa inferior. Aplicados botões azul e vidro secundário com mesma tipografia/altura, sem ícones, hierarquia de atuação/linhas e indicador de rolagem animado sem seta. Preservados destinos, pausa acessível, header, motor de jornada e demais seções. Faixa mobile em duas linhas, com jornada visível. Adicionados testes de alvos 44px, textos e destinos. Reteste e inspeção da nova versão pendentes.

## F09 — cenário fluido ambiente
Baseline 014a609c5af0ee0dc3bd0ed603fb7e04de9f2128; CI 49557311583 sucesso. Usuário aprovou a composição e pediu movimento contínuo no fundo. Adicionados dois planos SVG de fitas translúcidas e três pequenas formas de gota nas laterais, animados via transform/opacity, com máscara central, redução mobile, pausa existente e reduced motion. Sem novas bibliotecas ou mídias remotas; timeline e conteúdo intactos. Testes incluem mudança de transform, pausa, vídeo imóvel quando não há rolagem, contraste temporal de pixels e regressão existente. Medição real de performance e revisão visual final pendentes.

## F10 — acabamento e auditoria focal do Hero
Baseline b0642ae327f5c732e44114cac95aa2e72ccdc77e; CI 49558118355 aprovado (sete viewports e reduced motion); capturas reais 1366×768, 390×844, 320×844 revisadas. Movimento temporal: 31,0% de amostras laterais com diferença >=5 em 2,2s; média 4,05. Design desktop aprovado pelo usuário; refinamentos autônomos autorizados. Achados: CTAs quebram em 320px, link de salto após navegação e alvo display:contents, contraste dos pequenos textos pode melhorar, download de todos os atlas em conexão lenta. Corrigidos: grade compacta de ações em 320, skip link antes do header e destino focável, foco do menu mobile ao navegar, controles de pausa sem função ocultados em reduced motion, contraste refinado, carregamento antecipado em idle e sem download global em redes lentas/economia de dados. Acrescentada auditoria axe-core focal em 1366 e 390, testes de teclado/reflow. Não alterados mídia, duração, timeline, layout desktop ou outras seções. Auditoria automatizada não equivale a conformidade WCAG; Lighthouse e aparelhos físicos ainda não testados. Resolução original de 720p continua limite externo. CI novo pendente.

## F09 — suavização do cenário ambiente
Baseline 98a06da63bc51e0c9daa3120cd065924e2921e65: CI 49559449795 sucesso nos sete viewports e reduced motion. Axe focal: zero violações automáticas em 1366 e 390; contraste requer revisão manual em 23 e 17 nós respectivamente. Usuário identificou faixas laterais demasiado marcadas na captura 1366×768. Reduzidas largura, opacidade (máximo .38), amplitude e rotação; máscara lateral mais gradual e leve difusão de contorno. Ciclos contínuos fechados de 19/23s; gotas menores e mais lentas. Mantida iluminação existente para não perder movimento perceptível. Acrescentados asserts de opacidade máxima, duração e igualdade de estados inicial/final do loop. Nenhuma mudança de conteúdo, layout, motor de jornada ou outros componentes. Nova validação visual/CI pendente.

## F09 — acabamento do controle ambiente
Baseline 5ce32d83f989c7484794a2940dd5fca131f02bd9: CI 49560638091 passou em sete viewports, reduced motion, loop, pausa e scroll; axe sem violações automáticas e revisão manual de contraste pendente. Usuário solicitou alteração do ícone play/pausa ao lado da jornada. Substituído por ação textual discreta Pausar fundo/Retomar fundo, preservando alvo de toque, teclado, reduced motion e toda a composição. Desktop mantém convite de rolagem centralizado. Asserts adicionais de rótulo, ausência de ícone e não sobreposição. Reteste pendente.

## Remoção do controle ambiente
Por solicitação explícita do usuário, removido integralmente o controle de pausa/retomada ao lado do convite de rolagem, sem substituto visual ou controle oculto. Preservados movimento, composição, pausa automática fora do viewport/aba e prefers-reduced-motion. Testes adaptados para ausência do botão e pausa automática. A remoção do controle manual de animação contínua é uma limitação de acessibilidade (WCAG 2.2.2); não declarar conformidade plena. Reteste pendente.

## 17/12/2026 — teste local do piloto em etapas
Consulta documental: studio-orchestrator, studio-motion, studio-responsive, studio-architecture, studio-browser-testing, studio-accessibility e web-implementation na revisão 1eb1ad0ecffe5878cb290745c0580740835953b9. FFmpeg local gerou 40 atlas 3x2 do MP4 real. Chromium/Playwright local com os mesmos atlas incorporados via data URI (rede local bloqueada): seis pausas, retorno ao quadro 173, palco fixo e ausência de exceções JS em 1440x900; movimento reduzido, teclado e ausência de overflow em 1366x607, 390x844 e 320x844 passaram. Carregamento de atlas por HTTP, CI, desempenho de campo, toque físico e preview remoto pendentes de verificação. Sem nota de qualidade ou aprovação de produção.

## F09 — acabamento institucional (17/12/2026)
Consultados documenta-o README e empresa/00,01,03,04,05 na revisão e1a693aaacb83cebe24f6685d72259660ced20fc; Design Intelligence README, COMPOSITION, TYPE-AND-COLOR, MOTION, DESIGN-CRITIQUE e BROWSER-EVIDENCE na revisão 1eb1ad0ecffe5878cb290745c0580740835953b9, além das skills da retomada anterior. Verificações estáticas: seis painéis e quadros originais preservados, removida linguagem de demonstração da interface e seção extra, link de salto final aponta para último estado. Teste Chromium acrescentado para homepage cinematográfica; regressão anterior mantida sobre a rota preservada, se presente. Build, execução CI e inspeção de screenshots pendentes nesta gravação; mídia permanece 640x360. Não atribuir aprovação visual.

## F09 — background integral e atendimento (17/12/2026)
Skills studio-components, studio-accessibility, studio-motion, studio-responsive e studio-css consultadas na revisão 1eb1ad0ecffe5878cb290745c0580740835953b9; contato e categorias confirmados em documenta-o. Testes acrescentados para dimensão do fundo, cover, abertura do diálogo, assunto, URL WhatsApp sem disparar mensagem, Escape e manutenção do frame. Execução CI e inspeção visual pendentes no momento do commit. Cover recorta mídia 16:9 em telas estreitas; avaliar enquadramento real e nitidez da fonte de 360p, sem alegar qualidade final de mídia.

## F09 — correção de escala (17/12/2026)
CI anterior 50067552785 concluído com sucesso. Captura do usuário evidenciou zoom excessivo dos produtos em cover. Corrigida composição sem aumentar a mídia; amostragem de 24x14 pixels e seleção de tons neutros claros nas extremidades, fallback branco. Teste atualizado para verificar dimensão do palco, proporção 16:9, limite original de escala e cor de fundo. Nova renderização e CI pendentes no commit; verificar uniformidade da emenda e recorte real em cada pausa.

## F09 — emenda branca da animação
Captura 1366×768 fornecida pelo usuário: fundo do quadro cinza-claro visível frente ao entorno. Normalização da matriz de pixels 640×360, preservação de cores saturadas, retirada da máscara e fundo #fff. Testes ajustados para branco do palco, máscara ausente, proporção original e pixels neutros normalizados. A correção pode clarear áreas neutras do produto; nitidez, custo de renderização e recortes intrínsecos da mídia permanecem limitações a avaliar visualmente. CI e inspeção de preview pendentes neste registro.

## F07 — fidelidade ao wireframe aprovado
Referência estática 1648×928 aprovada pelo usuário; implementação exclusivamente dos elementos de interface. Mídia atual 640×360 e processamento/escala preservados por solicitação de adiar alteração do vídeo. Critérios acrescidos em Chromium: bounds de componentes, não sobreposição copy/faixa, avanço pelo botão, 1648×928/1440×900/1366×607/390×844/320×650, regressão das seis pausas/chat. Skills web-implementation, studio-css/components/motion/responsive/browser-testing/design-system consultadas no mestre v0.13; build, CI e comparação visual pendentes neste registro. Não afirmar equivalência pixel a pixel.

## F09 — mar de líquido e fidelidade
Skills studio-imagery/layout/css/motion/visual-regression e DESIGN-GATE relidos no kit mestre v0.13. A captura de 1366×768 mostra ausência da onda, produto baixo e tagline com dupla inclinação. Corrigidos via SVG original, pausa em 20 e translação, refinamentos de UI. Teste adaptado para primeira pausa, decode SVG, dimensão/visibilidade e ausência nos outros cinco estados. Não foi possível acessar a mídia remotamente para inspecionar previamente o quadro 20 (DNS do runtime indisponível); posição real e semelhança do SVG com o render fotográfico precisam de inspeção visual. CI e deploy ainda não verificados nesta gravação.
