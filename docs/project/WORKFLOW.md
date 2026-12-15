# Santa Luzia Studio — fluxo de skills v1.0
Método local derivado de 7PS 0.12.0 (1eb1ad0ecffe5878cb290745c0580740835953b9); não modifica o kit mestre nem instala skills. Qualidade, não quantidade de ferramentas.

## Roteamento
Classifique antes de começar: redesign de seção (fluxo completo proporcional), ajuste pontual (retomada → alteração → QA), auditoria (retomada → evidências → crítica; sem escrita visual não solicitada), release (somente versão aprovada). Se houver autorização de redesign, não confunda com refinamento incremental. Leia o estado e os SKILL.md completos da etapa, não todas as 39 skills indiscriminadamente.

| Etapa local | Fases 7PS | Skills de núcleo e especialização | Entrega |
|---|---|---|---|
| 1. Retomar e diagnosticar | F00–F01 | studio-orchestrator, web-discovery, studio-brand | contexto, escopo, baseline e aceitação |
| 2. Pesquisar e definir mensagem | F02–F03 | web-art-direction, studio-visual-research, studio-information-architecture, studio-copywriting, studio-conversion | 3–5 referências (uma fora do segmento), público, promessa e CTA verificáveis |
| 3. Criar e selecionar conceito | F04 | studio-creative-concept, studio-hero, studio-layout, studio-typography, studio-color, studio-imagery, studio-motion | 3 esboços exploratórios e 2 rotas estruturalmente distintas, recomendação, G2 |
| 4. Demonstrar | F05–F06 | studio-design-system, studio-responsive, studio-accessibility, studio-architecture; studio-figma se necessário | protótipo desktop/mobile, tokens, critérios e plano; G3 |
| 5. Construir piloto | F07–F08 | web-implementation, studio-css, studio-components, studio-motion, studio-responsive | código enxuto, preview e testes; primeiro Hero somente |
| 6. Criticar e corrigir | F09 | web-review, studio-design-critique, studio-visual-regression, studio-browser-testing | crítica de renderização, defeitos priorizados, correção e reteste |
| 7. Auditar e aceitar | F10 | studio-accessibility, studio-performance, studio-browser-testing, studio-seo quando aplicável | QA documentado e G4 quando candidato a produção |
| 8. Publicar e aprender | F11–F12 | studio-deployment, studio-learning | release autorizado, smoke test, rollback e checkpoint |

## Referências externas por propósito
- Conceito: Anthropic Frontend Design (consulta experimental), capítulos relevantes de Design Intelligence. Taste, Awesome DESIGN.md e Awesome Claude Design somente como repertório após verificar registro, revisão e aplicabilidade. Não copiar layouts. 
- UX e tokens: UI/UX Pro Max, via adaptador lexical validado do kit; motor Python não homologado. Não atribuir resultado a BM25 sem execução real.
- Movimento: Emil Kowalski, Design Motion Principles como referências previamente consultadas; recarregar material pertinente e registrar revisão antes da aplicação. Vídeo central é exceção deliberada ao princípio de movimento reduzido de elementos decorativos; fornecer fallback acessível sem modificar mídia aprovada.
- Engenharia: Superpowers e Matt Pocock para planejamento, testes e verificação; regras oficiais Vercel apenas se stack/ação corresponder. Não simular agentes independentes. 
- Crítica: Impeccable documental + protocolo próprio 7PS; detector não instalado. Playwright real via GitHub Actions; Agent Browser apenas se disponível e realmente executado. Figma opcional, carregar skill oficial antes de usar. axe/Lighthouse somente quando disponíveis e com resultados registrados.
- Ordem de prioridade: segurança/autorização → requisito confirmado → metodologia → skill própria → referência externa. Se houver conflito, registrar decisão; nenhuma fonte externa autoriza instalação/execução automaticamente.

## Critérios concretos para o Hero
- Em poucos segundos, entender o que vendemos, para quem, e como falar com a equipe.
- A animação central é o momento memorável. Nenhum efeito adicional sem função de leitura, feedback ou narrativa. A estética deve sobreviver à remoção de decoração.
- Teste de troca de marca: se o layout servir sem alterações a qualquer empresa, rever o conceito. Diferenciar por oferta, material, linguagem, composição e contexto de nutrição, não por gradientes genéricos.
- Apresentar 2 caminhos diferentes antes do build completo. Delegação anterior permite recomendar/selecionar direção para protótipo (G2), mas não equivale a aprovação visual (G3). Agrupar aprovações, não pedir confirmação de cada botão.
- Desktop 1440×900 e 1366×607; tablet 1024/768; mobile 390 e 320. Verificar leitura, CTA, imagens, foco, contraste, controle de movimento, rolagem sem saltos, nenhuma sobreposição/overflow indevido. Em mobile não forçar altura de uma tela se isso cortar conteúdo; priorizar a oferta e a ação.
- Build npm run build, testes Playwright existentes e ampliação conforme mudanças. Testar CTA/links sem enviar mensagens, teclado, menu, reduced motion, scroll reverso, erros, carregamento e performance. Capturar fold e página completa, estados pertinentes; screenshots versionadas por commit via CI/artefatos quando possível. Não chamar build aprovado de design aprovado.
- Rubrica 7PS: identidade 20, composição/tipo 20, conteúdo/conversão 15, responsividade 15, acessibilidade 10, performance 10, engenharia 10. Piso 85/100, cada dimensão >=3/5, sem bloqueador e evidências críticas. Meta Santa Luzia: excelência (100 como aspiração, não promessa); reavaliar com evidência, sem inflar notas. Dimensão não testada = pendente. O usuário aprova direção e release; nenhuma nota substitui isso.
- Crítica direta e argumentada: o agente deve apontar decisões ruins, inclusive as próprias, e explicar alternativa. Não usar adjetivos de qualidade sem evidência.
## Cadência e governança
Trabalhar seção por seção. GitHub centraliza decisões; documentar no repo do produto, não no fork mestre. Registrar fase, gate, commit, ferramentas efetivamente usadas, falhas e próxima ação. Corrigir causas em ciclos curtos; se houver falha estrutural recorrente, reabrir conceito em vez de empilhar CSS. Não seguir para A empresa até G3 do Hero e verificação do piloto. Não publicar main sem G4 explícito da versão. Propostas novas não revogam decisões aprovadas silenciosamente.

## Gate de evidência de movimento e tipografia (aprendizado do Hero D)
Antes de declarar uma seção refinada, validar a fonte carregada e o resultado renderizado (não só font-family); registrar entrada e estado final; comparar capturas em dois tempos sem rolagem para efeitos ambientais; verificar reduced motion e pausa; comparar com a referência aprovada e captura real do usuário. Não trocar conceito para mascarar falhas de execução. Não declarar fidelidade ou fluidez sem observar evidência pertinente. Métricas de pixels não substituem julgamento visual; regressão funcional e crítica visual são verificações distintas.
