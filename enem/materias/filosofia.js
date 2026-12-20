/* ============================================================================
   MATÉRIA: Filosofia
   Para adicionar novos tópicos, basta inserir blocos { ... } em topics: [ ]
   ============================================================================ */
STUDY_DATA.push({
  id: "filosofia",
  name: "Filosofia",
  icon: "🦉",
  accent: "#6B5B95",
  accentBg: "#EAE6F5",
  topics: [
    {
      id: "filo-surgimento",
      title: "O Surgimento da Filosofia",
      mindmap: {
        rootTitle: "Surgimento da Filosofia",
        rootSub: "A passagem do Mito ao Logos na Grécia Antiga e as condições históricas da Pólis",
        nodes: [
          {
            title: "O que é Filosofia? (Etimologia & Atitude)",
            tone: "tone-lilac",
            fullWidth: true,
            items: [
              "<strong>Origem da Palavra:</strong> Do grego <em>Philo</em> (amizade, amor) + <em>Sophia</em> (sabedoria) ⇒ 'amor à sabedoria'.",
              "<strong><span class=\"term-hl\">Episteme</span> × <span class=\"term-hl\">Doxa</span>:</strong> A filosofia busca superar a <span class=\"term-hl\">doxa</span> (opinião comum, sem fundamento crítico) para alcançar a <span class=\"term-hl\">episteme</span> (conhecimento racional, rigoroso e justificado).",
              "<strong>Características Essenciais:</strong> Uso da razão (<em><span class=\"term-hl\">Logos</span></em>), método baseado na <span class=\"term-hl\">dúvida radical</span>, observação sistemática da natureza e recusa de respostas prontas baseadas apenas na tradição."
            ]
          },
          {
            title: "Passagem do Mito ao Logos (Comparativo)",
            tone: "tone-indigo",
            fullWidth: true,
            items: [
              "<strong>Debate Histórico:</strong> Alguns pensadores falaram em <em>ruptura</em> ('milagre grego'), mas a visão atual destaca a <span class=\"term-hl\">continuidade</span>, pois a filosofia grega herdou saberes matemáticos, astronômicos e culturais de povos orientais (egípcios e mesopotâmicos)."
            ],
            table: [
              ["Critério", "Pensamento Mítico", "Pensamento Filosófico"],
              ["<strong>Explicação do Universo</strong>", "<span class=\"term-hl\">Cosmogonia</span> (origem do mundo por ação de deuses).", "<span class=\"term-hl\">Cosmologia</span> (ordem racional e natural do universo)."],
              ["<strong>Origem das Coisas</strong>", "<span class=\"term-hl\">Teogonia</span> (genealogia e disputas divinas).", "Explicações naturais (causas lógicas e observáveis)."],
              ["<strong>Critério de Verdade</strong>", "Autoridade (poetas como Homero e Hesíodo; não se questiona).", "Razão (<span class=\"term-hl\">Logos</span>): argumentação, debate e demonstração."]
            ]
          },
          {
            title: "Por que na Grécia? (Condições Materiais & Pólis)",
            tone: "tone-emerald",
            fullWidth: true,
            items: [
              "<strong>Fatores Históricos:</strong> Expansão do <span class=\"term-hl\">comércio marítimo</span> (contato com diferentes culturas e crenças), invenção da <span class=\"term-hl\">moeda</span> (pensamento abstrato/simbólico), surgimento da <span class=\"term-hl\">democracia e cidadania</span> e desenvolvimento da <span class=\"term-hl\">Pólis</span> (cidade-Estado).",
              "<strong>Racionalização do Espaço na Pólis:</strong><br>• <em>Khora:</em> área rural (agricultura).<br>• <em>Ástey:</em> área urbana (cercada por muralhas).<br>• <em>Acrópole:</em> parte alta (templos e proteção).<br>• <em><span class=\"term-hl\">Ágora</span>:</em> praça pública, coração da democracia, do debate político e do exercício da razão.<br>• <em>Necrópole:</em> espaço destinado aos mortos (fora do centro urbano)."
            ]
          }
        ]
      },
      practice: [
        {
          question: "(ENEM) 'A filosofia grega parece começar com uma ideia absurda, com a proposição: a água é a origem e a matriz de todas as coisas. Será mesmo necessário deter-nos nela e levá-la a sério? Sim, e por três razões: em primeiro lugar, porque essa proposição enuncia algo sobre a origem das coisas; em segundo lugar, porque o faz sem imagem e fabulação; e enfim, em terceiro lugar, porque nela, embora apenas em estado de crisálida, está contido o pensamento: Tudo é um.' (F. Nietzsche)<br>O que, de acordo com Nietzsche, caracteriza o surgimento da filosofia entre os gregos?<br>a) O impulso para transformar, mediante justificativas, os elementos sensíveis em verdades racionais.<br>b) O desejo de explicar, usando metáforas, a origem dos seres e das coisas.<br>c) A necessidade de buscar, de forma racional, a causa primeira das coisas existentes.<br>d) A ambição de expor, de maneira metódica, as diferenças entre as coisas.<br>e) A tentativa de justificar, a partir de elementos empíricos, o que existe no real.",
          answer: "c) A necessidade de buscar, de forma racional, a causa primeira das coisas existentes.",
          steps: "<strong>1. Analisar as três razões citadas por Nietzsche:</strong><br>Tales de Mileto investiga a <em>origem das coisas</em> (causa primeira), faz isso <em>sem imagem e fabulação</em> (ou seja, sem mitos, de forma racional) e busca uma unidade ('Tudo é um').<br><br><strong>2. Conectar à alternativa correta:</strong><br>Buscar racionalmente o princípio originário (<span class=\"term-hl\">Arkhé</span>) é exatamente o que marca a transição do mito à filosofia.<br><br><strong>Gabarito: C</strong>"
        },
        {
          question: "(Estilo ENEM) O florescimento da filosofia na Grécia Antiga, por volta do século VI a.C., não ocorreu de forma isolada, mas esteve ligado a profundas transformações sociais. Um fator material decisivo para esse processo foi:<br>a) o isolamento comercial das cidades gregas, que impediu qualquer influência estrangeira.<br>b) a consolidação da Pólis e da Ágora, onde o debate público substituiu a palavra incontestável da autoridade mítica pela argumentação racional.<br>c) a proibição do uso da moeda e da escrita nas colônias da Jônia.<br>d) a substituição definitiva da cosmologia pela teogonia nas assembleias políticas.<br>e) a imposição de um império teocrático centralizado que censurava o questionamento.",
          answer: "b) a consolidação da Pólis e da Ágora, onde o debate público substituiu a palavra incontestável da autoridade mítica pela argumentação racional.",
          steps: "<strong>1. Relacionar Pólis e Filosofia:</strong><br>Na <span class=\"term-hl\">Ágora</span> (praça pública), os cidadãos precisavam convencer uns aos outros por meio de argumentos lógicos, e não pela força ou por mitos incontestáveis.<br><br><strong>2. Eliminar os erros:</strong><br>A Grécia tinha intenso comércio (a), usava moeda e escrita (c), passou da teogonia para a cosmologia (d) e era organizada em cidades-Estado autônomas (e).<br><br><strong>Gabarito: B</strong>"
        }
      ],
      flashcards: [
        {
          front: "Qual é a diferença entre Doxa e Episteme na Filosofia Grega?",
          highlight: "Doxa = opinião comum; Episteme = conhecimento racional e fundamentado",
          explanation: "A filosofia nasce justamente do esforço de ultrapassar opiniões superficiais (doxa) por meio do pensamento crítico (episteme)."
        },
        {
          front: "Qual é a diferença entre Cosmogonia (Mito) e Cosmologia (Filosofia)?",
          highlight: "Cosmogonia explica o mundo por deuses/mitos; Cosmologia explica pela ordem racional da natureza",
          explanation: "Na cosmologia, os fenômenos naturais passam a ser investigados por causas naturais e lógicas (Logos)."
        },
        {
          front: "Por que a ideia de um 'milagre grego' (ruptura total) é criticada hoje?",
          highlight: "Porque a filosofia grega teve continuidade com saberes orientais",
          explanation: "Os gregos aproveitaram conhecimentos de matemática, astronomia e técnica de egípcios e mesopotâmicos, transformando-os em investigação racional."
        },
        {
          front: "Qual era o papel da Ágora na Pólis grega para o nascimento da Filosofia?",
          highlight: "Era a praça pública onde ocorriam os debates políticos e o exercício da argumentação",
          explanation: "O hábito de discutir leis e ideias em público fortaleceu o uso da razão (Logos) em lugar da autoridade inquestionável."
        },
        {
          front: "Como o comércio e a moeda ajudaram no surgimento da Filosofia na Grécia?",
          highlight: "O comércio relativizou mitos locais e a moeda estimulou o pensamento abstrato",
          explanation: "Ao conhecer outros povos, os gregos perceberam que cada cultura tinha seus próprios deuses, abrindo espaço para a dúvida racional."
        },
        {
          front: "Quem é tradicionalmente considerado o primeiro filósofo ocidental e qual era sua cidade?",
          highlight: "Tales de Mileto (Escola Jônica)",
          explanation: "Ele propôs que o princípio de todas as coisas era a água, buscando uma causa natural em vez de uma narrativa mítica."
        }
      ],
      fillblanks: [
        {
          type: "Conceitos Iniciais",
          template: "O nascimento da Filosofia na Grécia Antiga é tradicionalmente descrito como a passagem do ___ (narrativas sobrenaturais) para o ___ (explicação racional).",
          answers: ["Mito", "Logos"],
          distractors: ["Doxa", "Ágora", "Átomo"],
          explanation: "O Logos substitui a autoridade mítica pela argumentação lógica e pela observação da natureza."
        },
        {
          type: "Conhecimento Filosófico",
          template: "Enquanto a ___ representa a opinião comum e sem rigor crítico, a ___ designa o conhecimento verdadeiro, racional e fundamentado.",
          answers: ["doxa", "episteme"],
          distractors: ["cosmogonia", "teogonia", "aretê"],
          explanation: "A filosofia busca superar a doxa (opinião) para atingir a episteme (saber científico/filosófico)."
        },
        {
          type: "Cosmogonia × Cosmologia",
          template: "A explicação da origem do universo por meio do nascimento e da ação de deuses chama-se ___; já a investigação racional da ordem do universo chama-se ___.",
          answers: ["cosmogonia", "cosmologia"],
          distractors: ["ontologia", "erística", "democracia"],
          explanation: "A filosofia surge inicialmente como cosmologia, procurando entender racionalmente a estrutura do cosmos."
        },
        {
          type: "Espaço da Pólis",
          template: "Na organização da Pólis grega, a área rural era chamada de Khora, a área urbana de Ástey e a praça pública dedicada aos debates políticos era a ___.",
          answers: ["Ágora"],
          distractors: ["Necrópole", "Acrópole", "Jônia"],
          explanation: "A Ágora era o centro da vida pública e democrática, fundamental para o desenvolvimento do debate racional."
        }
      ],
      vestibular: [
        {
          statement: "Na Grécia Antiga, o surgimento da filosofia está ligado à passagem do mito ao logos. Essa transição caracterizou-se principalmente pela:",
          options: [
            "substituição imediata e total de todas as religiões gregas pelo ateísmo.",
            "busca por explicações racionais e argumentativas para a ordem do mundo, em vez de narrativas apenas sagradas ou tradicionais.",
            "adoção de experimentos laboratoriais modernos para comprovar leis físicas.",
            "imposição de dogmas políticos criados pelos imperadores romanos.",
            "negação da existência da natureza e dos fenômenos físicos."
          ],
          correctIndex: 1,
          explanation: "O <span class=\"term-hl\">logos</span> representa o discurso racional, baseado em argumentos e investigação lógica sobre a realidade."
        },
        {
          statement: "Entre os fatores históricos que favoreceram o nascimento da filosofia nas cidades-estado gregas (pólis), destacam-se:",
          options: [
            "o isolamento comercial completo e a proibição da escrita.",
            "a expansão do comércio marítimo, o uso da moeda, a escrita alfabética e o debate público na ágora.",
            "a criação do sistema feudal e o predomínio exclusivo da economia agrária.",
            "a censura religiosa imposta pela Inquisição medieval.",
            "a centralização do poder absoluto nas mãos de um faraó."
          ],
          correctIndex: 1,
          explanation: "O contato com outros povos e o debate na <span class=\"term-hl\">pólis</span> estimularam o questionamento crítico e a argumentação pública."
        },
        {
          statement: "Ao contrário do conhecimento mítico, que geralmente se apoia na autoridade de uma narrativa ancestral, o pensamento filosófico exige que suas afirmações:",
          options: [
            "sejam aceitas por fé, sem possibilidade de crítica.",
            "sejam fundamentadas por razões que possam ser discutidas e refutadas por outros.",
            "coincidam sempre com os poemas de Homero e Hesíodo.",
            "expliquem os fenômenos apenas por meio de intervenções divinas.",
            "evitem qualquer reflexão sobre ética ou política."
          ],
          correctIndex: 1,
          explanation: "A filosofia inaugura a crítica racional: uma tese só se sustenta por argumentos verificáveis pelo pensamento."
        },
        {
          statement: "Muitos manuais resumem o nascimento da filosofia como uma \"ruptura abrupta e definitiva\" com o pensamento mítico. Qual é a pegadinha historiográfica dessa interpretação simplificada?",
          options: [
            "Os primeiros filósofos gregos nunca utilizaram metáforas, narrativas poéticas ou referências ao divino em seus textos.",
            "A filosofia nasceu fora da Grécia e foi apenas copiada literalmente por Aristóteles.",
            "A transição do mito ao logos foi gradual e complexa, havendo coexistência e reelaboração de elementos míticos e religiosos no pensamento filosófico inicial.",
            "O pensamento mítico desapareceu completamente da cultura grega já no século VI a.C.",
            "Sócrates proibiu o estudo da mitologia em Atenas por meio de lei escrita."
          ],
          correctIndex: 2,
          explanation: "A transição entre <span class=\"term-hl\">mito</span> e <span class=\"term-hl\">logos</span> foi gradual, com coexistência e reelaboração de símbolos."
        },
        {
          statement: "Um estudante afirma que a filosofia surgiu na Grécia porque os gregos eram naturalmente mais inteligentes que os outros povos da Antiguidade. Qual é o erro conceitual dessa afirmação do ponto de vista das Ciências Humanas?",
          options: [
            "Ignora que a filosofia é fruto de condições históricas, sociais, econômicas e culturais específicas, e não de superioridade biológica ou inata.",
            "Desconhece que a filosofia surgiu durante a Revolução Industrial europeia.",
            "Esquece que apenas os romanos praticavam comércio marítimo no Mediterrâneo.",
            "Confunde o surgimento da pólis com o surgimento do Estado absolutista moderno.",
            "Assume que a escrita alfabética foi inventada por Platão."
          ],
          correctIndex: 0,
          explanation: "A filosofia depende de <span class=\"term-hl\">condições históricas e culturais</span>, não de determinismo biológico."
        }
      ]
    },
    {
      id: "filo-pre-socraticos",
      title: "Pré-Socráticos",
      mindmap: {
        rootTitle: "Filósofos Pré-Socráticos",
        rootSub: "O período cosmológico: a busca racional pela Physis (natureza) e pela Arkhé (princípio originário de todas as coisas)",
        nodes: [
          {
            title: "Conceitos Fundamentais do Período Cosmológico",
            tone: "tone-lilac",
            fullWidth: true,
            items: [
              "<strong><span class=\"term-hl\">Physis</span>:</strong> A natureza entendida como totalidade ordenada e dinâmica, dotada de leis próprias.",
              "<strong><span class=\"term-hl\">Arkhé</span> (Arché):</strong> O elemento primordial, a substância ou princípio original do qual tudo surge e para o qual tudo retorna.",
              "<strong>Monistas × Pluralistas:</strong> Os <em>monistas</em> defendiam um único elemento como Arkhé (ex.: água, ar, fogo); os <em>pluralistas</em> defendiam múltiplos elementos combinados (ex.: 4 elementos, sementes ou átomos)."
            ]
          },
          {
            title: "Principais Escolas e Pensadores Pré-Socráticos",
            tone: "tone-indigo",
            fullWidth: true,
            table: [
              ["Escola", "Filósofos", "Arkhé / Ideia Central"],
              ["<strong>Jônica (Mileto)</strong>", "Tales, Anaximandro e Anaxímenes", "<strong>Tales:</strong> Água. <strong>Anaximandro:</strong> <span class=\"term-hl\">Ápeiron</span> (o ilimitado/indeterminado). <strong>Anaxímenes:</strong> Ar (por rarefação e condensação)."],
              ["<strong>Jônica (Éfeso)</strong>", "Heráclito", "<strong>Fogo</strong> e <span class=\"term-hl\">Devir</span> ('Tudo flui'). A realidade está em mudança constante movida pela luta dos opostos (<em>Polemos</em>)."],
              ["<strong>Pitagórica</strong>", "Pitágoras de Samos", "<strong>Números</strong> (harmonia matemática do universo), além da crença na imortalidade e reencarnação da alma."],
              ["<strong>Eleática</strong>", "Parmênides e Zenão", "<strong>O Ser Uno e Imóvel</strong> ('O Ser é e o Não-Ser não é'). O movimento é ilusão dos sentidos (paradoxos de Zenão)."],
              ["<strong>Pluralistas</strong>", "Empédocles e Anaxágoras", "<strong>Empédocles:</strong> 4 elementos (terra, água, ar, fogo) unidos pelo Amor e separados pelo Ódio. <strong>Anaxágoras:</strong> Sementes (<em>homeomerias</em>) ordenadas pelo <em>Nous</em> (inteligência)."],
              ["<strong>Atomistas</strong>", "Leucipo e Demócrito", "<strong>Átomos e Vazio</strong>: tudo é formado por partículas indivisíveis que se combinam e separam no espaço vazio."]
            ]
          },
          {
            title: "O Grande Duelo no ENEM: Heráclito × Parmênides",
            tone: "tone-amber",
            fullWidth: true,
            items: [
              "<strong>Heráclito (Mobilismo):</strong> <em>'Não se pode entrar duas vezes no mesmo rio'</em>: tanto as águas quanto a pessoa mudam a cada instante. A mudança (<span class=\"term-hl\">devir</span>) é a própria essência do real.",
              "<strong>Parmênides (Imobilismo / Ontologia):</strong> Inaugura a <span class=\"term-hl\">Ontologia</span> (estudo do Ser). Defende que o Ser é uno, eterno, imóvel e indestrutível; a mudança que vemos é apenas engano dos sentidos, devendo prevalecer a razão."
            ]
          }
        ]
      },
      practice: [
        {
          question: "(ENEM) <strong>Texto I (Heráclito):</strong> 'Não se pode banhar duas vezes no mesmo rio, nem substância mortal alcançar duas vezes a mesma condição; mas pela intensidade e rapidez da mudança, dispersa e de novo reúne.'<br><strong>Texto II (Parmênides):</strong> 'São muitos os sinais de que o ser é ingênito e indestrutível, pois é compacto, inabalável e sem fim; não foi nem será, pois é agora um todo homogêneo, uno, contínuo.'<br>Os fragmentos do pensamento pré-socrático expõem uma oposição que se insere no campo das:<br>a) investigações do pensamento sistemático.<br>b) preocupações do período mitológico.<br>c) discussões de base ontológica.<br>d) habilidades da retórica sofística.<br>e) verdades do mundo sensível.",
          answer: "c) discussões de base ontológica.",
          steps: "<strong>1. Identificar o tema central dos dois textos:</strong><br>Tanto Heráclito (que define o ser pela mudança/devir) quanto Parmênides (que define o ser como imóvel e eterno) debatem <em>o que é o Ser e qual é a natureza da realidade</em>.<br><br><strong>2. Relacionar ao conceito filosófico:</strong><br>O ramo da filosofia que estuda o Ser e a existência chama-se <span class=\"term-hl\">Ontologia</span>.<br><br><strong>Gabarito: C</strong>"
        },
        {
          question: "(ENEM) 'A representação de Demócrito é semelhante à de Anaxágoras, na medida em que um infinitamente múltiplo é a origem; mas nele a determinação dos princípios fundamentais aparece de maneira tal que contém aquilo que para o que foi formado não é, absolutamente, o aspecto simples para si.' (Hegel)<br>O texto faz uma apresentação crítica acerca do pensamento de Demócrito, segundo o qual o 'princípio constitutivo das coisas' estava representado pelo(a):<br>a) número, que fundamenta a criação dos deuses.<br>b) devir, que simboliza o constante movimento dos objetos.<br>c) água, que expressa a causa material da origem do universo.<br>d) imobilidade, que sustenta a existência do ser atemporal.<br>e) átomo, que explica o surgimento dos entes.",
          answer: "e) átomo, que explica o surgimento dos entes.",
          steps: "<strong>1. Associar o filósofo à sua escola:</strong><br>Demócrito (junto com seu mestre Leucipo) é o principal representante da escola <span class=\"term-hl\">atomista</span> (pluralista).<br><br><strong>2. Recordar sua tese:</strong><br>Para os atomistas, toda a realidade resulta da combinação de partículas indivisíveis (<span class=\"term-hl\">átomos</span>) que se movimentam no vazio.<br><br><strong>Gabarito: E</strong>"
        }
      ],
      flashcards: [
        {
          front: "O que significam os conceitos gregos de Physis e Arkhé nos pré-socráticos?",
          highlight: "Physis = natureza; Arkhé = princípio originário de todas as coisas",
          explanation: "Os pré-socráticos buscavam explicar racionalmente a natureza (physis) descobrindo sua substância primordial (arkhé)."
        },
        {
          front: "Por que Anaximandro escolheu o 'Ápeiron' em vez de água ou ar como Arkhé?",
          highlight: "Porque elementos determinados surgem e desaparecem; a origem deve ser ilimitada e indeterminada",
          explanation: "Ápeiron significa justamente o infinito, indeterminado e eterno do qual nascem todos os opostos."
        },
        {
          front: "O que significa a frase de Heráclito: 'Não se pode entrar duas vezes no mesmo rio'?",
          highlight: "Representa o Mobilismo (devir): tudo está em constante transformação",
          explanation: "Na segunda vez, nem as águas do rio nem a pessoa que entra são mais os mesmos."
        },
        {
          front: "Qual é a tese central de Parmênides de Eleia (Imobilismo)?",
          highlight: "'O Ser é e o Não-Ser não é': o Ser é uno, eterno e imóvel",
          explanation: "Para Parmênides (e seu discípulo Zenão), o movimento percebido pelos sentidos é apenas ilusão."
        },
        {
          front: "Como Empédocles e Anaxágoras explicaram a origem do mundo (Pluralistas)?",
          highlight: "Empédocles = 4 elementos (Amor e Ódio); Anaxágoras = sementes (homeomerias) + Nous",
          explanation: "Ambos buscaram conciliar permanência e mudança usando múltiplos elementos básicos que se combinam."
        },
        {
          front: "Qual é a arkhé proposta pelos atomistas Leucipo e Demócrito?",
          highlight: "Átomos (partículas indivisíveis) e o vazio",
          explanation: "As coisas nascem e se transformam pelo encontro e separação de átomos no espaço vazio."
        }
      ],
      fillblanks: [
        {
          type: "Escola de Mileto",
          template: "Na Escola Jônica, Tales apontou a ___ como arkhé; Anaximandro propôs o ___ (o indeterminado); e Anaxímenes defendeu o ar.",
          answers: ["água", "ápeiron"],
          distractors: ["fogo", "número", "átomo"],
          explanation: "Os milésios foram os primeiros a buscar uma explicação natural e racional para a origem do universo."
        },
        {
          type: "Mobilismo × Imobilismo",
          template: "Enquanto ___ defendia que tudo está em constante transformação (devir), ___ afirmava que o Ser é uno e imóvel, sendo o movimento uma ilusão dos sentidos.",
          answers: ["Heráclito", "Parmênides"],
          distractors: ["Pitágoras", "Tales", "Protágoras"],
          explanation: "Esse contraste entre mudança (mobilismo) e permanência (imobilismo) é um dos debates ontológicos mais cobrados no ENEM."
        },
        {
          type: "Escola Pitagórica",
          template: "Para Pitágoras de Samos, a essência e a harmonia de todas as coisas do universo encontram-se nos ___.",
          answers: ["números"],
          distractors: ["átomos", "quatro elementos", "mitos"],
          explanation: "Os pitagóricos inauguraram a visão quantitativa e matemática da natureza."
        },
        {
          type: "Atomismo",
          template: "Os filósofos pluralistas Leucipo e ___ propuseram que toda a matéria é composta por partículas indivisíveis chamadas ___ que se movimentam no vazio.",
          answers: ["Demócrito", "átomos"],
          distractors: ["Empédocles", "homeomerias", "arkhés"],
          explanation: "O atomismo antigo explicava a diversidade do mundo pela combinação mecânica de átomos no vazio."
        }
      ],
      vestibular: [
        {
          statement: "Os filósofos pré-socráticos ficaram conhecidos também como filósofos da natureza (physis) porque sua principal preocupação era:",
          options: [
            "descobrir o elemento primordial (arché) que origina e ordena todo o universo.",
            "criar um código de leis para o Império Romano.",
            "conciliar a fé cristã com a razão humana.",
            "analisar a alienação do trabalhador nas fábricas.",
            "ensinar retórica para vencer debates nos tribunais de Atenas."
          ],
          correctIndex: 0,
          explanation: "Os pré-socráticos investigaram a <span class=\"term-hl\">arché</span> e a ordem da <span class=\"term-hl\">physis</span>."
        },
        {
          statement: "Enquanto Heráclito defendia que a realidade está em constante transformação (\"tudo flui\"), Parmênides sustentava que:",
          options: [
            "o movimento é a única verdade absoluta da natureza.",
            "o ser é imutável, eterno e único, sendo a mudança apenas uma ilusão dos sentidos.",
            "a água é o único princípio de todas as coisas.",
            "o fogo cria e destrói o universo a cada minuto.",
            "os átomos se movem aleatoriamente no vazio infinito."
          ],
          correctIndex: 1,
          explanation: "Parmênides opôs a permanência do <span class=\"term-hl\">ser</span> às aparências enganosas dos sentidos."
        },
        {
          statement: "Para Tales de Mileto, considerado por muitos historiadores o primeiro filósofo ocidental, o princípio fundamental (arché) de todas as coisas era:",
          options: [
            "o ar.",
            "o fogo.",
            "a água.",
            "o ápeiron (indeterminado).",
            "os quatro elementos juntos."
          ],
          correctIndex: 2,
          explanation: "Tales apontou a <span class=\"term-hl\">água</span> como princípio originário presente na vida e em suas transformações."
        },
        {
          statement: "O termo \"pré-socráticos\" costuma levar muitos alunos a acreditar que todos esses filósofos viveram necessariamente antes do nascimento de Sócrates. Qual é a pegadinha cronológica dessa classificação?",
          options: [
            "Na verdade, todos os pré-socráticos viveram na Idade Média.",
            "Alguns filósofos classificados como pré-socráticos, como Demócrito, foram contemporâneos de Sócrates; o critério do rótulo é sobretudo temático (foco na cosmologia e na physis).",
            "Sócrates foi o primeiro filósofo a estudar a natureza antes de Tales de Mileto.",
            "Os pré-socráticos escreveram apenas em latim, enquanto Sócrates escreveu em grego.",
            "Nenhum pré-socrático teve contato com o pensamento grego clássico."
          ],
          correctIndex: 1,
          explanation: "O rótulo <span class=\"term-hl\">pré-socrático</span> é sobretudo temático, não uma fronteira cronológica absoluta."
        },
        {
          statement: "Um candidato lê a frase atribuída a Heráclito (\"não se pode entrar duas vezes no mesmo rio\") e conclui que ele negava qualquer ordem no universo, defendendo o caos total. Qual é o erro de leitura?",
          options: [
            "Heráclito afirmava que a água não muda, apenas a margem do rio se move.",
            "Para Heráclito, embora tudo esteja em devir (mudança), essa transformação obedece a uma ordem racional e a uma unidade dos opostos regida pelo logos.",
            "Heráclito era um filósofo atomista que negava a existência do tempo.",
            "Essa frase foi escrita por Parmênides para criticar Sócrates.",
            "Heráclito defendia que os sentidos humanos são incapazes de perceber qualquer mudança."
          ],
          correctIndex: 1,
          explanation: "O <span class=\"term-hl\">devir</span> em Heráclito envolve tensão e unidade dos opostos governadas pelo <span class=\"term-hl\">logos</span>."
        }
      ]
    },
    {
      id: "filo-sofistas",
      title: "Os Sofistas",
      mindmap: {
        rootTitle: "Os Sofistas",
        rootSub: "A virada antropológica na democracia ateniense: retórica, convencimento e relativismo da verdade",
        nodes: [
          {
            title: "Contexto: A Virada Antropológica (Sécs. V–IV a.C.)",
            tone: "tone-lilac",
            items: [
              "<strong>Mudança de Foco:</strong> A filosofia deixa de investigar apenas a natureza (<em>Physis</em>) e passa a focar o <span class=\"term-hl\">ser humano</span>, a <span class=\"term-hl\">ética</span>, a <span class=\"term-hl\">linguagem</span> e a <span class=\"term-hl\">política</span>.",
              "<strong>Democracia Ateniense & Isegoria:</strong> Na assembleia de Atenas, todos os cidadãos tinham direito igual à palavra (<span class=\"term-hl\">isegoria</span>). Saber falar bem e persuadir tornou-se essencial para vencer debates e ter sucesso político."
            ]
          },
          {
            title: "Quem Eram os Sofistas?",
            tone: "tone-amber",
            items: [
              "<strong>Mestres Itinerantes:</strong> Originalmente, <em>sofista</em> significava 'sábio'. Eram professores ambulantes de <span class=\"term-hl\">retórica e oratória</span> que <span class=\"term-hl\">cobravam por suas aulas</span> (algo muito criticado por Sócrates e Platão).",
              "<strong>Objetivos do Ensino:</strong> Formar cidadãos capazes de alcançar a <span class=\"term-hl\">Aretê</span> (excelência política/social) dominando a <span class=\"term-hl\">Erística</span> (arte de vencer disputas argumentativas pelo convencimento).",
              "<strong>Adversários de Sócrates:</strong> Enquanto Sócrates buscava verdades universais e ética fixa, os sofistas afirmavam que não existe uma verdade única e absoluta."
            ]
          },
          {
            title: "Relativismo & Principais Sofistas",
            tone: "tone-pink",
            fullWidth: true,
            items: [
              "<strong>Protágoras de Abdera:</strong> Autor da célebre frase <em>'O homem é a medida de todas as coisas'</em>. Defendia a <span class=\"term-hl\">relativização da verdade (aletheia)</span>: o que é verdadeiro ou justo varia conforme cada indivíduo, cultura ou contexto.",
              "<strong>Górgias de Leontinos:</strong> Destacou o poder persuasivo da palavra e adotou uma postura cética radical (nada existe; se existisse, não poderia ser conhecido; se conhecido, não poderia ser comunicado).",
              "<strong>Outros Sofistas Notáveis:</strong> Hípias, Pródico e Trasímaco (conhecido por associar justiça ao interesse do mais forte)."
            ]
          }
        ]
      },
      practice: [
        {
          question: "(ENEM) 'Alguns pensam que Protágoras de Abdera pertence também ao grupo daqueles que aboliram o critério, uma vez que ele afirma que todas as impressões dos sentidos e todas as opiniões são verdadeiras, e que a verdade é uma coisa relativa, uma vez que tudo o que aparece a alguém ou é opinado por alguém é imediatamente real para essa pessoa.' (G. B. Kerferd)<br>O grupo ao qual se associa o pensador mencionado no texto se caracteriza pelo objetivo de:<br>a) alcançar o conhecimento da natureza por meio da experiência.<br>b) justificar a veracidade das afirmações com fundamentos universais.<br>c) priorizar a diversidade de entendimentos acerca das coisas.<br>d) preservar as regras de convivência entre os cidadãos.<br>e) analisar o princípio do mundo conforme a teogonia.",
          answer: "c) priorizar a diversidade de entendimentos acerca das coisas.",
          steps: "<strong>1. Identificar o grupo de Protágoras:</strong><br>Protágoras é o mais famoso dos <span class=\"term-hl\">sofistas</span>, conhecidos pelo relativismo.<br><br><strong>2. Analisar o texto-base:</strong><br>Ao afirmar que 'todas as opiniões são verdadeiras' e que 'a verdade é uma coisa relativa', o sofismo recusa um critério único universal e valoriza a <span class=\"term-hl\">diversidade de entendimentos</span>.<br><br><strong>Gabarito: C</strong>"
        },
        {
          question: "(UPE) 'No período socrático ou antropológico, no âmbito da filosofia grega, surgem os sofistas. A palavra era antigamente sinônimo de sábio. Porém, no século V a.C., toma um matiz pejorativo e se aplica a um grupo de mestres ambulantes, que recorrem aos cidadãos gregos, ensinando o que eles chamam de sabedoria.'<br>Sobre o papel dos sofistas nesse cenário, assinale a alternativa correta:<br>a) Os sofistas foram reputados como grandes mestres de cultura, marcando o início da fase antropológica.<br>b) Os sofistas dedicaram-se exclusivamente aos estudos da natureza cosmológica, ignorando o ser humano.<br>c) Com a sofística, inicia-se o estudo teológico voltado apenas para Deus.<br>d) Os sofistas negaram qualquer valor educativo à palavra e à retórica.<br>e) Os sofistas recusavam cobrar por seus ensinamentos para preservar a pureza da filosofia.",
          answer: "a) Os sofistas foram reputados como grandes mestres de cultura, marcando o início da fase antropológica.",
          steps: "<strong>1. Situar os sofistas na história da filosofia:</strong><br>Eles deslocaram o foco da natureza (cosmologia) para o homem, a educação (<em>paideia</em>), a linguagem e a vida na Pólis, inaugurando a <span class=\"term-hl\">fase antropológica</span>.<br><br><strong>2. Descartar os erros:</strong><br>Não focaram a natureza (b) nem Deus (c), valorizavam ao máximo a retórica (d) e cobravam por suas aulas (e).<br><br><strong>Gabarito: A</strong>"
        }
      ],
      flashcards: [
        {
          front: "Por que os sofistas ganharam tanto espaço na Atenas do século V a.C.?",
          highlight: "Por causa da democracia e da isegoria (direito igual à fala na assembleia)",
          explanation: "Como as decisões políticas dependiam do debate público, os cidadãos buscavam professores de retórica para aprender a persuadir."
        },
        {
          front: "O que significa a frase de Protágoras: 'O homem é a medida de todas as coisas'?",
          highlight: "Expressa o relativismo: não existe uma verdade absoluta e universal",
          explanation: "Cada pessoa ou cultura avalia o que é verdadeiro, belo ou justo a partir de sua própria perspectiva."
        },
        {
          front: "Qual é a diferença entre Erística e Aretê no vocabulário dos sofistas?",
          highlight: "Erística = arte do convencimento no debate; Aretê = excelência política/social",
          explanation: "Os sofistas ensinavam a erística e a retórica para que o cidadão alcançasse a aretê na vida pública."
        },
        {
          front: "Por que Sócrates e Platão criticavam duramente os sofistas?",
          highlight: "Porque cobravam pelas aulas e priorizavam persuadir em vez de buscar a verdade universal",
          explanation: "Para Sócrates, o relativismo sofístico transformava o discurso em instrumento de manipulação, afastando-se da ética universal."
        },
        {
          front: "Qual mudança marca a passagem do período Pré-Socrático para o Período Antropológico?",
          highlight: "O foco sai da natureza (Physis) e passa para o ser humano, a ética e a política",
          explanation: "Sofistas e Sócrates inauguram essa virada voltada aos problemas da vida em sociedade na Pólis."
        }
      ],
      fillblanks: [
        {
          type: "Contexto Político",
          template: "Na democracia ateniense, o direito igual de todos os cidadãos falarem na assembleia chamava-se ___, o que impulsionou a procura pelos ___, mestres de retórica.",
          answers: ["isegoria", "sofistas"],
          distractors: ["cosmogonia", "pré-socráticos", "teogonia"],
          explanation: "A isegoria valorizou a oratória e o poder de convencimento, abrindo espaço para o ensino profissional dos sofistas."
        },
        {
          type: "Relativismo de Protágoras",
          template: "Ao afirmar que 'o homem é a medida de todas as coisas', o sofista ___ defendeu a ___ da verdade.",
          answers: ["Protágoras", "relativização"],
          distractors: ["Parmênides", "imobilidade", "cosmogonia"],
          explanation: "Protágoras rejeitava verdades absolutas e universais, vinculando o conhecimento à percepção de cada sujeito."
        },
        {
          type: "Conceitos Sofísticos",
          template: "Os sofistas ensinavam a ___ (técnica de convencimento argumentativo) com o objetivo de levar o cidadão à ___ (excelência na vida pública).",
          answers: ["erística", "aretê"],
          distractors: ["arkhé", "physis", "doxa"],
          explanation: "Erística refere-se à disputa retórica pelo convencimento, e aretê à virtude ou excelência cívica."
        },
        {
          type: "Virada Antropológica",
          template: "Diferentemente dos pré-socráticos, que investigavam a natureza, os sofistas inauguraram o período ___, voltado às questões humanas, éticas e ___.",
          answers: ["antropológico", "políticas"],
          distractors: ["cosmológico", "mitológicas", "atomistas"],
          explanation: "No período antropológico (sécs. V–IV a.C.), o centro da reflexão filosófica passa a ser o ser humano na Pólis."
        }
      ],
      vestibular: [
        {
          statement: "Na Atenas clássica, os sofistas eram professores itinerantes que se dedicavam principalmente a ensinar:",
          options: [
            "astronomia e matemática pura para sacerdotes.",
            "retórica, oratória e arte da argumentação para a atuação política na democracia ateniense.",
            "teologia cristã nos mosteiros medievais.",
            "técnicas agrícolas para escravos.",
            "física experimental com instrumentos de laboratório."
          ],
          correctIndex: 1,
          explanation: "A <span class=\"term-hl\">retórica</span> e a <span class=\"term-hl\">oratória</span> eram centrais na democracia ateniense."
        },
        {
          statement: "A famosa frase do sofista Protágoras, \"o homem é a medida de todas as coisas\", expressa uma postura filosófica conhecida como:",
          options: [
            "dogmatismo religioso.",
            "relativismo.",
            "absolutismo político.",
            "determinismo biológico.",
            "racionalismo cartesiano."
          ],
          correctIndex: 1,
          explanation: "O <span class=\"term-hl\">relativismo</span> vincula critérios e percepções ao contexto humano."
        },
        {
          statement: "Diferentemente de Sócrates, que dialogava gratuitamente nas praças em busca de verdades universais, os sofistas ficaram marcados na tradição filosófica por:",
          options: [
            "cobrar pelos ensinamentos e priorizar a eficácia persuasiva dos discursos.",
            "recusar qualquer participação na vida política da cidade.",
            "defender que o conhecimento verdadeiro é impossível de ser comunicado pela linguagem.",
            "escrever apenas sobre a origem física do universo.",
            "apoiar a monarquia absolutista em vez da pólis."
          ],
          correctIndex: 0,
          explanation: "A cobrança por aulas e o foco na <span class=\"term-hl\">persuasão</span> diferenciaram os sofistas de Sócrates."
        },
        {
          statement: "Ao estudar os sofistas apenas pelos diálogos de Platão, muitos estudantes os classificam automaticamente como \"charlatães que só queriam enganar\". Qual é a pegadinha dessa visão unilateral?",
          options: [
            "Os sofistas na verdade defendiam exatamente as mesmas ideias que Platão sobre o mundo das ideias.",
            "Platão era um adversário filosófico dos sofistas; historiadores contemporâneos ressaltam que eles foram pensadores relevantes que valorizaram a linguagem, a educação cidadã e o debate sobre leis como convenções humanas.",
            "Os sofistas nunca cobraram pelas aulas nem ensinaram retórica.",
            "Sócrates e Protágoras fundaram juntos a Academia de Atenas.",
            "Os sofistas negavam a existência da democracia e da palavra falada."
          ],
          correctIndex: 1,
          explanation: "A crítica aos <span class=\"term-hl\">sofistas</span> vem de adversários como Platão; historicamente, contribuíram para a pedagogia e a teoria das convenções."
        },
        {
          statement: "Um aluno confunde o relativismo dos sofistas com o ceticismo absoluto, afirmando que Protágoras achava inútil debater em público porque \"ninguém pode convencer ninguém\". Onde está a falha?",
          options: [
            "Protágoras acreditava exatamente nisso e proibiu o ensino da retórica.",
            "Para os sofistas, justamente por não haver uma verdade absoluta acessível a todos, o debate e a força persuasiva do discurso tornam-se decisivos para construir consensos na pólis.",
            "Os sofistas só aceitavam argumentos baseados em revelação divina.",
            "O relativismo sofista defende que todas as leis são eternas e imutáveis na natureza.",
            "Protágoras afirmava que apenas os reis podiam interpretar as leis."
          ],
          correctIndex: 1,
          explanation: "No <span class=\"term-hl\">relativismo sofístico</span>, a argumentação pública constrói consensos na cidade."
        }
      ]
    },
    {
      id: "fil-platao",
      title: "Platão",
      mindmap: {
        rootTitle: "Platão (428 a.C. – 348 a.C.)",
        rootSub: "Período Antropológico, idealismo, dialética, reminiscência, amor platônico, Mito da Caverna e o ideal do homem perfeito",
        nodes: [
          {
            title: "1. Contexto e Biografia",
            tone: "tone-lilac",
            items: [
              "<strong>Período:</strong> Inserido no <span class=\"term-hl\">Período Antropológico</span> da filosofia grega, focado no ser humano, na ética e na política.",
              "<strong>Identidade:</strong> Nome de batismo <span class=\"term-hl\">Arístocles</span>, nascido em Atenas (428 a.C. – 348 a.C.), <span class=\"term-hl\">descendente de Sólon</span> e <span class=\"term-hl\">discípulo de Sócrates</span>.",
              "<strong>Academia:</strong> Fundou a <span class=\"term-hl\">Academia</span> em 388 a.C., espaço de investigação filosófica e formação cívica."
            ]
          },
          {
            title: "2. Idealismo, Reminiscência e Amor Platônico",
            tone: "tone-indigo",
            items: [
              "<strong><span class=\"term-hl\">Idealismo</span> (Dois Mundos):</strong> Separa o <span class=\"term-hl\">Mundo das Ideias</span> (Formas imutáveis e inteligíveis) do <span class=\"term-hl\">Mundo dos Sentidos</span> (mutável e transitório).",
              "<strong><span class=\"term-hl\">Teoria da Reminiscência</span>:</strong> Conhecer é recordar o que a alma contemplou no plano inteligível antes de se unir ao corpo.",
              "<strong><span class=\"term-hl\">Amor Platônico</span>:</strong> Ascensão do desejo sensível para a contemplação do Belo, da verdade e do <span class=\"term-hl\">Bem</span>."
            ]
          },
          {
            title: "3. Dialética e Mito da Caverna",
            tone: "tone-amber",
            fullWidth: true,
            items: [
              "<strong><span class=\"term-hl\">Dialética</span> (Método de Ascese):</strong> Caminho racional de elevação do saber. No esquema da imagem, aparece associada ao movimento entre <span class=\"term-hl\">Tese</span>, <span class=\"term-hl\">Antítese</span> e <span class=\"term-hl\">Síntese</span> (vale lembrar, em prova, que a tríade formalizada com esse rótulo costuma ser associada à tradição filosófica posterior, como Hegel).",
              "<strong><span class=\"term-hl\">Mito da Caverna</span>:</strong> Prisioneiros acorrentados tomam sombras projetadas por uma fogueira como o real; libertar-se simboliza a passagem da opinião (<span class=\"term-hl\">doxa</span>) ao conhecimento verdadeiro (<span class=\"term-hl\">episteme</span>) e o retorno responsável à cidade."
            ]
          },
          {
            title: "4. O Conceito do 'Homem Perfeito' em Platão",
            tone: "tone-emerald",
            fullWidth: true,
            items: [
              "<strong>Harmonia da Alma:</strong> Na <em>República</em>, o ser humano ideal não é um sujeito sem falhas pontuais, mas uma <span class=\"term-hl\">alma justa e equilibrada</span>, na qual a <span class=\"term-hl\">razão</span> governa os impulsos.",
              "<strong>Tripartição Psíquica:</strong> <span class=\"term-hl\">Racional</span> (sabedoria e comando), <span class=\"term-hl\">irascível</span> (coragem e defesa) e <span class=\"term-hl\">apetitosa</span> (desejos e necessidades básicas) atuando sem usurpar o papel uma da outra.",
              "<strong>Horizonte Político:</strong> A excelência culmina no <span class=\"term-hl\">filósofo governante</span>, formado pela dialética para conduzir a pólis com medida e justiça."
            ],
            formula: "Ordem platônica: <span class=\"term-hl\">Razão</span> comanda + <span class=\"term-hl\">Irascível</span> defende + <span class=\"term-hl\">Apetitivo</span> é moderado"
          }
        ]
      },
      practice: [
        {
          question: "(Estilo ENEM) Na alegoria da caverna de Platão, a saída do prisioneiro rumo à luz exterior e a posterior volta ao subterrâneo representam, respectivamente:<br>a) a substituição da ciência pela crença religiosa.<br>b) a ascese do conhecimento sensível ao inteligível e o dever ético de orientar a coletividade.<br>c) a negação da política em favor do isolamento individual.<br>d) a equivalência absoluta entre sombras e essências.",
          answer: "b) a ascese do conhecimento sensível ao inteligível e o dever ético de orientar a coletividade.",
          steps: "<strong>1. Identificar o percurso:</strong><br>A caverna representa o <span class=\"term-hl\">Mundo dos Sentidos</span>; a luz fora dela, o <span class=\"term-hl\">Mundo das Ideias</span>.<br><br><strong>2. Concluir o sentido cívico:</strong><br>Quem alcança a verdade tem responsabilidade política com os demais, o que também se liga ao ideal platônico de justiça e moderação.<br><br><strong>Gabarito: B</strong>"
        }
      ],
      flashcards: [
        {
          front: "Qual era o nome de batismo de Platão e qual instituição ele fundou em 388 a.C.?",
          highlight: "Arístocles; Academia",
          explanation: "Discípulo de Sócrates e descendente de Sólon, atuou no Período Antropológico."
        },
        {
          front: "O que define o 'homem perfeito' na perspectiva de Platão?",
          highlight: "Harmonia da alma sob o governo da razão",
          explanation: "O equilíbrio entre as partes racional, irascível e apetitosa produz justiça interior e orienta a vida na pólis."
        }
      ],
      fillblanks: [
        {
          type: "Epistemologia Platônica",
          template: "Para Platão, o conhecimento verdadeiro ocorre como ___, elevando o pensamento do mundo dos sentidos ao ___.",
          answers: ["reminiscência", "Mundo das Ideias"],
          distractors: ["empirismo", "acaso", "senso comum"],
          explanation: "A alma recorda as Formas contempladas antes da encarnação e supera as aparências sensíveis."
        }
      ]
    },
    {
      id: "filo-classica-helenistica",
      title: "Sócrates, Aristóteles e Helenismo",
      mindmap: {
        rootTitle: "Filosofia Clássica & Helenística",
        rootSub: "A tríade clássica (ética, conhecimento e política) e a busca pela paz interior (ataraxia) nas escolas helenísticas",
        nodes: [
          {
            title: "Sócrates: Método Dialético & Ética Universal",
            tone: "tone-lilac",
            fullWidth: true,
            items: [
              "<strong>Lemas Centrais:</strong> <em>'Conhece-te a ti mesmo'</em> e <em>'Só sei que nada sei'</em>: reconhecer a própria ignorância é o primeiro passo para o saber verdadeiro.",
              "<strong>Método Socrático (4 etapas):</strong> 1) <em>Exortação</em> (convite ao diálogo) → 2) <em>Indagação</em> (perguntas) → 3) <span class=\"term-hl\">Ironia</span> (desconstrução das falsas certezas) → 4) <span class=\"term-hl\">Maiêutica</span> ('parto das ideias', levando o interlocutor à verdade).",
              "<strong>Julgamento:</strong> Acusado de corromper a juventude e desrespeitar os deuses da cidade, aceitou a condenação (cicuta) em respeito às leis da Pólis."
            ]
          },
          {
            title: "Aristóteles: Realismo, 4 Causas, Ética e Política",
            tone: "tone-emerald",
            fullWidth: true,
            items: [
              "<strong>Epistemologia (Oposição a Platão):</strong> A essência está <strong>nas próprias coisas</strong>; o conhecimento começa pelos <span class=\"term-hl\">sentidos</span> (experiência) e é elaborado pela razão (métodos indutivo e dedutivo). Explicação da mudança por <span class=\"term-hl\">Ato e Potência</span> e pelas <span class=\"term-hl\">4 Causas</span> (material, formal, eficiente e final).",
              "<strong>Ética Teleológica (<em><span class=\"term-hl\">Eudaimonia</span></em>):</strong> O fim da vida humana é a <span class=\"term-hl\">felicidade</span>, alcançada pela prática habitual das virtudes, definidas pelo <span class=\"term-hl\">Justo Meio</span> (equilíbrio entre a falta e o excesso).",
              "<strong>Política (<em>Zoon Politikon</em>):</strong> O ser humano é um <span class=\"term-hl\">animal político</span> por natureza (Família → Aldeia → Pólis). Classifica governos voltados ao bem comum (Monarquia, Aristocracia, República) e suas formas corrompidas (Tirania, Oligarquia, Democracia)."
            ]
          },
          {
            title: "Esquema Visual: Dualismo de Platão & Justo Meio de Aristóteles",
            tone: "tone-emerald",
            fullWidth: true,
            items: [
              "<div style='text-align:center; padding:8px 0;'><svg viewBox='0 0 660 175' style='width:100%; max-width:640px; height:auto; font-family:sans-serif;'><rect x='5' y='5' width='310' height='165' rx='12' fill='#F5F3FC' stroke='#CFC4EC'/><text x='160' y='28' text-anchor='middle' font-size='13' font-weight='bold' fill='#3B2E5A'>PLATÃO: DUALISMO</text><rect x='25' y='40' width='270' height='46' rx='8' fill='#E5DCF9' stroke='#7E5AA6'/><text x='160' y='59' text-anchor='middle' font-size='12' font-weight='bold' fill='#3B2E5A'>MUNDO INTELIGÍVEL (Formas)</text><text x='160' y='76' text-anchor='middle' font-size='10.5' fill='#4A3D6B'>Razão / Dialética • Eterno e Perfeito</text><text x='160' y='103' text-anchor='middle' font-size='12' font-weight='bold' fill='#7E5AA6'>⇅ Ascese (Mito da Caverna)</text><rect x='25' y='112' width='270' height='46' rx='8' fill='#F2F2F2' stroke='#999'/><text x='160' y='131' text-anchor='middle' font-size='12' font-weight='bold' fill='#444'>MUNDO SENSÍVEL (Cópias)</text><text x='160' y='148' text-anchor='middle' font-size='10.5' fill='#666'>Sentidos / Opinião • Sombras e Mudança</text><rect x='345' y='5' width='310' height='165' rx='12' fill='#F2FBF6' stroke='#BBE5CE'/><text x='500' y='28' text-anchor='middle' font-size='13' font-weight='bold' fill='#1F573B'>ARISTÓTELES: JUSTO MEIO</text><line x1='380' y1='96' x2='620' y2='96' stroke='#2E7D5B' stroke-width='3'/><circle cx='395' cy='96' r='8' fill='#D9534F'/><circle cx='500' cy='96' r='11' fill='#2E7D5B'/><circle cx='605' cy='96' r='8' fill='#D9534F'/><text x='395' y='74' text-anchor='middle' font-size='11' font-weight='bold' fill='#B53834'>FALTA</text><text x='395' y='122' text-anchor='middle' font-size='11' fill='#555'>Covardia</text><text x='500' y='70' text-anchor='middle' font-size='12' font-weight='bold' fill='#1F573B'>VIRTUDE</text><text x='500' y='124' text-anchor='middle' font-size='12' font-weight='bold' fill='#1F573B'>CORAGEM</text><text x='605' y='74' text-anchor='middle' font-size='11' font-weight='bold' fill='#B53834'>EXCESSO</text><text x='605' y='122' text-anchor='middle' font-size='11' fill='#555'>Imprudência</text><text x='500' y='152' text-anchor='middle' font-size='10.5' fill='#444'>Equilíbrio racional → Eudaimonia (Felicidade)</text></svg></div>"
            ]
          },
          {
            title: "Filosofia Helenística (Busca pela Ataraxia)",
            tone: "tone-amber",
            fullWidth: true,
            items: [
              "<strong>Contexto:</strong> Com a expansão macedônica (Alexandre, o Grande), a Pólis perde autonomia política e a filosofia migra do <em>espaço público para o privado</em>, buscando a <span class=\"term-hl\">Ataraxia</span> (paz de espírito)."
            ],
            table: [
              ["Escola", "Principais Pensadores", "Ideia Central no ENEM"],
              ["<strong>Cinismo</strong>", "Antístenes e Diógenes de Sinope", "Desprezo por convenções sociais e bens materiais; vida simples e autossuficiente."],
              ["<strong>Ceticismo</strong>", "Pirro de Élis e Sexto Empírico", "<span class=\"term-hl\">Suspensão do juízo</span>: não há critério seguro para a verdade absoluta; manter a dúvida traz paz."],
              ["<strong>Epicurismo</strong>", "Epicuro", "Materialismo atomista; superação do medo da morte e busca moderada de <span class=\"term-hl\">prazeres naturais e necessários</span>."],
              ["<strong>Estoicismo</strong>", "Zenão de Cítio, Sêneca e Marco Aurélio", "Aceitar a ordem racional da natureza, preocupar-se só com o que controlamos e cultivar a <span class=\"term-hl\">apatheia</span> (autocontrole diante das paixões)."]
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo ENEM) Na ética aristotélica, a virtude moral não é uma característica inata nem um cálculo matemático rígido, mas uma disposição adquirida pelo hábito que se situa entre dois extremos viciosos. Segundo esse princípio, a coragem corresponde ao justo meio entre:<br>a) a sabedoria e a ignorância.<br>b) a covardia (falta) e a imprudência/temeridade (excesso).<br>c) o prazer físico e o prazer intelectual.<br>d) a tirania e a monarquia.<br>e) a ironia e a maiêutica.",
          answer: "b) a covardia (falta) e a imprudência/temeridade (excesso).",
          steps: "<strong>1. Recordar a teoria do Justo Meio (Aristóteles):</strong><br>A virtude moral é o ponto de equilíbrio racional entre a deficiência e o excesso.<br><br><strong>2. Aplicar ao exemplo clássico:</strong><br>Falta de coragem = covardia; excesso desmedido = imprudência. O equilíbrio = <span class=\"term-hl\">coragem</span>.<br><br><strong>Gabarito: B</strong>"
        },
        {
          question: "(Estilo ENEM) No período helenístico, diante da perda da autonomia política das antigas cidades-Estado gregas, correntes como o estoicismo e o epicurismo redirecionaram a investigação filosófica principalmente para:<br>a) a criação de utopias políticas baseadas no governo absoluto dos filósofos.<br>b) a descoberta do elemento primordial físico (arkhé) do universo.<br>c) a orientação ética individual voltada à serenidade e à paz de espírito (ataraxia).<br>d) a conciliação entre os dogmas cristãos e a lógica dedutiva.<br>e) a defesa do relativismo retórico nas assembleias atenienses.",
          answer: "c) a orientação ética individual voltada à serenidade e à paz de espírito (ataraxia).",
          steps: "<strong>1. Identificar a virada helenística:</strong><br>Sem participação política direta na Pólis, a filosofia assume um papel terapêutico voltado ao indivíduo.<br><br><strong>2. Conectar ao conceito-chave:</strong><br>O objetivo comum das escolas helenísticas é alcançar a <span class=\"term-hl\">ataraxia</span> (imperturbabilidade da alma).<br><br><strong>Gabarito: C</strong>"
        }
      ],
      flashcards: [
        {
          front: "Qual é a diferença entre Ironia e Maiêutica no método socrático?",
          highlight: "Ironia desmonta falsas certezas; Maiêutica conduz ao 'parto' do conhecimento verdadeiro",
          explanation: "Primeiro Sócrates faz o interlocutor perceber sua ignorância (ironia), depois o ajuda a formular definições sólidas (maiêutica)."
        },
        {
          front: "No Mito da Caverna de Platão, o que representam as sombras na parede e o Sol do lado de fora?",
          highlight: "Sombras = ilusões do Mundo Sensível (doxa); Sol = Verdade / Ideia do Bem (Mundo Inteligível)",
          explanation: "A saída da caverna simboliza o processo doloroso, mas libertador, da educação filosófica pela razão."
        },
        {
          front: "Como Aristóteles explica o conhecimento em oposição a Platão?",
          highlight: "O conhecimento parte dos sentidos (experiência) e a essência está nas próprias coisas",
          explanation: "Aristóteles rejeita o Mundo das Ideias separado: observando o mundo concreto, a razão abstrai conceitos universais."
        },
        {
          front: "Qual é a diferença prática entre Epicurismo e Estoicismo no período helenístico?",
          highlight: "Epicurismo busca prazeres simples e moderados; Estoicismo prega aceitação serena do destino e autocontrole",
          explanation: "Ambos buscam a paz de espírito (ataraxia), mas por caminhos distintos (moderação do prazer vs. apatheia diante do que não controlamos)."
        }
      ],
      fillblanks: [
        {
          type: "Platão (Política)",
          template: "Em 'A República', Platão critica a democracia e propõe a ___, um governo ideal conduzido pelos ___, representantes da parte racional da alma.",
          answers: ["sofocracia", "reis-filósofos"],
          distractors: ["tirania", "sofistas", "estoicos"],
          explanation: "Para Platão, apenas quem contempla o Mundo das Ideias (o filósofo) sabe governar com justiça."
        },
        {
          type: "Aristóteles (Ética e Política)",
          template: "Para Aristóteles, o ser humano é um ___ (animal político) que busca a ___ (felicidade) por meio da prática das virtudes no justo meio.",
          answers: ["zoon politikon", "eudaimonia"],
          distractors: ["ápeiron", "ataraxia", "doxa"],
          explanation: "A vida na Pólis é natural ao ser humano, e a finalidade (telos) da ética aristotélica é a eudaimonia."
        },
        {
          type: "Escolas Helenísticas",
          template: "Enquanto o ___ de Pirro propõe a suspensão do juízo para alcançar tranquilidade, o ___ de Zenão e Sêneca ensina a focar apenas no que está sob nosso controle.",
          answers: ["ceticismo", "estoicismo"],
          distractors: ["cinismo", "idealismo", "racionalismo"],
          explanation: "Ceticismo = suspensão do juízo; Estoicismo = controle interno e aceitação da ordem natural."
        }
      ]
    },
    {
      id: "filo-medieval",
      title: "Patrística e Escolástica",
      mindmap: {
        rootTitle: "Filosofia Medieval",
        rootSub: "O diálogo entre Fé e Razão: Santo Agostinho (Patrística) e São Tomás de Aquino (Escolástica)",
        nodes: [
          {
            title: "Patrística × Escolástica (Comparativo)",
            tone: "tone-indigo",
            fullWidth: true,
            items: [
              "<strong>Eixo Central da Idade Média:</strong> Como conciliar a <span class=\"term-hl\">Fé cristã</span> (revelação divina) com a <span class=\"term-hl\">Razão filosófica</span> herdada dos gregos?"
            ],
            table: [
              ["Período", "Séculos & Contexto", "Influência Grega", "Principal Pensador e Projeto"],
              ["<strong>Patrística</strong>", "Sécs. I a VII (Império Romano / Pais da Igreja)", "<strong>Platão</strong> (neoplatonismo)", "<strong>Santo Agostinho:</strong> razão subordinada à fé ('crer para compreender')."],
              ["<strong>Escolástica</strong>", "Sécs. IX a XVI (Universidades e renascimento urbano)", "<strong>Aristóteles</strong> (via árabes: Averróis/Avicena)", "<strong>São Tomás de Aquino:</strong> fé e razão são harmônicas; a razão pode provar Deus."]
            ]
          },
          {
            title: "Santo Agostinho (354–430)",
            tone: "tone-lilac",
            items: [
              "<strong>Teoria da Iluminação Divina:</strong> Adapta o Mundo das Ideias de Platão para a mente de Deus. O ser humano, por ser finito, só alcança a verdade eterna quando iluminado pela <span class=\"term-hl\">graça divina</span> em seu interior.",
              "<strong>O Problema do Mal:</strong> Em oposição ao maniqueísmo (que via o mal como uma força própria), Agostinho afirma que <span class=\"term-hl\">o mal não tem existência ontológica</span>, sendo apenas a <span class=\"term-hl\">ausência de bem</span> (como a sombra é ausência de luz), causada pelo mau uso do <span class=\"term-hl\">livre-arbítrio humano</span>.",
              "<strong>Tempo × Eternidade:</strong> Apenas Deus é eterno e imutável; o tempo e a mudança pertencem às criaturas."
            ]
          },
          {
            title: "São Tomás de Aquino (1225–1274)",
            tone: "tone-amber",
            items: [
              "<strong>Cristianização de Aristóteles:</strong> Valoriza o <span class=\"term-hl\">mundo sensível</span> como ponto de partida para o conhecimento humano.",
              "<strong>As 5 Vias (Provas da Existência de Deus):</strong> Provas <em>indutivas</em> (partem dos efeitos observáveis para chegar à Causa Primeira): 1) <em>Primeiro Motor Imóvel</em>; 2) <em>Causa Eficiente</em>; 3) <em>Ser Necessário e Contingente</em>; 4) <em>Graus de Perfeição</em>; 5) <em>Governo Supremo / Finalidade</em>.",
              "<strong>Ética e Política:</strong> A lei humana (<em>Lei Positiva</em>) só é justa se respeitar a <em>Lei Natural</em> (acessível pela razão) e a <em>Lei Eterna</em> (razão divina). Justiça = 'dar a cada um o que lhe é devido'."
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo ENEM) Para responder à pergunta 'se Deus é infinitamente bom, de onde vem o mal?', Santo Agostinho rompeu com o maniqueísmo e formulou uma resposta que marcou a teologia medieval. Segundo ele, o mal:<br>a) é uma entidade eterna e independente que luta em igualdade contra Deus.<br>b) foi criado diretamente por Deus para testar os filósofos.<br>c) não possui existência própria (ontológica), sendo apenas a privação ou ausência de bem resultante do livre-arbítrio humano.<br>d) resulta exclusivamente da ignorância científica das universidades medievais.<br>e) só existe no mundo das ideias platônico, nunca nas ações humanas.",
          answer: "c) não possui existência própria (ontológica), sendo apenas a privação ou ausência de bem resultante do livre-arbítrio humano.",
          steps: "<strong>1. Lembrar a metáfora da luz e da sombra (Plotino/Agostinho):</strong><br>Assim como a sombra não é uma 'coisa', mas falta de luz, o mal é <span class=\"term-hl\">ausência de bem</span>.<br><br><strong>2. Identificar a origem moral:</strong><br>O mal moral surge quando o ser humano usa mal a sua liberdade (<span class=\"term-hl\">livre-arbítrio</span>), afastando-se de Deus.<br><br><strong>Gabarito: C</strong>"
        },
        {
          question: "(Estilo ENEM) Ao elaborar as 'Cinco Vias' para demonstrar racionalmente a existência de Deus no século XIII, São Tomás de Aquino adotou um método diretamente inspirado em Aristóteles porque:<br>a) desprezou completamente os sentidos e recorreu apenas à reminiscência da alma.<br>b) partiu da observação dos efeitos no mundo sensível (movimento, causalidade, ordem) para concluir a necessidade de uma Causa Primeira.<br>c) afirmou que a fé e a razão são irreconciliáveis e jamais podem dialogar.<br>d) propôs o heliocentrismo como prova matemática da perfeição divina.<br>e) negou a existência de qualquer lei natural acessível à razão humana.",
          answer: "b) partiu da observação dos efeitos no mundo sensível (movimento, causalidade, ordem) para concluir a necessidade de uma Causa Primeira.",
          steps: "<strong>1. Conectar Escolástica e Aristóteles:</strong><br>Enquanto Agostinho segue Platão (interioridade/iluminação), Tomás de Aquino segue Aristóteles (conhecimento a partir do mundo sensível).<br><br><strong>2. Analisar as 5 Vias:</strong><br>Elas usam o raciocínio <em>a posteriori</em>/indutivo: observam que tudo no mundo se move ou tem causa e concluem que deve haver um Primeiro Motor Imóvel (Deus).<br><br><strong>Gabarito: B</strong>"
        }
      ],
      flashcards: [
        {
          front: "Qual filósofo grego influenciou a Patrística (Agostinho) e qual influenciou a Escolástica (Tomás de Aquino)?",
          highlight: "Patrística = Platão; Escolástica = Aristóteles",
          explanation: "Agostinho cristianizou o idealismo platônico; Tomás de Aquino cristianizou o realismo e a lógica aristotélica."
        },
        {
          front: "O que defende a Teoria da Iluminação Divina de Santo Agostinho?",
          highlight: "A verdade habita no interior do homem, mas só é alcançada pela graça/luz de Deus",
          explanation: "As ideias perfeitas residem na mente divina, que ilumina a razão humana finita."
        },
        {
          front: "Como Santo Agostinho explica a existência do mal sem culpar Deus?",
          highlight: "O mal é ausência de bem (não tem ser próprio) e nasce do livre-arbítrio humano",
          explanation: "Isso supera o dualismo maniqueísta que colocava o Bem e o Mal como duas forças opostas de mesmo poder."
        },
        {
          front: "O que são as 'Cinco Vias' de São Tomás de Aquino?",
          highlight: "Cinco provas racionais (indutivas) da existência de Deus a partir da natureza",
          explanation: "Incluem o Primeiro Motor Imóvel, Causa Eficiente, Ser Necessário, Graus de Perfeição e Governo Supremo (finalidade)."
        }
      ],
      fillblanks: [
        {
          type: "Patrística (Santo Agostinho)",
          template: "Influenciado por Platão, Santo Agostinho afirmou que o mal não tem existência própria, sendo apenas a ___ de bem decorrente do mau uso do ___ humano.",
          answers: ["ausência", "livre-arbítrio"],
          distractors: ["presença", "determinismo", "racionalismo"],
          explanation: "Na filosofia agostiniana, Deus cria apenas o bem; o mal moral surge da escolha livre do ser humano."
        },
        {
          type: "Escolástica (Tomás de Aquino)",
          template: "Na Escolástica, São Tomás de Aquino cristianizou o pensamento de ___ e formulou as ___ para demonstrar a existência de Deus pela razão.",
          answers: ["Aristóteles", "Cinco Vias"],
          distractors: ["Epicuro", "Regras do Método", "Teorias das Ideias"],
          explanation: "Tomás de Aquino mostrou que a razão natural, partindo do mundo sensível, harmoniza-se com a fé cristã."
        }
      ],
      vestibular: [
        {
          statement: "A principal marca da filosofia medieval ocidental (como na Patrística e na Escolástica) foi a tentativa de:",
          options: [
            "eliminar completamente a razão em favor da ciência experimental moderna.",
            "conciliar a fé cristã com a razão herdada da filosofia grega antiga.",
            "retomar os cultos politeístas gregos nas universidades.",
            "defender o Estado laico e a separação total entre Igreja e sociedade.",
            "explicar o mundo apenas pelo materialismo histórico."
          ],
          correctIndex: 1,
          explanation: "A <span class=\"term-hl\">filosofia medieval</span> buscou articular <span class=\"term-hl\">fé</span> e <span class=\"term-hl\">razão</span>."
        },
        {
          statement: "Santo Agostinho, principal representante da Patrística, inspirou-se fortemente na filosofia de qual pensador grego?",
          options: [
            "Aristóteles.",
            "Platão.",
            "Heráclito.",
            "Protágoras.",
            "Demócrito."
          ],
          correctIndex: 1,
          explanation: "A <span class=\"term-hl\">Patrística</span> de Agostinho dialogou sobretudo com o <span class=\"term-hl\">platonismo</span>."
        },
        {
          statement: "São Tomás de Aquino, grande nome da Escolástica, articulou a teologia cristã especialmente com a filosofia de:",
          options: [
            "Platão.",
            "Aristóteles.",
            "Descartes.",
            "Nietzsche.",
            "Kant."
          ],
          correctIndex: 1,
          explanation: "A <span class=\"term-hl\">Escolástica</span> de Tomás de Aquino incorporou conceitos de <span class=\"term-hl\">Aristóteles</span>."
        },
        {
          statement: "O senso comum frequentemente chama a Idade Média de \"Idade das Trevas\", sugerindo que não houve qualquer produção filosófica ou preservação do saber nesse período. Qual é a pegadinha que o ENEM costuma desmontar?",
          options: [
            "Na Idade Média, a filosofia continuou intensa em mosteiros, escolas catedrais e nas primeiras universidades, além de haver fundamental tradução e preservação de obras gregas também no mundo islâmico.",
            "Os filósofos medievais nunca leram Platão nem Aristóteles porque esses livros só foram escritos no século XIX.",
            "A Escolástica defendia o fim das universidades europeias.",
            "Santo Agostinho e São Tomás de Aquino viveram na Grécia Antiga antes de Sócrates.",
            "A filosofia medieval era inteiramente ateia e materialista."
          ],
          correctIndex: 0,
          explanation: "A expressão <span class=\"term-hl\">Idade das Trevas</span> ignora universidades medievais e a mediação intelectual islâmica."
        },
        {
          statement: "Um estudante confunde as \"cinco vias\" de São Tomás de Aquino para provar a existência de Deus com uma rejeição da experiência sensorial. Qual é o erro nessa interpretação?",
          options: [
            "Tomás de Aquino, seguindo Aristóteles, parte justamente da observação do mundo sensível (movimento, causa e efeito, ordem) para chegar racionalmente à ideia de uma causa primeira.",
            "Tomás de Aquino defendia que o conhecimento começa exclusivamente em ideias inatas sem contato com os sentidos.",
            "As cinco vias foram escritas por Descartes para justificar o método científico moderno.",
            "Tomás de Aquino negava que Deus pudesse ser pensado pela razão humana.",
            "A Escolástica rejeitava completamente o uso da lógica silogística."
          ],
          correctIndex: 0,
          explanation: "As <span class=\"term-hl\">cinco vias</span> partem de dados da experiência sensível para concluir racionalmente uma causa primeira."
        }
      ]
    },
    {
      id: "filo-moderna-epistemologia",
      title: "Racionalismo, Empirismo e Kant",
      mindmap: {
        rootTitle: "Epistemologia Moderna",
        rootSub: "Do Renascimento e Revolução Científica ao grande debate sobre a origem do conhecimento: Razão × Experiência",
        nodes: [
          {
            title: "Renascimento & Revolução Científica (Sécs. XIV–XVII)",
            tone: "tone-lilac",
            fullWidth: true,
            items: [
              "<strong>Virada de Mentalidade:</strong> Substituição do <em>teocentrismo</em> e do <em>geocentrismo</em> medievais pelo <span class=\"term-hl\">antropocentrismo</span> (humanismo), valorização da imprensa (Gutenberg) e <span class=\"term-hl\">heliocentrismo</span> (Copérnico).",
              "<strong>Ciência Moderna Autônoma:</strong> Galileu (telescópio, matematização da física) e Newton (síntese mecânica) consolidam um método investigativo baseado em observação, experimentos e leis naturais."
            ]
          },
          {
            title: "Racionalismo × Empirismo (O Grande Debate)",
            tone: "tone-indigo",
            fullWidth: true,
            table: [
              ["Corrente", "Origem do Conhecimento", "Principais Filósofos e Conceitos-Chave"],
              ["<strong><span class=\"term-hl\">Racionalismo</span></strong>", "<span class=\"term-hl\">Razão</span> e <span class=\"term-hl\">ideias inatas</span> (os sentidos enganam).", "<strong>Descartes:</strong> Dúvida Metódica, <em>'Penso, logo existo'</em> (Cogito) e 4 regras (Evidência, Análise, Síntese, Verificação).<br><strong>Espinosa:</strong> Panteísmo/Monismo (Deus = Natureza) e determinismo."],
              ["<strong><span class=\"term-hl\">Empirismo</span></strong>", "<span class=\"term-hl\">Experiência sensível</span> (não há ideias inatas).", "<strong>Francis Bacon:</strong> 'Saber é poder', método indutivo, domínio técnico da natureza.<br><strong>John Locke:</strong> Mente como <span class=\"term-hl\">Tábula Rasa</span> ('folha em branco').<br><strong>David Hume:</strong> Impressões (fortes) geram ideias; causa e efeito derivam do <span class=\"term-hl\">hábito</span> (ceticismo)."]
            ]
          },
          {
            title: "Immanuel Kant: Criticismo & Revolução Copernicana",
            tone: "tone-emerald",
            fullWidth: true,
            items: [
              "<strong>Síntese Superadora:</strong> Kant une as duas correntes: <em>'Conceitos sem percepções são vazios; percepções sem conceitos são cegas'</em>. A experiência fornece os dados, mas a mente possui estruturas <span class=\"term-hl\">a priori</span> (como espaço e tempo) que organizam o conhecimento.",
              "<strong>Revolução Copernicana na Filosofia:</strong> O sujeito deixa de ser passivo e passa a ser <span class=\"term-hl\">ativo</span> na construção do conhecimento, pois conhecemos o <span class=\"term-hl\">Fenômeno</span> (o mundo como aparece para nós), nunca o <span class=\"term-hl\">Númeno</span> (a coisa em si).",
              "<strong>Tipos de Juízos:</strong> <em>Analíticos a priori</em> (lógicos, não ampliam o saber), <em>Sintéticos a posteriori</em> (dependem da experiência) e <span class=\"term-hl\">Sintéticos a priori</span> (universais e ampliam o saber, base da ciência)."
            ]
          },
          {
            title: "Esquema Visual: A Síntese Epistemológica de Kant",
            tone: "tone-emerald",
            fullWidth: true,
            items: [
              "<div style='text-align:center; padding:8px 0;'><svg viewBox='0 0 660 155' style='width:100%; max-width:640px; height:auto; font-family:sans-serif;'><rect x='10' y='18' width='185' height='118' rx='12' fill='#F3EFFB' stroke='#8C72BE' stroke-width='2'/><text x='102' y='46' text-anchor='middle' font-size='13' font-weight='bold' fill='#3B2E5A'>RACIONALISMO</text><text x='102' y='68' text-anchor='middle' font-size='11' fill='#555'>Descartes • Espinosa</text><text x='102' y='92' text-anchor='middle' font-size='11' font-weight='bold' fill='#6B5B95'>Razão &amp; Ideias Inatas</text><text x='102' y='112' text-anchor='middle' font-size='10.5' fill='#666'>(Sentidos enganam)</text><text x='215' y='84' text-anchor='middle' font-size='22' font-weight='bold' fill='#7E5AA6'>+</text><rect x='235' y='18' width='185' height='118' rx='12' fill='#FFF7E8' stroke='#D99B38' stroke-width='2'/><text x='327' y='46' text-anchor='middle' font-size='13' font-weight='bold' fill='#6B440B'>EMPIRISMO</text><text x='327' y='68' text-anchor='middle' font-size='11' fill='#555'>Bacon • Locke • Hume</text><text x='327' y='92' text-anchor='middle' font-size='11' font-weight='bold' fill='#B37412'>Sentidos &amp; Experiência</text><text x='327' y='112' text-anchor='middle' font-size='10.5' fill='#666'>(Mente = Tábula Rasa)</text><text x='442' y='84' text-anchor='middle' font-size='22' font-weight='bold' fill='#2E7D5B'>⇒</text><rect x='464' y='18' width='186' height='118' rx='12' fill='#EBF9F1' stroke='#2E7D5B' stroke-width='2.2'/><text x='557' y='46' text-anchor='middle' font-size='13' font-weight='bold' fill='#1B5E3F'>CRITICISMO (KANT)</text><text x='557' y='68' text-anchor='middle' font-size='11' fill='#333'>Sujeito Ativo</text><text x='557' y='92' text-anchor='middle' font-size='11' font-weight='bold' fill='#1B5E3F'>Experiência + Razão</text><text x='557' y='112' text-anchor='middle' font-size='10.5' fill='#444'>Conhecemos o Fenômeno</text></svg></div>"
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo ENEM) Ao formular a frase 'Penso, logo existo' (Cogito, ergo sum), René Descartes chegou à primeira verdade indubitável de sua filosofia. O caminho utilizado por ele para alcançar essa certeza consistiu em:<br>a) aceitar sem questionamento as verdades da tradição medieval.<br>b) confiar plenamente nas percepções sensoriais como fonte infalível de saber.<br>c) aplicar a dúvida metódica e radical a tudo que pudesse gerar incerteza, constatando que não se pode duvidar de que se está pensando.<br>d) adotar o método indutivo de Francis Bacon a partir de experimentos repetidos.<br>e) concluir, como David Hume, que o conhecimento deriva apenas do hábito.",
          answer: "c) aplicar a dúvida metódica e radical a tudo que pudesse gerar incerteza, constatando que não se pode duvidar de que se está pensando.",
          steps: "<strong>1. Lembrar o Método Cartesiano:</strong><br>Descartes usa a <span class=\"term-hl\">dúvida metódica</span> não para ficar no ceticismo, mas para filtrar qualquer opinião duvidosa (inclusive os sentidos).<br><br><strong>2. Chegar ao Cogito:</strong><br>Se eu duvido, eu penso; se eu penso, logo existo como coisa pensante.<br><br><strong>Gabarito: C</strong>"
        },
        {
          question: "(Estilo ENEM) David Hume causou um forte impacto na filosofia moderna ao afirmar que a certeza de que 'o Sol nascerá amanhã' não decorre de uma demonstração lógica necessária, mas da repetição constante de experiências passadas. Segundo Hume, a ideia de causa e efeito fundamenta-se no(a):<br>a) existência de ideias inatas gravadas na mente humana desde o nascimento.<br>b) hábito (costume) psicológico gerado pela observação frequente de eventos.<br>c) iluminação divina que revela as leis eternas da física.<br>d) dedução matemática pura, independente de qualquer impressão sensorial.<br>e) distinção kantiana entre fenômeno e númeno.",
          answer: "b) hábito (costume) psicológico gerado pela observação frequente de eventos.",
          steps: "<strong>1. Identificar o empirismo cético de Hume:</strong><br>Para Hume, questões de fato (como o nascer do Sol) admitem o contrário sem contradição lógica.<br><br><strong>2. Conectar ao conceito-chave:</strong><br>Acreditamos na relação de causa e efeito por força do <span class=\"term-hl\">hábito</span>, tese que, segundo Kant, o 'despertou do sono dogmático'.<br><br><strong>Gabarito: B</strong>"
        }
      ],
      flashcards: [
        {
          front: "Qual é a diferença fundamental entre Racionalismo (Descartes) e Empirismo (Locke)?",
          highlight: "Racionalismo = razão e ideias inatas; Empirismo = sentidos e mente como Tábula Rasa",
          explanation: "Para Descartes os sentidos enganam; para Locke a mente nasce como uma 'folha em branco' preenchida pela experiência."
        },
        {
          front: "O que significa a máxima 'Saber é poder', atribuída a Francis Bacon?",
          highlight: "Conhecer as leis da natureza pelo método indutivo permite dominá-la tecnicamente",
          explanation: "Bacon inaugurou a visão prática e instrumental da ciência moderna voltada ao progresso humano."
        },
        {
          front: "O que Kant chamou de 'Revolução Copernicana' na teoria do conhecimento?",
          highlight: "Colocar o sujeito no centro ativo do conhecimento, moldando como percebemos o objeto",
          explanation: "Assim como Copérnico mudou o ponto de vista astronômico, Kant mostrou que o objeto se adapta às estruturas a priori (espaço/tempo) da nossa mente."
        },
        {
          front: "Qual é a diferença entre Fenômeno e Númeno em Kant?",
          highlight: "Fenômeno = o mundo como aparece para nós (cognoscível); Númeno = a coisa em si (inacessível)",
          explanation: "Só podemos conhecer cientificamente os fenômenos filtrados pelas nossas formas de percepção e entendimento."
        }
      ],
      fillblanks: [
        {
          type: "Racionalismo × Empirismo",
          template: "Enquanto René Descartes utilizou a ___ para chegar ao 'Penso, logo existo', John Locke rejeitou as ideias inatas comparando a mente humana a uma ___.",
          answers: ["dúvida metódica", "Tábula Rasa"],
          distractors: ["indução científica", "iluminação divina", "ataraxia"],
          explanation: "Dúvida metódica é a base do racionalismo cartesiano; Tábula Rasa ('folha em branco') sintetiza o empirismo de Locke."
        },
        {
          type: "Criticismo de Kant",
          template: "Ao sintetizar racionalismo e empirismo, Kant afirmou que só conhecemos o ___ (a realidade filtrada pelas estruturas da mente), mas nunca o ___ (a coisa em si).",
          answers: ["fenômeno", "númeno"],
          distractors: ["hábito", "cogito", "panteísmo"],
          explanation: "As formas a priori de espaço e tempo organizam a experiência sensível, dando acesso apenas ao fenômeno."
        }
      ],
      vestibular: [
        {
          statement: "A filosofia moderna, iniciada entre os séculos XVI e XVII, deslocou o foco principal das reflexões para:",
          options: [
            "a explicação mítica da origem do universo.",
            "o problema do conhecimento (epistemologia), o método científico e a autonomia da razão humana.",
            "a conciliação exclusiva entre fé cristã e escolástica medieval.",
            "o retorno às cidades-estado gregas antigas.",
            "a negação total da ciência e da técnica."
          ],
          correctIndex: 1,
          explanation: "A modernidade enfatizou a <span class=\"term-hl\">epistemologia</span>, o <span class=\"term-hl\">método científico</span> e a razão."
        },
        {
          statement: "No debate moderno sobre a origem do conhecimento, o racionalismo (como em René Descartes) e o empirismo (como em John Locke) diferem porque:",
          options: [
            "o racionalismo prioriza a razão e ideias inatas; o empirismo prioriza a experiência sensorial como fonte do saber.",
            "ambos negam qualquer papel da razão humana.",
            "o empirismo defende que nascemos com todo o conhecimento pronto na mente.",
            "o racionalismo só aceita conhecimentos obtidos por fé religiosa.",
            "ambos foram criados na Antiguidade pelos sofistas."
          ],
          correctIndex: 0,
          explanation: "<span class=\"term-hl\">Racionalismo</span> e <span class=\"term-hl\">empirismo</span> divergem sobre o papel inicial da razão e da experiência."
        },
        {
          statement: "A frase \"penso, logo existo\" (cogito, ergo sum), formulada por René Descartes, é o resultado da:",
          options: [
            "aceitação acrítica de todas as opiniões tradicionais.",
            "dúvida metódica, usada para encontrar uma primeira verdade indubitável.",
            "recusa total do uso da razão na filosofia.",
            "observação experimental de átomos no laboratório.",
            "defesa do absolutismo monárquico."
          ],
          correctIndex: 1,
          explanation: "O <span class=\"term-hl\">cogito</span> surge da <span class=\"term-hl\">dúvida metódica</span> como fundamento inicial de certeza."
        },
        {
          statement: "Muitos alunos interpretam a dúvida metódica de Descartes como um ceticismo definitivo, concluindo que ele afirmava ser impossível conhecer qualquer verdade. Qual é a pegadinha?",
          options: [
            "Descartes usou a dúvida como método provisório para limpar preconceitos e alcançar uma certeza segura sobre a qual reconstruir o conhecimento.",
            "Descartes concordava integralmente com os sofistas de que não existe verdade.",
            "A dúvida cartesiana só se aplicava à religião, nunca às ciências.",
            "Descartes era empirista e rejeitava a matemática.",
            "O \"cogito\" foi criado para provar que a razão humana é totalmente inútil."
          ],
          correctIndex: 0,
          explanation: "A <span class=\"term-hl\">dúvida metódica</span> é instrumental e provisória, não um ceticismo final."
        },
        {
          statement: "Sobre o contratualismo moderno (Hobbes, Locke e Rousseau), um erro comum é dizer que todos os três defendiam o mesmo modelo de governo. Qual é a diferença central que costuma cair em pegadinhas?",
          options: [
            "Hobbes defende um poder soberano forte (absolutismo) para evitar a guerra de todos contra todos; Locke defende o Estado limitado para proteger direitos naturais e propriedade; Rousseau defende a soberania popular e a vontade geral.",
            "Todos os três defendiam a democracia direta ateniense sem leis escritas.",
            "Hobbes e Locke eram críticos da existência do Estado e defendiam o retorno à natureza selvagem.",
            "Rousseau defendeu o absolutismo monárquico como solução ideal.",
            "Locke propôs a extinção total da propriedade privada."
          ],
          correctIndex: 0,
          explanation: "No <span class=\"term-hl\">contratualismo</span>, soberania absoluta, Estado liberal e vontade geral têm justificativas distintas."
        }
      ]
    },
    {
      id: "filo-moderna-politica-etica",
      title: "Iluminismo",
      mindmap: {
        rootTitle: "Política & Ética na Modernidade",
        rootSub: "Maquiavel, Contratualistas, Montesquieu, Iluminismo, Dever Kantiano e Utilitarismo: os temas de humanas que mais caem no ENEM",
        nodes: [
          {
            title: "Maquiavel: O Nascimento da Política Moderna",
            tone: "tone-pink",
            fullWidth: true,
            items: [
              "<strong>Realismo Político (<em>O Príncipe</em>):</strong> Analisa a política como ela <em>é</em> na prática, e não como deveria ser idealmente, <span class=\"term-hl\">desvinculando a ética política da moral cristã</span>.",
              "<strong><span class=\"term-hl\">Virtù</span> × <span class=\"term-hl\">Fortuna</span>:</strong> A <span class=\"term-hl\">Fortuna</span> são as circunstâncias imprevisíveis (o acaso); a <span class=\"term-hl\">Virtù</span> é a habilidade estratégica do governante de agir com firmeza e flexibilidade para conquistar e manter o poder."
            ]
          },
          {
            title: "Contratualistas (Hobbes × Locke × Rousseau)",
            tone: "tone-indigo",
            fullWidth: true,
            items: [
              "<strong>Ideia Comum:</strong> O Estado não nasce por direito divino (como defendiam Bodin e Bossuet), mas de um <span class=\"term-hl\">Contrato Social</span> firmado racionalmente entre indivíduos para sair do <em>Estado de Natureza</em>."
            ],
            table: [
              ["Filósofo", "Estado de Natureza", "Contrato Social & Modelo de Estado"],
              ["<strong>Thomas Hobbes</strong> (<em>Leviatã</em>)", "'O homem é o lobo do homem': guerra de todos contra todos, medo e insegurança.", "Entrega da liberdade em troca de segurança ⇒ <span class=\"term-hl\">Estado Absolutista</span> forte."],
              ["<strong>John Locke</strong>", "Indivíduos já têm <span class=\"term-hl\">direitos naturais</span> (vida, liberdade e propriedade), mas falta juiz imparcial.", "Contrato para proteger esses direitos ⇒ <span class=\"term-hl\">Estado Liberal</span> (limitado por leis / Monarquia Constitucional)."],
              ["<strong>Jean-Jacques Rousseau</strong>", "'Bom selvagem': ser humano nasce livre e bom; a propriedade privada gera desigualdade.", "Contrato baseado na <span class=\"term-hl\">Vontade Geral</span> ⇒ <span class=\"term-hl\">Estado Democrático</span> (soberania popular)."]
            ]
          },
          {
            title: "Iluminismo: Montesquieu & Voltaire (Séc. XVIII)",
            tone: "tone-amber",
            fullWidth: true,
            items: [
              "<strong>Espírito Iluminista:</strong> Oposição ao Antigo Regime (absolutismo, privilégios estamentais e intolerância). Para Kant, é a 'saída do homem de sua minoridade' pelo uso autônomo da razão.",
              "<strong>Montesquieu (<em>Do Espírito das Leis</em>):</strong> 'É preciso que o poder limite o poder'. Propõe a <span class=\"term-hl\">Separação dos 3 Poderes</span> (Executivo, Legislativo e Judiciário) para impedir a tirania e garantir a liberdade.",
              "<strong>Voltaire:</strong> Defensor ferrenho do <span class=\"term-hl\">Estado laico</span>, da <span class=\"term-hl\">tolerância religiosa</span>, da liberdade de expressão e do deísmo (crença racional em Deus sem dogmas eclesiásticos)."
            ]
          },
          {
            title: "Ética Moderna: Kant (Dever) × Utilitarismo (Consequência)",
            tone: "tone-emerald",
            fullWidth: true,
            table: [
              ["Corrente Ética", "Filósofos", "Critério Moral & Exemplo"],
              ["<strong>Deontologia (Ética do Dever)</strong>", "<strong>Immanuel Kant</strong>", "Importa a <span class=\"term-hl\">intenção racional</span> e o dever universal (<span class=\"term-hl\">Imperativo Categórico</span>: 'Não roube porque é errado', nunca trate pessoas como meios). Opõe-se ao <em>Imperativo Hipotético</em> (agir por interesse/medo)."],
              ["<strong>Utilitarismo (Consequencialismo)</strong>", "<strong>Jeremy Bentham</strong> e <strong>John Stuart Mill</strong>", "Importa o <span class=\"term-hl\">resultado</span>: produzir a maior quantidade de bem-estar para o maior número de pessoas.<br>• <em>Bentham:</em> cálculo quantitativo (pode gerar dilemas com direitos de minorias).<br>• <em>Stuart Mill:</em> utilitarismo <span class=\"term-hl\">qualitativo</span> (prazeres intelectuais > físicos; defesa da liberdade)."]
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo ENEM) Ao analisar a fundação do Estado moderno, Thomas Hobbes e John Locke partem ambos da hipótese de um Contrato Social, mas chegam a modelos políticos opostos. Essa divergência explica-se porque:<br>a) Hobbes defende o poder absoluto (Leviatã) para conter a violência do estado de natureza, enquanto Locke defende um Estado liberal limitado pela garantia dos direitos naturais (vida, liberdade e propriedade).<br>b) Hobbes propõe a abolição da propriedade privada, enquanto Locke defende o direito divino dos reis.<br>c) ambos defendem a democracia direta baseada na vontade geral do bom selvagem.<br>d) Locke afirma que o homem é o lobo do homem, exigindo um soberano sem limites legais.<br>e) Hobbes separa os três poderes, enquanto Locke concentra todas as leis no Executivo.",
          answer: "a) Hobbes defende o poder absoluto (Leviatã) para conter a violência do estado de natureza, enquanto Locke defende um Estado liberal limitado pela garantia dos direitos naturais (vida, liberdade e propriedade).",
          steps: "<strong>1. Comparar os dois contratualistas:</strong><br>• <strong>Hobbes:</strong> pessimismo antropológico → medo → absolutismo.<br>• <strong>Locke:</strong> direitos naturais prévios → proteção jurídica → liberalismo.<br><br><strong>Gabarito: A</strong>"
        },
        {
          question: "(Estilo ENEM) 'Não minta para não perder a confiança dos seus amigos' e 'Não minta porque a mentira não pode ser universalizada como lei moral'. De acordo com a ética de Immanuel Kant, essas duas frases exemplificam, respectivamente:<br>a) utilitarismo quantitativo e utilitarismo qualitativo.<br>b) imperativo hipotético (condicionado a um interesse) e imperativo categórico (dever universal em si mesmo).<br>c) virtù política e fortuna histórica.<br>d) contrato social e direito divino.<br>e) estado de natureza e vontade geral.",
          answer: "b) imperativo hipotético (condicionado a um interesse) e imperativo categórico (dever universal em si mesmo).",
          steps: "<strong>1. Diferenciar os imperativos em Kant:</strong><br>• <em>Hipotético:</em> tem condição ('se quiser X, faça Y', por interesse ou medo).<br>• <em>Categórico:</em> vale por si mesmo, de modo universal e autônomo (é a verdadeira moralidade em Kant).<br><br><strong>Gabarito: B</strong>"
        }
      ],
      flashcards: [
        {
          front: "Qual é a diferença entre Virtù e Fortuna no pensamento político de Maquiavel?",
          highlight: "Fortuna = acaso/circunstâncias; Virtù = habilidade estratégica do governante de dominá-las",
          explanation: "O bom príncipe não se limita à moral cristã, mas usa a virtù para manter a estabilidade do Estado diante da fortuna."
        },
        {
          front: "Qual é o objetivo central da Separação dos Três Poderes proposta por Montesquieu?",
          highlight: "Impedir o abuso de poder e a tirania ('que o poder limite o poder')",
          explanation: "Dividir o Estado em Executivo, Legislativo e Judiciário independentes protege a liberdade dos cidadãos."
        },
        {
          front: "Como diferenciar o Estado de Natureza de Hobbes e o de Rousseau?",
          highlight: "Hobbes = guerra de todos contra todos; Rousseau = 'bom selvagem' (paz e liberdade natural)",
          explanation: "Para Rousseau, é a sociedade desigual (e a propriedade privada) que corrompe o ser humano."
        },
        {
          front: "Qual é a diferença entre o Utilitarismo de Bentham e o de John Stuart Mill?",
          highlight: "Bentham = quantitativo (soma de prazeres); Stuart Mill = qualitativo (prazeres intelectuais superiores aos físicos)",
          explanation: "Mill humanizou o utilitarismo: 'É preferível ser um Sócrates insatisfeito a um tolo satisfeito'."
        }
      ],
      fillblanks: [
        {
          type: "Contratualismo",
          template: "Enquanto Thomas Hobbes justificou o Estado ___ para superar a 'guerra de todos contra todos', Jean-Jacques Rousseau defendeu a soberania popular guiada pela ___.",
          answers: ["absolutista", "vontade geral"],
          distractors: ["teocrático", "separação de poderes", "propriedade privada"],
          explanation: "Hobbes (Leviatã) funda o absolutismo contratual; Rousseau funda a teoria democrática da vontade geral."
        },
        {
          type: "Ética (Kant × Utilitarismo)",
          template: "Na ética de Kant, agir por dever universal independentemente das consequências define o ___; já o ___ avalia a moralidade de uma ação pelo maior bem-estar produzido à maioria.",
          answers: ["imperativo categórico", "utilitarismo"],
          distractors: ["imperativo hipotético", "racionalismo", "ceticismo"],
          explanation: "Kant representa a deontologia (dever); Bentham e Stuart Mill representam o consequencialismo utilitarista."
        }
      ]
    },
    {
      id: "filo-contemp-ciencia-poder",
      title: "Filosofia Contemporânea: Nietzsche, Frankfurt, Foucault e Ciência",
      mindmap: {
        rootTitle: "Crise da Razão, Poder & Ciência",
        rootSub: "A desconstrução das certezas modernas: Nietzsche, Escola de Frankfurt, Michel Foucault, Popper e Thomas Kuhn",
        nodes: [
          {
            title: "Friedrich Nietzsche: Crítica à Moral & Transvaloração",
            tone: "tone-pink",
            fullWidth: true,
            items: [
              "<strong>Apolíneo × Dionisíaco:</strong> A filosofia ocidental (desde Sócrates) reprimiu o lado <em>dionisíaco</em> (instinto, paixão, vida) em nome da razão fria (<em>apolíneo</em>).",
              "<strong>Genealogia & Moral do Senhor vs. Escravo:</strong> A verdade e a moral são construções históricas. A <em>moral do senhor</em> afirma a vida e a potência; a <em>moral do escravo</em> (associada ao ressentimento e à negação dos instintos) cria um 'além' para negar este mundo.",
              "<strong>'Deus está morto' & Super-homem (<em>Übermensch</em>):</strong> Simboliza o fim dos valores absolutos tradicionais, abrindo espaço para a <span class=\"term-hl\">transvaloração dos valores</span>, dizendo sim à vida como critério ético."
            ]
          },
          {
            title: "Escola de Frankfurt & Michel Foucault (Poder e Cultura)",
            tone: "tone-amber",
            fullWidth: true,
            items: [
              "<strong>Escola de Frankfurt (Adorno, Horkheimer, Benjamin, Marcuse):</strong> Em <em>Dialética do Esclarecimento</em>, criticam a <span class=\"term-hl\">Razão Instrumental</span> (a razão moderna, em vez de libertar, serviu para dominar pessoas e natureza) e a <span class=\"term-hl\">Indústria Cultural</span> (transformação da arte em mercadoria padronizada para controle e alienação das massas).",
              "<strong>Michel Foucault (Microfísica do Poder & Biopoder):</strong> A verdade é historicamente produzida por <span class=\"term-hl\">relações de poder</span>. O poder não está só no Estado, mas circula em instituições disciplinares (<em>escolas, presídios, hospitais, quartéis</em>) que moldam <span class=\"term-hl\">corpos dóceis</span> e úteis ao capitalismo, culminando no <span class=\"term-hl\">Biopoder</span> (controle da vida e das populações), onde há sempre possibilidade de resistência."
            ]
          },
          {
            title: "Filosofia da Ciência (Círculo de Viena, Popper e Kuhn)",
            tone: "tone-indigo",
            fullWidth: true,
            table: [
              ["Corrente / Filósofo", "Critério Científico", "Ideia Principal no ENEM"],
              ["<strong>Círculo de Viena</strong> (Neopositivismo)", "<span class=\"term-hl\">Verificabilidade</span>", "Influenciados por Wittgenstein, só é ciência o que pode ser verificado empiricamente (fim da metafísica)."],
              ["<strong>Karl Popper</strong> (Racionalismo Crítico)", "<span class=\"term-hl\">Falseabilidade</span>", "Critica a indução ('ver só cisnes brancos não prova que todos sejam brancos'). Uma teoria só é científica se puder ser <span class=\"term-hl\">testada e refutada</span>; toda ciência é provisória."],
              ["<strong>Thomas Kuhn</strong> (Historicismo Científico)", "<span class=\"term-hl\">Paradigmas</span>", "A ciência não evolui em linha reta, mas por <span class=\"term-hl\">Revoluções Científicas</span>: quando anomalias geram crise, um paradigma (ex.: geocentrismo) é substituído por outro (heliocentrismo)."]
            ]
          },
          {
            title: "Esquema Visual: Ciclo das Revoluções Científicas (Thomas Kuhn)",
            tone: "tone-indigo",
            fullWidth: true,
            items: [
              "<div style='text-align:center; padding:8px 0;'><svg viewBox='0 0 660 120' style='width:100%; max-width:640px; height:auto; font-family:sans-serif;'><rect x='10' y='24' width='135' height='68' rx='12' fill='#E4F1FB' stroke='#4A86B8' stroke-width='2'/><text x='77' y='52' text-anchor='middle' font-size='12' font-weight='bold' fill='#1D4A70'>1. PARADIGMA</text><text x='77' y='71' text-anchor='middle' font-size='10' fill='#444'>Modelo aceito</text><text x='161' y='63' text-anchor='middle' font-size='18' font-weight='bold' fill='#666'>→</text><rect x='177' y='24' width='135' height='68' rx='12' fill='#E8F7EE' stroke='#3A9162' stroke-width='2'/><text x='244' y='52' text-anchor='middle' font-size='12' font-weight='bold' fill='#1E5939'>2. CIÊNCIA NORMAL</text><text x='244' y='71' text-anchor='middle' font-size='10' fill='#444'>Aplica o paradigma</text><text x='328' y='63' text-anchor='middle' font-size='18' font-weight='bold' fill='#666'>→</text><rect x='344' y='24' width='135' height='68' rx='12' fill='#FDECEC' stroke='#C94A4A' stroke-width='2'/><text x='411' y='52' text-anchor='middle' font-size='12' font-weight='bold' fill='#8C2626'>3. CRISE</text><text x='411' y='71' text-anchor='middle' font-size='10' fill='#444'>Acúmulo de anomalias</text><text x='495' y='63' text-anchor='middle' font-size='18' font-weight='bold' fill='#666'>→</text><rect x='511' y='24' width='140' height='68' rx='12' fill='#FFF3E0' stroke='#D9822B' stroke-width='2'/><text x='581' y='52' text-anchor='middle' font-size='12' font-weight='bold' fill='#8A4B08'>4. REVOLUÇÃO</text><text x='581' y='71' text-anchor='middle' font-size='10' fill='#444'>Novo paradigma</text></svg></div>"
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo ENEM) Em 'Vigiar e Punir', Michel Foucault analisa como escolas, quartéis, hospitais e prisões organizam o tempo, o espaço e os gestos dos indivíduos. Esse mecanismo, que o filósofo denomina poder disciplinar, tem como principal efeito:<br>a) eliminar completamente qualquer forma de resistência nas sociedades modernas.<br>b) concentrar o poder exclusivamente nas mãos do monarca absolutista.<br>c) fabricar 'corpos dóceis', maximizando a utilidade econômica dos sujeitos e diminuindo sua força política de contestação.<br>d) substituir o trabalho industrial pelo retorno ao feudalismo medieval.<br>e) garantir a neutralidade absoluta da ciência frente às relações de poder.",
          answer: "c) fabricar 'corpos dóceis', maximizando a utilidade econômica dos sujeitos e diminuindo sua força política de contestação.",
          steps: "<strong>1. Recordar a Microfísica do Poder (Foucault):</strong><br>A disciplina atua sobre os corpos no cotidiano das instituições, tornando-os produtivos para o capitalismo e politicamente obedientes.<br><br><strong>Gabarito: C</strong>"
        },
        {
          question: "(Estilo ENEM) Para Karl Popper, o critério que distingue uma teoria científica de uma afirmação não científica não é a possibilidade de confirmá-la infinitas vezes por indução, mas a sua:<br>a) concordância com os dogmas religiosos da época.<br>b) falseabilidade (falsificabilidade), isto é, a possibilidade de ser submetida a testes que possam eventualmente refutá-la.<br>c) capacidade de agradar à maioria da população pela indústria cultural.<br>d) permanência imutável como verdade definitiva e eterna.<br>e) origem exclusiva na intuição pura sem contato com experimentos.",
          answer: "b) falseabilidade (falsificabilidade), isto é, a possibilidade de ser submetida a testes que possam eventualmente refutá-la.",
          steps: "<strong>1. Diferenciar Neopositivismo e Popper:</strong><br>O Círculo de Viena usava a <em>verificabilidade</em>; Popper mostrou que mil cisnes brancos não provam a regra, mas um único cisne negro a derruba, por isso o critério é a <span class=\"term-hl\">falseabilidade</span>.<br><br><strong>Gabarito: B</strong>"
        }
      ],
      flashcards: [
        {
          front: "O que significa a expressão 'Indústria Cultural' criada por Adorno e Horkheimer (Escola de Frankfurt)?",
          highlight: "Padronização comercial da cultura de massas para gerar lucro e conformismo social",
          explanation: "A arte perde seu potencial crítico e vira entretenimento alienante que uniformiza gostos e comportamentos."
        },
        {
          front: "O que Michel Foucault quer dizer com 'Microfísica do Poder'?",
          highlight: "O poder não está apenas no Estado, mas espalhado em rede por toda a sociedade",
          explanation: "Ele atua no cotidiano por meio de escolas, hospitais, prisões e discursos que definem o 'normal' e o 'verdadeiro'."
        },
        {
          front: "Qual é o exemplo do 'cisne branco' usado por Karl Popper contra o método indutivo?",
          highlight: "Observar apenas cisnes brancos não garante que todos os cisnes sejam brancos",
          explanation: "Basta um único cisne negro para refutar a hipótese; por isso, para Popper, a ciência é sempre provisória e falseável."
        },
        {
          front: "Na teoria de Thomas Kuhn, o que provoca uma Revolução Científica?",
          highlight: "O acúmulo de anomalias que o paradigma atual não consegue mais resolver",
          explanation: "Essas anomalias geram uma crise, culminando na substituição do paradigma antigo por um novo (ex.: Geocentrismo → Heliocentrismo)."
        }
      ],
      fillblanks: [
        {
          type: "Escola de Frankfurt",
          template: "Adorno e Horkheimer denunciaram a ___ (técnica usada para dominação) e a ___, responsável por padronizar bens culturais e alienar as massas.",
          answers: ["razão instrumental", "indústria cultural"],
          distractors: ["razão comunicativa", "falseabilidade", "transvaloração"],
          explanation: "A crítica frankfurtiana mostra como o esclarecimento moderno acabou convertido em controle social e mercantilização cultural."
        },
        {
          type: "Filosofia da Ciência",
          template: "Enquanto Karl Popper definiu a ___ como critério para demarcar a ciência, Thomas Kuhn explicou o avanço científico por meio de trocas de ___.",
          answers: ["falseabilidade", "paradigmas"],
          distractors: ["verificabilidade", "biopoderes", "imperativos"],
          explanation: "Popper foca o teste refutável (falseabilidade); Kuhn foca o processo histórico de mudança de paradigmas."
        }
      ],
      vestibular: [
        {
          statement: "A filosofia contemporânea (a partir do século XIX) destaca-se pela forte crítica a certezas absolutas, abordando temas como:",
          options: [
            "apenas a busca da arché natural entre os elementos água e fogo.",
            "linguagem, poder, ideologia, existência humana, ciência, técnica e alienação.",
            "exclusivamente a conciliação entre Bíblia e Aristóteles.",
            "o retorno obrigatório ao pensamento mítico grego.",
            "a negação de todos os problemas sociais e políticos."
          ],
          correctIndex: 1,
          explanation: "A filosofia contemporânea problematiza <span class=\"term-hl\">linguagem</span>, <span class=\"term-hl\">poder</span>, <span class=\"term-hl\">ideologia</span> e existência."
        },
        {
          statement: "Na filosofia de Karl Marx, o conceito de alienação no sistema capitalista refere-se principalmente:",
          options: [
            "ao estranhamento do trabalhador em relação ao produto do seu trabalho e ao próprio processo produtivo.",
            "à capacidade de o ser humano controlar racionalmente todas as tecnologias.",
            "à eliminação completa das classes sociais na Idade Média.",
            "ao método socrático de perguntas e respostas na ágora.",
            "ao isolamento dos filósofos nos mosteiros cristãos."
          ],
          correctIndex: 0,
          explanation: "A <span class=\"term-hl\">alienação</span> em Marx expressa o estranhamento do trabalho sob relações mercantis."
        },
        {
          statement: "Para Michel Foucault, o poder na sociedade contemporânea não está concentrado apenas no Estado ou na figura do rei, mas:",
          options: [
            "deixou de existir completamente nas democracias modernas.",
            "manifesta-se de forma capilar em instituições, discursos, normas e práticas cotidianas (micropoderes).",
            "atua somente por meio de força militar direta.",
            "pertence exclusivamente aos filósofos da Antiguidade.",
            "é totalmente independente do saber e do conhecimento."
          ],
          correctIndex: 1,
          explanation: "Em Foucault, o <span class=\"term-hl\">poder</span> opera de forma difusa em saberes, normas e instituições."
        },
        {
          statement: "Ao ler a frase de Jean-Paul Sartre \"a existência precede a essência\", muitos candidatos concluem que o ser humano é totalmente livre de qualquer responsabilidade. Qual é a pegadinha existencialista?",
          options: [
            "Sartre afirma que o ser humano primeiro existe e depois se constrói por suas escolhas, o que torna cada pessoa radicalmente responsável pelo que faz de si mesma (\"condenada a ser livre\").",
            "Sartre defendia que o destino humano é inteiramente determinado por Deus antes do nascimento.",
            "A frase significa que os objetos inanimados têm mais liberdade que os humanos.",
            "Para Sartre, as escolhas individuais não geram consequências éticas nem angústia.",
            "O existencialismo afirma que não existe liberdade alguma na vida humana."
          ],
          correctIndex: 0,
          explanation: "No <span class=\"term-hl\">existencialismo</span>, a liberdade implica escolha contínua e responsabilidade ética."
        },
        {
          statement: "Quando a Escola de Frankfurt (Adorno e Horkheimer) analisa a \"Indústria Cultural\", uma pegadinha frequente é achar que eles estavam criticando apenas a qualidade estética ruim de filmes e músicas. Qual é o foco mais profundo dessa crítica?",
          options: [
            "A mercantilização da cultura e a padronização do consumo cultural como forma de reprodução ideológica, entretenimento alienante e manutenção do status quo.",
            "A defesa de que a cultura popular deveria ser proibida pelo Estado medieval.",
            "A ideia de que os meios de comunicação de massa são totalmente neutros e sem interesses econômicos.",
            "A rejeição de toda e qualquer obra de arte criada após o Renascimento.",
            "A proposta de substituir a filosofia pela astrologia nas escolas."
          ],
          correctIndex: 0,
          explanation: "A <span class=\"term-hl\">Indústria Cultural</span> critica a padronização e a mercantilização da produção simbólica."
        }
      ]
    },
    {
      id: "filo-contemp-existencia-etica",
      title: "Existencialismo",
      mindmap: {
        rootTitle: "Existência, Diálogo, Justiça & Bioética",
        rootSub: "Liberdade e responsabilidade no Existencialismo, democracia comunicativa em Habermas, justiça em Rawls e ética ambiental em Hans Jonas",
        nodes: [
          {
            title: "Fenomenologia (Husserl & Merleau-Ponty)",
            tone: "tone-lilac",
            fullWidth: true,
            items: [
              "<strong>Edmund Husserl:</strong> Propõe a <em>Epoché</em> (suspensão de juízos prévios) e a <span class=\"term-hl\">intencionalidade</span>: toda consciência é sempre 'consciência de algo', superando a separação rígida entre sujeito e objeto.",
              "<strong>Maurice Merleau-Ponty:</strong> Critica o dualismo cartesiano (alma × corpo). O <span class=\"term-hl\">corpo</span> é nossa 'consciência encarnada' e abertura perceptiva para o mundo; a liberdade humana é real, mas sempre <em>condicionada</em> pela nossa situação concreta."
            ]
          },
          {
            title: "Existencialismo (Kierkegaard, Heidegger e Sartre)",
            tone: "tone-pink",
            fullWidth: true,
            items: [
              "<strong>Precursores:</strong> <strong>Kierkegaard</strong> (angústia diante da liberdade e 'salto de fé') e <strong>Heidegger</strong> (o ser humano como <em>Dasein</em>, 'Ser-aí', e <em>Ser-para-a-morte</em> que busca vida autêntica).",
              "<strong>Jean-Paul Sartre (O Mais Cobrado!):</strong> 'A existência precede a essência': não nascemos com um destino pronto; nós nos construímos por nossas escolhas.",
              "<strong>Liberdade, Angústia e Má-Fé:</strong> 'O homem está condenado a ser livre'. Somos totalmente responsáveis pelo que fazemos de nós mesmos; fugir dessa responsabilidade culpando terceiros ou o destino é cair na <span class=\"term-hl\">má-fé</span>."
            ]
          },
          {
            title: "Habermas, John Rawls e Hans Jonas (Ética Atual no ENEM)",
            tone: "tone-emerald",
            fullWidth: true,
            table: [
              ["Filósofo", "Conceito Central", "Aplicação Direta no ENEM e na Redação"],
              ["<strong>Jürgen Habermas</strong>", "<span class=\"term-hl\">Agir Comunicativo</span> & <span class=\"term-hl\">Esfera Pública</span>", "Opõe-se à colonização da vida pela razão instrumental. A democracia fortalece-se pelo diálogo racional livre e pela construção de <span class=\"term-hl\">consensos</span> na esfera pública."],
              ["<strong>John Rawls</strong>", "<span class=\"term-hl\">Justiça como Equidade</span> & <span class=\"term-hl\">Véu da Ignorância</span>", "Crítica ao utilitarismo. Na posição originária (sem saber sua classe, gênero ou talentos), escolheríamos leis justas: máxima liberdade igual para todos e desigualdades só aceitas se <span class=\"term-hl\">beneficiarem os menos favorecidos</span> (<em>maxmin</em>)."],
              ["<strong>Hans Jonas</strong>", "<span class=\"term-hl\">Princípio da Responsabilidade</span> (Bioética)", "Crítica à tecnocracia irresponsável: 'Age de modo que os efeitos de tua ação sejam compatíveis com a permanência de uma vida humana autêntica', uma ética voltada à <span class=\"term-hl\">natureza e às gerações futuras</span>."]
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo ENEM) Ao afirmar que 'a existência precede a essência' e que 'o homem está condenado a ser livre', Jean-Paul Sartre expressa uma concepção filosófica segundo a qual:<br>a) o caráter de cada indivíduo é inteiramente determinado pela genética e pelo destino.<br>b) não existe uma natureza humana fixa anterior às escolhas; o sujeito define quem é por meio de suas ações e é plenamente responsável por elas.<br>c) a liberdade humana só existe quando o indivíduo renuncia às próprias decisões em favor do Estado.<br>d) a essência humana existe primeiro no Mundo das Ideias antes do nascimento do corpo.<br>e) a angústia desaparece assim que aceitamos o determinismo absoluto da natureza.",
          answer: "b) não existe uma natureza humana fixa anterior às escolhas; o sujeito define quem é por meio de suas ações e é plenamente responsável por elas.",
          steps: "<strong>1. Interpretar o lema existencialista:</strong><br>Primeiro existimos no mundo; depois, por meio de nossas escolhas livres, construímos nossa essência (identidade).<br><br><strong>2. Conectar à responsabilidade:</strong><br>Não há desculpas externas: tentar se isentar da própria liberdade é o que Sartre chama de <span class=\"term-hl\">má-fé</span>.<br><br><strong>Gabarito: B</strong>"
        },
        {
          question: "(Estilo ENEM) Em 'Uma Teoria da Justiça', John Rawls propõe o experimento mental do 'Véu da Ignorância', no qual indivíduos escolhem as regras da sociedade sem saber qual posição social, econômica ou pessoal ocuparão nela. O objetivo desse recurso filosófico é:<br>a) garantir que os grupos mais ricos mantenham seus privilégios históricos.<br>b) assegurar imparcialidade na escolha de princípios de justiça, protegendo os menos favorecidos (equidade).<br>c) defender o utilitarismo quantitativo, sacrificando minorias pelo bem-estar da maioria.<br>d) eliminar a necessidade de leis e instituições democráticas.<br>e) subordinar a política moderna à autoridade religiosa medieval.",
          answer: "b) assegurar imparcialidade na escolha de princípios de justiça, protegendo os menos favorecidos (equidade).",
          steps: "<strong>1. Entender o Véu da Ignorância:</strong><br>Sem saber se nascerá rico ou pobre, qualquer pessoa racional cria regras justas que protejam a liberdade de todos e amparem os mais vulneráveis (<span class=\"term-hl\">princípio maxmin / equidade</span>).<br><br><strong>Gabarito: B</strong>"
        }
      ],
      flashcards: [
        {
          front: "O que significa a frase de Sartre: 'A existência precede a essência'?",
          highlight: "O ser humano primeiro existe e depois se define por suas próprias escolhas livres",
          explanation: "Não nascemos com um destino ou natureza pronta; somos projeto aberto e responsáveis pelo que nos tornamos."
        },
        {
          front: "O que é a 'má-fé' no existencialismo de Jean-Paul Sartre?",
          highlight: "Autoengano de quem renuncia à própria liberdade e culpa fatores externos por suas escolhas",
          explanation: "É tentar fugir da angústia da responsabilidade fingindo não ter opção."
        },
        {
          front: "Qual é a solução proposta por Jürgen Habermas para os limites da razão instrumental?",
          highlight: "O Agir Comunicativo (diálogo racional voltado ao entendimento e consenso)",
          explanation: "Ele valoriza a esfera pública democrática onde cidadãos debatem argumentos livres de coerção."
        },
        {
          front: "Para que serve o 'Véu da Ignorância' na teoria da justiça de John Rawls?",
          highlight: "Garantir decisões imparciais que gerem equidade e beneficiem os menos favorecidos",
          explanation: "Critica o utilitarismo: o bem-estar de muitos não justifica a injustiça contra poucos."
        },
        {
          front: "Qual é o foco ético do 'Princípio da Responsabilidade' de Hans Jonas?",
          highlight: "A preservação da natureza e das condições de vida para as gerações futuras",
          explanation: "É uma referência fundamental da Bioética e da ética ambiental frente aos riscos da tecnologia moderna."
        }
      ],
      fillblanks: [
        {
          type: "Existencialismo (Sartre)",
          template: "No existencialismo de Sartre, a ___ precede a essência: como estamos condenados a ser livres, fugir da responsabilidade pelas próprias escolhas configura ___.",
          answers: ["existência", "má-fé"],
          distractors: ["razão", "ataraxia", "doxa"],
          explanation: "Sartre afirma que nos construímos por nossas escolhas e que a má-fé é negar nossa própria liberdade."
        },
        {
          type: "Justiça & Bioética (Rawls e Jonas)",
          template: "Enquanto John Rawls usa o ___ para fundamentar a justiça como equidade, Hans Jonas propõe o ___ voltado à preservação da vida e das gerações futuras.",
          answers: ["Véu da Ignorância", "Princípio da Responsabilidade"],
          distractors: ["Imperativo Hipotético", "Agir Instrumental", "Contrato Absolutista"],
          explanation: "Rawls renova o contratualismo com foco na equidade; Hans Jonas funda a bioética voltada ao futuro da humanidade."
        }
      ]
    }
  ]
});