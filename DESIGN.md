# Santa Luzia — Design e qualidade (V2.0)
Escopo: site institucional. A versão em produção não deve ser alterada sem aprovação.
## Decisões do usuário
- Identidade azul e branca, tipografia, textos, fotografias e produtos originais; refinamento não significa redesign.
- Hero: texto maior à esquerda, vídeo central protagonista, carrossel menor à direita. Título inteiro em azul-marinho, sem destaque cromático em “cada momento”. Logo separada no canto superior esquerdo; menu central flutuante, arredondado e translúcido.
- Ondas e reflexos azuis são camadas independentes do vídeo, atrás do conteúdo. O fundo preenche a tela pela extensão das cores, sem esticar o objeto central.
- Uma animação contínua original de 10 s, 240 quadros, com progresso linear reversível pela rolagem, sem mapeamento forçado por seção. Não alterar o vídeo sem autorização.
- Ajustar uma seção de cada vez; aprovar Hero antes de seguir para Quem somos. Branch de prévia: plan.
## Critérios técnicos
- Preservar hierarquia, contraste, imagens reais, espaçamento e consistência de componentes.
- Priorizar transform/opacity em animações; estado e dados devem mudar juntos. Testar interrupções rápidas, retorno de aba e navegação fora da área visível.
- Oferecer controle de pausa, teclado, foco visível, navegação móvel e alternativas para movimento reduzido.
- Validar desktop e mobile (1440, 1024, 768, 390 px), sem transbordamento horizontal, console sem erros relevantes; conferir screenshots e scroll.
## Referências de trabalho (consultar conforme tarefa)
- https://github.com/emilkowalski/skills — engenharia de animações, performance e interrupções.
- https://github.com/pbakaus/impeccable — crítica, auditoria, refinamento, responsividade.
- https://github.com/Leonxlnx/taste-skill — direção de arte e consistência; a narrativa animada aprovada é exceção deliberada ao padrão da skill.
- https://github.com/nextlevelbuilder/ui-ux-pro-max-skill — UX, tokens, hierarquia, acessibilidade.
- https://github.com/kylezantos/design-motion-principles — movimento contextual e auditoria.
- https://github.com/VoltAgent/awesome-claude-design e https://github.com/VoltAgent/awesome-design-md — referências, não copiar identidades.
- Figma MCP para protótipos e componentes quando disponíveis; Playwright para testes reais; distinguir Playwright executável de MCP conectado.
- Não tratar leitura de documentação como instalação ou execução de auditoria. Registrar evidências e limitações em cada entrega.

## Refinamento do Hero
- Indicadores discretos abaixo do produto; setas laterais ocultas mesmo em foco; manter teclado e pausa acessível.
- Quadros na resolução nativa 720×1280, atlas de seis quadros e cache limitado.
- Movimento ambiente suave nas camadas decorativas, com pausa e movimento reduzido. Vídeo central exclusivamente controlado pela rolagem.

## Hero editorial — revisão autônoma
- Direção de arte: nutrição clínica, superfície azul-perolada, comunicação direta e produtos reais em vitrine leve. A linguagem Swiss é uma referência de organização, não uma substituição dos tokens de marca.
- Diferenciador: uma jornada nutricional contínua, com vídeo central sincronizado, preservada integralmente. Texto comercial à esquerda, vitrine em vidro discreto à direita.
- Indicador de navegação baseado na posição atual das seções, com transição por transform; sem setas visíveis no carrossel.
- Novas referências consultadas: RobMitt/grill-me-skill (resolver decisões pelo contexto), obra/superpowers (evidência antes de declarar conclusão), Ilm-Alan/frontend-design (direção visual e conteúdo real), ComposioHQ/awesome-claude-skills (webapp-testing), vercel-labs/agent-skills (Web Interface Guidelines), vercel-labs/agent-browser (inspeção de navegador), mattpocock/skills (implementação e revisão), vercel-labs/skills (descoberta e gestão de skills). Não instalar dependências sem necessidade; distinguir referências de ferramentas executadas.

## Hero — reconstrução integral autorizada
- Substitui as versões anteriores de composição: direção editorial clínica, um produto por vez sem card branco, tipografia nova, navegação translúcida com seleção suave, contornos laterais no lugar das ondas, CTA e informação regional.
- Preservados os arquivos de mídia, compositor, mapeamento linear, resolução e sincronização da jornada central; outras seções permanecem fora do escopo. Sem setas no carrossel; indicadores, pausa e teclado mantidos.
- Verificar 1366×607 (captura real do usuário), 1440, 1024, 768 e 390, produto carregado, retorno ao Hero, movimento reduzido, ausência de overflow e Hero inteiro na primeira tela de desktop.

## Conceito D — piloto autorizado
Composição do wireframe Cinematic Editorial: título único assimétrico, animação central, copy e ações inferiores à esquerda, navegação sem cápsula, sem carrossel na primeira dobra, faixa regional e marcas. Movimento ambiente com pausa; vídeo original e mapeamento linear preservados, geometria ajustada ao Hero. Ainda não é aceite funcional.

## Regra do Hero D (rodada 2)
Tipografia Inter variável local (OFL, versão 5.2.8), sem aceitar fallback silencioso em QA. UI desktop 14px, corpo 16,5px, CTA 14px; tamanhos compactos responsivos. Entrada coordenada após primeira pintura da jornada e fonte, fallback temporal para não esconder conteúdo. Iluminação com amplitude perceptível em dois pontos de tempo, com pausa, sem alterar frame do vídeo quando não há scroll. Não aceitar existência de CSS como evidência de movimento.

## Header aprovado — Frosted Glass
Logo e contato independentes, superfície central translúcida azul-perolada com bordas ópticas, marcador de vidro deslizante, contato azul-marinho sem seta. Ao rolar mais de 48px, compactar em superfície única. Mobile: menu de toque acessível. Reflexo CSS simulado (não refração física), respeitar pausa e reduced motion.

## Ações e transição do Hero D
Botões sem setas ornamentais, mesma altura, raio 15px, Inter local; ação primária azul, secundária vidro claro. Faixa inferior editorial em três grupos (Nossa atuação, Explore a jornada nutricional, Nossas linhas), sem caixas concorrentes. Indicador de rolagem animado em formato de mouse, controle de pausa mantido, agrupamento mobile em duas linhas.

## Cenário ambiente do Hero D
Formas translúcidas inspiradas na fluidez da nutrição, duas fitas ópticas periféricas e três gotas discretas. Corredor central protegido por máscara, movimento lento independente do scroll, via transform/opacity; sem partículas em excesso, sem sobrepor conteúdo, pausa/reduced motion obrigatórios. Mobile reduz densidade decorativa.

## Refinamento dos efeitos de fundo
As fitas do cenário são apenas sugestões ópticas periféricas; opacidade até .38, deriva de baixa amplitude, ciclos fechados 19–23s, bordas difusas e máscara que desaparece antes do corredor central. Gotas menores, sem protagonismo. Iluminação dinâmica mantida, pausa e reduced motion obrigatórios.

Controle de movimento ambiente: ação textual discreta Pausar fundo/Retomar fundo, sem ícone play/pausa, alvo mínimo 44px e sem interferir na centralização do convite de scroll.

Decisão mais recente: remover por completo o botão de pausa/retomada do Hero, sem substituição. Manter o convite central, pausa automática fora de vista e preferência de movimento reduzido. Esta decisão substitui a regra anterior de controle manual; limitação de acessibilidade registrada no QA.
