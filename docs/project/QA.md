# QA — baseline de retomada, 15/12/2026
Candidato 087f146f2ed9eb6b8118c128e1682b3c503fdb26, branch plan-scroll-video, preview https://site-santa-luzia-9h5ydwjij-sl-574b.vercel.app .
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
