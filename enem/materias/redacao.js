/* ============================================================================
   MATÉRIA: Redação
   Para adicionar novos tópicos, basta inserir blocos { ... } em topics: [ ]
   ============================================================================ */
STUDY_DATA.push({
  id: "redacao",
  name: "Redação",
  icon: "✍️",
  accent: "#B85D43",
  accentBg: "#F9EAE5",
  topics: [
    {
      id: "red-estrutura-enem",
      title: "Estrutura da Redação do ENEM (Guia Nota 1000)",
      mindmap: {
        rootTitle: "Estrutura da Redação do ENEM",
        rootSub: "Texto dissertativo-argumentativo em 4 parágrafos, divisão de linhas, as 5 Competências e o que o corretor espera de cada parte",
        nodes: [
          {
            title: "Regras Gerais & Divisão Ideal de Linhas",
            tone: "tone-lilac",
            items: [
              "<strong>Tipo Textual:</strong> Dissertativo-argumentativo em prosa, escrito na <strong>3ª pessoa</strong> (impessoalidade — nunca use 'eu acho') e na <strong>norma padrão</strong>.",
              "<strong>Extensão:</strong> Mínimo de 8 linhas (menos que isso = nota zero) e máximo de <strong>30 linhas</strong>. O ideal para desenvolver bem os argumentos é escrever entre <strong>27 e 30 linhas</strong>.",
              "<strong>Distribuição Equilibrada (4 Parágrafos):</strong><br>• <em>Introdução:</em> 6 a 7 linhas.<br>• <em>Desenvolvimento 1 (D1):</em> 7 a 8 linhas.<br>• <em>Desenvolvimento 2 (D2):</em> 7 a 8 linhas.<br>• <em>Conclusão:</em> 7 a 8 linhas.",
              "<strong>Atenção (Motivos de Nota Zero):</strong> Fuga total ao tema, não atendimento ao tipo dissertativo-argumentativo, cópia integral dos textos motivadores ou texto com até 7 linhas."
            ]
          },
          {
            title: "O que o Corretor Espera de Cada Parágrafo",
            tone: "tone-indigo",
            fullWidth: true,
            table: [
              ["Parágrafo", "Estrutura Interna (Passo a Passo)", "O que NÃO pode faltar"],
              ["<strong>Introdução</strong><br>(6–7 linhas)", "1) Contextualização (repertório inicial)<br>2) Conexão com o tema (recorte exato da frase-tema)<br>3) <strong>Tese</strong> (apresentação dos 2 problemas/causas: Causa 1 e Causa 2).", "Todas as palavras-chave do tema + tese clara anunciando D1 e D2."],
              ["<strong>Desenvolvimento 1 (D1)</strong><br>(7–8 linhas)", "1) Conectivo + <strong>Tópico Frasal</strong> (retoma a Causa 1)<br>2) <strong>Repertório produtivo</strong><br>3) <strong>Argumentação autoral</strong> (explicar por que isso gera o problema)<br>4) Fechamento crítico.", "Relação direta entre o repertório e o tema (evitar 'repertório de bolso' solto!)."],
              ["<strong>Desenvolvimento 2 (D2)</strong><br>(7–8 linhas)", "1) Conectivo interparágrafo (<em>Ademais, Outrossim...</em>) + <strong>Tópico Frasal</strong> (retoma a Causa 2)<br>2) Repertório ou dado<br>3) Argumentação autoral<br>4) Fechamento.", "Aprofundamento de um <strong>segundo ângulo</strong> diferente do D1."],
              ["<strong>Conclusão</strong><br>(7–8 linhas)", "1) Conectivo conclusivo (<em>Portanto, Logo...</em>)<br>2) <strong>Proposta de Intervenção</strong> completa com os 5 elementos<br>3) Fechamento (retomada da introdução).", "Os <strong>5 elementos obrigatórios</strong> (Agente, Ação, Meio/Modo, Efeito e Detalhamento) + respeito aos Direitos Humanos."]
            ]
          },
          {
            title: "Esquema Visual: Arquitetura dos 4 Parágrafos",
            tone: "tone-indigo",
            fullWidth: true,
            items: [
              "<div style='text-align:center; padding:8px 0;'><svg viewBox='0 0 660 135' style='width:100%; max-width:640px; height:auto; font-family:sans-serif;'><rect x='8' y='15' width='146' height='104' rx='12' fill='#F5F0FC' stroke='#7E5AA6' stroke-width='2'/><text x='81' y='38' text-anchor='middle' font-size='12' font-weight='bold' fill='#3B2E5A'>1. INTRODUÇÃO</text><text x='81' y='56' text-anchor='middle' font-size='10' fill='#555'>6 a 7 linhas</text><text x='81' y='76' text-anchor='middle' font-size='10' fill='#333'>Repertório + Tema</text><text x='81' y='92' text-anchor='middle' font-size='10' font-weight='bold' fill='#7E5AA6'>Tese (Causa 1 + 2)</text><text x='165' y='71' text-anchor='middle' font-size='16' font-weight='bold' fill='#777'>→</text><rect x='176' y='15' width='146' height='104' rx='12' fill='#EDF5FC' stroke='#3A7CA5' stroke-width='2'/><text x='249' y='38' text-anchor='middle' font-size='12' font-weight='bold' fill='#1B4965'>2. DESENV. 1 (D1)</text><text x='249' y='56' text-anchor='middle' font-size='10' fill='#555'>7 a 8 linhas</text><text x='249' y='76' text-anchor='middle' font-size='10' fill='#333'>Tópico Frasal (C1)</text><text x='249' y='92' text-anchor='middle' font-size='10' font-weight='bold' fill='#3A7CA5'>Repertório + Análise</text><text x='333' y='71' text-anchor='middle' font-size='16' font-weight='bold' fill='#777'>→</text><rect x='344' y='15' width='146' height='104' rx='12' fill='#EDF9F2' stroke='#2E7D5B' stroke-width='2'/><text x='417' y='38' text-anchor='middle' font-size='12' font-weight='bold' fill='#1B523B'>3. DESENV. 2 (D2)</text><text x='417' y='56' text-anchor='middle' font-size='10' fill='#555'>7 a 8 linhas</text><text x='417' y='76' text-anchor='middle' font-size='10' fill='#333'>Tópico Frasal (C2)</text><text x='417' y='92' text-anchor='middle' font-size='10' font-weight='bold' fill='#2E7D5B'>Repertório + Análise</text><text x='501' y='71' text-anchor='middle' font-size='16' font-weight='bold' fill='#777'>→</text><rect x='512' y='15' width='140' height='104' rx='12' fill='#FDF2EC' stroke='#B85D43' stroke-width='2'/><text x='582' y='38' text-anchor='middle' font-size='12' font-weight='bold' fill='#7D3622'>4. CONCLUSÃO</text><text x='582' y='56' text-anchor='middle' font-size='10' fill='#555'>7 a 8 linhas</text><text x='582' y='76' text-anchor='middle' font-size='10' fill='#333'>Proposta (5 elem.)</text><text x='582' y='92' text-anchor='middle' font-size='10' font-weight='bold' fill='#B85D43'>Retomada Final</text></svg></div>"
            ]
          },
          {
            title: "As 5 Competências do ENEM (200 pts cada = 1.000 pts)",
            tone: "tone-emerald",
            fullWidth: true,
            table: [
              ["Competência", "O que é Avaliado", "Segredo para Tirar 200"],
              ["<strong>C1 — Norma Padrão</strong>", "Gramática, ortografia, acentuação, pontuação e sintaxe.", "Evite frases muito longas sem ponto final; revise crase, vírgulas e concordância."],
              ["<strong>C2 — Tema &amp; Repertório</strong>", "Compreensão completa do tema + repertório sociocultural.", "Use pelo menos 1 repertório <strong>legitimado, pertinente e produtivo</strong> (bem amarrado ao argumento)."],
              ["<strong>C3 — Projeto de Texto</strong>", "Organização, defesa da tese e autoria argumentativa.", "Cumprir no D1 e no D2 exatamente o que foi prometido na tese da introdução, sem lacunas."],
              ["<strong>C4 — Coesão</strong>", "Conectivos entre parágrafos e dentro dos períodos.", "Inicie <strong>D1, D2 e Conclusão</strong> com conectivos (ex.: <em>Em primeiro plano</em>, <em>Ademais</em>, <em>Portanto</em>) e evite repetir palavras."],
              ["<strong>C5 — Intervenção</strong>", "Proposta de solução detalhada e ética.", "Coloque explicitamente: <strong>Agente + Ação + Meio/Modo + Efeito + Detalhamento</strong>."]
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Análise de Competência 5) Leia o trecho de conclusão abaixo e identifique os 5 elementos da Proposta de Intervenção:<br><em>'Portanto, cabe ao Ministério da Educação — órgão responsável pela formulação de políticas escolares — ampliar o ensino ambiental crítico nas escolas públicas, por meio da criação de oficinas práticas e capacitação docente, a fim de formar cidadãos conscientes e ativos na defesa de seus territórios.'</em>",
          answer: "Agente, Detalhamento do Agente, Ação, Meio/Modo e Efeito/Finalidade (200 pontos na C5).",
          steps: "<strong>1. Agente (quem faz?):</strong> Ministério da Educação.<br><strong>2. Detalhamento (explicação extra):</strong> <em>'— órgão responsável pela formulação de políticas escolares —'</em>.<br><strong>3. Ação (o que faz?):</strong> ampliar o ensino ambiental crítico nas escolas públicas.<br><strong>4. Meio/Modo (como faz?):</strong> <em>'por meio da criação de oficinas práticas e capacitação docente'</em>.<br><strong>5. Efeito/Finalidade (para quê?):</strong> <em>'a fim de formar cidadãos conscientes e ativos na defesa de seus territórios'</em>."
        },
        {
          question: "(Análise de Competência 2) Qual é a diferença entre usar um repertório de forma 'produtiva' e usar um 'repertório de bolso' (improdutivo) no ENEM?",
          answer: "O repertório produtivo é articulado diretamente à tese e ao recorte do tema; o improdutivo é apenas citado de forma genérica e solta.",
          steps: "<strong>1. Repertório improdutivo:</strong> Jogar uma frase famosa (ex.: 'Segundo Paulo Freire, a educação muda o mundo') sem explicar como isso se conecta ao problema específico da proposta.<br><br><strong>2. Repertório produtivo:</strong> Relacionar o conceito do autor às palavras-chave do tema e explicar a consequência prática disso na sociedade (ex.: ligar a educação libertadora de Freire à capacidade de moradores periféricos denunciarem injustiças ambientais)."
        }
      ],
      flashcards: [
        {
          front: "Quais são os 5 elementos obrigatórios da Proposta de Intervenção (Competência 5) no ENEM?",
          highlight: "Agente, Ação, Meio/Modo, Efeito/Finalidade e Detalhamento",
          explanation: "Cada elemento válido soma 40 pontos; colocar os 5 completos e articulados garante 200 pontos na C5."
        },
        {
          front: "Qual é a quantidade ideal de parágrafos e de linhas para uma redação nota 1000 no ENEM?",
          highlight: "4 parágrafos (Introdução, D1, D2 e Conclusão) entre 27 e 30 linhas",
          explanation: "Média equilibrada: ~6–7 linhas na introdução e ~7–8 linhas em cada um dos outros três parágrafos."
        },
        {
          front: "Para tirar 200 na Competência 4 (Coesão), qual regra prática é obrigatória no início dos parágrafos?",
          highlight: "Usar conectivos interparágrafos em pelo menos 2 parágrafos (ideal: D1, D2 e Conclusão)",
          explanation: "Exemplos: 'Sob essa ótica' / 'Em primeiro plano' (D1), 'Ademais' / 'Além disso' (D2) e 'Portanto' (Conclusão)."
        },
        {
          front: "O que significa ter um 'Projeto de Texto Estratégico' na Competência 3?",
          highlight: "Anunciar duas causas/argumentos na tese e desenvolvê-los ordenadamente no D1 e no D2",
          explanation: "O corretor verifica se tudo o que você prometeu na introdução foi explicado sem lacunas e retomado na conclusão."
        }
      ],
      fillblanks: [
        {
          type: "Competência 5 (Proposta de Intervenção)",
          template: "Na conclusão do ENEM, além de apresentar Agente, Ação, Meio/Modo e Efeito, é indispensável incluir um ___ para garantir os ___ pontos na Competência 5.",
          answers: ["detalhamento", "200"],
          distractors: ["título", "160", "resumo dos textos motivadores"],
          explanation: "O detalhamento (como explicar quem é o agente ou exemplificar o meio) é o 5º elemento obrigatório para a nota máxima na C5."
        },
        {
          type: "Estrutura Textual",
          template: "A redação do ENEM exige um texto ___ em prosa, com no mínimo ___ linhas e no máximo 30 linhas, escrito preferencialmente na 3ª pessoa.",
          answers: ["dissertativo-argumentativo", "8"],
          distractors: ["narrativo-descritivo", "15", "1ª pessoa"],
          explanation: "Textos com 7 linhas ou menos recebem nota zero; o modelo cobrado é o dissertativo-argumentativo impessoal."
        }
      ]
    },
    {
      id: "red-rep-menos-estudo-menos-protesto",
      title: "Repertórios-Chave: \"Menos Estudo = Menos Protesto\"",
      mindmap: {
        rootTitle: "Menos Estudo = Menos Protesto",
        rootSub: "Repertórios versáteis sobre como a privação educacional silencia populações vulneráveis e perpetua injustiças sociais e ambientais",
        nodes: [
          {
            title: "1. Paulo Freire — Pedagogia do Oprimido / Educação Libertadora",
            tone: "tone-lilac",
            items: [
              "<strong>Quem é:</strong> Educador e filósofo brasileiro, patrono da educação no Brasil, autor de <em>Pedagogia do Oprimido</em>.",
              "<strong>Ideia-Chave:</strong> A educação não é neutra — enquanto a 'educação bancária' gera passividade, a <strong>educação libertadora</strong> promove a <strong>consciência crítica</strong> necessária para transformar a realidade.",
              "<strong>Como usar de forma produtiva:</strong> Afirme que, segundo Paulo Freire, a educação é o instrumento capaz de promover a consciência crítica para transformar a realidade — logo, a privação desse direito nas periferias impede que os moradores reconheçam e combatam as injustiças ambientais e sociais que sofrem.",
              "<strong>Onde encaixa (Multi-temas):</strong> Educação brasileira, racismo ambiental, participação política, desigualdade social, trabalho precário e fake news."
            ]
          },
          {
            title: "2. Milton Santos — Cidadania Mutilada",
            tone: "tone-amber",
            items: [
              "<strong>Quem é:</strong> Geógrafo e intelectual brasileiro, referência mundial nos estudos sobre urbanização, globalização e espaço periférico.",
              "<strong>Ideia-Chave:</strong> O conceito de <strong>Cidadania Mutilada</strong> explica que, no Brasil, o acesso desigual aos direitos sociais, aos serviços públicos e à informação cria <strong>'cidadãos incompletos'</strong> nas periferias.",
              "<strong>Como usar de forma produtiva:</strong> Mostre que, sem educação de qualidade e acesso à informação, moradores de áreas vulneráveis ficam privados dos meios efetivos para exigir políticas públicas de saneamento, moradia digna e proteção climática.",
              "<strong>Onde encaixa (Multi-temas):</strong> Segregação urbana, meio ambiente/saneamento, invisibilidade social, desigualdade regional e acesso à saúde/educação."
            ]
          },
          {
            title: "3. Constituição Federal de 1988 — Artigo 225 (Meio Ambiente)",
            tone: "tone-emerald",
            items: [
              "<strong>O que diz:</strong> O <strong>Artigo 225 da CF/88</strong> assegura a todos o direito ao <strong>meio ambiente ecologicamente equilibrado</strong>, impondo ao Poder Público e à coletividade o dever de defendê-lo e preservá-lo.",
              "<strong>Como usar de forma produtiva (Contraste Lei × Realidade):</strong> Aponte que, embora a Constituição garanta esse direito de forma universal, a falta de instrução e de representatividade política faz com que ele seja negado na prática às populações negras e pobres (expostas a enchentes, falta de saneamento e poluição).",
              "<strong>Onde encaixa (Multi-temas):</strong> Crise climática, racismo ambiental, direitos humanos, omissão estatal e sustentabilidade."
            ],
            formula: "Fórmula de Ouro no Parágrafo: [Repertório] + [Lacuna Educacional] ⇒ [Silenciamento / Injustiça na prática]"
          },
          {
            title: "Mapa de Conexões (Como Cruzar Esses 3 Repertórios)",
            tone: "tone-indigo",
            fullWidth: true,
            table: [
              ["Eixo Temático", "Repertório Indicado", "Tese / Argumento Pronto"],
              ["<strong>Meio Ambiente / Racismo Ambiental</strong>", "CF/88 (Art. 225) + Milton Santos", "A lei garante ambiente equilibrado, mas a <em>cidadania mutilada</em> impede periferias de cobrar saneamento e proteção climática."],
              ["<strong>Educação Brasileira</strong>", "Paulo Freire (Educação Libertadora)", "A precariedade escolar nas periferias mantém o ciclo de passividade, impedindo a formação de sujeitos críticos."],
              ["<strong>Desigualdade &amp; Política</strong>", "Paulo Freire + Milton Santos", "Menos acesso ao estudo e à informação reduz a mobilização popular e perpetua o descaso do Estado."]
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Modelo de Desenvolvimento) Como articular <strong>Paulo Freire</strong> de forma produtiva em um parágrafo de Desenvolvimento 1 sobre <em>Racismo Ambiental no Brasil</em>?",
          answer: "Ligando a falta de educação crítica nas periferias à dificuldade de reconhecer e denunciar a negligência ambiental do Estado.",
          steps: "<strong>Exemplo pronto de D1 (estrutura comentada):</strong><br><em>'Em primeiro plano, a precariedade educacional nas regiões periféricas dificulta a mobilização contra as desigualdades socioambientais. Segundo o educador brasileiro Paulo Freire, em sua defesa da educação libertadora, o ensino é o instrumento capaz de promover a consciência crítica necessária para transformar a realidade. Contudo, ao serem privadas de uma formação escolar de qualidade, muitas comunidades vulneráveis enfrentam barreiras para reconhecer seus direitos e pressionar o poder público diante de enchentes, poluição e falta de saneamento. Desse modo, a negação do saber perpetua o silenciamento e naturaliza o racismo ambiental no país.'</em>"
        },
        {
          question: "(Modelo de Introdução) Como usar o <strong>Artigo 225 da Constituição Federal de 1988</strong> para abrir uma redação conectando meio ambiente e falta de representatividade?",
          answer: "Apresentando o direito constitucional e, logo em seguida, contrastando-o com a realidade excludente (conectivo adversativo: 'Entretanto', 'Contudo').",
          steps: "<strong>Exemplo pronto de Introdução:</strong><br><em>'A Constituição Federal de 1988, em seu artigo 225, assegura a todos os brasileiros o direito ao meio ambiente ecologicamente equilibrado. Entretanto, na prática, essa garantia é sistematicamente negada às populações negras e periféricas, que sofrem os maiores impactos da crise climática. Tal cenário decorre não apenas da omissão estatal em obras de saneamento, mas também da privação educacional que reduz a representatividade e o poder de protesto desses grupos.'</em>"
        }
      ],
      flashcards: [
        {
          front: "Qual conceito de Paulo Freire explica por que 'menos estudo gera menos protesto'?",
          highlight: "Educação libertadora (Pedagogia do Oprimido): promove consciência crítica para transformar a realidade",
          explanation: "Sem acesso a essa educação crítica, populações periféricas têm menos instrumentos para reconhecer e combater injustiças."
        },
        {
          front: "O que significa o conceito de 'Cidadania Mutilada', do geógrafo Milton Santos?",
          highlight: "Acesso desigual a direitos sociais e informação que cria 'cidadãos incompletos' nas periferias",
          explanation: "Esses cidadãos ficam sem meios efetivos para exigir políticas públicas de saneamento, moradia e proteção climática."
        },
        {
          front: "O que garante o Artigo 225 da Constituição Federal de 1988 e como usá-lo na argumentação?",
          highlight: "Direito de todos ao meio ambiente ecologicamente equilibrado (contraste entre lei e realidade)",
          explanation: "Mostre que a falta de instrução e representatividade impede que populações pobres e negras tenham esse direito efetivado."
        },
        {
          front: "Por que os repertórios de Paulo Freire e Milton Santos são considerados 'repertórios-chave'?",
          highlight: "Porque podem ser aplicados produtivamente em vários eixos (Educação, Meio Ambiente, Urbanização e Cidadania)",
          explanation: "Basta adaptar a explicação final (argumentação autoral) para conectá-los diretamente às palavras-chave do tema da prova."
        }
      ],
      fillblanks: [
        {
          type: "Repertório: Paulo Freire",
          template: "Segundo o educador brasileiro ___, a educação libertadora é o instrumento capaz de promover a ___ necessária para que os cidadãos reconheçam e transformem injustiças.",
          answers: ["Paulo Freire", "consciência crítica"],
          distractors: ["Milton Santos", "cidadania mutilada", "educação bancária"],
          explanation: "Na Pedagogia do Oprimido, Paulo Freire relaciona a educação libertadora à formação de consciência crítica."
        },
        {
          type: "Repertório: Milton Santos e CF/88",
          template: "Enquanto o artigo ___ da Constituição de 1988 garante o direito ao meio ambiente equilibrado, o geógrafo Milton Santos denuncia a ___, que cria cidadãos incompletos nas periferias.",
          answers: ["225", "cidadania mutilada"],
          distractors: ["149", "democracia racial", "educação bancária"],
          explanation: "O Art. 225 trata do meio ambiente, e 'cidadania mutilada' é o conceito de Milton Santos sobre a exclusão de direitos nas periferias."
        }
      ]
    },
     {
      id: "red-rep-heranca-escravocrata-trabalho",
      title: "Repertórios-Chave: Herança Escravocrata e Trabalho no Brasil",
      mindmap: {
        rootTitle: "Herança Escravocrata & Trabalho",
        rootSub: "Três sociólogos complementares (Jessé Souza, Florestan Fernandes e Ricardo Antunes) para garantir repertório produtivo na Competência 2",
        nodes: [
          {
            title: "1. Jessé Souza — A Elite do Atraso (Mais Versátil)",
            tone: "tone-lilac",
            items: [
              "<strong>Ideia-Chave:</strong> A escravidão é a base estrutural da sociedade brasileira. Ela deixou uma <strong>hierarquia moral</strong> que trata trabalhadores operacionais como cidadãos de segunda classe, naturalizando a exploração e a retirada de direitos e conforto.",
              "<strong>Modelo de Aplicação:</strong> <em>'Sob a ótica do sociólogo Jessé Souza, em A Elite do Atraso, a herança escravocrata consolidou uma hierarquia social que naturaliza a desvalorização de determinados trabalhadores. Essa dinâmica reflete-se contemporaneamente em [problema do tema], evidenciando que...'</em>"
            ]
          },
          {
            title: "2. Florestan Fernandes — A Integração do Negro na Sociedade de Classes (Clássico)",
            tone: "tone-amber",
            items: [
              "<strong>Ideia-Chave:</strong> A abolição formal não rompeu com a <strong>mentalidade senhorial</strong>. O capitalismo brasileiro modernizou-se mantendo relações de trabalho autoritárias, assimétricas e excludentes.",
              "<strong>Modelo de Aplicação:</strong> <em>'Conforme analisado por Florestan Fernandes em A Integração do Negro na Sociedade de Classes, a transição para o trabalho livre no Brasil não eliminou a mentalidade senhorial. Sob essa perspectiva, [problema do tema] revela a persistência de estruturas autoritárias que...'</em>"
            ]
          },
          {
            title: "3. Ricardo Antunes — O Privilégio da Servidão (Contemporâneo)",
            tone: "tone-pink",
            items: [
              "<strong>Ideia-Chave:</strong> A precarização atual (informalidade, escalas exaustivas, trabalho por aplicativos) cria uma <strong>nova forma de servidão</strong>, reduzindo o tempo livre e comprometendo a dignidade do trabalhador.",
              "<strong>Modelo de Aplicação:</strong> <em>'Na obra O Privilégio da Servidão, o sociólogo Ricardo Antunes demonstra como a precarização contemporânea submete o trabalhador a rotinas exaustivas e sem garantias. Tal cenário dialoga diretamente com [problema do tema], uma vez que...'</em>"
            ]
          },
          {
            title: "Mapa de Conexões: Onde Encaixar Cada Repertório",
            tone: "tone-indigo",
            fullWidth: true,
            table: [
              ["Possível Tema do ENEM", "Autor Mais Indicado", "Conexão Argumentativa (Gancho)"],
              ["<strong>Jornadas exaustivas / Saúde mental no trabalho</strong>", "Ricardo Antunes ou Jessé Souza", "A visão de que o descanso é 'preguiça' e a cobrança excessiva adoecem o trabalhador e violam o direito ao lazer."],
              ["<strong>Precarização / Uberização / Informalidade</strong>", "Ricardo Antunes", "A flexibilização sem direitos reproduz uma lógica de servidão moderna disfarçada de autonomia."],
              ["<strong>Desvalorização do trabalho manual ou de serviços</strong>", "Jessé Souza", "O desprezo histórico por funções operacionais mantém salários baixos e condições degradantes."],
              ["<strong>Desigualdade social e racismo estrutural</strong>", "Florestan Fernandes", "A ausência de políticas de reparação pós-abolição perpetua a concentração da população negra em subempregos."],
              ["<strong>Invisibilidade do trabalho doméstico e de cuidado</strong>", "Jessé Souza ou Florestan Fernandes", "A naturalização do trabalho servil mantém o cuidado desvalorizado e historicamente associado à subalternidade."]
            ],
            formula: "<strong>Regra da Produtividade (C2):</strong> Nunca cite o autor e encerre o parágrafo! Conecte-o ao tema no período seguinte usando: <em>'De maneira análoga...'</em>, <em>'Sob essa ótica...'</em> ou <em>'Essa herança explica por que...'</em>"
          }
        ]
      },
      practice: [
        {
          question: "(Modelo de Desenvolvimento 1) Como aplicar <strong>Ricardo Antunes</strong> de forma produtiva em um tema sobre <em>Os desafios da precarização e das jornadas exaustivas no Brasil contemporâneo</em>?",
          answer: "Conectando o conceito de 'privilégio da servidão' à rotina sem garantias e ao adoecimento físico e mental dos trabalhadores.",
          steps: "<strong>Exemplo pronto de D1:</strong><br><em>'Em primeiro plano, a flexibilização das leis trabalhistas e a expansão das plataformas digitais intensificaram a vulnerabilidade do trabalhador brasileiro. Na obra O Privilégio da Servidão, o sociólogo Ricardo Antunes demonstra como a precarização contemporânea submete profissionais a rotinas exaustivas e sem garantias, criando uma servidão moderna disfarçada de autonomia. De maneira análoga, entregadores, motoristas e trabalhadores em escalas extenuantes veem seu tempo de lazer reduzido, o que favorece o adoecimento mental e compromete a dignidade humana. Assim, a ausência de limites claros nas novas relações laborais aprofunda a exploração.'</em>"
        },
        {
          question: "(Modelo de Desenvolvimento 2) Como articular <strong>Jessé Souza</strong> ou <strong>Florestan Fernandes</strong> em um tema sobre <em>A invisibilidade do trabalho doméstico e de cuidado no Brasil</em>?",
          answer: "Explicando como a herança escravocrata e a mentalidade senhorial naturalizaram o desprezo por funções ligadas ao cuidado e ao serviço manual.",
          steps: "<strong>Exemplo pronto de D2:</strong><br><em>'Ademais, a desvalorização histórica das atividades de cuidado e do trabalho doméstico possui raízes profundas na formação social do país. Sob a ótica do sociólogo Jessé Souza, em A Elite do Atraso, a herança escravocrata consolidou uma hierarquia moral que trata trabalhadores operacionais como cidadãos de segunda classe. Essa herança explica por que o trabalho doméstico — exercido majoritariamente por mulheres negras — ainda enfrenta baixa remuneração, informalidade e invisibilidade social, perpetuando privilégios históricos e desigualdades estruturais.'</em>"
        }
      ],
      flashcards: [
        {
          front: "Qual é a tese central de Jessé Souza em 'A Elite do Atraso' para temas de trabalho e desigualdade?",
          highlight: "A escravidão deixou uma hierarquia moral que trata trabalhadores operacionais como cidadãos de segunda classe",
          explanation: "É o repertório mais versátil do bloco: serve para trabalho manual, jornadas exaustivas, trabalho doméstico e desigualdade."
        },
        {
          front: "Como usar Florestan Fernandes ('A Integração do Negro na Sociedade de Classes') em temas sobre trabalho no Brasil?",
          highlight: "A abolição formal não eliminou a mentalidade senhorial nem as relações de trabalho autoritárias e excludentes",
          explanation: "Excelente para conectar a ausência de reparação pós-abolição à concentração da população negra em subempregos."
        },
        {
          front: "O que Ricardo Antunes denuncia na obra 'O Privilégio da Servidão'?",
          highlight: "A precarização contemporânea (informalidade, aplicativos e escalas exaustivas) gera uma nova forma de servidão",
          explanation: "Ideal para temas de uberização, flexibilização trabalhista, saúde mental no trabalho e perda do tempo livre."
        },
        {
          front: "Qual erro faz o corretor penalizar um bom repertório como 'improdutivo' na Competência 2?",
          highlight: "Apenas citar o autor/obra e encerrar o parágrafo sem conectar a ideia ao problema específico da proposta",
          explanation: "Sempre inclua um período seguinte fazendo a ponte com conectivos como 'Sob essa ótica...', 'De maneira análoga...' ou 'Essa herança explica por que...'."
        }
      ],
      fillblanks: [
        {
          type: "Repertório: Jessé Souza",
          template: "Em 'A Elite do Atraso', o sociólogo ___ explica que a herança escravocrata criou uma ___ que naturaliza a desvalorização de trabalhadores operacionais.",
          answers: ["Jessé Souza", "hierarquia moral"],
          distractors: ["Ricardo Antunes", "servidão digital", "cidadania mutilada"],
          explanation: "Jessé Souza aponta a escravidão como base estrutural que divide a sociedade e rebaixa trabalhadores manuais e de serviços."
        },
          {
        type: "Repertório: Florestan Fernandes",
        template: "Segundo Florestan Fernandes, em 'A Integração do Negro na Sociedade de Classes', ...",
        answers: ["mentalidade senhorial", "excludentes"],
        distractors: ["autonomia digital", "igualitárias", "consciência crítica"],
        explanation: "Florestan Fernandes analisa como a <span class='term-hl'>mentalidade senhorial</span> e estruturas <span class='term-hl'>excludentes</span> persistiram após a abolição."
      }
    ]
  }
  ]
});
