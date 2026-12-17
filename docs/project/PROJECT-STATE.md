# Estado do projeto — 15/12/2026
- Repo: santaluziadist/site-santa-luzia; branch plan.
- Baseline visual/técnico do candidato: 087f146f2ed9eb6b8118c128e1682b3c503fdb26. Este checkpoint é documental; consultar HEAD antes de retomar.
- Main observada: 01aef38474c8e6a8317ff1c9602d30774bb9180c; não alterar.
- Kit: 7PS 0.12.0, 1eb1ad0ecffe5878cb290745c0580740835953b9.
- Tipo: redesign integral do Hero preservando jornada nutricional. F04 conceito D escolhido; F05 protótipo estático aceito para desenvolvimento; F06 plano técnico registrado em PLAN.md. Próxima F07 piloto funcional na branch; não confundir aceite do wireframe com aceite do site.
- Release: em desenvolvimento; preview do baseline https://site-santa-luzia-9h5ydwjij-sl-574b.vercel.app .
## Gates
| Gate | Estado | Decisão |
|---|---|---|
| G1 | confirmado para escopo Hero | usuário autorizou mudar todo o Hero exceto animação, sem avançar outras seções |
| G2 | aprovado | usuário escolheu Conceito D — Cinematic Editorial |
| G3 | aprovado para piloto | wireframe D apresentado; usuário respondeu positivamente e confirmou interesse no movimento ambiente. Não é aprovação da implementação funcional |
| G4 | pendente | sem autorização de produção |
## Checkpoint
- docs/project/PROJECT-CONTEXT.md, WORKFLOW.md, QA.md e AGENTS.md registram método próprio, contexto e baseline. Documentos não devem ser expostos na saída pública.
- GitHub Actions run 49308917907, job 151720848345, sucesso para o candidato 087f146f2ed9eb6b8118c128e1682b3c503fdb26; screenshots 1366 e 390 inspecionadas nesta sessão; achados em QA.md.
- Revisão do design histórico não equivale a instalação do kit; scripts externos não executados.
- F06: PLAN.md registra escopo visual, arquitetura, movimento, critérios, riscos, teste e rollback. CI run 49534714076 passou para o checkpoint anterior.
## Próxima ação executável
F07: implementar apenas o Hero D em plan, comparar com o wireframe desktop/mobile e validar a animação real. Não publicar produção. Referências visuais externas previamente consultadas documentalmente; inspeção visual externa completa não realizada. Não repetir pesquisa de direção já escolhida sem necessidade.

## F07 — implementação piloto na plan
Destino alterado por pedido explícito do usuário. Base plan 01a65cc455d60054627b3fd5989f3ef11a198789; mídia e motor de jornada provenientes de c28f850fb2ab03b7d8392f26aeaf37af89c5f453. Conteúdo e JS das outras seções da plan preservados; estilos globais de jornada provisórios. Novo Hero D; QA em execução, G4 pendente. Main intacta.

## F09 — rodada 1 de refinamento do Hero D
Piloto f9ea802f95e6a733aaea5256ac3b7b2493a15971 publicado e CI 49539994192 aprovado. Usuário identificou escala/posição e fundo estático; crítica registrada em QA.md. Correções no Hero, teste de geometria/movimento e regressão. Próxima ação: validar build, comparar capturas, corrigir falhas, entregar preview. G4 continua pendente.

## F09 — rodada 2
Usuário confirmou composição e escala, mas rejeitou estática, tipografia e nitidez. Corrigidos carregamento tipográfico, coreografia de entrada e iluminação; testes agora exigem mudanças reais de pixels, carregamento de fonte e eventos de animação. Ajuste de qualidade é limitado pela fonte de 720p. QA desta revisão pendente, sem avanço de seção/produção.

## Header Glass
Protótipo frosted/liquid glass aprovado para implementação pelo usuário. Escopo exclusivo do header, exceto correção de acessibilidade reduced motion identificada no CI anterior. G4 pendente. Preview somente plan.

## F09 — acabamento CTAs e transição
Usuário aprovou direção do header e pediu ajustes pontuais de botões e faixa inferior. Implementação localizada na plan; header e jornada preservados. CI anterior passou, novo reteste pendente; G4 permanece pendente.

## F09 — cenário ambiente
Usuário aprovou a aparência após CTAs e faixa inferior, solicitando fundo mais vivo. Adicionados elementos fluidos laterais na plan; vídeo, header e demais composições intactos. CI anterior aprovado; nova validação pendente. G4 não autorizado.

## F10 — refinamento final autorizado
Hero D aprovado visualmente pelo usuário na revisão b0642ae327f5c732e44114cac95aa2e72ccdc77e; liberdade para corrigir defeitos sem solicitar aprovação a cada detalhe. Foco em 320px, acessibilidade e carregamento; axe e reteste do Hero acrescentados. Não avançar para outras seções nem promover main sem autorização. Mídia superior e auditoria de campo pendentes.

## F09 — ajuste final de movimento periférico
Usuário solicitou fundo mais discreto e fluido. Alteração exclusiva das regras CSS das fitas e gotas, preservando toda a composição. CI anterior 49559449795 aprovado, axe sem violações automáticas (contraste manual pendente); nova validação pendente. Main não autorizada.

## F07 — piloto de navegação cinematográfica por etapas (17/12/2026)
Usuário aprovou o comportamento do protótipo com seis pausas e solicitou maior fluidez e publicação de teste em plan. Rota isolada experiencia.html: intro automática, gesto único avança um intervalo, pausa e revela textos; reverso, toque e teclado. Quadros 24,65,97,136,173,239. Mídia temporária 640x360, 24 fps; conteúdo do piloto provisório. Ajuste de movimento: pré-decodificação de atlas adjacentes, interpolação temporal leve, desenho somente de quadro novo e transições de texto suavizadas. Index e seções atuais permanecem intactos; não publicar main. Próxima ação: homologar piloto e substituir a mídia quando corrigida.

## F09 — acabamento institucional da jornada (17/12/2026)
Usuário gostou do incremento do Hero e solicitou eliminar aparência de demonstração, desenvolver cada incremento com padrão final e consultar os dois repositórios de referência. Página inicial da plan já usa experiencia.html no build; removido encerramento de demonstração, preservadas seis pausas e mídia, conteúdo dos cinco painéis restantes alinhado ao posicionamento real e refinamento tipográfico/espacial sem novos adornos. Link de portfólio mantém acesso à página institucional anterior. G4 pendente. Próxima ação: inspeção visual desktop/mobile, adaptar individualmente seções conforme aprovação, mantendo main intacta.

## F09 — background integral e atendimento (17/12/2026)
Usuário autorizou ampliar animação a todo background e desenvolver chat moderno. Canvas ocupa viewport, cover sem deformação, proteção de legibilidade somente nas pausas, mesmas seis paradas e motor. Atendimento comercial em diálogo nativo com identidade original, assuntos e mensagem editável encaminhada ao WhatsApp oficial mediante ação do visitante; sem bot, backend ou respostas simuladas. Chat oculto durante intro/transições. Escopo plan, main não autorizada.

## F09 — correção de escala do vídeo (17/12/2026)
Usuário rejeitou ampliação dos produtos no background; solicitou ampliar somente o fundo do vídeo. Restauradas dimensões e proporção central anteriores ao cover; fundo do palco estendido por cores neutras amostradas das bordas de cada quadro e máscara suave original. Removida a camada de proteção que acompanhava o cover. Chat, textos, seis pausas e navegação preservados. Escopo exclusivo plan.

## F09 — emenda branca da animação
Captura do usuário mostra retângulo residual e desvanecimento das bordas. Palco branco uniforme e composição de cada quadro normalizando pixels claros de baixa saturação para branco; máscara de recorte/fade removida. Mantida geometria central e chat. A fonte contém enquadramento próprio: não reconstruir objetos fora do quadro sem nova mídia. Plan exclusivamente.

## F04 — planejamento Hero de excelência (17/12/2026)
Usuário solicitou planejar primeiro o Hero e corrigir a mídia no próximo incremento, sem ampliar produtos. Fonte metodológica passa a ser o mestre explícito 7psdigitaltech-eng/dev-website-informations- v0.13.0, revisão 8ac89947ec2f3c4a01ddf24ec340ad7dd29bb0a2; não modificar o mestre. Plano compacto em docs/project/HERO-EXCELLENCE-PLAN.md. G2/G3 da nova direção pendentes de mockups/aceite; baseline funcional preservada, main intacta. Nesta rodada somente documentação.

## F07 — implementação do wireframe aprovado (17/12/2026)
G2: usuário aprovou imagem Cinematic Editorial 1648×928, solicitou Hero idêntico e adiou alteração da mídia. Hero e aparência do header/chat apenas no estado 0, faixa inferior, CTA e avanço funcional adaptados ao wireframe. Motor e mídia inalterados. Demais painéis e diálogo de atendimento preservados. Sem indicador online sem fonte e sem chevron de submenu sem função. Testes e captura comparativa pendentes no commit. G3/aceite funcional e G4 pendentes, main intacta. Kit mestre v0.13 revisão 8ac89947ec2f3c4a01ddf24ec340ad7dd29bb0a2.

## F09 — fidelidade ao Hero aprovado, rodada 2
Baseline 44b3d47b90d1822bad420afbceaf7a845da3fe6a (CI 50072105161 sucesso); captura do usuário aprovou direção, pediu aproximação ao wireframe. Primeira pausa 20, demais 65/97/136/173/239 intactas. Foreground bege original sobre vídeo e sob UI, dissipação por frame ao sair, deslocamento óptico sem escala. Refinamentos de headline, tagline, vidro e navegação. MP4, chat interno e demais painéis preservados. Aguardam renderização, reteste e aceite. Kit mestre 8ac89947ec2f3c4a01ddf24ec340ad7dd29bb0a2. Main intacta.
