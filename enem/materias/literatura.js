/* ============================================================================
   MATÉRIA: Literatura
   Para adicionar novos tópicos, basta inserir blocos { ... } em topics: [ ]
   ============================================================================ */
STUDY_DATA.push({
  id: "literatura",
  name: "Literatura",
  icon: "📚",
  accent: "#B88A14",
  accentBg: "#FDF1C4",
  topics: [{
      id: "lit-introducao-generos-prosa",
      title: "Conceito de Literatura, Gêneros Literários e Prosa",
      mindmap: {
        rootTitle: "Fundamentos da Literatura",
        rootSub: "A arte da palavra: linguagem conotativa, classificação dos gêneros literários e as características da prosa",
        nodes: [
          {
            title: "O que é Literatura? (Origem & Conceito)",
            tone: "tone-lilac",
            items: [
              "<strong>Origem do Termo:</strong> Vem do latim <em>littera</em> ('letra'). Até o século XVIII, designava qualquer conhecimento registrado por escrito; a partir do século XIX, consolidou-se como a <strong>arte da palavra</strong>.",
              "<strong>Criação vs. Realidade:</strong> O texto literário não tem o compromisso de copiar os fatos exatamente como ocorreram, mas de <strong>recriar a realidade</strong> com verossimilhança (coerência interna), despertando reflexão e emoção.",
              "<strong>'Segundas Intenções':</strong> Diferentemente de textos utilitários, a literatura trabalha com múltiplos sentidos (<em>plurissignificação</em>), subtextos e efeitos estéticos — a forma como algo é dito importa tanto quanto o que é dito."
            ]
          },
          {
            title: "Texto Literário × Texto Não Literário",
            tone: "tone-amber",
            fullWidth: true,
            table: [
              ["Critério", "Texto Literário", "Texto Não Literário"],
              ["<strong>Linguagem</strong>", "<strong>Conotativa</strong> (figurada, simbólica, aberta a múltiplas interpretações).", "<strong>Denotativa</strong> (literal, sentido de dicionário, objetiva)."],
              ["<strong>Objetivo Principal</strong>", "Estético, expressivo e reflexivo ('a linguagem é um show à parte').", "Prático e informativo (noticiar, instruir, conceituar ou normatizar)."],
              ["<strong>Exemplos</strong>", "Poemas (como Manuel Bandeira), romances, contos, crônicas e peças teatrais.", "Verbetes técnicos, notícias, bulas, manuais e definições oficiais (ex.: ANTT)."]
            ]
          },
          {
            title: "Gêneros Literários (Classificação de Aristóteles)",
            tone: "tone-indigo",
            fullWidth: true,
            items: [
              "<strong>Por que classificar?</strong> Os gêneros literários agrupam obras que compartilham traços estruturais e comunicativos semelhantes. A divisão clássica nasce na Grécia Antiga, com <strong>Aristóteles</strong>."
            ],
            table: [
              ["Gênero", "Fórmula de Aristóteles", "Características Principais", "Exemplos"],
              ["<strong>Lírico</strong>", "Palavra cantada", "Predomínio da <strong>subjetividade</strong>, expressão de emoções, musicalidade e presença do <em>eu lírico</em> (geralmente em 1ª pessoa).", "Poemas, sonetos e letras de música."],
              ["<strong>Épico</strong> (e Narrativo)", "Palavra narrada", "Relato em <strong>3ª pessoa</strong> de grandes feitos heroicos e aventuras de um povo; hoje desdobrado no gênero narrativo moderno.", "<em>Os Lusíadas</em> (Camões), <em>Ilíada</em>, <em>Odisseia</em>."],
              ["<strong>Dramático</strong>", "Palavra representada", "Texto escrito para <strong>encenação teatral</strong>, estruturado em diálogos e rubricas (indicações de cena), sem narrador.", "Tragédias, comédias e dramas (ex.: <em>O Pagador de Promessas</em>)."]
            ]
          },
          {
            title: "Prosa × Poesia",
            tone: "tone-emerald",
            items: [
              "<strong>Origem da Prosa:</strong> Deriva do latim <em>prosa oratio</em> ('discurso direto, contínuo'), escrito em linhas corridas e dividido em <strong>parágrafos</strong> — historicamente mais recente do que a poesia.",
              "<strong>Poesia (em verso):</strong> Organiza-se em versos e estrofes, explorando ritmo, sonoridade e invenção vocabular (como o neologismo <em>'teadorar'</em> em Manuel Bandeira).",
              "<strong>Atenção no ENEM:</strong> <em>Prosa</em> e <em>verso</em> referem-se à <strong>forma</strong> do texto; já <em>poesia</em> diz respeito à <strong>carga estética e emotiva</strong> — por isso existe <strong>prosa poética</strong> (texto em parágrafos com forte lirismo, como nos contos de Eduardo Galeano)."
            ]
          },
          {
            title: "Modalidades & Características da Prosa",
            tone: "tone-pink",
            items: [
              "<strong>Prosa Demonstrativa (ou Dissertativa):</strong> Voltada à exposição de ideias, explicações ou defesa de pontos de vista (ensaios, textos argumentativos).",
              "<strong>Prosa Narrativa:</strong> Constrói uma história com enredo, personagens, tempo, espaço e <strong>narrador</strong> (romances como <em>Dom Casmurro</em>, contos, novelas e crônicas).",
              "<strong>Olhar para o Exterior & Conotação:</strong> Enquanto o texto lírico costuma voltar-se para o mundo interior, a prosa narrativa volta o olhar para o exterior (ações, conflitos e sociedade) e frequentemente revela sua força simbólica e conotativa no desfecho."
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo ENEM) Compare dois trechos sobre o mesmo objeto:<br><strong>Texto I:</strong> 'Trem: conjunto de veículos, locomotivas e vagões, que formam uma composição ferroviária.' (ANTT)<br><strong>Texto II:</strong> 'Café com pão / Café com pão / Virge Maria que foi isto maquinista?' (Manuel Bandeira)<br>A principal diferença de natureza textual entre os dois fragmentos reside no fato de que o Texto II:<br>a) emprega linguagem estritamente denotativa para explicar o funcionamento mecânico das ferrovias.<br>b) utiliza recursos expressivos e sonoros (conotação e ritmo) para recriar poeticamente a sensação do movimento do trem.<br>c) tem como finalidade exclusiva informar os passageiros sobre normas oficiais de circulação.<br>d) pertence ao gênero dramático, pois apresenta rubricas detalhadas para encenação teatral.<br>e) elimina qualquer subjetividade para preservar a neutralidade científica do vocabulário.",
          answer: "b) utiliza recursos expressivos e sonoros (conotação e ritmo) para recriar poeticamente a sensação do movimento do trem.",
          steps: "<strong>1. Identificar o tipo de texto:</strong><br>O Texto I é <strong>não literário</strong> (definição técnica e denotativa da ANTT). O Texto II é <strong>literário</strong> (poema de Manuel Bandeira).<br><br><strong>2. Analisar o recurso literário:</strong><br>No poema, a repetição rítmica ('Café com pão') imita o barulho do trem nos trilhos — a linguagem deixa de apenas informar para produzir efeito estético.<br><br><strong>Gabarito: B</strong>"
        },
        {
          question: "(Estilo ENEM) Leia o fragmento teatral de Dias Gomes (<em>O Pagador de Promessas</em>):<br><em>ZÉ (Olhando a igreja): É essa. Só pode ser essa.<br>(Rosa para também, junto aos degraus, cansada, enfastiada...)<br>ROSA: E agora? Está fechada.</em><br>De acordo com a classificação clássica de Aristóteles, esse texto pertence ao gênero:<br>a) lírico, por expressar exclusivamente os sentimentos íntimos de um eu lírico em versos rimados.<br>b) épico, por narrar em terceira pessoa os feitos heroicos de uma nação inteira.<br>c) dramático, pois foi concebido para ser encenado, estruturando-se por meio de diálogos e rubricas cênicas.<br>d) dissertativo-argumentativo, por defender uma tese histórica sem presença de personagens.<br>e) jornalístico, por relatar de modo imparcial um acontecimento urbano.",
          answer: "c) dramático, pois foi concebido para ser encenado, estruturando-se por meio de diálogos e rubricas cênicas.",
          steps: "<strong>1. Observar a estrutura formal:</strong><br>Não há narrador contando a história; o texto avança pelas falas diretas das personagens (Zé e Rosa) e pelas indicações entre parênteses (<em>rubricas</em>) que orientam a atuação.<br><br><strong>2. Conectar à teoria de Aristóteles:</strong><br>Trata-se da 'palavra representada', característica definidora do <strong>gênero dramático</strong>.<br><br><strong>Gabarito: C</strong>"
        },
        {
          question: "(Estilo ENEM) No texto 'A Função da Arte/1', de Eduardo Galeano, um menino vê o mar pela primeira vez e, maravilhado diante de sua imensidão, pede ao pai: 'Me ajuda a olhar!'. Embora escrito em parágrafos (prosa), esse texto é profundamente literário porque:<br>a) apresenta dados geográficos e oceanográficos precisos sobre o litoral sul-americano.<br>b) restringe-se ao sentido literal da visão biológica, sem sugerir reflexões simbólicas.<br>c) constrói uma narrativa breve cujo desfecho carrega forte sentido conotativo, revelando a arte como forma de ampliar nossa percepção do mundo.<br>d) segue obrigatoriamente a métrica fixa e a rima alternada dos poemas épicos clássicos.<br>e) exemplifica uma prosa demonstrativa voltada apenas para manuais escolares.",
          answer: "c) constrói uma narrativa breve cujo desfecho carrega forte sentido conotativo, revelando a arte como forma de ampliar nossa percepção do mundo.",
          steps: "<strong>1. Compreender a prosa literária:</strong><br>Mesmo sem versos, a prosa literária utiliza a <strong>conotação</strong> — muitas vezes condensada no final do texto.<br><br><strong>2. Interpretar o desfecho:</strong><br>'Me ajuda a olhar!' ultrapassa o sentido literal de enxergar: simboliza a própria função da arte e da literatura de nos ensinar a perceber a beleza e o sentido das coisas.<br><br><strong>Gabarito: C</strong>"
        }
      ],
      flashcards: [
        {
          front: "Qual é a principal diferença de linguagem entre o texto literário e o texto não literário?",
          highlight: "Literário = linguagem conotativa; Não literário = linguagem denotativa",
          explanation: "O texto literário explora sentidos figurados, plurissignificação e efeitos estéticos; o não literário prioriza a objetividade e a informação direta."
        },
        {
          front: "Como o conceito de 'Literatura' evoluiu entre os séculos XVIII e XIX?",
          highlight: "De qualquer saber escrito (séc. XVIII) para a arte da palavra (séc. XIX)",
          explanation: "A palavra vem do latim littera (letra), mas só no século XIX passou a designar especificamente a criação artística com a linguagem."
        },
        {
          front: "Na divisão de Aristóteles, o que caracteriza o Gênero Lírico ('palavra cantada')?",
          highlight: "Subjetividade, expressão de emoções e musicalidade",
          explanation: "Na Antiguidade, era acompanhado pela lira; destaca-se pela presença do eu lírico voltado para o mundo interior."
        },
        {
          front: "O que define o Gênero Épico ('palavra narrada')?",
          highlight: "Narrativa em 3ª pessoa sobre grandes feitos heroicos de um povo ou herói",
          explanation: "Envolve aventuras grandiosas e tom solene, como em Os Lusíadas, de Luís de Camões."
        },
        {
          front: "Como identificar rapidamente um texto do Gênero Dramático ('palavra representada')?",
          highlight: "Feito para encenação, estruturado em diálogos e rubricas (indicações de cena)",
          explanation: "Não depende de um narrador; a ação acontece diretamente pelas falas e movimentos das personagens (tragédias e comédias)."
        },
        {
          front: "Qual é a origem da palavra 'prosa' e como ela se organiza visualmente?",
          highlight: "Do latim prosa oratio ('discurso direto'), organizada em linhas contínuas e parágrafos",
          explanation: "Diferencia-se estruturalmente do texto em verso (estrofes e ritmo versificado) e surgiu historicamente depois da poesia."
        },
        {
          front: "É verdade que todo texto em prosa é não literário e toda poesia precisa ter versos?",
          highlight: "Não! Existe prosa literária (romances, contos) e até prosa poética",
          explanation: "Prosa e verso são formas de organização na página; já o caráter literário ou poético depende do trabalho estético e conotativo da linguagem."
        },
        {
          front: "Quais são as duas grandes modalidades de prosa estudadas na teoria literária?",
          highlight: "Prosa narrativa (conta histórias) e prosa demonstrativa (expõe/defende ideias)",
          explanation: "A narrativa foca ações, personagens e narrador (ex.: Dom Casmurro); a demonstrativa foca explicação e argumentação."
        }
      ],
      fillblanks: [
        {
          type: "Conceito de Literatura (Linguagem)",
          template: "Enquanto o texto não literário prioriza a linguagem ___ com finalidade informativa, o texto literário explora a linguagem ___ para criar múltiplos sentidos e efeitos estéticos.",
          answers: ["denotativa", "conotativa"],
          distractors: ["dramática", "épica", "científica"],
          explanation: "Denotação é o sentido literal (dicionário); conotação é o sentido figurado e expressivo, típico da literatura."
        },
        {
          type: "Gêneros Literários (Aristóteles)",
          template: "Na classificação clássica de Aristóteles, o gênero ___ corresponde à 'palavra cantada' marcada pela subjetividade, enquanto o gênero ___ corresponde à 'palavra representada' voltada para o teatro.",
          answers: ["lírico", "dramático"],
          distractors: ["épico", "jornalístico", "demonstrativo"],
          explanation: "Lírico = emoção e musicalidade; Dramático = texto escrito para encenação com diálogos e rubricas."
        },
        {
          type: "Gênero Épico (Características)",
          template: "O gênero épico, exemplificado por 'Os Lusíadas' de Camões, caracteriza-se por ser um texto narrado em ___ que relata grandes feitos heroicos e ___ de um povo.",
          answers: ["3ª pessoa", "aventuras"],
          distractors: ["1ª pessoa", "rubricas teatrais", "definições técnicas"],
          explanation: "A epopeia narra em 3ª pessoa façanhas grandiosas e aventuras coletivas ou heroicas."
        },
        {
          type: "Gênero Dramático (Estrutura)",
          template: "Por ser produzido para encenação no palco, o texto dramático dispensa o narrador e apoia-se nas falas das personagens e nas ___, que indicam gestos, emoções e movimentos em cena.",
          answers: ["rubricas"],
          distractors: ["estrofes", "rimas", "citações"],
          explanation: "Rubricas (geralmente entre parênteses ou em itálico) orientam atores e diretores sobre como a cena deve acontecer."
        },
        {
          type: "Prosa (Origem e História)",
          template: "A palavra 'prosa' vem do latim 'prosa oratio', que indica um discurso contínuo sem versificação; historicamente, a prosa é ___ do que a ___.",
          answers: ["mais recente", "poesia"],
          distractors: ["mais antiga", "tragédia", "epopeia"],
          explanation: "A tradição poética oral (cantada/versificada) precedeu o desenvolvimento dos textos literários em prosa."
        },
        {
          type: "Prosa Literária (Recursos)",
          template: "Em textos de prosa narrativa literária, como o conto 'A Função da Arte/1' de Eduardo Galeano, o narrador volta-se ao exterior e costuma concentrar a força da ___ no ___ do texto.",
          answers: ["conotação", "final"],
          distractors: ["denotação", "título técnico", "índice"],
          explanation: "O desfecho ('Me ajuda a olhar!') condensa o sentido simbólico e conotativo de toda a narrativa."
        },
        {
      id: "lit-generos-narrativos",
      title: "Gêneros Narrativos: Novela, Fábula, Conto de Fadas e Biográficos",
      mindmap: {
        rootTitle: "Gêneros Narrativos",
        rootSub: "Características de novela, fábula, conto de fadas, autobiografia, biografia e carta",
        nodes: [
          {
            title: "1. Novela",
            tone: "tone-lilac",
            items: [
              "<strong>Posição literária:</strong> Situa-se entre o <span class='term-hl'>romance</span> (mais longo e complexo) e o <span class='term-hl'>conto</span> (mais curto e concentrado).",
              "<strong>Estrutura:</strong> Diversos capítulos que incentivam a curiosidade, <span class='term-hl'>enredo linear</span>, linguagem objetiva, tempo cronológico aliado ao espaço e número reduzido de personagens (ex.: <em>O Alienista</em>, de Machado de Assis)."
            ]
          },
          {
            title: "2. Fábula",
            tone: "tone-emerald",
            items: [
              "<strong>Narrativa alegórica:</strong> História curta que costuma personificar animais para retratar atitudes humanas (ex.: <em>A raposa e as uvas</em>, de Esopo).",
              "<strong>Ensinamento:</strong> Sempre encerra com uma <span class='term-hl'>moral da história</span> explícita ou implícita."
            ]
          },
          {
            title: "3. Conto de Fadas e Outros Gêneros",
            tone: "tone-amber",
            fullWidth: true,
            items: [
              "<strong>Conto de fadas:</strong> Personagens fantásticas (fadas, bruxas, monstros), <span class='term-hl'>conflitos existenciais</span> (realização pessoal), enfrentamento de obstáculos e <span class='term-hl'>final feliz</span>.",
              "<strong>Memória e correspondência:</strong> <span class='term-hl'>Autobiografia</span> (narrativa da própria vida em 1ª pessoa), <span class='term-hl'>biografia</span> (vida de outra pessoa escrita por um terceiro) e <span class='term-hl'>carta/epístola</span> (comunicação escrita direta)."
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo ENEM) Em uma narrativa curta, animais agem e falam como seres humanos, culminando na frase 'É fácil desdenhar daquilo que não se alcança'. Qual gênero literário está representado?",
          answer: "Fábula.",
          steps: "A personificação de animais unida a uma lição final (moral da história) caracteriza a fábula."
        }
      ],
      flashcards: [
        {
          front: "Qual é a principal característica estrutural da novela em comparação ao romance e ao conto?",
          highlight: "Extensão intermediária, capítulos que incentivam a curiosidade e enredo linear",
          explanation: "Na novela, o tempo costuma ser cronológico e o número de personagens é mais reduzido que no romance."
        },
        {
          front: "O que diferencia uma autobiografia de uma biografia?",
          highlight: "Na autobiografia, o autor narra a própria vida; na biografia, um terceiro narra a vida de alguém",
          explanation: "Ambas pertencem ao campo dos relatos de memória e não ficção."
        }
      ],
      fillblanks: [
        {
          type: "Gêneros Narrativos",
          template: "A ___ costuma usar animais personificados para transmitir uma ___ da história, enquanto o ___ envolve seres fantásticos e geralmente termina com um final feliz.",
          answers: ["fábula", "moral", "conto de fadas"],
          distractors: ["novela", "biografia", "crônica"],
          explanation: "A fábula foca no ensinamento moral; o conto de fadas articula fantasia, obstáculos e realização pessoal."
        }
      ],
      vestibular: [
        {
          statement: "No texto 'A raposa e as uvas', de Esopo, a personagem desiste de alcançar os frutos e afirma que eles estariam azedos. O gênero literário desse texto caracteriza-se principalmente por:",
          options: [
            "apresentar enredo longo com múltiplos núcleos simultâneos.",
            "utilizar personagens animais personificados para conduzir a uma moral da história.",
            "narrar em primeira pessoa a trajetória real do autor.",
            "exigir a presença obrigatória de fadas e bruxas.",
            "substituir a prosa pela métrica épica clássica."
          ],
          correctIndex: 1,
          explanation: "A <span class='term-hl'>fábula</span> emprega alegoria com animais para ilustrar comportamentos humanos e encerrar com uma <span class='term-hl'>moral</span>."
        },
        {
          statement: "Em relação à organização estrutural da novela literária, é correto afirmar que ela:",
          options: [
            "possui apenas um parágrafo e não admite divisão em capítulos.",
            "situa-se entre o romance e o conto, com enredo linear e capítulos que estimulam a curiosidade.",
            "dispensa qualquer relação entre tempo cronológico e espaço.",
            "é sempre escrita em forma de carta direcionada ao leitor.",
            "reúne necessariamente centenas de personagens principais."
          ],
          correctIndex: 1,
          explanation: "A <span class='term-hl'>novela</span> ocupa posição intermediária entre o conto e o romance, mantendo <span class='term-hl'>enredo linear</span> e linguagem objetiva."
        },
        {
          statement: "Os contos de fadas tradicionais preservam uma estrutura recorrente que combina:",
          options: [
            "personagens fantásticos, enfrentamento de obstáculos, conflitos existenciais e final feliz.",
            "relatos históricos documentados sem elementos imaginários.",
            "ausência total de conflito entre bem e mal.",
            "uso exclusivo de linguagem técnica e científica.",
            "foco restrito na crítica política contemporânea."
          ],
          correctIndex: 0,
          explanation: "O <span class='term-hl'>conto de fadas</span> une o maravilhoso (fadas, bruxas, monstros) à superação de desafios e ao <span class='term-hl'>final feliz</span>."
        },
        {
          statement: "Obras como 'Rita Lee: uma autobiografia' e 'Leonardo da Vinci', de Walter Isaacson, ilustram respectivamente:",
          options: [
            "fábula e conto de fadas.",
            "autobiografia e biografia.",
            "novela e epopeia.",
            "drama e sátira.",
            "carta e soneto."
          ],
          correctIndex: 1,
          explanation: "Na <span class='term-hl'>autobiografia</span>, a própria pessoa conta sua trajetória; na <span class='term-hl'>biografia</span>, outro autor investiga e narra a vida do biografado."
        },
        {
          statement: "A novela 'O Alienista', de Machado de Assis, aproxima-se da definição clássica de novela por:",
          options: [
            "ter extensão intermediária, enredo concentrado em um eixo principal e divisões que conduzem a leitura.",
            "apresentar apenas diálogos teatrais sem narrador.",
            "ser uma coleção de cartas pessoais trocadas entre amigos.",
            "evitar qualquer crítica ao comportamento humano.",
            "utilizar animais falantes como personagens centrais."
          ],
          correctIndex: 0,
          explanation: "Na <span class='term-hl'>novela</span>, a narrativa mantém agilidade, foco temático e progressão clara de capítulos."
        }
      ]
    },
    {
      id: "lit-humanismo",
      title: "Humanismo",
      mindmap: {
        rootTitle: "Humanismo (Séc. XV)",
        rootSub: "Transição entre a Idade Média e o Renascimento em Portugal",
        nodes: [
          {
            title: "1. Contexto e Características",
            tone: "tone-lilac",
            items: [
              "<strong>Transição:</strong> Passagem do <span class='term-hl'>teocentrismo</span> medieval para o <span class='term-hl'>antropocentrismo</span> renascentista.",
              "<strong>Valorização humana:</strong> A razão, o equilíbrio clássico e a observação da realidade ganham espaço ao lado da religiosidade.",
              "<strong>Marco inicial (Portugal):</strong> Nomeação de <span class='term-hl'>Fernão Lopes</span> como cronista-mor da Torre do Tombo (1418)."
            ]
          },
          {
            title: "2. Produções Principais",
            tone: "tone-emerald",
            items: [
              "<strong>Crônicas historiográficas:</strong> <span class='term-hl'>Fernão Lopes</span> analisa fatos com rigor documental e destaque para a participação popular.",
              "<strong>Poesia palaciana:</strong> Reunida no <em>Cancioneiro Geral</em> de Garcia de Resende, separa a poesia da música.",
              "<strong>Teatro (Auto e Farsa):</strong> <span class='term-hl'>Gil Vicente</span> critica vícios da sociedade (clero, nobreza e povo) em peças alegóricas e satíricas."
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo ENEM) Por que o Humanismo é chamado de período de transição na literatura portuguesa?",
          answer: "Porque combina elementos medievais (como a fé cristã) com valores renascentistas (como o antropocentrismo e a razão).",
          steps: "O movimento marca a passagem gradual da visão teocêntrica da Idade Média para a valorização do ser humano típica do Renascimento."
        }
      ],
      flashcards: [
        {
          front: "Qual é a principal diferença entre a poesia do Trovadorismo e a poesia palaciana do Humanismo?",
          highlight: "No Humanismo, a poesia se separa da música",
          explanation: "As cantigas medievais eram feitas para serem cantadas; a poesia palaciana do Cancioneiro Geral foi composta para declamação e leitura."
        },
        {
          front: "Qual é o objetivo central das críticas presentes nos autos e farsas de Gil Vicente?",
          highlight: "Criticar vícios morais e sociais de todas as classes (clero, nobreza e povo)",
          explanation: "Gil Vicente usava o humor e a alegoria para moralizar e retratar os costumes da sociedade portuguesa."
        }
      ],
      fillblanks: [
        {
          type: "Humanismo Português",
          template: "O Humanismo marca a transição do ___ medieval para o ___ renascentista, tendo em ___ o grande nome do teatro satírico e moralizante.",
          answers: ["teocentrismo", "antropocentrismo", "Gil Vicente"],
          distractors: ["paganismo", "cientificismo", "Luís de Camões"],
          explanation: "A mudança de eixo filosófico e o teatro vicentino definem o período em Portugal."
        }
      ],
      vestibular: [
        {
          statement: "O Humanismo português do século XV é tradicionalmente compreendido como um momento de transição cultural porque:",
          options: [
            "elimina completamente toda influência religiosa cristã da sociedade.",
            "articula a transição do teocentrismo medieval para o antropocentrismo renascentista.",
            "antecipa a estética industrial do século XIX.",
            "rejeita qualquer registro historiográfico em língua portuguesa.",
            "substitui o teatro pela epopeia clássica em latim."
          ],
          correctIndex: 1,
          explanation: "O <span class='term-hl'>Humanismo</span> mantém marcas medievais enquanto introduz a valorização do <span class='term-hl'>antropocentrismo</span> e da razão."
        },
        {
          statement: "Na obra dramática de Gil Vicente, como os autos e as farsas, o recurso à alegoria e ao humor serve principalmente para:",
          options: [
            "defender a infalibilidade moral da nobreza e do alto clero.",
            "criticar vícios e desvios de comportamento de diversos grupos sociais.",
            "narrar apenas batalhas navais do Império Romano.",
            "descrever a vida idealizada de pastores na Arcádia.",
            "promover a separação imediata entre Portugal e o Atlântico."
          ],
          correctIndex: 1,
          explanation: "O teatro de <span class='term-hl'>Gil Vicente</span> expõe falhas morais de toda a hierarquia social com intenção crítica e moralizante."
        },
        {
          statement: "A historiografia de Fernão Lopes, considerada marco inicial do Humanismo em Portugal, inovou em relação às crônicas medievais anteriores ao:",
          options: [
            "basear-se exclusivamente em mitos gregos sobre a fundação de Lisboa.",
            "buscar maior rigor documental e incluir o povo como agente histórico relevante.",
            "limitar os relatos aos feitos privados da família real sem contexto social.",
            "escrever apenas em verso musical acompanhado por alaúde.",
            "ignorar as crises políticas e sucessórias do século XIV."
          ],
          correctIndex: 1,
          explanation: "<span class='term-hl'>Fernão Lopes</span> valorizou fontes documentais e destacou o papel coletivo do <span class='term-hl'>povo</span> na história."
        },
        {
          statement: "A chamada poesia palaciana, reunida no Cancioneiro Geral por Garcia de Resende, diferencia-se das cantigas trovadorescas sobretudo por:",
          options: [
            "desvincular o texto poético do acompanhamento musical.",
            "abandonar totalmente a corte e o ambiente urbano.",
            "utilizar somente o verso livre modernista.",
            "proibir qualquer referência ao amor ou à sátira.",
            "retornar ao formato exclusivo de novela de cavalaria."
          ],
          correctIndex: 0,
          explanation: "No <span class='term-hl'>Humanismo</span>, a poesia palaciana passa a existir de forma autônoma, separada da música."
        },
        {
          statement: "Em uma leitura contextualizada do Humanismo, o resgate de referências da Antiguidade Clássica e o foco na experiência humana preparam diretamente o terreno para:",
          options: [
            "o Classicismo e o Renascimento.",
            "o Trovadorismo medieval.",
            "o Realismo industrial.",
            "o Parnasianismo brasileiro.",
            "o Romantismo indianista."
          ],
          correctIndex: 0,
          explanation: "O <span class='term-hl'>Humanismo</span> funciona como ponte histórica para a consolidação estética do <span class='term-hl'>Renascimento</span>."
        }
      ]
    }
  ]
  }
]
});
