/* ============================================================================
   MATÉRIA: Concurso ANPD 2026 (Cargo 3 - Especialista em Regulação)
   Para adicionar novos tópicos, basta inserir blocos { ... } em topics: [ ]
   ============================================================================ */
STUDY_DATA.push({
  id: "anpd-2026",
  name: "ANPD 2026",
  icon: "🛡️",
  accent: "#7B5EA7",
  accentBg: "#ECE3F5",
  topics: [
    {
      id: "anpd-metodologia-pesquisa",
      title: "Metodologia de Pesquisa e Produção de Conhecimento",
      mindmap: {
        rootTitle: "METODOLOGIA DE PESQUISA & EVIDÊNCIAS (ANPD)",
        rootSub: "Desenho de pesquisa, métodos jurídicos e empíricos, avaliação, foresight e Cebraspe",
        nodes: [
          {
            title: "1. Desenho de Pesquisa e Validade",
            tone: "tone-lilac",
            items: [
              "<strong>Problema e hipóteses:</strong> Pergunta clara e testável; hipóteses podem ser confirmadas ou refutadas (nunca impossíveis de falsificar).",
              "<strong>Variáveis:</strong> <span class='term-hl'>Variável independente</span> (fator explicativo) e <span class='term-hl'>variável dependente</span> (efeito medido).",
              "<strong>Validades:</strong> <span class='term-hl'>Validade interna</span> (efeito vem mesmo da variável estudada) e <span class='term-hl'>validade externa</span> (generalização a outros contextos/populações)."
            ]
          },
          {
            title: "2. Pesquisa Jurídica e Empírica",
            tone: "tone-indigo",
            fullWidth: true,
            table: [
              ["Modalidade", "Foco e Aplicação na ANPD"],
              ["Pesquisa Normativa", "Análise sistemática de leis, decretos, resoluções, portarias e princípios (ex.: LGPD e ECA Digital)."],
              ["Pesquisa Jurisprudencial", "Estudo de decisões reiteradas dos tribunais superiores (STF, STJ) e órgãos administrativos."],
              ["Pesquisa Doutrinária", "Revisão de livros, artigos e pareceres de especialistas em proteção de dados e regulação."],
              ["Direito Comparado", "Comparação de marcos regulatórios (ex.: LGPD, GDPR e Online Safety Act)."],
              ["Métodos Quantitativos", "Mensuração numérica, estatística e amostras representativas (surveys, bases de incidentes)."],
              ["Métodos Qualitativos", "Significados, contextos e processos (entrevistas, grupos focais, estudos de caso, análise documental)."],
              ["Métodos Mistos", "Combinam abordagens quantitativas e qualitativas para triangulação de evidências."]
            ]
          },
          {
            title: "3. Análise de Dados e Atenção Cebraspe",
            tone: "tone-amber",
            items: [
              "<strong>Correlação ≠ Causalidade:</strong> Duas variáveis podem andar juntas por coincidência ou <span class='term-hl'>variável de confusão</span>.",
              "<strong>Regressão e inferência:</strong> Regressão estima relação/predição; inferência generaliza amostras com margem de erro e nível de confiança.",
              "<strong>Limitações:</strong> Explicitar vieses de seleção, dados ausentes, limites amostrais e hipóteses alternativas."
            ]
          },
          {
            title: "4. Avaliação de Políticas Públicas",
            tone: "tone-emerald",
            fullWidth: true,
            table: [
              ["Tipo de Avaliação", "Foco e Pergunta-Chave"],
              ["Implementação", "Processos, execução e entregas (outputs): a política está sendo executada conforme o planejado?"],
              ["Resultados", "Mudanças diretas no público-alvo (outcomes): o objetivo imediato foi alcançado?"],
              ["Impacto", "Efeito causal isolado por grupo de controle ou contrafactual."],
              ["Efetividade Regulatória", "Se a resolução da ANPD corrigiu a falha de mercado ou protegeu o direito fundamental."]
            ]
          },
          {
            title: "5. Foresight, Visualização e Pirâmide Informacional",
            tone: "tone-pink",
            fullWidth: true,
            items: [
              "<strong>Strategic Foresight:</strong> Cenários plausíveis (otimista, tendencial e crítico/disruptivo) para IA generativa, deepfakes e neurodados.",
              "<strong>Visualização e riscos:</strong> Barras (categorias), linhas (evolução), dispersão (relação); evitar escalas truncadas e manter transparência sobre incertezas.",
              "<strong>Pirâmide informacional:</strong> <span class='term-hl'>Dados brutos</span> → <span class='term-hl'>Informação</span> → <span class='term-hl'>Conhecimento</span> → <span class='term-hl'>Evidência regulatória</span> (AIR/ARR e fiscalização responsiva).",
              "<strong>Princípios e gestão:</strong> Rastreabilidade, reprodutibilidade, interdisciplinaridade, curadoria de fontes e accountability (não substitui o juízo político-normativo)."
            ]
          },
          {
            title: "Esquema Visual: Pirâmide Informacional",
            tone: "tone-lilac",
            fullWidth: true,
            items: [
              "<div style='text-align:center; padding:6px 0;'><svg viewBox='0 0 680 165' style='width:100%; max-width:660px; height:auto; font-family:Nunito, sans-serif;'><rect x='4' y='4' width='672' height='157' rx='12' fill='#F8F6FC' stroke='#DCD2EB' stroke-width='1.5'/><polygon points='340,18 250,50 430,50' fill='#FCEBF3' stroke='#AD2163' stroke-width='1.4'/><text x='340' y='42' text-anchor='middle' font-size='9.5' font-weight='800' fill='#AD2163'>Evidência Regulatória</text><polygon points='244,56 436,56 476,84 204,84' fill='#E4D9F2' stroke='#7E5AA6' stroke-width='1.4'/><text x='340' y='74' text-anchor='middle' font-size='9.5' font-weight='800' fill='#5E4387'>Conhecimento</text><polygon points='198,90 482,90 524,118 156,118' fill='#C6EBD8' stroke='#059669' stroke-width='1.4'/><text x='340' y='108' text-anchor='middle' font-size='9.5' font-weight='800' fill='#047857'>Informação</text><polygon points='150,124 530,124 574,152 106,152' fill='#FAEECD' stroke='#D97706' stroke-width='1.4'/><text x='340' y='142' text-anchor='middle' font-size='9.5' font-weight='800' fill='#8A5A0A'>Dados Brutos</text></svg></div>"
            ]
          }
        ]
      },
      practice: [
        {
          question: "Como diferenciar avaliação de resultados e avaliação de impacto na ANPD?",
          answer: "Resultados medem mudanças diretas observadas no público-alvo; impacto isola o efeito causal da política via contrafactual ou grupo de controle.",
          steps: "1) Resultados (outcomes) verificam entregas imediatas. 2) Impacto comprova causalidade excluindo fatores externos."
        }
      ],
      flashcards: [
        {
          front: "Correlação alta prova causalidade no Cebraspe?",
          highlight: "ERRADO",
          explanation: "Pode haver coincidência ou variável de confusão."
        },
        {
          front: "O que é triangulação em métodos mistos?",
          highlight: "Combinar dados quantitativos e qualitativos",
          explanation: "Reduz limitações de cada abordagem isolada."
        }
      ],
      fillblanks: [
        {
          type: "Pirâmide Informacional",
          template: "Dados brutos → ___ → ___ → evidência regulatória.",
          answers: ["informação", "conhecimento"],
          distractors: ["sanção", "amostra", "hipótese"],
          explanation: "Contexto e método transformam registros em conhecimento verificável."
        }
      ],
      vestibular: [
        {
          statement: "1. A existência de forte correlação estatística positiva entre duas variáveis é suficiente para comprovar uma relação de causalidade direta entre elas.",
          options: ["CERTO", "ERRADO"],
          correctIndex: 1,
          explanation: "ERRADO. Correlação não implica causalidade; pode haver coincidência ou variável de confusão."
        },
        {
          statement: "2. A pesquisa de métodos mistos combina dados quantitativos e qualitativos, permitindo a triangulação de evidências para fortalecer a análise.",
          options: ["CERTO", "ERRADO"],
          correctIndex: 0,
          explanation: "CERTO. Os métodos mistos integram as forças das abordagens quantitativa e qualitativa."
        },
        {
          statement: "3. A avaliação de impacto de uma política pública busca isolar as mudanças que podem ser atribuídas causalmente à intervenção estatal.",
          options: ["CERTO", "ERRADO"],
          correctIndex: 0,
          explanation: "CERTO. Diferente do acompanhamento de resultados, a avaliação de impacto verifica o efeito causal."
        },
        {
          statement: "4. O direito comparado consiste exclusivamente na análise da jurisprudência dos tribunais superiores nacionais.",
          options: ["CERTO", "ERRADO"],
          correctIndex: 1,
          explanation: "ERRADO. O direito comparado analisa e compara marcos regulatórios de diferentes países ou jurisdições."
        },
        {
          statement: "5. Os estudos de futuro e a análise de cenários têm como objetivo prever com exatidão matemática um único resultado futuro para embasar a regulação.",
          options: ["CERTO", "ERRADO"],
          correctIndex: 1,
          explanation: "ERRADO. A prospecção estratégica trabalha com múltiplos cenários plausíveis e incertezas."
        },
        {
          statement: "6. A validade externa de uma pesquisa refere-se à possibilidade de generalização de seus resultados para outros contextos ou populações além da amostra estudada.",
          options: ["CERTO", "ERRADO"],
          correctIndex: 0,
          explanation: "CERTO. Conceito clássico de validade externa em metodologia científica."
        },
        {
          statement: "7. A reprodutibilidade na produção de conhecimento técnico-regulatório exige a documentação clara das fontes, premissas e métodos empregados, possibilitando a verificação independente dos achados.",
          options: ["CERTO", "ERRADO"],
          correctIndex: 0,
          explanation: "CERTO. Rastreabilidade e reprodutibilidade garantem rigor técnico e transparência."
        },
        {
          statement: "8. O uso de dados brutos sem contextualização ou análise metodológica já constitui, por si só, evidência regulatória suficiente para embasar sanções administrativas.",
          options: ["CERTO", "ERRADO"],
          correctIndex: 1,
          explanation: "ERRADO. Dados brutos precisam ser tratados, contextualizados e interpretados metodologicamente."
        }
      ]
    },
    {
      id: "anpd-regulacao-agencias",
      title: "Noções de Regulação e Agências Reguladoras",
      mindmap: {
        rootTitle: "REGULAÇÃO & AGÊNCIAS REGULADORAS (LEI 13.848/2019)",
        rootSub: "Falhas de mercado, governança regulatória, regulação responsiva, LINDB e Liberdade Econômica",
        nodes: [
          {
            title: "1. Regulação Econômica, Social e Falhas de Mercado",
            tone: "tone-lilac",
            fullWidth: true,
            table: [
              ["Conceito / Falha", "Definição e Exemplo Prático"],
              ["Externalidades", "Efeitos em terceiros fora do preço (ex.: poluição; vazamento massivo de dados)."],
              ["Bens Públicos", "Não rivais e não excludentes (ex.: iluminação pública, defesa nacional)."],
              ["Assimetria de Informação", "Seleção adversa (pré-contratual) e perigo moral / moral hazard (pós-contratual)."],
              ["Poder de Mercado", "Monopólios naturais ou oligopólios com preços acima do competitivo."],
              ["Falhas de Governo", "Ineficiência, excesso de burocracia ou captura regulatória."]
            ]
          },
          {
            title: "2. Lei nº 13.848/2019 (Natureza Especial e Instrumentos)",
            tone: "tone-indigo",
            fullWidth: true,
            items: [
              "<strong>Natureza especial:</strong> Sem tutela ou subordinação hierárquica; autonomia funcional, decisória, administrativa e financeira; mandatos fixos e não coincidentes.",
              "<strong>AIR:</strong> Avaliação prévia de atos normativos de interesse geral (conselho/diretoria pode divergir, mas deve justificar)."
            ],
            table: [
              ["Instrumento", "Regra Essencial"],
              ["Consulta Pública", "Obrigatória antes de minutas; mínimo de 45 dias (salvo urgência motivada)."],
              ["Audiência Pública", "Mecanismo facultativo para formação de juízo e decisão."],
              ["Agenda Regulatória", "Temas prioritários alinhados ao Plano Estratégico (4 anos)."],
              ["PGA", "Plano de Gestão Anual: metas anuais, indicadores e orçamento."],
              ["ARR", "Avaliação posterior dos efeitos e impactos da norma."],
              ["Ouvidoria", "Sem subordinação hierárquica à Diretoria Colegiada; relatório anual."]
            ]
          },
          {
            title: "3. Regulação Responsiva (Pirâmide)",
            tone: "tone-emerald",
            items: [
              "<strong>Base:</strong> Monitoramento, orientação, medidas educativas e conformidade voluntária.",
              "<strong>Meio:</strong> Planos de conformidade, TACs e determinações corretivas.",
              "<strong>Topo:</strong> Multas elevadas, bloqueio de dados ou suspensão (infrações graves, reincidência ou falta de cooperação)."
            ]
          },
          {
            title: "4. LINDB (Arts. 20–30) e Lei nº 13.874/2019",
            tone: "tone-amber",
            items: [
              "<strong>LINDB:</strong> Consequências práticas (art. 20), regime de transição (art. 23) e responsabilização pessoal só por <span class='term-hl'>dolo ou erro grosseiro</span> (art. 28).",
              "<strong>Liberdade Econômica:</strong> Livre iniciativa, intervenção subsidiária/excepcional e combate ao abuso regulatório."
            ]
          }
        ]
      },
      practice: [
        {
          question: "Qual é o prazo mínimo da consulta pública na Lei nº 13.848/2019 e qual a diferença entre AIR e ARR?",
          answer: "Mínimo de 45 dias (salvo urgência motivada); AIR é prévia à norma e ARR é posterior.",
          steps: "A AIR subsidia a edição do ato; a ARR verifica se os objetivos foram atingidos após a vigência."
        }
      ],
      flashcards: [
        {
          front: "Responsabilização pessoal do agente público na LINDB (art. 28)?",
          highlight: "Dolo ou erro grosseiro",
          explanation: "Não responde por culpa simples sem erro grosseiro."
        },
        {
          front: "Diferença entre seleção adversa e perigo moral?",
          highlight: "Pré-contratual vs. pós-contratual",
          explanation: "Ambas decorrem da assimetria de informação."
        }
      ],
      fillblanks: [
        {
          type: "Lei das Agências",
          template: "A consulta pública tem prazo mínimo de ___ dias, e a ___ avalia os efeitos após a norma.",
          answers: ["45", "ARR"],
          distractors: ["30", "AIR", "PGA"],
          explanation: "Art. 9º, § 2º (45 dias) e verificação posterior (ARR)."
        }
      ],
      vestibular: [
        {
          statement: "1. A natureza especial das agências reguladoras caracteriza-se pela ausência de tutela ou de subordinação hierárquica, bem como pela autonomia funcional, decisória, administrativa e financeira.",
          options: ["CERTO", "ERRADO"],
          correctIndex: 0,
          explanation: "CERTO. Literalidade do art. 3º da Lei nº 13.848/2019."
        },
        {
          statement: "2. Conforme a Lei nº 13.848/2019 a consulta pública para minutas de atos normativos de interesse geral terá duração mínima de 30 dias, não admitindo exceções por urgência.",
          options: ["CERTO", "ERRADO"],
          correctIndex: 1,
          explanation: "ERRADO. A duração mínima é de 45 dias, ressalvado caso excepcional de urgência e relevância motivado."
        },
        {
          statement: "3. A Avaliação de Resultado Regulatório (ARR) é o procedimento prévio destinado a avaliar os possíveis impactos de um ato normativo antes de sua edição.",
          options: ["CERTO", "ERRADO"],
          correctIndex: 1,
          explanation: "ERRADO. O procedimento prévio é a AIR; a ARR é posterior."
        },
        {
          statement: "4. A seleção adversa e o perigo moral são manifestações clássicas da falha de mercado conhecida como assimetria de informação.",
          options: ["CERTO", "ERRADO"],
          correctIndex: 0,
          explanation: "CERTO. Seleção adversa (pré-contratual) e perigo moral (pós-contratual)."
        },
        {
          statement: "5. De acordo com a LINDB, o agente público responderá pessoalmente por suas decisões ou opiniões técnicas em caso de culpa simples, ainda que sem erro grosseiro.",
          options: ["CERTO", "ERRADO"],
          correctIndex: 1,
          explanation: "ERRADO. Pelo art. 28 da LINDB, exige-se dolo ou erro grosseiro."
        },
        {
          statement: "6. Na regulação responsiva, a agência reguladora privilegia medidas educativas e preventivas na base da pirâmide regulatória, escalando para sanções mais severas diante da gravidade ou reincidência.",
          options: ["CERTO", "ERRADO"],
          correctIndex: 0,
          explanation: "CERTO. Conceito central da regulação responsiva aplicada pela ANPD."
        }
      ]
    },
    {
      id: "anpd-politicas-digitais",
      title: "Políticas Públicas Digitais",
      mindmap: {
        rootTitle: "POLÍTICAS PÚBLICAS DIGITAIS (LEI 14.129/2021)",
        rootSub: "Ciclo de políticas, Governo Digital, multissetorialidade, cidadania digital e regulação global",
        nodes: [
          {
            title: "1. Ciclo Clássico de Políticas Públicas",
            tone: "tone-lilac",
            items: [
              "<strong>5 fases:</strong> 1) Formação da Agenda; 2) Formulação de Alternativas; 3) Tomada de Decisão; 4) Implementação; 5) Avaliação (ex ante, monitoramento e ex post).",
              "<strong>Tipos:</strong> Distributivas, redistributivas, regulatórias e constitutivas."
            ]
          },
          {
            title: "2. Lei do Governo Digital (Lei nº 14.129/2021)",
            tone: "tone-emerald",
            fullWidth: true,
            table: [
              ["Eixo", "Regras Essenciais"],
              ["Prestação Digital", "Autosserviço, linguagem clara, CPF como identificador único e interoperabilidade."],
              ["Governo como Plataforma", "Dados públicos e interação entre agentes públicos e privados."],
              ["Laboratórios de Inovação", "Espaços colaborativos para soluções na gestão pública."],
              ["Governança e Controle", "Riscos, controle interno e auditoria (LGPD e LAI)."]
            ],
            items: [
              "<strong>Ponto de atenção:</strong> A transformação digital <span class='term-hl'>não elimina o atendimento presencial</span> ou alternativo para inclusão digital."
            ]
          },
          {
            title: "3. Governança Multissetorial e Cidadania Digital",
            tone: "tone-indigo",
            items: [
              "<strong>4 setores (CGI.br / multistakeholder):</strong> Governo, setor privado, comunidade científica/tecnológica e terceiro setor/sociedade civil.",
              "<strong>Cidadania digital:</strong> Conectividade significativa, acessibilidade, letramento e proteção de grupos vulneráveis."
            ]
          },
          {
            title: "4. Regulação Internacional e Avaliação",
            tone: "tone-amber",
            fullWidth: true,
            table: [
              ["País / Bloco", "Marcos Regulatórios"],
              ["União Europeia", "GDPR (dados), DSA (transparência e riscos sistêmicos) e AI Act (níveis de risco)."],
              ["Reino Unido", "Online Safety Act (dever de cuidado para crianças e adolescentes)."],
              ["Austrália", "eSafety (segurança online, proteção de menores e plataformas)."]
            ],
            items: [
              "<strong>Monitoramento × Avaliação:</strong> Monitoramento acompanha execução contínua; avaliação mede eficiência, eficácia e efetividade."
            ]
          }
        ]
      },
      practice: [
        {
          question: "A Lei nº 14.129/2021 permite extinguir o atendimento presencial para quem não tem acesso digital?",
          answer: "Não. Preserva atendimento presencial ou alternativo para inclusão e acessibilidade.",
          steps: "A digitalização não pode excluir cidadãos com dificuldade de acesso."
        }
      ],
      flashcards: [
        {
          front: "Níveis de risco do AI Act (UE)?",
          highlight: "Inaceitável, alto, limitado e mínimo",
          explanation: "Define obrigações proporcionais ao risco do sistema."
        },
        {
          front: "Qual é a primeira fase do ciclo de políticas públicas?",
          highlight: "Formação da agenda",
          explanation: "Ocorre antes da formulação, decisão, implementação e avaliação."
        }
      ],
      fillblanks: [
        {
          type: "Governança da Internet",
          template: "O modelo ___ reúne governo, setor privado, comunidade científica e ___.",
          answers: ["multissetorial", "sociedade civil"],
          distractors: ["exclusivo", "judiciário"],
          explanation: "Referência do CGI.br e da governança digital."
        }
      ],
      vestibular: [
        {
          statement: "1. A Lei do Governo Digital (Lei nº 14.129/2021) substitui integralmente o atendimento presencial pelo digital, desobrigando os órgãos públicos de oferecer canais alternativos.",
          options: ["CERTO", "ERRADO"],
          correctIndex: 1,
          explanation: "ERRADO. A lei preserva o direito ao atendimento presencial ou alternativo."
        },
        {
          statement: "2. No modelo multissetorial de governança da internet, as decisões são tomadas exclusivamente pelo Estado, sem participação do setor privado ou da sociedade civil.",
          options: ["CERTO", "ERRADO"],
          correctIndex: 1,
          explanation: "ERRADO. Envolve governo, setor privado, comunidade técnico-científica e sociedade civil."
        },
        {
          statement: "3. O Regulamento dos Serviços Digitais (DSA) da União Europeia estabelece obrigações de transparência e gestão de riscos sistêmicos para plataformas digitais.",
          options: ["CERTO", "ERRADO"],
          correctIndex: 0,
          explanation: "CERTO. Foco do DSA em responsabilidade, transparência e riscos sistêmicos."
        },
        {
          statement: "4. O Regulamento da Inteligência Artificial da União Europeia (AI Act) adota uma abordagem baseada em níveis de risco para definir as exigências aplicáveis aos sistemas de IA.",
          options: ["CERTO", "ERRADO"],
          correctIndex: 0,
          explanation: "CERTO. Classifica sistemas por grau de risco."
        },
        {
          statement: "5. Os laboratórios de inovação previstos na Lei do Governo Digital são espaços colaborativos voltados ao desenvolvimento de ideias, ferramentas e métodos inovadores para a gestão pública.",
          options: ["CERTO", "ERRADO"],
          correctIndex: 0,
          explanation: "CERTO. Conceito alinhado à Lei nº 14.129/2021."
        },
        {
          statement: "6. No ciclo de políticas públicas, a fase de formação da agenda ocorre após a avaliação dos impactos da política implementada.",
          options: ["CERTO", "ERRADO"],
          correctIndex: 1,
          explanation: "ERRADO. A formação da agenda abre o ciclo de políticas públicas."
        }
      ]
    },
    {
      id: "anpd-direito-administrativo",
      title: "Direito Administrativo (Atos, Poderes, 8.112 e 9.784)",
      mindmap: {
        rootTitle: "DIREITO ADMINISTRATIVO — ANPD 2026",
        rootSub: "CO-FI-FO-M-OB, P-A-T-I, extinção/convalidação, poderes, Lei 8.112/1990 e Lei 9.784/1999",
        nodes: [
          {
            title: "1. Atos Administrativos: Requisitos e Atributos",
            tone: "tone-lilac",
            fullWidth: true,
            items: [
              "<strong>Requisitos (CO-FI-FO-M-OB):</strong> Competência e finalidade (vinculados); forma (em regra escrita); motivo e objeto (vinculados ou discricionários). Teoria dos motivos determinantes vincula o ato ao motivo declarado.",
              "<strong>Atributos (P-A-T-I):</strong> Presunção de legitimidade/veracidade (juris tantum), autoexecutoriedade (nem todo ato, ex.: multa exige execução fiscal), tipicidade e imperatividade."
            ]
          },
          {
            title: "2. Extinção, Convalidação e Decadência",
            tone: "tone-indigo",
            fullWidth: true,
            table: [
              ["Forma", "Efeitos", "Regra Essencial"],
              ["Anulação", "Ex tunc", "Ilegalidade; pela Administração (autotutela) ou Judiciário."],
              ["Revogação", "Ex nunc", "Mérito (conveniência/oportunidade); exclusiva da Administração."],
              ["Cassação", "Ex nunc", "Descumprimento de condições legais pelo beneficiário."],
              ["Convalidação", "Ex tunc", "Vícios sanáveis (FO-CO), sem lesão ao interesse público/terceiros."]
            ],
            items: [
              "<strong>Decadência (art. 54, Lei 9.784/1999):</strong> 5 anos para anular atos favoráveis, salvo má-fé."
            ]
          },
          {
            title: "3. Poderes e Abuso de Poder",
            tone: "tone-amber",
            items: [
              "<strong>Poderes:</strong> Hierárquico, disciplinar, regulamentar/normativo e de polícia.",
              "<strong>Abuso de poder:</strong> <span class='term-hl'>Excesso de poder</span> (competência) e <span class='term-hl'>desvio de finalidade</span> (finalidade)."
            ]
          },
          {
            title: "4. Lei nº 8.112/1990 e Lei nº 9.784/1999",
            tone: "tone-emerald",
            fullWidth: true,
            items: [
              "<strong>Lei nº 8.112/1990:</strong> Posse em 30 dias; exercício em 15 dias da posse; estabilidade em 3 anos (EC 19/1998). Prescrição: advertência (180 dias), suspensão (2 anos), demissão/cassação/destituição (5 anos). Exoneração não é penalidade; reintegração é retorno do estável demitido ilegalmente.",
              "<strong>Lei nº 9.784/1999:</strong> Não se delega (CE-NO-RA): normativo, recursos e competência exclusiva. Avocação é excepcional e temporária. Impedimento (objetivo, art. 18) × suspeição (subjetivo, art. 20). Recurso: 10 dias para interpor, 30 dias para decidir (prorrogável), até 3 instâncias, sem efeito suspensivo em regra."
            ]
          }
        ]
      },
      practice: [
        {
          question: "Qual a diferença entre exoneração e demissão na Lei nº 8.112/1990?",
          answer: "Exoneração não é penalidade disciplinar; demissão é sanção por infração grave.",
          steps: "O servidor estável demitido ilegalmente retorna por reintegração com ressarcimento."
        }
      ],
      flashcards: [
        {
          front: "Mnemônico do que NÃO pode ser delegado na Lei 9.784/1999?",
          highlight: "CE-NO-RA",
          explanation: "Competência exclusiva, atos normativos e recursos administrativos."
        },
        {
          front: "Prazos de posse e exercício na Lei 8.112/1990?",
          highlight: "30 dias para posse; 15 dias para exercício",
          explanation: "Contados da publicação do provimento e da posse, respectivamente."
        }
      ],
      fillblanks: [
        {
          type: "Atos Administrativos",
          template: "A revogação produz efeitos ___, enquanto a anulação produz efeitos ___.",
          answers: ["ex nunc", "ex tunc"],
          distractors: ["erga omnes", "inter partes"],
          explanation: "Mérito não retroage; ilegalidade retroage."
        }
      ],
      vestibular: [
        {
          statement: "1. O Poder Judiciário pode revogar um ato administrativo discricionário válido praticado pelo Poder Executivo, caso entenda que o ato é inconveniente ao interesse público.",
          options: ["CERTO", "ERRADO"],
          correctIndex: 1,
          explanation: "ERRADO. A revogação por mérito é exclusiva da Administração."
        },
        {
          statement: "2. A convalidação de ato administrativo com vício sanável de competência não exclusiva produz efeitos retroativos (ex tunc).",
          options: ["CERTO", "ERRADO"],
          correctIndex: 0,
          explanation: "CERTO. Convalidação sana vícios de forma não essencial e competência não exclusiva com efeitos ex tunc."
        },
        {
          statement: "3. O desvio de finalidade ocorre quando o agente público pratica o ato fora dos limites de sua competência legal.",
          options: ["CERTO", "ERRADO"],
          correctIndex: 1,
          explanation: "ERRADO. Fora da competência é excesso de poder; desvio de finalidade é fugir do interesse público."
        },
        {
          statement: "4. Conforme a Lei nº 9.784/1999, é vedada a delegação de competência para a decisão de recursos administrativos e para a edição de atos de caráter normativo.",
          options: ["CERTO", "ERRADO"],
          correctIndex: 0,
          explanation: "CERTO. Literalidade do art. 13 da Lei nº 9.784/1999 (CE-NO-RA)."
        },
        {
          statement: "5. Segundo a Lei nº 8.112/1990, o prazo para o servidor empossado entrar em exercício é de 30 dias, contados da data da posse.",
          options: ["CERTO", "ERRADO"],
          correctIndex: 1,
          explanation: "ERRADO. O prazo para exercício é de 15 dias contados da posse."
        },
        {
          statement: "6. O direito da Administração de anular os atos administrativos de que decorram efeitos favoráveis para os destinatários decai em cinco anos, contados da data em que foram praticados, salvo comprovada má-fé.",
          options: ["CERTO", "ERRADO"],
          correctIndex: 0,
          explanation: "CERTO. Art. 54 da Lei nº 9.784/1999."
        }
      ]
    },
    {
      id: "anpd-eca-digital",
      title: "ECA Digital (Lei nº 15.211/2025)",
      mindmap: {
        rootTitle: "ECA DIGITAL — LEI Nº 15.211/2025 (DEC. 12.880/2026)",
        rootSub: "Proteção integral, acesso provável, aferição etária, jogos, transparência e sanções",
        nodes: [
          {
            title: "1. Fundamentos e Alcance",
            tone: "tone-lilac",
            items: [
              "<strong>Princípios:</strong> Proteção integral, melhor interesse e responsabilidade compartilhada (família, sociedade, empresas e Estado).",
              "<strong>Alcance:</strong> Aplica-se a serviços direcionados e também aos de <span class='term-hl'>acesso provável</span> por crianças e adolescentes."
            ]
          },
          {
            title: "2. Conceitos e Prevenção (By Design / By Default)",
            tone: "tone-emerald",
            fullWidth: true,
            items: [
              "<strong>Conceitos:</strong> Perfilamento (profiling), caixas de recompensa (loot boxes) e deveres de lojas de aplicações.",
              "<strong>Design protetivo:</strong> Configurações padrão mais protetivas, mitigação de rolagem infinita e <span class='term-hl'>minimização de dados</span>."
            ]
          },
          {
            title: "3. Aferição de Idade, Jogos e Sanções",
            tone: "tone-amber",
            items: [
              "<strong>Aferição e supervisão:</strong> Autodeclaração simples não basta em riscos relevantes; aferição proporcional sem perfilamento comercial; controle parental com autonomia progressiva.",
              "<strong>Jogos, redes e sanções:</strong> Vedação de publicidade exploratória baseada em perfilamento, canais ágeis de denúncia/remoção e sanções administrativas (com civil/penal)."
            ]
          }
        ]
      },
      practice: [
        {
          question: "Plataformas generalistas que atraem adolescentes escapam do ECA Digital?",
          answer: "Não. Serviços de acesso provável também se submetem à lei.",
          steps: "O critério não se limita a aplicativos exclusivamente infantis."
        }
      ],
      flashcards: [
        {
          front: "Pode reaproveitar dados de aferição etária para anúncios?",
          highlight: "Não",
          explanation: "Viola finalidade e minimização de dados."
        }
      ],
      fillblanks: [
        {
          type: "ECA Digital",
          template: "O Decreto nº ___ regulamenta a Lei nº 15.211/2025.",
          answers: ["12.880/2026"],
          distractors: ["13.848/2019", "14.129/2021"],
          explanation: "Regulamentação citada no edital/apostila."
        }
      ],
      vestibular: [
        {
          statement: "1. A proteção prevista no ECA Digital aplica-se exclusivamente aos jogos e redes sociais direcionados ao público infantil, excluindo plataformas generalistas de acesso provável por adolescentes.",
          options: ["CERTO", "ERRADO"],
          correctIndex: 1,
          explanation: "ERRADO. Alcança serviços direcionados e de acesso provável."
        },
        {
          statement: "2. As configurações padrão de privacidade em serviços digitais acessíveis por crianças e adolescentes devem ser as mais protetivas possíveis.",
          options: ["CERTO", "ERRADO"],
          correctIndex: 0,
          explanation: "CERTO. Dever de privacy/safety by default."
        },
        {
          statement: "3. Os dados coletados exclusivamente para a aferição de idade podem ser livremente reutilizados pela plataforma para direcionamento de publicidade comercial.",
          options: ["CERTO", "ERRADO"],
          correctIndex: 1,
          explanation: "ERRADO. Viola finalidade e minimização de dados."
        },
        {
          statement: "4. A autodeclaração simples da data de nascimento é suficiente para afastar a responsabilidade dos fornecedores quanto à verificação etária em ambientes de alto risco.",
          options: ["CERTO", "ERRADO"],
          correctIndex: 1,
          explanation: "ERRADO. Autodeclaração simples tem limitações severas em cenários de risco relevante."
        },
        {
          statement: "5. O princípio do melhor interesse da criança e do adolescente orienta a gestão de riscos contra arquiteturas persuasivas que estimulem o uso compulsivo.",
          options: ["CERTO", "ERRADO"],
          correctIndex: 0,
          explanation: "CERTO. Proteção integral exige mitigar design manipulativo."
        }
      ]
    },
    {
      id: "anpd-gestao-riscos",
      title: "Gestão de Riscos, Governança e Conformidade",
      mindmap: {
        rootTitle: "GESTÃO DE RISCOS & CONFORMIDADE (ANPD)",
        rootSub: "Ciclo de riscos, inerente × residual, controles, estratégias de resposta e remediação",
        nodes: [
          {
            title: "1. Ciclo e Classificação de Riscos",
            tone: "tone-lilac",
            items: [
              "<strong>Ciclo:</strong> Identificação, análise (probabilidade × impacto), avaliação, tratamento e monitoramento.",
              "<strong>Inerente × Residual:</strong> <span class='term-hl'>Risco inerente</span> é sem controles; <span class='term-hl'>risco residual</span> é o que resta após os controles.",
              "<strong>Escopo e apetite:</strong> Riscos individuais, coletivos e sistêmicos; apetite e tolerância nunca superam a lei."
            ]
          },
          {
            title: "2. Direitos Fundamentais e Controles",
            tone: "tone-emerald",
            fullWidth: true,
            table: [
              ["Controle", "Momento", "Exemplos"],
              ["Preventivos", "Antes", "Segregação de funções, senhas fortes, by default, treinamentos."],
              ["Detectivos", "Durante / logo após", "Auditorias internas, alertas automatizados, logs, KPIs."],
              ["Corretivos", "Após o evento", "Planos de remediação, backups, bloqueio de acessos."]
            ]
          },
          {
            title: "3. Estratégias de Tratamento e Remediação",
            tone: "tone-amber",
            items: [
              "<strong>4 respostas:</strong> Mitigar (mais comum), evitar (descontinuar), compartilhar (seguro/terceiros, sem afastar responsabilidade legal) e aceitar.",
              "<strong>Plano de remediação:</strong> Responsável, prazo, ações e indicadores comprovando redução do risco residual."
            ]
          }
        ]
      },
      practice: [
        {
          question: "Contratar seguro ou terceirizar transfere a responsabilidade regulatória perante a ANPD?",
          answer: "Não. Compartilhar o risco não afasta automaticamente as obrigações legais.",
          steps: "O controlador e o órgão regulado mantêm deveres perante a lei."
        }
      ],
      flashcards: [
        {
          front: "Risco inerente vs. risco residual?",
          highlight: "Sem controles vs. após controles",
          explanation: "O risco residual raramente é zero e exige monitoramento."
        }
      ],
      fillblanks: [
        {
          type: "Controles Internos",
          template: "Auditorias e alertas de logs são controles ___; planos de remediação são ___.",
          answers: ["detectivos", "corretivos"],
          distractors: ["preventivos", "inertes"],
          explanation: "Classificação por momento de atuação."
        }
      ],
      vestibular: [
        {
          statement: "1. O risco residual corresponde ao nível de risco a que a organização está exposta antes da implementação de quaisquer controles internos ou medidas de mitigação.",
          options: ["CERTO", "ERRADO"],
          correctIndex: 1,
          explanation: "ERRADO. Antes dos controles é o risco inerente."
        },
        {
          statement: "2. Controles detectivos têm como finalidade principal impedir que o evento de risco ocorra, atuando exclusivamente antes da materialização da ameaça.",
          options: ["CERTO", "ERRADO"],
          correctIndex: 1,
          explanation: "ERRADO. Atuar antes é controle preventivo; detectivo identifica desvios durante ou após."
        },
        {
          statement: "3. Na regulação de proteção de dados e ambientes digitais, o apetite ao risco de uma plataforma pode legitimar a redução de salvaguardas exigidas por lei para grupos vulneráveis.",
          options: ["CERTO", "ERRADO"],
          correctIndex: 1,
          explanation: "ERRADO. Apetite e tolerância subordinam-se aos limites jurídicos e direitos fundamentais."
        },
        {
          statement: "4. A estratégia de tratamento conhecida como 'evitar o risco' consiste em descontinuar a atividade ou o processo que origina a exposição inaceitável.",
          options: ["CERTO", "ERRADO"],
          correctIndex: 0,
          explanation: "CERTO. Cessa ou não inicia a atividade geradora do risco."
        },
        {
          statement: "5. A transferência ou o compartilhamento de um risco por meio de contrato isenta automaticamente o controlador de suas obrigações legais perante os titulares e o órgão regulador.",
          options: ["CERTO", "ERRADO"],
          correctIndex: 1,
          explanation: "ERRADO. Compartilhar não transfere automaticamente a responsabilidade legal."
        },
        {
          statement: "6. O monitoramento contínuo de controles e o uso de indicadores de conformidade são essenciais para avaliar a efetividade das medidas corretivas e preventivas implementadas.",
          options: ["CERTO", "ERRADO"],
          correctIndex: 0,
          explanation: "CERTO. Indicadores comprovam se o risco residual caiu."
        }
      ]
    },
    {
      id: "anpd-gestao-publica",
      title: "Gestão Pública (Estratégia, KPIs, BPM e Lei 14.133)",
      mindmap: {
        rootTitle: "GESTÃO PÚBLICA — ANPD 2026",
        rootSub: "SWOT, PESTEL, BSC, OKRs, eficiência/eficácia/efetividade, BPM, Lei 14.133 e IA",
        nodes: [
          {
            title: "1. Planejamento Estratégico e Valor Público",
            tone: "tone-lilac",
            fullWidth: true,
            table: [
              ["Ferramenta", "Aplicação"],
              ["SWOT", "Forças e fraquezas (interno); oportunidades e ameaças (externo)."],
              ["PESTEL", "Fatores macroambientais: Político, Econômico, Social, Tecnológico, Ecológico e Legal."],
              ["BSC Público", "Topo é sociedade / valor público; orçamento é meio."],
              ["OKRs", "Objetivos qualitativos + resultados-chave quantitativos."]
            ]
          },
          {
            title: "2. KPIs e Cadeia de Valor",
            tone: "tone-emerald",
            items: [
              "<strong>Insumo → Processo → Produto → Resultado → Impacto:</strong> <span class='term-hl'>Eficiência</span> (custo/processo), <span class='term-hl'>eficácia</span> (meta) e <span class='term-hl'>efetividade</span> (impacto social)."
            ]
          },
          {
            title: "3. Processos, Projetos, Lei 14.133/2021 e IA",
            tone: "tone-amber",
            fullWidth: true,
            items: [
              "<strong>BPM / Inovação:</strong> BPMN, Lean, Process Mining e RPA; projetos são temporários.",
              "<strong>Lei nº 14.133/2021:</strong> ETP, TR, PNCP; fases (art. 17): preparatória, edital, propostas/lances, julgamento, habilitação, recursal e homologação; modalidades (art. 28): pregão, concorrência, concurso, leilão e diálogo competitivo.",
              "<strong>IA no setor público:</strong> Data-driven, linguagem simples, supervisão humana, prevenção de vieses/alucinações e proteção de dados."
            ]
          }
        ]
      },
      practice: [
        {
          question: "Uma agência pode ser eficiente e eficaz, mas pouco efetiva?",
          answer: "Sim. Pode cumprir metas rápidas (eficácia/eficiência) sem reduzir o problema real na sociedade (efetividade).",
          steps: "Eficiência = recursos/processo; eficácia = meta; efetividade = transformação duradoura."
        }
      ],
      flashcards: [
        {
          front: "Na Lei 14.133/2021, a habilitação vem antes ou depois do julgamento em regra?",
          highlight: "Depois do julgamento",
          explanation: "Inversão de fases consolidada no art. 17."
        }
      ],
      fillblanks: [
        {
          type: "Estratégia Pública",
          template: "No setor público, o topo do BSC é a ___ e o orçamento é ___.",
          answers: ["sociedade / valor público", "meio"],
          distractors: ["lucro", "fim"],
          explanation: "Foco no cidadão."
        }
      ],
      vestibular: [
        {
          statement: "1. Na análise SWOT aplicada a uma agência reguladora, as oportunidades e ameaças correspondem às variáveis do ambiente interno, diretamente controláveis pela gestão.",
          options: ["CERTO", "ERRADO"],
          correctIndex: 1,
          explanation: "ERRADO. Oportunidades e ameaças pertencem ao ambiente externo."
        },
        {
          statement: "2. No Balanced Scorecard (BSC) adaptado ao setor público, a perspectiva orçamentária ou financeira ocupa o topo da hierarquia estratégica, acima da geração de valor para a sociedade.",
          options: ["CERTO", "ERRADO"],
          correctIndex: 1,
          explanation: "ERRADO. No setor público, o topo é a sociedade / valor público."
        },
        {
          statement: "3. O indicador de efetividade mede o impacto real e duradouro produzido pela política pública ou atuação regulatória na sociedade.",
          options: ["CERTO", "ERRADO"],
          correctIndex: 0,
          explanation: "CERTO. Efetividade mede transformação social de longo prazo."
        },
        {
          statement: "4. Conforme a Lei nº 14.133/2021, a fase de habilitação ocorre, em regra, após a fase de julgamento das propostas.",
          options: ["CERTO", "ERRADO"],
          correctIndex: 0,
          explanation: "CERTO. Regra do art. 17 da Nova Lei de Licitações."
        },
        {
          statement: "5. A Automação Robótica de Processos (RPA) é uma ferramenta voltada à execução automatizada de tarefas digitais repetitivas e baseadas em regras.",
          options: ["CERTO", "ERRADO"],
          correctIndex: 0,
          explanation: "CERTO. Conceito de RPA na transformação digital."
        },
        {
          statement: "6. O uso de inteligência artificial generativa no setor público dispensa a supervisão humana, desde que o modelo seja alimentado exclusivamente por documentos oficiais.",
          options: ["CERTO", "ERRADO"],
          correctIndex: 1,
          explanation: "ERRADO. Exige supervisão humana, verificação e proteção de dados."
        }
      ]
    },
    {
      id: "anpd-lgpd-completa",
      title: "LGPD (Lei nº 13.709/2018)",
      mindmap: {
        rootTitle: "LGPD — LEI Nº 13.709/2018",
        rootSub: "Escopo, exceções, conceitos, princípios, bases legais, direitos, poder público, sanções e ANPD",
        nodes: [
          {
            title: "1. Aplicação Territorial (Art. 3º) e Exceções (Art. 4º)",
            tone: "tone-lilac",
            items: [
              "<strong>Escopo:</strong> Tratamento no Brasil, oferta/fornecimento de bens ou serviços a indivíduos no Brasil ou coleta no território nacional.",
              "<strong>Exceções:</strong> Fins particulares/não econômicos (só pessoa natural), jornalístico/artístico, segurança/defesa e dados fora do Brasil sem compartilhamento nacional. Em fins acadêmicos, aplicam-se arts. 7º e 11."
            ]
          },
          {
            title: "2. Conceitos (Art. 5º) e Princípios (Art. 6º)",
            tone: "tone-indigo",
            fullWidth: true,
            items: [
              "<strong>Agentes e dados:</strong> Dado pessoal, sensível, anonimizado (fora da LGPD, art. 12), <span class='term-hl'>pseudonimizado</span> (continua dado pessoal), controlador, operador e encarregado (DPO).",
              "<strong>10 princípios:</strong> Finalidade, adequação, necessidade, livre acesso, qualidade dos dados, transparência, segurança, prevenção, não discriminação e responsabilização/prestação de contas."
            ]
          },
          {
            title: "3. Bases Legais: Comuns (Art. 7º) × Sensíveis (Art. 11)",
            tone: "tone-emerald",
            fullWidth: true,
            items: [
              "<strong>Comuns (10):</strong> Consentimento, obrigação legal/regulatória, políticas públicas, pesquisa, contrato, exercício de direitos, vida, saúde, legítimo interesse e proteção do crédito.",
              "<strong>Sensíveis (8):</strong> Consentimento específico/destacado + 7 hipóteses sem consentimento (inclui prevenção à fraude e segurança do titular). <strong>Pegadinha:</strong> legítimo interesse e proteção do crédito não constam no art. 11."
            ]
          },
          {
            title: "4. Crianças, Direitos, Poder Público, Incidentes e ANPD",
            tone: "tone-amber",
            fullWidth: true,
            items: [
              "<strong>Art. 14 e Término:</strong> Melhor interesse; criança até 12 anos incompletos exige consentimento de ao menos um responsável; eliminação ao término (salvo art. 16).",
              "<strong>Direitos e prazos:</strong> Acesso simplificado imediato ou declaração completa em até 15 dias; revisão de decisões automatizadas (art. 20).",
              "<strong>Poder público e transferência:</strong> Finalidade pública, art. 26; transferência internacional (art. 33) por adequação, garantias, etc.",
              "<strong>Incidentes, sanções e ANPD:</strong> Comunicação à ANPD e titular (prazo geral de 3 dias úteis na Resolução CD/ANPD 15/2024). Multa simples/diária até 2% (teto R$ 50 milhões) não se aplica a órgãos públicos (art. 52, § 3º). ANPD: autarquia especial, Conselho Diretor (5 diretores, 4 anos) e CNPD (23 representantes)."
            ]
          }
        ]
      },
      practice: [
        {
          question: "Em qual prazo o controlador deve fornecer declaração clara e completa sobre dados tratados?",
          answer: "Até 15 dias contados do requerimento (formato simplificado é imediato).",
          steps: "Art. 19 da LGPD."
        }
      ],
      flashcards: [
        {
          front: "Legítimo interesse serve para dado sensível?",
          highlight: "Não",
          explanation: "É base legal do art. 7º (dados comuns), não do art. 11."
        },
        {
          front: "Multa de até 2% (R$ 50 milhões) se aplica a órgão público?",
          highlight: "Não",
          explanation: "Art. 52, § 3º afasta multa simples e diária do Poder Público."
        }
      ],
      fillblanks: [
        {
          type: "LGPD",
          template: "Dados ___ continuam sujeitos à LGPD, ao contrário de dados ___ (art. 12).",
          answers: ["pseudonimizados", "anonimizados"],
          distractors: ["sensíveis", "públicos"],
          explanation: "Reversibilidade por chave adicional mantém o enquadramento."
        }
      ],
      vestibular: [
        {
          statement: "1. As normas gerais contidas na LGPD são de interesse nacional e devem ser observadas pela União, pelos Estados, pelo Distrito Federal e pelos Municípios.",
          options: ["CERTO", "ERRADO"],
          correctIndex: 0,
          explanation: "CERTO. Art. 1º, parágrafo único, da LGPD."
        },
        {
          statement: "2. O tratamento de dados pessoais realizado para fins exclusivamente acadêmicos está totalmente fora do âmbito de aplicação da LGPD, não precisando observar nenhuma de suas bases legais.",
          options: ["CERTO", "ERRADO"],
          correctIndex: 1,
          explanation: "ERRADO. Aplicam-se os arts. 7º e 11 (bases legais)."
        },
        {
          statement: "3. Os dados relativos à filiação a sindicato ou a organização de caráter político são classificados pela LGPD como dados pessoais sensíveis.",
          options: ["CERTO", "ERRADO"],
          correctIndex: 0,
          explanation: "CERTO. Art. 5º, II, da LGPD."
        },
        {
          statement: "4. O legítimo interesse do controlador é uma hipótese legal válida para autorizar o tratamento de dados pessoais sensíveis, desde que devidamente justificado em Relatório de Impacto.",
          options: ["CERTO", "ERRADO"],
          correctIndex: 1,
          explanation: "ERRADO. Legítimo interesse não consta no art. 11."
        },
        {
          statement: "5. O prazo máximo para o controlador fornecer ao titular declaração clara e completa sobre os dados pessoais tratados, quando solicitado, é de até 15 dias contados do requerimento.",
          options: ["CERTO", "ERRADO"],
          correctIndex: 0,
          explanation: "CERTO. Art. 19, II, da LGPD."
        },
        {
          statement: "6. A ANPD poderá aplicar multa simples de até 2% do faturamento, limitada a R$ 50 milhões por infração, aos órgãos e entidades da administração pública direta que violarem a LGPD.",
          options: ["CERTO", "ERRADO"],
          correctIndex: 1,
          explanation: "ERRADO. Art. 52, § 3º exclui multas simples e diária para órgãos/entidades públicos."
        },
        {
          statement: "7. O titular tem direito de solicitar a revisão de decisões tomadas unicamente com base em tratamento automatizado de dados pessoais que afetem seus interesses.",
          options: ["CERTO", "ERRADO"],
          correctIndex: 0,
          explanation: "CERTO. Art. 20 da LGPD."
        }
      ]
    },
    {
      id: "anpd-redacao-discursiva-cebraspe",
      title: "Redação e Situação-Problema Cebraspe (Peso 3)",
      mindmap: {
        rootTitle: "DISCURSIVAS CEBRASPE — ANPD 2026 (ATÉ 20 LINHAS)",
        rootSub: "Fórmula NR/NQD = NC - 4 × NE ÷ TL, espelhos de redação e questão prática",
        nodes: [
          {
            title: "1. Estrutura da Redação Padrão",
            tone: "tone-lilac",
            items: [
              "<strong>Introdução curta (2–3 linhas):</strong> Sem rodeios filosóficos; anuncie os 3 tópicos do enunciado.",
              "<strong>1 parágrafo por tópico:</strong> Espelhe a ordem da banca para maximizar o <span class='term-hl'>NC</span>.",
              "<strong>Conectivos:</strong> Em primeiro plano / Sob essa ótica; Ademais / Outrossim; Por fim / Nesse cenário.",
              "<strong>Sem proposta ENEM:</strong> Feche com frase-síntese objetiva sobre a efetividade do direito."
            ]
          },
          {
            title: "2. Modelo Nota Máxima (19 Linhas — Proteção Infantojuvenil)",
            tone: "tone-emerald",
            fullWidth: true,
            items: [
              "<strong>[L1–L3]</strong> A proteção de crianças e adolescentes em ambientes digitais constitui desafio central para o Estado brasileiro, exigindo atuação firme da ANPD diante da doutrina da proteção integral e do melhor interesse, especialmente quanto à prevenção, à aferição etária e à regulação responsiva.",
              "<strong>[L4–L8]</strong> Em primeiro plano, o Estatuto Digital da Criança e do Adolescente impõe deveres preventivos aos fornecedores de serviços direcionados a esse público ou de acesso provável por ele. Nesse sentido, destacam-se a adoção de configurações padrão mais protetivas (<span class='term-hl'>privacy by default</span>), a gestão de riscos contra o uso compulsivo e a disponibilização de canais ágeis de denúncia e remoção de conteúdos nocivos.",
              "<strong>[L9–L13]</strong> Ademais, a eficácia dessa proteção demanda mecanismos proporcionais de verificação e aferição de idade, visto que a autodeclaração simples mostra-se insuficiente em serviços de maior risco. Contudo, tais procedimentos devem observar estritamente o princípio da <span class='term-hl'>minimização de dados</span> da LGPD, vedando-se o reaproveitamento das informações coletadas para fins de perfilamento ou publicidade comercial.",
              "<strong>[L14–L19]</strong> Por fim, cabe à ANPD exercer sua competência fiscalizatória sob a lógica da <span class='term-hl'>regulação responsiva</span>. Essa abordagem privilegia, na base da pirâmide regulatória, medidas educativas, preventivas e de orientação para estimular a conformidade voluntária; todavia, diante de infrações graves ou reincidência, a agência deve escalar sua atuação para sanções severas, assegurando a efetiva tutela dos direitos fundamentais infantojuvenis."
            ]
          },
          {
            title: "3. Questão Discursiva (Situação-Problema — 19 Linhas)",
            tone: "tone-amber",
            fullWidth: true,
            items: [
              "<strong>Caso:</strong> Algoritmo automatizado de benefício social sem revisão humana nem transparência, gerando exclusão indevida de idosos.",
              "<strong>[L1–L5]</strong> Diante do caso apresentado, evidencia-se elevado <span class='term-hl'>risco inerente</span> aos direitos fundamentais, pois a ausência de controles expõe os usuários a riscos individuais e sistêmicos, como discriminação algorítmica e exclusão de idosos. Como não há salvaguardas ativas, o <span class='term-hl'>risco residual</span> permanece acima da tolerância aceitável, violando os limites jurídicos e a proteção de grupos vulneráveis.",
              "<strong>[L6–L12]</strong> Para tratar tal exposição, a estratégia adequada é a mitigação mediante controles integrados. Como controle preventivo, deve-se exigir revisão humana de decisões automatizadas e transparência de critérios. Como controle detectivo, cabe implantar monitoramento contínuo e auditorias de vieses por faixa etária. Por fim, como controle corretivo, impõe-se executar plano de remediação para reavaliar pedidos negados indevidamente e sanar falhas do sistema.",
              "<strong>[L13–L19]</strong> Ademais, à luz da Lei do Governo Digital (Lei nº 14.129/2021), a digitalização do benefício não exclui o direito ao <span class='term-hl'>atendimento presencial</span> ou alternativo, essencial para assegurar inclusão digital e acessibilidade aos idosos. Por fim, a avaliação de resultados e impacto, apoiada em indicadores de efetividade, permitirá comprovar causalmente se a intervenção corrigiu as distorções e gerou valor público real à população atendida."
            ]
          },
          {
            title: "4. Regras de Ouro, Erros que Zeram e Tempo",
            tone: "tone-pink",
            items: [
              "<strong>Fórmula:</strong> NC − 4 × NE ÷ TL (cada erro gramatical pesa mais em 20 linhas).",
              "<strong>Citações e verbos:</strong> Cite o número da lei só com certeza; use 'deve-se exigir', 'cabe implantar' e 'impõe-se executar'.",
              "<strong>Zero na hora:</strong> Fuga ao tema, menos de 1 linha, assinatura/rubrica no texto definitivo; linhas além de 20 são ignoradas.",
              "<strong>Tempo e formato:</strong> Reserve 1h15min (em 5h de prova) para as duas discursivas; escreva em texto corrido (sem marcadores), caneta preta transparente e margem direita alinhada."
            ]
          }
        ]
      },
      practice: [
        {
          question: "Em uma situação-problema do Cebraspe, qual é a tríade de controles para tratar o algoritmo sem revisão?",
          answer: "Preventivo (revisão humana e transparência), detectivo (monitoramento e auditoria de vieses) e corretivo (plano de remediação).",
          steps: "Sempre vincule os três controles ao caso concreto e encerre com inclusão presencial (Lei nº 14.129/2021) e avaliação de efetividade."
        }
      ],
      flashcards: [
        {
          front: "Qual é o limite de linhas do modelo da apostila e o que ocorre se ultrapassar?",
          highlight: "Até 20 linhas (excedente é ignorado)",
          explanation: "O modelo apresentado usa 19 linhas para manter margem de segurança."
        },
        {
          front: "Pode usar marcadores na folha definitiva da questão discursiva?",
          highlight: "Não, escreva sempre em texto corrido",
          explanation: "Organize em parágrafos na ordem exata dos comandos."
        }
      ],
      fillblanks: [
        {
          type: "Vocabulário Cebraspe",
          template: "Na LGPD e no ECA Digital, configurações protetivas por padrão equivalem a ___, e a coleta estrita ao necessário é a ___.",
          answers: ["privacy by default", "minimização de dados"],
          distractors: ["perfilamento", "saturação"],
          explanation: "Termos técnicos valorizados no espelho de correção."
        }
      ],
      vestibular: [
        {
          statement: "Na redação discursiva do Cebraspe para a ANPD, qual prática favorece a pontuação máxima em NC e reduz descontos?",
          options: [
            "Abrir com longa citação histórica e encerrar com proposta ENEM de cinco elementos.",
            "Espelhar exatamente a ordem dos tópicos em parágrafos curtos e objetivos, em texto corrido até 20 linhas.",
            "Usar marcadores de tópicos na folha definitiva para economizar conectivos.",
            "Citar números de leis duvidosos para demonstrar erudição."
          ],
          correctIndex: 1,
          explanation: "A banca avalia aderência direta aos comandos, clareza, precisão terminológica e correção gramatical."
        }
      ]
    }
  ]
});
```[cite: 16, 20, 24, 27, 30, 31, 32, 36, 39, 42, 45]

Os links oficiais citados nos PDFs (como textos da Lei nº 13.848/2019, LINDB, Lei nº 13.874/2019, Lei nº 14.129/2021, Lei nº 8.112/1990, Lei nº 9.784/1999, LGPD e portais da ANPD/Planalto) ficaram de fora do array de dados apenas porque o esquema do `STUDY_DATA` não tem campo de links externos, mas você pode adicioná-los no rodapé do `anpd/index.html` se quiser[cite: 26, 29, 35, 38, 44, 50].
