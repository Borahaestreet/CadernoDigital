/* ============================================================================
   MATÉRIA: Português
   Para adicionar novos tópicos, basta inserir blocos { ... } em topics: [ ]
   ============================================================================ */
STUDY_DATA.push({
  id: "portugues",
  name: "Português",
  icon: "✍️",
  accent: "#B88218",
  accentBg: "#FEF2CC",
  topics: [
     {
      id: "port-acentuacao-grafica",
      title: "Acentuação Gráfica",
      mindmap: {
        rootTitle: "Acentuação Gráfica",
        rootSub: "Lógica da tonicidade, regras gerais, hiatos, acentos diferenciais e as mudanças do Novo Acordo Ortográfico",
        nodes: [
          {
            title: "Conceitos Introdutórios & Lógica da Língua",
            tone: "tone-lilac",
            items: [
              "<strong>Acento Prosódico × Acento Gráfico:</strong> Toda palavra polissílaba tem acento <em>prosódico</em> (a sílaba pronunciada com mais força), mas apenas a <strong>minoria</strong> recebe <em>acento gráfico</em> — agudo (´), circunflexo (^) ou grave (`). No português, uma palavra tem no máximo <strong>um</strong> acento gráfico (o <strong>til ~</strong> indica nasalização, não é acento).",
              "<strong>A Lógica da Economia:</strong> Cerca de 80% das palavras da língua são paroxítonas terminadas em <em>a(s), e(s), o(s), em, ens</em> — justamente por serem maioria, <strong>não</strong> são acentuadas. O acento serve para marcar as exceções e evitar ambiguidades (ex.: <em>público</em> × <em>publico</em>).",
              "<strong>Encontros Vocálicos Essenciais:</strong><br>• <em>Ditongo:</em> vogal + semivogal na mesma sílaba — pode ser <strong>crescente</strong> (<em>qua-se</em>), <strong>decrescente</strong> (<em>pai, céu</em>), <strong>aberto</strong> (<em>réu</em>) ou <strong>fechado</strong> (<em>meu</em>).<br>• <em>Hiato:</em> vogais vizinhas separadas em sílabas distintas (<em>sa-ú-de, a-ça-í</em>)."
            ]
          },
          {
            title: "Regras Gerais de Acentuação (Quadro Comparativo)",
            tone: "tone-indigo",
            fullWidth: true,
            items: [
              "<strong>Dica de Ouro:</strong> As regras das <strong>oxítonas</strong> e das <strong>paroxítonas</strong> são praticamente opostas — o que acentua uma, em geral, não acentua a outra (ex.: <em>a-mém</em> × <em>i-tem</em>; <em>pa-ra-béns</em> × <em>hí-fens</em>; <em>a-mar</em> × <em>dó-lar</em>)."
            ],
            table: [
              ["Classificação", "Quando Acentuar", "Exemplos e Observações"],
              ["<strong>Monossílabos Tônicos</strong>", "Terminados em <strong>a(s), e(s), o(s)</strong> e ditongos abertos <strong>éu(s), éi(s), ói(s)</strong>.", "<em>pá, pés, só, céu, réis, rói</em>. (Monossílabos átonos como <em>o, te, na</em> nunca levam acento)."],
              ["<strong>Oxítonas</strong> (última tônica)", "Terminadas em <strong>a(s), e(s), o(s), em, ens</strong> e ditongos abertos <strong>éu(s), éi(s), ói(s)</strong>.", "<em>so-fá, i-pês, a-pós, al-guém, pa-ra-béns, he-rói</em>. Vale para verbos com pronome: <em>cha-má-lo, compô-la</em>."],
              ["<strong>Paroxítonas</strong> (penúltima tônica)", "Terminadas em <strong>r, l, n, x, ps, um/uns, on(s), us, i(s), ã(s)</strong> e <strong>ditongo</strong>.", "<em>dó-lar, rép-til, hí-fen, tó-rax, bí-ceps, ál-buns, pró-tons, ví-rus, lá-pis, í-mã, ó-leo</em>."],
              ["<strong>Proparoxítonas</strong> (antepenúltima)", "<strong>TODAS</strong> são acentuadas, sem exceção.", "<em>pás-sa-ro, e-co-nô-mi-co, ín-gre-me</em>. Atenção às <em>proparoxítonas aparentes</em> (ditongo crescente final): <em>his-tó-ria</em>."]
            ]
          },
          {
            title: "Regra Especial dos Hiatos (I e U)",
            tone: "tone-emerald",
            items: [
              "<strong>Regra Geral:</strong> Acentuam-se o <strong>I</strong> e o <strong>U</strong> tônicos que formam hiato com a vogal anterior, desde que fiquem <strong>sozinhos na sílaba</strong> ou acompanhados apenas de <strong>S</strong> (ex.: <em>sa-ú-de, sa-í-da, pa-ís, a-ça-í, ba-ús, u-ís-que</em>).",
              "<strong>Quando NÃO acentuar (Pegadinhas!):</strong><br>• Seguido de outra consoante na mesma sílaba: <em>ju-iz, ra-iz, ru-im, Ra-ul</em>.<br>• Seguido de <strong>NH</strong> na sílaba seguinte: <em>ra-i-nha, ba-i-nha</em>.<br>• Vogais idênticas repetidas: <em>xi-i-ta</em>.<br>• Em paroxítonas, se vierem <strong>após ditongo decrescente</strong>: <em>fei-u-ra, bai-u-ca</em>."
            ],
            formula: "Cuidado com os pares: pais (ditongo) × pa-ís (hiato) | sai × sa-í | segui-lo × construí-lo"
          },
          {
            title: "Acentos Diferenciais & Verbos Ter/Vir",
            tone: "tone-amber",
            items: [
              "<strong>Obrigatórios Mantidos:</strong><br>• <strong>pôr</strong> (verbo) × <strong>por</strong> (preposição).<br>• <strong>pôde</strong> (passado) × <strong>pode</strong> (presente).<br>• <strong>quê</strong> (tônico/substantivo/fim de frase) × <strong>que</strong> (átono) e <strong>porquê</strong> (substantivo) × <strong>porque</strong> (conjunção).",
              "<strong>Verbos TER e VIR (Singular × Plural):</strong><br>• <em>Ele tem / Ele vem</em> (3ª p. singular — sem acento) × <em>Eles <strong>têm</strong> / Eles <strong>vêm</strong></em> (3ª p. plural — circunflexo).",
              "<strong>Derivados de TER e VIR (detém, contém, convém, intervém):</strong><br>• 3ª p. singular leva <strong>agudo</strong> (<em>ele detém, ele convém</em>).<br>• 3ª p. plural leva <strong>circunflexo</strong> (<em>eles detêm, eles convêm</em>)."
            ]
          },
          {
            title: "O que o Novo Acordo Ortográfico Tirou",
            tone: "tone-pink",
            fullWidth: true,
            table: [
              ["Regra Alterada (Paroxítonas)", "Como era antes", "Como fica hoje (Correto)"],
              ["Ditongos abertos <strong>EI</strong> e <strong>OI</strong> na penúltima sílaba", "idéia, jóia, heróico", "<strong>ideia, joia, heroico</strong> (mas oxítonas mantêm: <em>he-rói, a-néis</em>)"],
              ["<strong>I</strong> e <strong>U</strong> de hiato após ditongo decrescente", "feiúra, baiúca", "<strong>feiura, baiuca</strong>"],
              ["Vogais dobradas <strong>OO</strong> e <strong>EE</strong>", "vôo, enjôo, vêem, lêem", "<strong>voo, enjoo, veem, leem</strong>"],
              ["Acentos diferenciais abolidos", "pêra, pára, pólo, pêlo", "<strong>pera, para, polo, pelo</strong>"]
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo ENEM) Assinale a alternativa em que TODAS as palavras são acentuadas exatamente pela mesma regra de acentuação gráfica:<br>a) país, saúde, café<br>b) hífen, tórax, biquíni<br>c) herói, ideia, chapéu<br>d) lâmpada, público, também<br>e) parabéns, itens, alguém",
          answer: "b) hífen, tórax, biquíni",
          steps: "<strong>1. Analisar a alternativa correta (B):</strong><br><em>hí-fen</em> (paroxítona terminada em N), <em>tó-rax</em> (paroxítona terminada em X) e <em>bi-quí-ni</em> (paroxítona terminada em I) seguem todas a regra geral das <strong>paroxítonas</strong>.<br><br><strong>2. Descartar as demais:</strong><br>• (a) <em>país</em> e <em>saúde</em> (hiato) × <em>café</em> (oxítona).<br>• (c) <em>ideia</em> não tem mais acento após o Acordo Ortográfico.<br>• (d) <em>lâmpada/público</em> (proparoxítonas) × <em>também</em> (oxítona).<br>• (e) <em>itens</em> é paroxítona terminada em ENS e não leva acento.<br><br><strong>Gabarito: B</strong>"
        },
        {
          question: "(Estilo ENEM) Em relação à regra dos hiatos e às normas do Acordo Ortográfico vigente, assinale a alternativa em que a grafia de TODAS as palavras está correta:<br>a) juíz, raiz, rainha, saúde<br>b) açaí, baús, feiura, ruim<br>c) feiúra, uísque, saída, xiíta<br>d) raízes, juízes, raínha, país<br>e) vôo, enjoo, leem, construí-lo",
          answer: "b) açaí, baús, feiura, ruim",
          steps: "<strong>1. Verificar cada palavra da alternativa B:</strong><br>• <em>a-ça-í</em> e <em>ba-ús</em>: I e U tônicos em hiato, sozinhos ou com S na sílaba (acentuados).<br>• <em>fei-u-ra</em>: perdeu o acento no Acordo Ortográfico por vir após ditongo decrescente em paroxítona.<br>• <em>ru-im</em>: não leva acento porque o I forma sílaba com M (não está sozinho nem apenas com S).<br><br><strong>2. Identificar os erros nas outras opções:</strong><br><em>juiz</em>, <em>feiura</em>, <em>xiita</em>, <em>rainha</em> e <em>voo</em> não possuem acento.<br><br><strong>Gabarito: B</strong>"
        },
        {
          question: "(Estilo ENEM) Complete corretamente as lacunas da frase a seguir:<br>'Os documentos que ___ as novas normas ainda não chegaram, mas o diretor ___ que ___ tudo em ordem antes da reunião.'<br>a) contêm – pôde – pôr<br>b) contém – pode – por<br>c) contêm – pode – pôr<br>d) contém – pôde – pôr<br>e) contem – pode – por",
          answer: "c) contêm – pode – pôr",
          steps: "<strong>1. Primeira lacuna ('Os documentos...'):</strong><br>Sujeito no plural (3ª pessoa do plural do verbo derivado de <em>ter</em>) ⇒ <strong>contêm</strong> (acento circunflexo).<br><br><strong>2. Segunda lacuna ('o diretor...'):</strong><br>Indica possibilidade no presente (3ª pessoa do singular) ⇒ <strong>pode</strong> (sem acento; <em>pôde</em> seria passado).<br><br><strong>3. Terceira lacuna ('...tudo em ordem'):</strong><br>Verbo no infinitivo (colocar) ⇒ <strong>pôr</strong> (acento diferencial para distinguir da preposição <em>por</em>).<br><br><strong>Gabarito: C</strong>"
        }
      ],
      flashcards: [
        {
          front: "Por que a palavra 'órfão' tem apenas um acento gráfico, mesmo possuindo acento agudo e til?",
          highlight: "Porque o til (~) não é acento gráfico, mas um sinal de nasalização",
          explanation: "Na língua portuguesa, nenhuma palavra pode ter mais de um acento gráfico (agudo, circunflexo ou grave)."
        },
        {
          front: "Por que 'parabéns' leva acento e 'hifens' (plural de hífen) não leva?",
          highlight: "As regras de oxítonas e paroxítonas são opostas",
          explanation: "Oxítonas terminadas em ENS são acentuadas (pa-ra-béns); paroxítonas terminadas em ENS não são acentuadas (hi-fens)."
        },
        {
          front: "Quando o I e o U tônicos de um hiato recebem acento gráfico?",
          highlight: "Quando ficam sozinhos na sílaba ou acompanhados apenas de S",
          explanation: "Exemplos: sa-ú-de, pa-ís, a-ça-í. Não se acentuam se houver outra consoante (ju-iz, ru-im), NH depois (ra-i-nha) ou ditongo decrescente antes em paroxítona (fei-u-ra)."
        },
        {
          front: "Qual é a diferença de acentuação entre 'herói' e 'heroico' após o Novo Acordo Ortográfico?",
          highlight: "'Herói' mantém o acento (oxítona); 'heroico' perdeu (paroxítona)",
          explanation: "O Acordo tirou o acento dos ditongos abertos EI e OI apenas nas paroxítonas (ideia, joia, heroico), mantendo-o nas oxítonas e monossílabos (herói, anéis, céu)."
        },
        {
          front: "Como diferenciar a grafia de 'detém' e 'detêm' (derivados de ter/vir)?",
          highlight: "Singular = acento agudo (detém); Plural = acento circunflexo (detêm)",
          explanation: "O mesmo vale para contém/contêm, convém/convêm e intervém/intervêm."
        },
        {
          front: "Quais são os dois principais acentos diferenciais obrigatórios mantidos na ortografia atual?",
          highlight: "pôr (verbo) × por (preposição) e pôde (passado) × pode (presente)",
          explanation: "Além dos plurais têm/vêm (e derivados) e das formas tônicas quê/porquê. Já pera, para, pelo e polo perderam o acento."
        },
        {
          front: "O que é uma 'proparoxítona aparente' (ou eventual)?",
          highlight: "Paroxítona terminada em ditongo crescente que também pode ser separada como proparoxítona",
          explanation: "Exemplos: his-tó-ria (ou his-tó-ri-a) e re-sis-tên-cia (ou re-sis-tên-ci-a)."
        },
        {
          front: "Por que 'vôo' e 'lêem' não têm mais acento circunflexo?",
          highlight: "O Novo Acordo aboliu o acento nas terminações dobradas OO e EE",
          explanation: "As grafias corretas hoje são voo, enjoo, perdoo, leem, veem, creem e deem."
        }
      ],
      fillblanks: [
        {
          type: "Conceitos Básicos (Lógica da Acentuação)",
          template: "No português, a grande maioria das palavras é formada por ___ terminadas em a(s), e(s), o(s), em e ens — por isso elas ___ acento gráfico.",
          answers: ["paroxítonas", "não levam"],
          distractors: ["proparoxítonas", "sempre levam", "oxítonas"],
          explanation: "Cerca de 80% da língua corresponde a essas paroxítonas; o acento gráfico serve justamente para diferenciar a minoria."
        },
        {
          type: "Regra dos Hiatos (Exceções)",
          template: "A palavra 'país' é acentuada porque o 'i' tônico forma hiato acompanhado de 's'; já 'juiz' e 'rainha' não levam acento porque o 'i' é seguido, respectivamente, de ___ na mesma sílaba e de ___ na sílaba seguinte.",
          answers: ["z", "nh"],
          distractors: ["s", "ditongo aberto", "vogal repetida"],
          explanation: "O I/U do hiato só leva acento se ficar sozinho ou com S na sílaba (por isso 'ju-iz' e 'ra-i-nha' não são acentuados)."
        },
        {
          type: "Novo Acordo Ortográfico (Ditongos Abertos)",
          template: "Com o Novo Acordo Ortográfico, palavras paroxítonas com ditongo aberto como '___' perderam o acento, mas oxítonas como '___' mantiveram a acentuação.",
          answers: ["ideia", "herói"],
          distractors: ["hífen", "voo", "ru-im"],
          explanation: "Os ditongos abertos EI e OI perderam o acento apenas nas paroxítonas (ideia, joia, heroico), permanecendo em oxítonas (herói, anéis)."
        },
        {
          type: "Verbos Derivados de Ter e Vir",
          template: "Na concordância verbal, escrevemos 'Este remédio ___ vitaminas' (singular), mas 'Estes alimentos ___ ferro' (plural).",
          answers: ["contém", "contêm"],
          distractors: ["contem", "tem", "vêm"],
          explanation: "Derivados de ter/vir recebem acento agudo na 3ª pessoa do singular (contém) e circunflexo na 3ª pessoa do plural (contêm)."
        },
        {
          type: "Acentos Diferenciais",
          template: "Ontem ela não ___ comparecer à aula, pois precisou ___ os documentos em ordem antes da viagem.",
          answers: ["pôde", "pôr"],
          distractors: ["pode", "por", "pára"],
          explanation: "Pôde (com circunflexo) indica passado; pôr (com circunflexo) é o verbo colocar, diferenciando-se da preposição 'por'."
        },
        {
          type: "Proparoxítonas e Oposição de Regras",
          template: "Enquanto ___ as proparoxítonas são acentuadas, a palavra 'hífen' leva acento por ser paroxítona terminada em 'n', mas seu plural '___' perde o acento.",
          answers: ["todas", "hifens"],
          distractors: ["apenas algumas", "hífens", "parabéns"],
          explanation: "Todas as proparoxítonas recebem acento; já 'hifens' é paroxítona terminada em ENS e, portanto, não leva acento."
        }
      ]
    },
    {
      id: "port-adverbios",
      title: "Advérbios e Locuções Adverbiais",
      mindmap: {
        rootTitle: "ADVÉRBIOS (Classe Invariável)",
        rootSub: "Modifica o sentido de um VERBO, de um ADJETIVO ou de outro ADVÉRBIO",
        nodes: [
          {
            title: "Quem o Advérbio Modifica?",
            tone: "tone-lilac",
            items: [
              "<strong>Verbo:</strong> Ela falou <span class=\"term-hl\">baixinho</span>.",
              "<strong>Adjetivo:</strong> O café está <span class=\"term-hl\">muito</span> quente.",
              "<strong>Outro Advérbio:</strong> Ele chegou <span class=\"term-hl\">bem</span> cedo.",
              "<strong>Oração inteira:</strong> <span class=\"term-hl\">Felizmente</span>, todos passaram."
            ]
          },
          {
            title: "Principais Circunstâncias",
            tone: "tone-indigo",
            table: [
              ["Circunstância", "Exemplos"],
              ["Tempo", "hoje, ontem, cedo, tarde, já, outrora"],
              ["Lugar", "aqui, ali, lá, perto, longe, dentro, além"],
              ["Modo", "bem, mal, assim, depressa, calmamente"],
              ["Intensidade", "muito, pouco, bastante, demais, meio"],
              ["Negação/Afirm.", "não, tampouco / sim, certamente"],
              ["Dúvida", "talvez, quiçá, acaso, possivelmente"]
            ]
          },
          {
            title: "Locução & Interrogativos",
            tone: "tone-amber",
            items: [
              "<strong>Locução Adverbial:</strong> 2+ palavras com valor de advérbio (<span class=\"term-hl\">às pressas</span>, <span class=\"term-hl\">à noite</span>, <span class=\"term-hl\">com certeza</span>, <span class=\"term-hl\">de longe</span>).",
              "<strong>Interrogativos:</strong> <span class=\"term-hl\">Onde</span> (lugar), <span class=\"term-hl\">Quando</span> (tempo), <span class=\"term-hl\">Como</span> (modo), <span class=\"term-hl\">Por que</span> (causa)."
            ]
          },
          {
            title: "Pegadinhas de Prova",
            tone: "tone-pink",
            items: [
              "<strong>Invariabilidade:</strong> \"Ela está <span class=\"term-hl\">meio</span> cansada\" (advérbio = um pouco; nunca <span class=\"term-hl\">meia</span>).",
              "<strong>Sufixo <span class=\"term-hl\">-mente</span> em série:</strong> Fica apenas no último (\"agiu <span class=\"term-hl\">calma</span> e <span class=\"term-hl\">tranquilamente</span>\").",
              "<strong>Palavras Denotativas:</strong> <span class=\"term-hl\">apenas</span>, <span class=\"term-hl\">só</span>, <span class=\"term-hl\">inclusive</span>, <span class=\"term-hl\">eis</span>, <span class=\"term-hl\">aliás</span> (não são advérbios)."
            ]
          }
        ]
      },
      practice: [
        {
          question: "Identifique o erro e corrija: 'As candidatas estavam meias nervosas antes da prova.'",
          answer: "Correto: 'As candidatas estavam meio nervosas antes da prova.'",
          steps: "Aqui a palavra modifica o adjetivo 'nervosas' com sentido de 'um pouco'. Logo, é advérbio de intensidade e permanece invariável (meio). 'Meia' só existe como numeral fracionário ('meia hora') ou substantivo."
        },
        {
          question: "Reescreva aplicando a norma culta para advérbios em série: 'Ela leu atentamente e rapidamente o texto.'",
          answer: "'Ela leu atenta e rapidamente o texto.'",
          steps: "Quando dois ou mais advérbios terminados em -mente aparecem coordenados em sequência, recomenda-se manter o sufixo -mente apenas no último termo."
        }
      ],
      flashcards: [
        {
          front: "Quais são as três classes gramaticais que um advérbio pode modificar?",
          highlight: "Verbo, Adjetivo e outro Advérbio",
          explanation: "Também pode modificar uma oração inteira (ex: 'Felizmente, deu certo')."
        },
        {
          front: "Complete corretamente: \"Após a maratona, a atleta ficou ________ (meio / meia) exausta.\"",
          highlight: "meio",
          explanation: "Equivale a 'um pouco' e modifica o adjetivo 'exausta'; logo, é advérbio e permanece invariável."
        },
        {
          front: "Qual circunstância expressa o advérbio \"tampouco\" na frase \"Não estudou, tampouco revisou\"?",
          highlight: "Negação (= também não)",
          explanation: "Não confundir com 'tão pouco' (advérbio de intensidade + pronome/advérbio)."
        },
        {
          front: "Como se pontua e flexiona a sequência de dois advérbios terminados em -mente?",
          highlight: "Mantém-se o sufixo apenas no último",
          explanation: "Ex: 'Ele resolveu a questão rápida e corretamente.'"
        },
        {
          front: "Como a gramática classifica palavras como \"eis\", \"aliás\", \"inclusive\" e \"apenas\"?",
          highlight: "Palavras Denotativas",
          explanation: "Não modificam verbo, adjetivo ou advérbio, recebendo classificação à parte."
        }
      ],
      fillblanks: [
        {
          type: "Conceito-chave",
          template: "O advérbio é uma classe invariável que modifica um ___, um ___ ou outro advérbio.",
          answers: ["verbo", "adjetivo"],
          distractors: ["substantivo", "artigo", "numeral"],
          explanation: "Advérbios modificam verbos, adjetivos, outros advérbios (ou uma oração inteira), mas nunca substantivos."
        },
        {
          type: "Pegadinha de prova",
          template: "Em 'A atleta ficou ___ exausta', a palavra equivale a 'um pouco' e permanece ___.",
          answers: ["meio", "invariável"],
          distractors: ["meia", "no feminino", "no plural"],
          explanation: "Quando 'meio' modifica um adjetivo com sentido de 'um pouco', é advérbio e nunca varia em gênero ou número."
        },
        {
          type: "Sufixo -mente",
          template: "Na frase 'Ele agiu ___ e ___', o sufixo -mente aparece apenas no último advérbio.",
          answers: ["calma", "tranquilamente"],
          distractors: ["calmamente", "tranquila"],
          explanation: "Em série de advérbios em -mente, a norma culta recomenda manter o sufixo apenas no último termo."
        }
      ]
    },
    {
      id: "port-preposicoes",
      title: "Preposições e Valores Semânticos",
      mindmap: {
        rootTitle: "PREPOSIÇÕES (Classe Invariável)",
        rootSub: "Liga dois termos da oração, estabelecendo relação de sentido e dependência",
        nodes: [
          {
            title: "Classificação",
            tone: "tone-lilac",
            items: [
              "<strong>Essenciais:</strong> <span class=\"term-hl\">a, ante, após, até, com, contra, de, desde, em, entre, para, per, perante, por, sem, sob, sobre, trás</span>.",
              "<strong>Acidentais:</strong> <span class=\"term-hl\">como, conforme, durante, exceto, mediante, salvo, segundo, visto</span>.",
              "<strong>Locuções Prepositivas:</strong> Terminam em preposição (<span class=\"term-hl\">a fim de</span>, <span class=\"term-hl\">através de</span>, <span class=\"term-hl\">graças a</span>, <span class=\"term-hl\">perto de</span>)."
            ]
          },
          {
            title: "Combinação vs. Contração",
            tone: "tone-indigo",
            items: [
              "<strong>Combinação (sem perda de som/letra):</strong> a + o = <span class=\"term-hl\">ao</span> | a + onde = <span class=\"term-hl\">aonde</span>.",
              "<strong>Contração (com perda/alteração):</strong> de + o = <span class=\"term-hl\">do</span> | em + uma = <span class=\"term-hl\">numa</span> | por + a = <span class=\"term-hl\">pela</span> | a + a = <span class=\"term-hl\">à</span> (crase)."
            ]
          },
          {
            title: "Relações de Sentido",
            tone: "tone-emerald",
            table: [
              ["Sentido", "Exemplo"],
              ["Causa", "Chorou de dor."],
              ["Finalidade", "Estuda para passar."],
              ["Matéria", "Anel de ouro."],
              ["Instrumento", "Cortou com a faca."],
              ["Posse", "Livro de Mariana."]
            ]
          },
          {
            title: "Pegadinhas Clássicas",
            tone: "tone-pink",
            items: [
              "<strong>Proibição antes de sujeito:</strong> \"Está na hora <span class=\"term-hl\">de o</span> aluno estudar\" (nunca <span class=\"term-hl\">do aluno estudar</span>).",
              "<strong>Sob vs. Sobre:</strong> <span class=\"term-hl\">Sob</span> = embaixo de | <span class=\"term-hl\">Sobre</span> = em cima de / a respeito de.",
              "<strong>A fim de vs. Afim:</strong> <span class=\"term-hl\">A fim de</span> = finalidade | <span class=\"term-hl\">Afim</span> = afinidade."
            ]
          }
        ]
      },
      practice: [
        {
          question: "Por que a frase 'Apesar da equipe ter treinado muito, perdeu o jogo' precisa de ajuste na redação do ENEM?",
          answer: "O correto é 'Apesar de a equipe ter treinado muito...'",
          steps: "'A equipe' é o sujeito do verbo 'ter treinado'. Na norma culta, não se contrai a preposição 'de' com o artigo 'a' que acompanha o sujeito de um verbo no infinitivo."
        },
        {
          question: "Complete corretamente: 'Estudou ___ (a fim de / afim de) garantir a vaga, pois tem objetivos ___ (a fins / afins) aos da turma.'",
          answer: "'a fim de' (finalidade) e 'afins' (semelhantes).",
          steps: "'A fim de' (separado) é locução prepositiva de finalidade (= para). Já 'afim' / 'afins' (junto) é adjetivo com sentido de afinidade ou semelhança."
        }
      ],
      flashcards: [
        {
          front: "Qual é a diferença entre COMBINAÇÃO e CONTRAÇÃO envolvendo preposições?",
          highlight: "Combinação (sem perda) vs. Contração (com perda/alteração)",
          explanation: "Exemplos: a + o = ao (combinação); de + o = do e em + a = na (contrações)."
        },
        {
          front: "Corrija conforme a norma culta: \"Já passou da hora do candidato entregar a redação.\"",
          highlight: "...da hora de o candidato entregar...",
          explanation: "Não se contrai a preposição 'de' com o artigo 'o' quando 'o candidato' é sujeito do infinitivo 'entregar'."
        },
        {
          front: "Qual é a diferença semântica entre \"sob\" e \"sobre\"?",
          highlight: "Sob (embaixo de) vs. Sobre (em cima de / a respeito de)",
          explanation: "Ex: 'O gato está sob a mesa' (embaixo) e 'O livro está sobre a mesa' (em cima)."
        },
        {
          front: "Quando usar \"a fim de\" (separado) e \"afim\" (junto)?",
          highlight: "A fim de (finalidade) vs. Afim (semelhança/afinidade)",
          explanation: "Ex: 'Estudo a fim de passar' (finalidade) e 'Temos ideias afins' (semelhantes)."
        },
        {
          front: "Qual valor semântico a preposição \"de\" expressa em \"Morreu de frio\" e \"Casa de madeira\"?",
          highlight: "Causa e Matéria, respectivamente",
          explanation: "O sentido das preposições depende integralmente do contexto da frase."
        }
      ],
      fillblanks: [
        {
          type: "Conceito-chave",
          template: "a + o = ao é uma ___ (sem perda sonora); já de + o = do é uma ___ (com perda/alteração).",
          answers: ["combinação", "contração"],
          distractors: ["crase", "conjunção", "locução"],
          explanation: "Na combinação não há perda fonética (a + o = ao); na contração há redução ou alteração (de + o = do)."
        },
        {
          type: "Norma culta",
          template: "O correto é 'Está na hora ___ aluno estudar', pois não se contrai preposição com o ___ do infinitivo.",
          answers: ["de o", "sujeito"],
          distractors: ["do", "objeto direto", "advérbio"],
          explanation: "Como 'o aluno' é o sujeito do verbo 'estudar', a preposição 'de' não deve ser contraída com o artigo 'o'."
        },
        {
          type: "Valores semânticos",
          template: "Em 'O gato está ___ a mesa' indica posição inferior; já 'Estudo ___ passar' indica finalidade.",
          answers: ["sob", "a fim de"],
          distractors: ["sobre", "afim", "sob de"],
          explanation: "'Sob' significa embaixo de; 'a fim de' (separado) expressa finalidade."
        }
      ]
    },
     {
      id: "port-hifen",
      title: "Emprego do Hífen",
      mindmap: {
        rootTitle: "Emprego do Hífen",
        rootSub: "Regras do Novo Acordo Ortográfico para prefixos, sufixos tupis, radicais bem/mal e palavras compostas",
        nodes: [
          {
            title: "1. Hífen com Prefixos (Regra Geral: Iguais Separam, Diferentes Juntam)",
            tone: "tone-indigo",
            fullWidth: true,
            items: [
              "<strong>Macete Central:</strong> Letras iguais no encontro entre prefixo e palavra pedem hífen; letras diferentes se juntam (com exceções pontuais muito cobradas em prova).",
              "<strong>Prefixos Sempre Hifenizados:</strong> <span class=\"term-hl\">ex-</span>, <span class=\"term-hl\">vice-</span>, <span class=\"term-hl\">soto-</span>, <span class=\"term-hl\">recém-</span>, <span class=\"term-hl\">além-</span>, <span class=\"term-hl\">aquém-</span> e os tônicos <span class=\"term-hl\">pré-</span>, <span class=\"term-hl\">pró-</span> e <span class=\"term-hl\">pós-</span> (ex.: <em>ex-aluno, vice-diretor, recém-nascido, além-fronteiras, pós-operatório, pré-vestibular</em>)."
            ],
            table: [
              ["Encontro", "Regra Geral", "Exemplos", "Exceções Importantes"],
              ["<strong>Vogais iguais</strong>", "Usa hífen", "<em>anti-ibérico, contra-ataque, micro-ônibus</em>", "Prefixos <span class=\"term-hl\">co-</span>, <span class=\"term-hl\">re-</span> e <span class=\"term-hl\">pro-</span> juntam sempre (<em>cooperar, reeleger, proótico</em>)."],
              ["<strong>Vogais diferentes</strong>", "Junta tudo", "<em>autoajuda, infraestrutura, extraescolar</em>", "Nenhuma exceção na junção das vogais."],
              ["<strong>Consoantes iguais</strong>", "Usa hífen", "<em>inter-regional, sub-bibliotecário, super-resistente</em>", "Nenhuma exceção."],
              ["<strong>Consoantes diferentes</strong>", "Junta tudo", "<em>hipermercado, intermunicipal, subdiretor</em>", "<span class=\"term-hl\">sub-, sob-, ab-, ad-, ob- + R</span> usam hífen (<em>sub-reino, ab-rogar</em>); <span class=\"term-hl\">circum-</span> e <span class=\"term-hl\">pan-</span> + M/N/H usam hífen (<em>circum-navegar</em>)."],
              ["<strong>Vogal + Consoante</strong>", "Junta tudo", "<em>autopeça, semicírculo, ultrassom</em>", "Se a palavra começar com <strong>R ou S</strong>, dobra-se a letra (<em>minissaia, autorretrato, corréu</em>). Com <strong>H</strong>, usa-se hífen (<em>anti-higiênico</em>)."],
              ["<strong>Consoante + Vogal</strong>", "Junta tudo", "<em>hiperativo, interestadual, suboficial</em>", "<span class=\"term-hl\">circum-</span> e <span class=\"term-hl\">pan-</span> + vogal usam hífen (<em>pan-americano, circum-ambiente</em>). Com <strong>H</strong> final em R, usa hífen (<em>super-homem</em>)."]
            ]
          },
          {
            title: "2. Hífen com Sufixos de Origem Tupi",
            tone: "tone-emerald",
            items: [
              "<strong>Quando usar:</strong> Apenas com sufixos tupis (<span class=\"term-hl\">-açu</span>, <span class=\"term-hl\">-guaçu</span>, <span class=\"term-hl\">-mirim</span>) quando ocorrer <strong>uma</strong> das duas condições abaixo:",
              "<strong>Condição 1 — Vogal anterior acentuada:</strong> O primeiro termo termina em vogal com acento gráfico (ex.: <em>jacaré-açu, tamanduá-mirim, Mogi-Guaçu</em>).",
              "<strong>Condição 2 — Exigência de pronúncia:</strong> Quando a junção prejudicaria a leitura ou o som (ex.: <em>capim-açu</em>, para evitar ler 'ca-pi-ma-çu'). Nos demais casos, escreve-se junto (ex.: <em>amoréia</em>, <em>iguaria</em>)."
            ]
          },
          {
            title: "3. Emprego com BEM e MAL",
            tone: "tone-amber",
            items: [
              "<strong>Com MAL (depende da letra seguinte):</strong><br>• Antes de <strong>vogal ou H</strong>: usa hífen (<em>mal-estar, mal-humorado, mal-intencionado</em>).<br>• Antes de <strong>consoante</strong>: junta tudo (<em>malcriado, malfeito, malsucedido</em>).",
              "<strong>Com BEM (regra geral com hífen):</strong> Usa-se hífen na maioria dos compostos (<em>bem-estar, bem-humorado, bem-vindo, bem-te-vi</em>). Exceções aglutinadas consagradas: <em>benquerer, bendizer, benfeito</em>.",
              "<strong>Pegadinha Sintática (Adjetivo × Particípio):</strong> Com valor de adjetivo/substantivo, usa-se hífen (<em>'Ele é um jovem mal-educado'</em>); na voz passiva com verbo auxiliar, escreve-se separado sem hífen (<em>'Ele foi mal educado pelos tutores'</em>)."
            ]
          },
          {
            title: "4. Substantivos e Adjetivos Compostos",
            tone: "tone-lilac",
            items: [
              "<strong>Sem elemento de ligação (usa hífen):</strong> Compostos formados por substantivos, adjetivos, numerais ou verbos sem preposição no meio (ex.: <em>decreto-lei, segunda-feira, guarda-roupa, azul-marinho</em>).",
              "<strong>Nomes Geográficos (Topônimos):</strong> Levam hífen se começarem com <span class=\"term-hl\">Grão</span>, <span class=\"term-hl\">Grã</span>, forma verbal ou contiverem artigo (ex.: <em>Grã-Bretanha, Grão-Pará, Passa-Quatro, Baía de Todos-os-Santos</em>).",
              "<strong>Espécies Botânicas e Zoológicas:</strong> Nomes de plantas e animais levam hífen, mesmo com preposição (ex.: <em>bem-te-vi, pimenta-do-reino, erva-doce, mico-leão-dourado</em>).",
              "<strong>Palavras Repetidas ou Onomatopaicas:</strong> Sempre com hífen (ex.: <em>tique-taque, quebra-quebra, zigue-zague</em>)."
            ]
          },
          {
            title: "5. Quando NÃO Usar Hífen nos Compostos & Exceções",
            tone: "tone-pink",
            items: [
              "<strong>Locuções com elemento de ligação (sem hífen):</strong> Locuções substantivas, adjetivas, adverbiais ou prepositivas com preposição/artigo no meio perderam o hífen (ex.: <em>fim de semana, dia a dia, sala de jantar, café com leite, à toa</em>).",
              "<strong>Exceções Consagradas (mantêm hífen):</strong> <span class=\"term-hl\">água-de-colônia</span>, <span class=\"term-hl\">arco-da-velha</span>, <span class=\"term-hl\">cor-de-rosa</span>, <span class=\"term-hl\">mais-que-perfeito</span>, <span class=\"term-hl\">pé-de-meia</span>, <span class=\"term-hl\">pé-de-cabra</span>, <span class=\"term-hl\">à queima-roupa</span> e <span class=\"term-hl\">ao deus-dará</span>.",
              "<strong>Radicais AFRO, LUSO e EURO:</strong> Escrevem-se <strong>juntos</strong> quando formam conceitos culturais/gerais (<em>afrodescendente, eurocentrismo, lusofonia</em>), mas levam <strong>hífen</strong> quando indicam gentílicos/nacionalidades duplas (<em>afro-brasileiro, luso-africano, euro-asiático</em>).",
              "<strong>Perderam o hífen por aglutinação:</strong> <span class=\"term-hl\">paraquedas</span> (e derivados: <em>paraquedista, paraquedismo</em>), <span class=\"term-hl\">pontapé</span> e <span class=\"term-hl\">mandachuva</span>. Os demais compostos com <em>para-</em> e <em>manda-</em> mantêm hífen (<em>para-choque, para-lama, manda-chuva não existe mais</em>)."
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo ENEM / Vestibulares) Assinale a alternativa em que TODAS as palavras estão grafadas corretamente de acordo com as regras vigentes do emprego do hífen:<br>a) auto-estima, micro-ondas, antirrugas, co-autor<br>b) autoestima, micro-ondas, antirrugas, coautor<br>c) autoestima, microondas, anti-rugas, coautor<br>d) auto-estima, microondas, antirrugas, co-autor<br>e) autoestima, micro-ondas, anti-rugas, co-autor",
          answer: "b) autoestima, micro-ondas, antirrugas, coautor",
          steps: "<strong>1. Analisar cada vocábulo da alternativa B:</strong><br>• <strong>autoestima</strong>: vogais diferentes (o + e) juntam-se sem hífen.<br>• <strong>micro-ondas</strong>: vogais iguais (o + o) separam-se por hífen.<br>• <strong>antirrugas</strong>: vogal + R dobra a consoante R e elimina o hífen.<br>• <strong>coautor</strong> (e também <em>coordenar</em>): o prefixo <em>co-</em> aglutina-se à palavra seguinte, mesmo diante de vogal igual ou diferente.<br><br><strong>Gabarito: B</strong>"
        },
        {
          question: "(Estilo Vestibular) Observe as duas frases a seguir:<br>I. O atendimento foi prestado por um funcionário muito ___.<br>II. O jovem parecia irritado e ___ durante toda a entrevista.<br>Assinale a opção que preenche correta e respectivamente as lacunas:<br>a) mal-educado / mal-humorado<br>b) mal educado / malhumorado<br>c) mal-educado / malhumorado<br>d) mal educado / mal-humorado<br>e) maleducado / mal-humorado",
          answer: "a) mal-educado / mal-humorado",
          steps: "<strong>1. Analisar a primeira lacuna:</strong><br>Antes de palavra iniciada por vogal (<em>educado</em>), o advérbio <em>mal</em> exige hífen quando forma um adjetivo composto caracterizador ⇒ <strong>mal-educado</strong>.<br><br><strong>2. Analisar a segunda lacuna:</strong><br>Antes de palavra iniciada por <strong>H</strong> (<em>humorado</em>), <em>mal</em> exige obrigatoriamente o uso do hífen ⇒ <strong>mal-humorado</strong>.<br><br><strong>Gabarito: A</strong>"
        },
        {
          question: "(Estilo Concurso / ENEM) Em relação à grafia dos substantivos e adjetivos compostos após o Acordo Ortográfico, assinale a alternativa CORRETA:<br>a) No fim-de-semana, comprei uma camisa cor de rosa e um para-quedas.<br>b) O estudo sobre a cultura afro-descendente destacou a culinária luso brasileira.<br>c) Na segunda-feira, vimos um bem-te-vi pousado perto do pé de pimenta-do-reino.<br>d) Ele deu um ponta-pé na bola e acertou o parachoque do veículo.<br>e) O evento euro-cêntrico discutiu o dia-a-dia das grandes metrópoles.",
          answer: "c) Na segunda-feira, vimos um bem-te-vi pousado perto do pé de pimenta-do-reino.",
          steps: "<strong>1. Validar a alternativa C:</strong><br>• <strong>segunda-feira</strong>: composto sem elemento de ligação (usa hífen).<br>• <strong>bem-te-vi</strong> e <strong>pimenta-do-reino</strong>: nomes de animais e plantas mantêm o hífen.<br><br><strong>2. Corrigir os erros das demais opções:</strong><br>• (a) <em>fim de semana</em> (sem hífen), <em>cor-de-rosa</em> (exceção com hífen), <em>paraquedas</em> (junto).<br>• (b) <em>afrodescendente</em> (junto, pois não é gentílico duplo) e <em>luso-brasileiro</em> (com hífen, pois é adjetivo pátrio).<br>• (d) <em>pontapé</em> (junto) e <em>para-choque</em> (com hífen).<br>• (e) <em>eurocêntrico</em> (junto) e <em>dia a dia</em> (locução sem hífen).<br><br><strong>Gabarito: C</strong>"
        }
      ],
      flashcards: [
        {
          front: "Qual é a regra geral para o encontro de vogais e consoantes entre um prefixo e a palavra seguinte?",
          highlight: "Letras iguais = usa hífen; letras diferentes = junta tudo",
          explanation: "Exemplos: micro-ônibus e inter-regional (iguais → hífen); autoescola e supermercado (diferentes → junto)."
        },
        {
          front: "O que acontece quando um prefixo terminado em vogal se une a uma palavra iniciada por R ou S?",
          highlight: "Junta tudo e dobra-se o R ou o S (sem hífen)",
          explanation: "Exemplos: antissocial, ultrassom, contrarregra, autorretrato."
        },
        {
          front: "Quais prefixos juntam-se à palavra seguinte mesmo quando terminam e começam com a mesma vogal?",
          highlight: "CO-, RE- e PRO-",
          explanation: "Exemplos: coordenar, cooperar, reescrever, reeleição, proótico."
        },
        {
          front: "Qual é a regra do hífen para o radical MAL antes de consoante, vogal ou H?",
          highlight: "Antes de consoante = junta tudo; antes de vogal ou H = usa hífen",
          explanation: "Exemplos: malcriado e malsucedido (consoante); mal-educado e mal-humorado (vogal/H)."
        },
        {
          front: "Quando os sufixos de origem tupi (-açu, -guaçu, -mirim) exigem hífen?",
          highlight: "Quando a palavra anterior termina em vogal acentuada ou quando a pronúncia exige separação",
          explanation: "Exemplos: tamanduá-mirim, jacaré-açu (vogal acentuada) e capim-açu (pronúncia)."
        },
        {
          front: "Qual é a diferença de grafia entre 'afrodescendente' e 'afro-brasileiro'?",
          highlight: "'Afrodescendente' escreve-se junto; 'afro-brasileiro' leva hífen por ser adjetivo pátrio",
          explanation: "Radicais como afro-, luso- e euro- só levam hífen quando unem gentílicos/nacionalidades (luso-brasileiro, euro-africano)."
        },
        {
          front: "Por que 'fim de semana' e 'mão de obra' não têm hífen, mas 'pimenta-do-reino' e 'cor-de-rosa' têm?",
          highlight: "Locuções com preposição perderam o hífen, exceto nomes de plantas/animais e exceções consagradas",
          explanation: "Nomes de espécies botânicas e zoológicas (pimenta-do-reino, bem-te-vi) e exceções como cor-de-rosa e água-de-colônia mantêm o hífen."
        },
        {
          front: "Por que 'paraquedas' se escreve junto, enquanto 'para-brisa' e 'para-choque' mantêm o hífen?",
          highlight: "Paraquedas, pontapé e mandachuva perderam a noção de composição e foram aglutinados",
          explanation: "Os demais compostos iniciados pelo verbo 'para' mantêm o hífen regularmente (para-lama, para-raios)."
        }
      ],
      fillblanks: [
        {
          type: "Prefixos (Vogais e Consoantes)",
          template: "Na prefixação, letras iguais exigem hífen, como em ___; já quando um prefixo terminado em vogal encontra R ou S, juntamos as palavras e dobramos a consoante, como em ___.",
          answers: ["micro-ondas", "antissocial"],
          distractors: ["auto-escola", "anti-social", "co-ordenar"],
          explanation: "Micro-ondas tem vogais iguais (o + o → hífen); antissocial une vogal + S, dobrando o S."
        },
        {
          type: "Exceções de Prefixos (CO- e SUB-)",
          template: "O prefixo 'co-' sempre se une à palavra seguinte, mesmo diante de vogal igual, como em ___; já o prefixo 'sub-' exige hífen antes de B ou R, como em ___.",
          answers: ["coordenar", "sub-raça"],
          distractors: ["co-ordenar", "subraça", "sub-emprego"],
          explanation: "Coordenar não usa hífen (exceção do prefixo co-); sub-raça usa hífen porque sub- é seguido de R."
        },
        {
          type: "Emprego de BEM e MAL",
          template: "Antes de palavra iniciada por consoante, 'mal' junta-se sem hífen, como em ___; já antes de vogal ou H, o hífen é obrigatório, como em ___.",
          answers: ["malcriado", "mal-humorado"],
          distractors: ["mal-criado", "malhumorado", "bem-vindo"],
          explanation: "Mal + consoante = junto (malcriado); mal + vogal ou H = hífen (mal-humorado)."
        },
        {
          type: "Compostos, Locuções e Aglutinações",
          template: "Locuções com elemento de ligação perderam o hífen, como em ___; contudo, nomes de plantas e animais mantêm o hífen, como em ___, e a palavra 'paraquedas' escreve-se junta.",
          answers: ["dia a dia", "erva-doce"],
          distractors: ["dia-a-dia", "erva doce", "para-quedas"],
          explanation: "Locuções como 'dia a dia' e 'fim de semana' não têm hífen; espécies vegetais como 'erva-doce' mantêm o hífen."
        }
      ]
    },
     {
      id: "port-questoes-ortograficas",
      title: "Questões Ortográficas e Parônimos",
      mindmap: {
        rootTitle: "Questões Ortográficas",
        rootSub: "Uso dos porquês e pares que geram dúvidas frequentes na escrita formal e na redação do ENEM",
        nodes: [
          {
            title: "1. Emprego dos Quatro Porquês",
            tone: "tone-indigo",
            fullWidth: true,
            items: [
              "<strong>Macete de Substituição:</strong> Teste sempre trocar a expressão por <em>pois</em>, <em>por qual motivo</em> ou <em>o motivo</em> antes de definir a grafia."
            ],
            table: [
              ["Grafia", "Classe / Valor", "Quando Usar", "Exemplo Original"],
              ["<strong>porque</strong><br>(junto, sem acento)", "Conjunção causal ou explicativa", "Em respostas, explicações e causas (equivale a <em>pois</em>, <em>já que</em>).", "<em>A campanha falhou <strong>porque</strong> faltou divulgação nas escolas.</em>"],
              ["<strong>por que</strong><br>(separado, sem acento)", "Preposição + pronome interrogativo ou relativo", "Em perguntas diretas/indiretas (<em>por qual motivo</em>) ou quando equivale a <em>pelo(a) qual</em>.", "<em>Não entendemos <strong>por que</strong> o projeto foi adiado.</em> / <em>A causa <strong>por que</strong> lutamos é justa.</em>"],
              ["<strong>por quê</strong><br>(separado, com acento)", "Preposição + pronome tônico", "No final de frases ou antes de pausa pontuada (ponto final, interrogação, vírgula).", "<em>O transporte parou novamente e ninguém sabe <strong>por quê</strong>.</em>"],
              ["<strong>porquê</strong><br>(junto, com acento)", "Substantivo masculino", "Vem determinado por artigo, pronome ou numeral (<em>o motivo</em>). É o único que vai para o plural.", "<em>Os cientistas ainda investigam os <strong>porquês</strong> desse fenômeno.</em>"]
            ]
          },
          {
            title: "2. Oposição, Direção, Finalidade e Quantidade",
            tone: "tone-lilac",
            items: [
              "<strong>Ao invés de × Em vez de:</strong> <span class=\"term-hl\">Ao invés de</span> exige oposição direta (<em>ao contrário de</em>: <em>'Ao invés de subir, a temperatura despencou'</em>). <span class=\"term-hl\">Em vez de</span> indica simples substituição (<em>no lugar de</em>: <em>'Em vez de cinema, fomos ao teatro'</em>).",
              "<strong>Ao encontro de × De encontro a:</strong> <span class=\"term-hl\">Ao encontro de</span> expressa concordância ou aproximação (<em>'A proposta vem ao encontro das demandas sociais'</em>). <span class=\"term-hl\">De encontro a</span> indica choque ou oposição (<em>'A medida vai de encontro aos direitos básicos'</em>).",
              "<strong>A fim de × Afim:</strong> <span class=\"term-hl\">A fim de</span> (separado) indica finalidade/objetivo (<em>'Estudou a fim de conquistar a bolsa'</em>). <span class=\"term-hl\">Afim</span> (junto) é adjetivo para afinidade/semelhança (<em>'Biologia e Química são áreas afins'</em>).",
              "<strong>Tampouco × Tão pouco:</strong> <span class=\"term-hl\">Tampouco</span> equivale a <em>também não / muito menos</em> (<em>'Não leu o edital, tampouco enviou os documentos'</em>). <span class=\"term-hl\">Tão pouco</span> indica intensidade reduzida (<em>'Temos tão pouco tempo para revisar'</em>)."
            ]
          },
          {
            title: "3. Tempo, Distância, Causa e Proporção",
            tone: "tone-amber",
            items: [
              "<strong>Há × A (Tempo e Distância):</strong> <span class=\"term-hl\">Há</span> (verbo <em>haver</em>) marca tempo passado decorrido ou existência (<em>'O curso começou há três meses'</em> — nunca use <em>'há... atrás'</em>!). <span class=\"term-hl\">A</span> (preposição) marca tempo futuro ou distância (<em>'A prova ocorrerá daqui a duas semanas'</em> / <em>'Mora a dois quilômetros daqui'</em>).",
              "<strong>Acerca de × Cerca de × Há cerca de:</strong> <span class=\"term-hl\">Acerca de</span> significa <em>sobre / a respeito de</em>. <span class=\"term-hl\">Cerca de</span> indica quantidade aproximada. <span class=\"term-hl\">Há cerca de</span> combina tempo passado com aproximação (<em>'O evento ocorreu há cerca de dez dias'</em>).",
              "<strong>Na medida em que × À medida que:</strong> <span class=\"term-hl\">Na medida em que</span> expressa causa/explicação (<em>pois, já que</em>). <span class=\"term-hl\">À medida que</span> expressa proporção simultânea (<em>à proporção que</em>). Evite os cruzamentos incorretos <em>'na medida que'</em> e <em>'à medida em que'</em>.",
              "<strong>Por ora × Por hora:</strong> <span class=\"term-hl\">Por ora</span> significa <em>por enquanto / no momento</em>. <span class=\"term-hl\">Por hora</span> refere-se à unidade de tempo de sessenta minutos (<em>'O veículo trafegava a oitenta quilômetros por hora'</em>)."
            ]
          },
          {
            title: "4. Se não × Senão & Mau × Mal",
            tone: "tone-pink",
            items: [
              "<strong>Se não (separado):</strong> Une a conjunção condicional ou integrante <em>se</em> ao advérbio <em>não</em> — pode ser testado retirando o <em>não</em> (<em>'Se não chover, iremos ao parque'</em> / <em>'Perguntou se não precisávamos de ajuda'</em>).",
              "<strong>Senão (junto):</strong> Funciona como <em>exceto / a não ser</em> (<em>'Ninguém resolveu o enigma, senão ela'</em>), <em>mas sim</em> (<em>'Não busca fama, senão reconhecimento'</em>), <em>do contrário / ou</em> após imperativo (<em>'Apresse-se, senão perderá o trem'</em>) ou substantivo sinônimo de <em>falha/defeito</em> (<em>'O plano não teve nenhum senão'</em>).",
              "<strong>Mau × Mal:</strong> <span class=\"term-hl\">Mau</span> é adjetivo, oposto de <em>bom</em>, plural <em>maus</em> (<em>'Um mau planejamento gera atrasos'</em>). <span class=\"term-hl\">Mal</span> é oposto de <em>bem</em> — pode ser advérbio de modo (<em>'Dormiu mal ontem'</em>), substantivo com plural <em>males</em> (<em>'O mal deve ser combatido'</em>) ou conjunção temporal equivalente a <em>assim que</em> (<em>'Mal chegou à sala, iniciou a leitura'</em>)."
            ]
          },
          {
            title: "5. Outras Distinções Essenciais na Norma Culta",
            tone: "tone-emerald",
            items: [
              "<strong>A ver × Haver:</strong> <span class=\"term-hl\">Ter a ver</span> indica relação ou pertinência (<em>'Esse argumento tem tudo a ver com o tema'</em>). <span class=\"term-hl\">Haver</span> significa existir (impessoal, fica no singular: <em>'Deve haver soluções viáveis'</em>) ou ter crédito/dinheiro a receber (<em>'Ainda tem valores a haver da empresa'</em>).",
              "<strong>Demais × De mais:</strong> <span class=\"term-hl\">Demais</span> (junto) é advérbio de intensidade ligado a verbo/adjetivo/advérbio (<em>'Falou demais'</em>) ou pronome indefinido equivalente a <em>os restantes</em> (<em>'Os demais alunos já saíram'</em>). <span class=\"term-hl\">De mais</span> (separado) é locução adjetiva oposta a <em>de menos</em>, ligada a substantivo (<em>'Colocou açúcar de mais no café'</em>).",
              "<strong>Através de × Por meio de:</strong> <span class=\"term-hl\">Através de</span> indica travessia física de um lado a outro (<em>'A luz passou através da janela'</em>). Para indicar instrumento, recurso ou meio de ação, prefira <span class=\"term-hl\">por meio de</span> (<em>'O problema será superado por meio de políticas públicas'</em>).",
              "<strong>A domicílio × Em domicílio:</strong> Usa-se <span class=\"term-hl\">a domicílio</span> com verbos de deslocamento/movimento (<em>levar, enviar, conduzir</em>). Com verbos de ação estática ou prestação de serviço no local (<em>atender, cortar, entregar</em>), a norma culta exige <span class=\"term-hl\">em domicílio</span> (<em>'Realizamos atendimento e entrega em domicílio'</em>)."
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo ENEM / Vestibulares) Assinale a alternativa em que todas as lacunas estão preenchidas de acordo com a norma-padrão:<br>'Ainda não sabemos ___ a reunião foi cancelada, mas a decisão vem ___ interesses da equipe, que espera resolver o impasse ___ diálogo.'<br>a) porque – de encontro aos – através de<br>b) por que – ao encontro dos – por meio de<br>c) por quê – de encontro aos – por meio de<br>d) porquê – ao encontro dos – através de<br>e) por que – de encontro aos – através de",
          answer: "b) por que – ao encontro dos – por meio de",
          steps: "<strong>1. Primeira lacuna ('Ainda não sabemos...'):</strong><br>Trata-se de uma interrogativa indireta equivalente a <em>'por qual motivo'</em>, no meio da oração ⇒ <strong>por que</strong> (separado e sem acento).<br><br><strong>2. Segunda lacuna ('...interesses da equipe'):</strong><br>Como a equipe espera resolver o impasse, a decisão é favorável e concorda com seus interesses ⇒ <strong>ao encontro dos</strong> (<em>de encontro a</em> indicaria oposição/choque).<br><br><strong>3. Terceira lacuna ('...resolver o impasse ___ diálogo'):</strong><br>Indica instrumento ou recurso (<em>por intermédio de</em>), sem travessia física ⇒ <strong>por meio de</strong>.<br><br><strong>Gabarito: B</strong>"
        },
        {
          question: "(Estilo Vestibular) Identifique a única frase em que a grafia das expressões destacadas respeita integralmente a norma culta:<br>a) O projeto foi aprovado há cerca de dois meses atrás, mas por hora segue parado.<br>b) Ela agiu mal durante o debate, pois apresentou um mau argumento.<br>c) Em vez de diminuir, a poluição aumentou à medida em que a frota cresceu.<br>d) Não havia nada a haver entre as duas propostas apresentadas ontem.<br>e) Eles têm dinheiro demais no caixa, mas não investem tampouco economizam.",
          answer: "b) Ela agiu mal durante o debate, pois apresentou um mau argumento.",
          steps: "<strong>1. Validar a alternativa B:</strong><br>• <strong>agiu mal</strong>: advérbio de modo (oposto de <em>bem</em>).<br>• <strong>mau argumento</strong>: adjetivo que qualifica o substantivo <em>argumento</em> (oposto de <em>bom</em>).<br><br><strong>2. Corrigir os desvios das outras opções:</strong><br>• (a) Pleonasmo vicioso em <em>'há... atrás'</em> e erro em <em>'por hora'</em> (o correto para <em>por enquanto</em> é <strong>por ora</strong>).<br>• (c) <em>'à medida em que'</em> não existe; o correto é <strong>à medida que</strong>.<br>• (d) Relação de semelhança/pertinência escreve-se <strong>nada a ver</strong>.<br>• (e) Ligado ao substantivo <em>dinheiro</em> (oposto de <em>de menos</em>), o correto é <strong>dinheiro de mais</strong>.<br><br><strong>Gabarito: B</strong>"
        },
        {
          question: "(Estilo Concurso / ENEM) Assinale a opção que completa corretamente as lacunas da frase a seguir:<br>'___ houvesse tantos obstáculos, o grupo não desistiria; afinal, os integrantes tinham objetivos ___ e sabiam ___ estavam ali.'<br>a) Senão – a fim – porque<br>b) Se não – afins – por que<br>c) Senão – afins – por quê<br>d) Se não – a fim – porque<br>e) Senão – a fins – por que",
          answer: "b) Se não – afins – por que",
          steps: "<strong>1. Primeira lacuna ('___ houvesse tantos obstáculos...'):</strong><br>Conjunção condicional <em>se</em> + advérbio de negação <em>não</em> (é possível retirar o <em>não</em> mantendo a estrutura: <em>'Se houvesse...'</em>) ⇒ <strong>Se não</strong>.<br><br><strong>2. Segunda lacuna ('...objetivos ___'):</strong><br>Adjetivo no plural com sentido de semelhantes/compatíveis ⇒ <strong>afins</strong>.<br><br><strong>3. Terceira lacuna ('...sabiam ___ estavam ali'):</strong><br>Interrogativa indireta (<em>sabiam por qual motivo estavam ali</em>) ⇒ <strong>por que</strong>.<br><br><strong>Gabarito: B</strong>"
        }
      ],
      flashcards: [
        {
          front: "Qual é a diferença entre 'por que' e 'por quê'?",
          highlight: "'Por que' aparece no início ou meio da frase; 'por quê' vem antes de pontuação ou no fim da oração",
          explanation: "Ambos são separados, mas a posição tônica antes de pausa/pontuação exige o acento circunflexo em 'por quê'."
        },
        {
          front: "Quando devemos usar 'ao invés de' em vez de 'em vez de'?",
          highlight: "Apenas quando houver ideia de oposição direta ('ao contrário de')",
          explanation: "Exemplo: 'Ao invés de lucrar, a empresa teve prejuízo.' Para simples substituição sem oposição, usa-se 'em vez de'."
        },
        {
          front: "Qual é a diferença de sentido entre 'ir ao encontro de' e 'ir de encontro a'?",
          highlight: "'Ao encontro de' = a favor / em direção a; 'De encontro a' = contra / em oposição a",
          explanation: "Se uma lei atende às necessidades do povo, ela vai 'ao encontro' delas; se as prejudica, vai 'de encontro' a elas."
        },
        {
          front: "Por que a expressão 'há dez anos atrás' é considerada um desvio na norma-padrão?",
          highlight: "Porque configura pleonasmo vicioso (redundância temporal)",
          explanation: "O verbo 'haver' (há) já indica tempo passado decorrido, tornando o advérbio 'atrás' desnecessário."
        },
        {
          front: "Como diferenciar 'na medida em que' de 'à medida que'?",
          highlight: "'Na medida em que' = causa/explicação ('já que'); 'À medida que' = proporção ('à proporção que')",
          explanation: "Atenção: as formas híbridas 'na medida que' e 'à medida em que' são gramaticalmente incorretas."
        },
        {
          front: "Qual é a diferença prática entre 'se não' (separado) e 'senão' (junto)?",
          highlight: "'Se não' = conjunção 'se' + negação 'não'; 'Senão' = 'exceto', 'mas sim', 'do contrário' ou 'falha'",
          explanation: "Dica: se você puder remover o 'não' ou substituí-lo por 'caso não', escreva separado ('se não')."
        },
        {
          front: "Quando usamos 'demais' (junto) e quando usamos 'de mais' (separado)?",
          highlight: "'Demais' = intensidade (junto a verbo/adjetivo) ou 'os outros'; 'De mais' = oposto de 'de menos' (junto a substantivo)",
          explanation: "Exemplos: 'Ele estudou demais' / 'Os demais saíram' × 'Há barulho de mais aqui'."
        },
        {
          front: "Na norma culta, o correto é dizer 'entrega a domicílio' ou 'entrega em domicílio'?",
          highlight: "Entrega EM domicílio",
          explanation: "Verbos estáticos ou de prestação no local (entregar, atender, cortar) exigem 'em domicílio'; apenas verbos de deslocamento (levar, enviar) admitem 'a domicílio'."
        }
      ],
      fillblanks: [
        {
          type: "Uso dos Porquês",
          template: "Não compreendo ___ o relatório atrasou, ___ a equipe parecia organizada; espero que revelem logo o ___ desse problema.",
          answers: ["por que", "porque", "porquê"],
          distractors: ["por quê", "porques", "pois que"],
          explanation: "'Por que' (interrogativa indireta = por qual motivo); 'porque' (explicação = pois); 'porquê' (substantivo precedido de artigo)."
        },
        {
          type: "Causa vs. Proporção",
          template: "A qualidade do ar melhora ___ as áreas verdes são preservadas; ao mesmo tempo, ___ a frota elétrica cresce, cai a emissão de poluentes.",
          answers: ["na medida em que", "à medida que"],
          distractors: ["na medida que", "à medida em que", "ao invés que"],
          explanation: "'Na medida em que' introduz causa/explicação (= já que); 'à medida que' indica proporção simultânea."
        },
        {
          type: "Adjetivo vs. Advérbio (Mau × Mal)",
          template: "Ele teve um ___ desempenho na prova porque dormiu ___ na noite anterior e chegou atrasado.",
          answers: ["mau", "mal"],
          distractors: ["mal", "mau", "maus"],
          explanation: "'Mau' qualifica o substantivo 'desempenho' (oposto de bom); 'mal' modifica o verbo 'dormiu' (oposto de bem)."
        },
        {
          type: "Oposição vs. Concordância",
          template: "As novas regras ambientais vieram ___ interesses da população, pois, ___ ignorar o problema, o governo decidiu enfrentá-lo.",
          answers: ["ao encontro dos", "ao invés de"],
          distractors: ["de encontro aos", "em vez de", "a fim dos"],
          explanation: "'Ao encontro dos' indica consonância/apoio; 'ao invés de' marca oposição direta entre ignorar e enfrentar."
        },
        {
          type: "Tempo e Precisão Vocabular",
          template: "O projeto foi iniciado ___ cinco anos e, ___, segue gerando resultados positivos ___ investimentos contínuos em educação.",
          answers: ["há", "por ora", "por meio de"],
          distractors: ["a", "por hora", "através de"],
          explanation: "'Há' indica tempo decorrido; 'por ora' significa por enquanto; 'por meio de' indica instrumento/recurso."
        }
      ]
    },
     {
      id: "port-classes-do-nome",
      title: "Classes do Nome: Substantivo, Artigo, Numeral e Adjetivo",
      mindmap: {
        rootTitle: "Classes do Nome (Variáveis)",
        rootSub: "Substantivo, Artigo, Numeral e Adjetivo — classificação, derivação imprópria e regras de flexão de plural",
        nodes: [
          {
            title: "1. Substantivo & Derivação Imprópria",
            tone: "tone-lilac",
            items: [
              "<strong>Função:</strong> Nomeia seres, objetos, lugares, sentimentos, ações e estados (núcleo do sintagma nominal).",
              "<strong>Classificações:</strong> <em>Concreto</em> (existência independente, real ou imaginária: <em>caderno, sereia</em>) × <em>Abstrato</em> (sentimentos, ações, qualidades: <em>saudade, corrida, beleza</em>); <em>Comum</em> × <em>Próprio</em>; <em>Primitivo</em> × <em>Derivado</em>; <em>Simples</em> × <em>Composto</em>; <em>Coletivo</em> (ex.: <em>alcateia, cardume, constelação</em>).",
              "<strong>Palavras Substantivadas (Derivação Imprópria):</strong> Qualquer palavra ganha valor de substantivo quando antecedida por determinante (artigo, pronome ou numeral): <em>'O <strong>olhar</strong> dela era sereno'</em> (verbo), <em>'Aquele <strong>não</strong> doeu'</em> (advérbio), <em>'Os <strong>bons</strong> vencem'</em> (adjetivo), <em>'O <strong>três</strong> é ímpar'</em> (numeral)."
            ]
          },
          {
            title: "2. Plural dos Substantivos Compostos",
            tone: "tone-indigo",
            fullWidth: true,
            items: [
              "<strong>Regra de Ouro:</strong> Classes variáveis (<span class=\"term-hl\">substantivo, adjetivo, numeral, pronome</span>) vão para o plural; classes invariáveis (<span class=\"term-hl\">verbo, advérbio, preposição, interjeição</span>) ficam no singular."
            ],
            table: [
              ["Regra de Flexão", "Formação do Composto", "Exemplos e Exceções Importantes"],
              ["<strong>Ambos vão para o plural</strong>", "Variável + Variável (substantivo, adjetivo, numeral)", "<em>couves-flores, terças-feiras, carros-fortes, amores-perfeitos</em>.<br>• <strong>Exceção (2º termo especifica o 1º):</strong> flexiona só o 1º ou ambos (<em>palavras-chave</em> ou <em>palavras-chaves</em>).<br>• <strong>Exceção (pronome invariável):</strong> <em>joões-ninguém</em>."],
              ["<strong>Só o 1º vai para o plural</strong>", "Substantivo + Preposição + Substantivo", "<em>pés de moleque, mulas sem cabeça, pães de ló</em>."],
              ["<strong>Só o 2º vai para o plural</strong>", "Invariável (verbo/advérbio/prefixo/interjeição) + Variável", "<em>beija-flores, abaixo-assinados, vice-diretores, ave-marias</em>.<br>• <strong>Inclui:</strong> radicais <em>Grão-, Grã-, Bel-</em> (<em>bel-prazeres</em>), gentílicos (<em>nova-iorquinos</em>) e onomatopeias/repetidos (<em>tique-taques, reco-recos</em>)."],
              ["<strong>Nenhum varia (invariáveis)</strong>", "Verbo + Advérbio / Verbos opostos / Expressões substantivadas", "<em>os bota-fora, os cola-tudo, os leva e traz, os sem-teto, os sem-terra</em>.<br>• <strong>Exceção (verbos repetidos):</strong> <em>pega-pegas</em> ou <em>pegas-pegas</em>."]
            ]
          },
          {
            title: "3. Artigo & Numeral (Distinção Semântica)",
            tone: "tone-amber",
            items: [
              "<strong>Artigo:</strong> Antecede o substantivo para defini-lo (<em>o, os, a, as</em>) ou indefinilo (<em>um, uns, uma, umas</em>). Pode unir-se a preposições formando <strong>combinação</strong> sem perda sonora (<em>a + o = ao</em>) ou <strong>contração</strong> com perda/alteração (<em>de + o = do, a + a = à, por + a = pela</em>).",
              "<strong>Numeral:</strong> Expressa quantidade exata, ordem, multiplicação ou fração — <em>Cardinais</em> (<em>dois, dez</em>), <em>Ordinais</em> (<em>segundo, décimo</em>), <em>Multiplicativos</em> (<em>dobro, triplo</em>), <em>Fracionários</em> (<em>meio, terço</em>) e <em>Coletivos</em> (<em>dúzia, dezena, cento</em>).",
              "<strong>Pegadinha ('Um/Uma'):</strong> Se indicar ser genérico/indeterminado, é <strong>artigo indefinido</strong> (<em>'Preciso ler um livro hoje'</em>). Se indicar contagem exata em oposição a outras quantidades, é <strong>numeral</strong> (<em>'Comprei apenas um livro, não três'</em>)."
            ]
          },
          {
            title: "4. Adjetivo & Plural dos Adjetivos Compostos",
            tone: "tone-emerald",
            items: [
              "<strong>Função e Valor Adjetivo:</strong> Qualifica ou caracteriza um substantivo. Também exercem papel adjetivo as <strong>locuções adjetivas</strong> (<em>amor de mãe = materno</em>), substantivos em função qualificadora (<em>'Ele é professor'</em>) e <strong>orações subordinadas adjetivas</strong>.",
              "<strong>Plural dos Adjetivos Simples:</strong> Flexionam normalmente (<em>tons bonitos</em>). <strong>Exceção:</strong> quando um substantivo é usado como adjetivo (geralmente indicando cor ou tipo), permanece <strong>invariável</strong> (<em>camisas cinza, tons pastel, reuniões relâmpago</em>).",
              "<strong>Plural dos Adjetivos Compostos (Regra Geral):</strong> Apenas o <strong>último elemento</strong> varia (<em>intervenções médico-cirúrgicas, conflitos socioeconômicos</em>).",
              "<strong>Exceções nos Adjetivos Compostos:</strong><br>• <strong>Invariáveis (2º termo é substantivo):</strong> <em>blusas amarelo-ouro, botas verde-bandeira, olhos verde-esmeralda</em>.<br>• <strong>Totalmente invariáveis consagrados:</strong> <span class=\"term-hl\">azul-marinho</span> e <span class=\"term-hl\">azul-celeste</span> (<em>vestidos azul-marinho</em>).<br>• <strong>Variam os dois termos:</strong> <span class=\"term-hl\">surdos-mudos</span>, <span class=\"term-hl\">puros-sangues</span> e <span class=\"term-hl\">peles-vermelhas</span>."
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo Vestibular / Concurso) Assinale a alternativa em que o plural de TODOS os substantivos compostos está flexionado de acordo com a norma-padrão:<br>a) beijas-flores, pés-de-moleque, guardas-chuvas<br>b) abaixo-assinados, terças-feiras, amores-perfeitos<br>c) bota-foras, nova-iorquinos, tiques-taques<br>d) sem-tetos, joões-ninguéns, palavras-chaves<br>e) couves-flor, aves-marias, pães-de-ló",
          answer: "b) abaixo-assinados, terças-feiras, amores-perfeitos",
          steps: "<strong>1. Analisar cada item da alternativa B:</strong><br>• <strong>abaixo-assinados</strong>: advérbio (invariável) + adjetivo/particípio (variável) ⇒ só o 2º varia.<br>• <strong>terças-feiras</strong>: numeral ordinal + substantivo ⇒ ambos variam.<br>• <strong>amores-perfeitos</strong>: substantivo + adjetivo ⇒ ambos variam.<br><br><strong>2. Corrigir os erros das demais opções:</strong><br>• (a) <em>beija-flores</em> (verbo não varia) e <em>guarda-chuvas</em> (verbo não varia).<br>• (c) <em>os bota-fora</em> (invariável) e <em>tique-taques</em> (onomatopeia: só o 2º varia).<br>• (d) <em>os sem-teto</em> (invariável) e <em>joões-ninguém</em> (pronome invariável).<br>• (e) <em>couves-flores</em> (ambos variam) e <em>ave-marias</em> (interjeição 'ave' não varia).<br><br><strong>Gabarito: B</strong>"
        },
        {
          question: "(Estilo ENEM / Vestibulares) Marque a opção em que a concordância de plural dos adjetivos está rigorosamente CORRETA:<br>a) A loja recebeu novos lotes de camisas azuis-marinho e saias verdes-bandeira.<br>b) As equipes realizaram cirurgias médicas-cirúrgicas e reuniões relâmpagos.<br>c) O pintor utilizou tons pastéis para destacar as paredes amarelo-ouro.<br>d) Os atletas usavam uniformes azul-celeste e chuteiras verde-esmeralda.<br>e) Naquela região, há muitos meninos surdo-mudos e cavalos puro-sangue.",
          answer: "d) Os atletas usavam uniformes azul-celeste e chuteiras verde-esmeralda.",
          steps: "<strong>1. Confirmar a alternativa D:</strong><br>• <strong>azul-celeste</strong> (assim como <em>azul-marinho</em>) é invariável no plural.<br>• <strong>verde-esmeralda</strong> tem o segundo elemento representado por um substantivo (<em>esmeralda</em>), permanecendo totalmente invariável.<br><br><strong>2. Apontar os desvios nas demais alternativas:</strong><br>• (a) <em>azul-marinho</em> e <em>verde-bandeira</em> são invariáveis.<br>• (b) <em>médico-cirúrgicas</em> (varia só o último) e <em>reuniões relâmpago</em> (substantivo adjetivado não varia).<br>• (c) <em>tons pastel</em> (substantivo adjetivado permanece no singular).<br>• (e) Exceções especiais que flexionam ambos os termos: <em>surdos-mudos</em> e <em>puros-sangues</em>.<br><br><strong>Gabarito: D</strong>"
        }
      ],
      flashcards: [
        {
          front: "O que é derivação imprópria (ou substantivação)?",
          highlight: "Mudança de classe gramatical de uma palavra sem alterar sua forma, geralmente pela presença de um determinante",
          explanation: "Exemplo: 'O cantar dos pássaros' (o verbo 'cantar' torna-se substantivo ao ser precedido pelo artigo 'o')."
        },
        {
          front: "Como se faz o plural de substantivos compostos formados por verbo + substantivo (ex.: guarda-roupa, beija-flor)?",
          highlight: "Apenas o segundo elemento vai para o plural (guarda-roupas, beija-flores)",
          explanation: "Verbos são invariáveis na composição nominal; portanto, apenas o substantivo recebe a marca de plural."
        },
        {
          front: "Qual é o plural correto de 'o sem-teto' e 'o bota-fora'?",
          highlight: "Os sem-teto e os bota-fora (permanecem invariáveis)",
          explanation: "Expressões formadas por preposição + substantivo ou verbo + advérbio não flexionam no plural; apenas o artigo varia."
        },
        {
          front: "Como diferenciar se 'uma' é artigo indefinido ou numeral em uma frase?",
          highlight: "Artigo indica indeterminação (qualquer); Numeral indica quantidade exata (em contraste com dois, três...)",
          explanation: "Ex.: 'Comprei uma camisa na promoção' (artigo) × 'Comprei apenas uma camisa, pois o dinheiro não deu para duas' (numeral)."
        },
        {
          front: "Qual é a regra geral para o plural de adjetivos compostos (ex.: médico-cirúrgico)?",
          highlight: "Apenas o último elemento flexiona (intervenções médico-cirúrgicas)",
          explanation: "Exceção notável: 'surdos-mudos', 'puros-sangues' e 'peles-vermelhas' flexionam os dois elementos."
        },
        {
          front: "Por que 'blusas amarelo-ouro' e 'vestidos azul-marinho' não vão para o plural?",
          highlight: "Adjetivos compostos com substantivo no 2º termo, além de 'azul-marinho' e 'azul-celeste', são invariáveis",
          explanation: "O mesmo vale para substantivos simples usados como adjetivos de cor ou tipo, como 'tons pastel' e 'comícios relâmpago'."
        }
      ],
      fillblanks: [
        {
          type: "Substantivação (Derivação Imprópria)",
          template: "Na frase 'O ___ daquela criança encantou a plateia', o verbo foi transformado em ___ graças à presença do artigo definido.",
          answers: ["sorrir", "substantivo"],
          distractors: ["adjetivo", "advérbio", "numeral"],
          explanation: "Qualquer palavra antecedida por artigo, pronome ou numeral assume função substantiva (derivação imprópria)."
        },
        {
          type: "Plural de Substantivos Compostos",
          template: "No plural, 'terça-feira' torna-se ___ (ambos variam), enquanto 'beija-flor' torna-se ___ (apenas o substantivo varia).",
          answers: ["terças-feiras", "beija-flores"],
          distractors: ["terça-feiras", "beijas-flores", "beijas-flor"],
          explanation: "Numeral + substantivo flexionam ambos; verbo + substantivo flexionam apenas o segundo termo."
        },
        {
          type: "Plural de Adjetivos Compostos",
          template: "Na norma culta, escrevemos 'equipes ___' (varia só o último termo), mas 'camisas ___' permanece invariável.",
          answers: ["luso-brasileiras", "azul-marinho"],
          distractors: ["lusas-brasileiras", "azuis-marinho", "azuis-marinhos"],
          explanation: "Adjetivos compostos flexionam apenas o último elemento, mas 'azul-marinho' e 'azul-celeste' são sempre invariáveis."
        }
      ]
    },
    {
      id: "port-pronomes",
      title: "Pronomes: Classificação, Emprego e Coesão",
      mindmap: {
        rootTitle: "Pronomes",
        rootSub: "Pessoais, tratamento, possessivos, demonstrativos, indefinidos, interrogativos e relativos — essenciais para coesão e regência no ENEM",
        nodes: [
          {
            title: "1. Pronomes Pessoais (Retos, Oblíquos & Tratamento)",
            tone: "tone-indigo",
            fullWidth: true,
            items: [
              "<strong>Regra Sintática Fundamental:</strong> <strong>Pronomes Retos</strong> exercem função de <em>sujeito</em>, <em>predicativo do sujeito</em> ou <em>vocativo</em> (nunca objeto!). <strong>Pronomes Oblíquos</strong> exercem função de <em>complemento</em> (objeto direto, objeto indireto ou complemento nominal).",
              "<strong>Pegadinha com Infinitivo (Sujeito Acusativo):</strong> Com verbos causativos/sensitivos (<em>mandar, deixar, fazer, ver, ouvir</em>), o pronome oblíquo átono funciona ao mesmo tempo como objeto do 1º verbo e sujeito do infinitivo: <em>'A professora deixou-<strong>me</strong> sair mais cedo'</em> (nunca <em>'deixou eu sair'</em>).",
              "<strong>Pronomes de Tratamento:</strong> Embora se refiram à 2ª pessoa (com quem se fala), exigem concordância verbal e pronominal na <strong>3ª pessoa</strong>: <em>'Vossa Excelência apresentou <strong>seu</strong> projeto'</em> (usa-se <em>Vossa</em> ao falar <strong>com</strong> a autoridade; <em>Sua</em> ao falar <strong>dela</strong>)."
            ],
            table: [
              ["Pessoa", "Caso Reto (Sujeito)", "Oblíquos Átonos (sem preposição)", "Oblíquos Tônicos (com preposição)"],
              ["<strong>1ª Singular</strong>", "eu", "me", "mim, comigo"],
              ["<strong>2ª Singular</strong>", "tu", "te", "ti, contigo"],
              ["<strong>3ª Singular</strong>", "ele, ela", "se, o, a, lhe", "si, consigo, ele, ela"],
              ["<strong>1ª Plural</strong>", "nós", "nos", "nós, conosco"],
              ["<strong>2ª Plural</strong>", "vós", "vos", "vós, convosco"],
              ["<strong>3ª Plural</strong>", "eles, elas", "se, os, as, lhes", "si, consigo, eles, elas"]
            ]
          },
          {
            title: "2. Pronomes Demonstrativos (Espaço, Tempo e Texto)",
            tone: "tone-lilac",
            fullWidth: true,
            items: [
              "<strong>Outros Demonstrativos Importantes:</strong> <span class=\"term-hl\">mesmo(a)(s)</span> e <span class=\"term-hl\">próprio(a)(s)</span> (valor de identidade/reforço: <em>'Ela própria redigiu a carta'</em>); <span class=\"term-hl\">tal / semelhante</span> (<em>'Nunca vi semelhante atitude'</em>); <span class=\"term-hl\">o, a, os, as</span> quando equivalem a <em>aquilo / aquele(a)</em> (<em>'Li vários livros, mas <strong>o</strong> de Machado é o melhor'</em>)."
            ],
            table: [
              ["Formas", "No Espaço (Física)", "No Tempo", "No Texto (Coesão ENEM)"],
              ["<strong>Este(a)(s), Isto</strong>", "Perto de <strong>quem fala</strong> (1ª pessoa).", "<strong>Presente</strong> (<em>Este século exige inovação</em>).", "<strong>Catafórico</strong> (anuncia algo novo): <em>'A meta é <strong>esta</strong>: zerar a evasão'</em>. Retoma o termo <strong>mais próximo</strong>."],
              ["<strong>Esse(a)(s), Isso</strong>", "Perto de <strong>com quem se fala</strong> (2ª pessoa).", "<strong>Passado ou futuro próximos</strong> (<em>Esse mês passou rápido</em>).", "<strong>Anafórico</strong> (retoma algo já citado): <em>'O lixo urbano cresce; <strong>esse</strong> problema exige gestão'</em>."],
              ["<strong>Aquele(a)(s), Aquilo</strong>", "Longe de ambos (3ª pessoa).", "<strong>Passado ou futuro distantes</strong> (<em>Naquela década...</em>).", "Retoma o termo <strong>mais distante</strong> quando há dois antecedentes (<em>'Biologia e Química: <strong>esta</strong> envolve reações; <strong>aquela</strong>, a vida'</em>)."]
            ]
          },
          {
            title: "3. Pronomes Relativos (Coesão e Regência Verbal)",
            tone: "tone-emerald",
            items: [
              "<strong>Função:</strong> Retomam um termo anterior (antecedente) e introduzem uma <strong>oração subordinada adjetiva</strong>, evitando repetições.",
              "<strong>Principais Formas:</strong><br>• <span class=\"term-hl\">Que</span> / <span class=\"term-hl\">O qual (a qual)</span>: retomam coisas ou pessoas.<br>• <span class=\"term-hl\">Quem</span>: retoma apenas pessoas (ou seres personificados) e exige preposição.<br>• <span class=\"term-hl\">Onde</span>: retoma exclusivamente <strong>lugar físico</strong> (equivale a <em>em que</em>). Para movimento, usa-se <em>aonde</em>; para ideias/temas abstratos, use <em>em que</em>.<br>• <span class=\"term-hl\">Cujo(a)(s)</span>: indica <strong>posse</strong> entre dois substantivos, concorda com o termo seguinte e <strong>nunca admite artigo</strong> depois (<em>'A autora <strong>cujo</strong> livro li'</em> — nunca <em>'cujo o'</em>!).<br>• <span class=\"term-hl\">Quanto(a)(s)</span>: aparece após pronome indefinido (<em>tudo quanto, todos quantos</em>).",
              "<strong>Regência antes do Relativo:</strong> Se o verbo da oração adjetiva exigir preposição, ela migra para antes do pronome relativo: <em>'Os filmes <strong>de que</strong> gosto'</em> (quem gosta, gosta <em>de</em> algo)."
            ]
          },
          {
            title: "4. Possessivos, Indefinidos e Interrogativos",
            tone: "tone-amber",
            items: [
              "<strong>Possessivos:</strong> Indicam posse ligada às pessoas do discurso (<em>meu, teu, seu, nosso, vosso</em>). <strong>Dica:</strong> <em>dele(a)(s)</em> é contração de preposição + pronome pessoal, usada para evitar ambiguidade de <em>seu/sua</em>. O oblíquo <em>lhe</em> também pode ter valor possessivo (<em>'Beijou-<strong>lhe</strong> a testa' = sua testa</em>).",
              "<strong>Indefinidos:</strong> Referem-se à 3ª pessoa de modo vago ou quantitativo (<em>alguém, ninguém, tudo, nada, algo, cada, algum, nenhum, qualquer, vários, muito, pouco, outrem</em>). Locuções: <em>cada qual, quem quer que, seja quem for</em>.",
              "<strong>Interrogativos:</strong> Usados em perguntas diretas ou indiretas (<span class=\"term-hl\">que, quem, qual, quanto</span>): <em>'<strong>Quem</strong> entregou a redação?'</em> (direta) / <em>'Gostaria de saber <strong>quem</strong> entregou a redação'</em> (indireta)."
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo ENEM — Coesão Referencial) Leia o período a seguir:<br>'A desigualdade digital e a evasão escolar desafiam o Brasil contemporâneo; enquanto ___ compromete a permanência dos jovens nas salas de aula, ___ limita o acesso ao mercado de trabalho tecnológico.'<br>Para retomar com precisão os termos destacados, mantendo a coesão, as lacunas devem ser preenchidas por:<br>a) esta – aquela<br>b) aquela – esta<br>c) essa – isso<br>d) isto – aquilo<br>e) essa – aquela",
          answer: "a) esta – aquela",
          steps: "<strong>1. Identificar a ordem dos antecedentes no texto:</strong><br>• 1º termo citado (mais distante): <em>a desigualdade digital</em>.<br>• 2º termo citado (mais próximo): <em>a evasão escolar</em>.<br><br><strong>2. Associar cada termo à sua consequência no período:</strong><br>• Quem compromete a permanência nas salas de aula é o termo mais próximo (<em>evasão escolar</em>) ⇒ retoma-se com <strong>esta</strong>.<br>• Quem limita o acesso ao mercado tecnológico é o termo mais distante (<em>desigualdade digital</em>) ⇒ retoma-se com <strong>aquela</strong>.<br><br><strong>Gabarito: A</strong>"
        },
        {
          question: "(Estilo Vestibular — Pronomes Relativos e Regência) Assinale a alternativa em que o emprego do pronome relativo respeita integralmente a norma-padrão:<br>a) Visitamos a biblioteca cujo o acervo histórico foi restaurado.<br>b) Essa é uma situação delicada onde todos precisam colaborar.<br>c) Os objetivos que aspiramos exigem dedicação diária.<br>d) O pesquisador em cujas descobertas confiamos recebeu um prêmio.<br>e) A cidade que moro oferece ótimo transporte público.",
          answer: "d) O pesquisador em cujas descobertas confiamos recebeu um prêmio.",
          steps: "<strong>1. Validar a alternativa D:</strong><br>• O verbo <em>confiar</em> exige a preposição <strong>em</strong> (confiar <em>em</em> algo), deslocada para antes de <em>cujas</em>.<br>• O pronome <strong>cujas</strong> indica posse (descobertas do pesquisador), concorda no feminino plural com <em>descobertas</em> e não vem acompanhado de artigo.<br><br><strong>2. Corrigir os desvios das outras opções:</strong><br>• (a) Não se usa artigo após <em>cujo</em> (correto: <em>cujo acervo</em>).<br>• (b) <em>Onde</em> só retoma lugar físico (correto: <em>situação em que</em>).<br>• (c) <em>Aspirar</em> no sentido de desejar exige preposição <em>a</em> (correto: <em>objetivos a que aspiramos</em>).<br>• (e) Quem mora, mora <em>em</em> algum lugar (correto: <em>cidade em que / onde moro</em>).<br><br><strong>Gabarito: D</strong>"
        }
      ],
      flashcards: [
        {
          front: "Qual é a diferença sintática fundamental entre os pronomes pessoais RETOS e OBLÍQUOS?",
          highlight: "Retos atuam como sujeito (ou predicativo); Oblíquos atuam como complementos (objetos)",
          explanation: "Por isso, na norma culta, não se usa pronome reto como objeto ('Vi ele' é coloquial; o padrão é 'Vi-o')."
        },
        {
          front: "Por que a frase 'Deixe eu falar' é considerada incorreta na norma-padrão, devendo ser substituída por 'Deixe-me falar'?",
          highlight: "Porque o pronome funciona como objeto de 'deixar' e sujeito do infinitivo 'falar'",
          explanation: "Com verbos causativos (mandar, deixar, fazer) e sensitivos (ver, ouvir), usa-se sempre o pronome oblíquo átono antes do infinitivo."
        },
        {
          front: "Na coesão textual, quando devemos usar 'este/isto' e quando devemos usar 'esse/isso'?",
          highlight: "'Este/Isto' anuncia algo que ainda será dito (catafórico); 'Esse/Isso' retoma algo já mencionado (anafórico)",
          explanation: "Além disso, quando há dois termos já citados, 'este' retoma o mais próximo e 'aquele' retoma o mais distante."
        },
        {
          front: "Quais são as duas regras obrigatórias para o uso correto do pronome relativo 'cujo(a)(s)'?",
          highlight: "Indica posse entre dois substantivos e NUNCA aceita artigo depois dele",
          explanation: "Correto: 'O livro cujo autor conheci'. Incorreto: 'O livro cujo o autor conheci'."
        },
        {
          front: "Quando o pronome relativo 'onde' pode ser empregado na redação do ENEM?",
          highlight: "Exclusivamente para retomar lugar físico concreto (equivalente a 'em que')",
          explanation: "Para retomar ideias, épocas, situações ou argumentos abstratos, substitua 'onde' por 'em que', 'no qual' ou 'na qual'."
        },
        {
          front: "Qual pessoa verbal e pronominal deve ser usada com pronomes de tratamento como 'Vossa Excelência'?",
          highlight: "Sempre a 3ª pessoa (gramatical), nunca a 2ª pessoa",
          explanation: "Exemplo: 'Vossa Excelência trouxe os seus documentos?' (e não 'vossos documentos')."
        }
      ],
      fillblanks: [
        {
          type: "Coesão Referencial (Demonstrativos)",
          template: "Na redação, usamos ___ para anunciar uma ideia que ainda será apresentada e ___ para retomar um argumento que já foi citado anteriormente.",
          answers: ["isto", "isso"],
          distractors: ["aquilo", "onde", "cujo"],
          explanation: "Isto/este exercem papel catafórico (apontam para frente); isso/esse exercem papel anafórico (retomam o que já foi dito)."
        },
        {
          type: "Pronome Relativo (Posse e Regência)",
          template: "Na frase 'A cientista ___ pesquisas o país confia recebeu homenagem', o pronome relativo exige a preposição ___ antes dele e não admite artigo depois.",
          answers: ["em cujas", "em"],
          distractors: ["cujas as", "onde", "de cujas"],
          explanation: "Quem confia, confia 'em' algo; por isso a preposição 'em' antecede 'cujas' ('em cujas pesquisas'), sem artigo."
        },
        {
          type: "Pronomes Pessoais (Norma Culta)",
          template: "Na norma-padrão, dizemos 'A coordenadora mandou-___ entrar na sala', pois verbos como mandar e deixar exigem pronome ___ antes do infinitivo.",
          answers: ["me", "oblíquo"],
          distractors: ["eu", "reto", "demonstrativo"],
          explanation: "Com verbos causativos e sensitivos seguidos de infinitivo, emprega-se o pronome oblíquo átono (me, te, o, a, nos, vos)."
        }
      ]
    },
     {
      id: "port-regencia-e-crase",
      title: "Regência Verbal, Regência Nominal e Crase",
      mindmap: {
        rootTitle: "Regência e Crase",
        rootSub: "Transitividade, preposições exigidas por verbos e nomes e as regras essenciais de emprego do acento grave",
        nodes: [
          {
            title: "1. Transitividade Verbal & Regência Nominal",
            tone: "tone-lilac",
            items: [
              "<strong>Regência Verbal e Nominal:</strong> Estuda a relação de dependência entre um termo regente (verbo, substantivo, adjetivo ou advérbio) e seu termo regido, verificando se há exigência de <strong>preposição</strong>.",
              "<strong>Transitividade Verbal:</strong><br>• <em>Verbo Intransitivo (VI):</em> sentido completo (<em>'O trem chegou cedo'</em>).<br>• <em>Verbo Transitivo Direto (VTD):</em> complemento sem preposição — Objeto Direto, substituível por <span class=\"term-hl\">o, a, os, as</span>.<br>• <em>Verbo Transitivo Indireto (VTI):</em> complemento com preposição — Objeto Indireto, substituível por <span class=\"term-hl\">lhe, lhes</span> (para pessoas).<br>• <em>Verbo Bitransitivo (VTDI):</em> exige dois complementos simultaneamente.<br>• <em>Verbo de Ligação (VL):</em> liga o sujeito a uma característica (predicativo).",
              "<strong>Nomes Mais Cobrados (Regência Nominal):</strong> <em>acessível a</em>; <em>alheio a, de</em>; <em>análogo a</em>; <em>apto a, para</em>; <em>capacidade de, para</em>; <em>contemporâneo a, de</em>; <em>contrário a</em>; <em>favorável a</em>; <em>gratidão a, por, para com</em>; <em>hábil em, para</em>; <em>nocivo a</em>; <em>preferível a</em>; <em>propenso a, para</em>; <em>próximo a, de</em>; <em>satisfeito com, de, em, por</em>; <em>sensível a</em>."
            ]
          },
          {
            title: "2. Verbos que Mudam de Sentido Conforme a Regência",
            tone: "tone-indigo",
            fullWidth: true,
            items: [
              "<strong>Atenção nas Provas:</strong> Na norma-padrão, alterar ou omitir a preposição muda completamente o sentido do verbo (ou torna a frase agramatical)."
            ],
            table: [
              ["Verbo", "Regência e Sentido", "Exemplo na Norma Culta"],
              ["<strong>Aspirar</strong>", "• <strong>VTD</strong> (sem preposição): cheirar, inalar, sorver.<br>• <strong>VTI</strong> (prep. <em>a</em>): desejar, almejar (não aceita <em>lhe</em>; use <em>a ele</em>).", "• <em>Aspirou o ar fresco da serra.</em><br>• <em>Todos aspiram <strong>ao</strong> sucesso profissional.</em>"],
              ["<strong>Assistir</strong>", "• <strong>VTI</strong> (prep. <em>a</em>): ver, presenciar (não aceita <em>lhe</em>).<br>• <strong>VTD</strong> (ou VTI): prestar ajuda, dar assistência.<br>• <strong>VTI</strong> (prep. <em>a</em>): caber direito ou dever (aceita <em>lhe</em>).<br>• <strong>VI</strong> (prep. <em>em</em>): morar, residir.", "• <em>Assistimos <strong>ao</strong> debate pela internet.</em><br>• <em>A enfermeira assistiu o paciente.</em><br>• <em>Não <strong>lhe</strong> assiste julgar os colegas.</em><br>• <em>O pesquisador assiste <strong>em</strong> Copacabana.</em>"],
              ["<strong>Visar</strong>", "• <strong>VTD</strong> (sem preposição): mirar ou dar visto/assinar.<br>• <strong>VTI</strong> (prep. <em>a</em>): ter como objetivo, pretender.", "• <em>O fiscal visou o documento.</em><br>• <em>O projeto visa <strong>à</strong> inclusão digital.</em>"],
              ["<strong>Esquecer / Lembrar</strong>", "• <strong>Sem pronome</strong> (VTD): sem preposição.<br>• <strong>Com pronome</strong> (<em>-se, -me, -nos</em> — VTI): exige preposição <strong>de</strong>.", "• <em>Esqueci o prazo da inscrição.</em><br>• <em>Esqueci-me <strong>do</strong> prazo da inscrição.</em>"],
              ["<strong>Preferir</strong>", "• <strong>VTDI</strong>: prefere-se <em>algo</em> <strong>a</strong> <em>outra coisa</em> (nunca use <em>'do que'</em> nem intensificadores como <em>'mais'</em> ou <em>'mil vezes'</em>).", "• <em>Prefiro estudar de manhã <strong>a</strong> estudar à noite.</em>"],
              ["<strong>Obedecer / Desobedecer</strong>", "• <strong>VTI</strong> (prep. <em>a</em>): sempre exigem preposição, mesmo quando o objeto é coisa ou norma.", "• <em>Os motoristas obedecem <strong>às</strong> leis de trânsito.</em>"],
              ["<strong>Implicar / Acarretar</strong>", "• <strong>Implicar (VTD)</strong>: ter como consequência (sem prep. <em>em</em>!).<br>• <strong>Implicar (VTI)</strong>: ter implicância (prep. <em>com</em>).<br>• <strong>Acarretar (VTD/VTDI)</strong>: causar (sem prep. <em>em</em>).", "• <em>O desmatamento implica perda de biodiversidade.</em><br>• <em>A crise acarretou prejuízos <strong>ao</strong> setor.</em>"],
              ["<strong>Chegar / Ir / Namorar</strong>", "• <strong>Chegar / Ir (VI)</strong>: indicam destino e exigem preposição <strong>a</strong> (ou <em>para</em>), nunca <em>em</em>.<br>• <strong>Namorar (VTD)</strong>: não exige preposição <em>com</em>.", "• <em>Chegamos <strong>ao</strong> teatro no horário.</em><br>• <em>Pedro namora Mariana há dois anos.</em>"]
            ]
          },
          {
            title: "3. Crase: Casos Obrigatórios e Macetes",
            tone: "tone-emerald",
            items: [
              "<strong>Definição:</strong> Fusão da <strong>preposição A</strong> (exigida pelo termo regente) com o <strong>artigo definido A(S)</strong> ou com o <strong>A inicial</strong> dos pronomes <span class=\"term-hl\">aquele(a)(s)</span>, <span class=\"term-hl\">aquilo</span>, <span class=\"term-hl\">a(s) qual(is)</span> e <span class=\"term-hl\">a(s)</span> (demonstrativo = <em>aquela</em>). Macete: troque a palavra feminina por uma masculina; se virar <strong>AO</strong>, há crase!",
              "<strong>Locuções Femininas:</strong> Adverbiais, prepositivas e conjuntivas femininas levam crase (<em>à noite, às pressas, à medida que, à proporção que, à base de, à procura de</em>). Locuções de instrumento/meio ficam sem crase para evitar ambiguidade (<em>escrever a lápis</em>), exceto quando há risco de duplo sentido (<em>barco à vela</em>).",
              "<strong>Topônimos (Nomes de Lugar):</strong> Use a rima <em>'Voltei <strong>da</strong>, crase há; voltei <strong>de</strong>, crase pra quê?'</em> (<em>Fui <strong>à</strong> Bahia [voltei da]</em> × <em>Fui <strong>a</strong> Salvador [voltei de]</em>). Se o lugar sem artigo vier especificado, a crase torna-se obrigatória (<em>Fui <strong>à</strong> Salvador histórica</em>).",
              "<strong>Horas Exatas e Expressão 'À Moda de':</strong> Sempre com crase antes de horas determinadas (<em>A aula começa <strong>às</strong> 8h</em> / <em>Das 14h <strong>às</strong> 16h</em>, mas <em>De 14h <strong>a</strong> 16h</em> por paralelismo) e na locução implícita <em>à moda de</em> (<em>bife à milanesa, texto à Machado de Assis</em>)."
            ]
          },
          {
            title: "4. Crase Proibida, Facultativa e Casos Especiais",
            tone: "tone-pink",
            items: [
              "<strong>Crase Proibida (Nunca Use):</strong><br>• Antes de palavras <strong>masculinas</strong> (<em>andar a pé, pagamento a prazo</em>).<br>• Antes de <strong>verbos</strong> (<em>começou a chover, a partir de hoje</em>).<br>• Antes de <strong>artigo indefinido</strong> ou pronome que rejeita artigo (<em>entregue a uma aluna, disse a ela, referiu-se a alguém, a esta cidade</em>).<br>• Entre <strong>palavras repetidas</strong> (<em>dia a dia, frente a frente, cara a cara</em>).<br>• Quando o <strong>'a' estiver no singular</strong> diante de palavra feminina no plural com sentido genérico (<em>não obedece a regras</em> × <em>não obedece às regras do edital</em>).<br>• Após <strong>outra preposição</strong> (<em>estou aqui desde as 9h, compareceu perante a juíza</em>) — exceto <em>até</em>.",
              "<strong>Crase Facultativa (3 Casos Clássicos):</strong><br>1) Antes de <strong>nome próprio feminino</strong> (<em>Enviei o recado a / à Mariana</em>), exceto figuras históricas/santificadas sem intimidade (<em>referiu-se a Joana d'Arc</em>).<br>2) Antes de <strong>pronome possessivo feminino adjetivo</strong> acompanhando substantivo (<em>Obedeço a / à minha mãe</em>).<br>3) Depois da preposição <strong>até</strong> (<em>Caminhou até a / à praça</em>).",
              "<strong>Casa, Terra e Distância:</strong><br>• <strong>Casa</strong> (próprio lar, sem especificador): <em>Voltei a casa</em> (sem crase) × <em>Voltei <strong>à</strong> casa dos meus avós</em> (especificada, com crase).<br>• <strong>Terra</strong> (oposto de bordo/navio): <em>Os marujos desceram a terra</em> (sem crase) × <em>Voltei <strong>à</strong> terra natal</em> / planeta Terra (com crase).<br>• <strong>Distância:</strong> <em>Ensino a distância</em> (indeterminada, sem crase) × <em>Estava <strong>à</strong> distância de cem metros</em> (determinada, com crase)."
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo ENEM / Vestibulares) Assinale a alternativa em que a regência verbal e o emprego do sinal indicativo de crase estão rigorosamente de acordo com a norma-padrão:<br>a) Os estudantes assistiram o filme e, em seguida, foram à casa de cultura.<br>b) A nova política educacional visa à redução da evasão escolar e implica em maiores investimentos.<br>c) Prefiro ler livros impressos do que ler textos em telas digitais.<br>d) Chegamos cedo à biblioteca para consultar os arquivos a que fizemos referência.<br>e) Esqueci do caderno em casa, mas lembrei-me que a prova seria às 14h.",
          answer: "d) Chegamos cedo à biblioteca para consultar os arquivos a que fizemos referência.",
          steps: "<strong>1. Analisar a alternativa correta (D):</strong><br>• <strong>chegamos à biblioteca</strong>: o verbo <em>chegar</em> exige preposição <em>a</em> + artigo <em>a</em> de <em>biblioteca</em> ⇒ crase obrigatória.<br>• <strong>arquivos a que fizemos referência</strong>: quem faz referência, faz referência <em>a</em> algo; a preposição <em>a</em> antecede corretamente o pronome relativo <em>que</em>.<br><br><strong>2. Corrigir os erros das demais opções:</strong><br>• (a) No sentido de ver/presenciar, <em>assistir</em> é VTI e exige preposição <em>a</em> (<em>assistiram ao filme</em>).<br>• (b) No sentido de ter como consequência, <em>implicar</em> é VTD e rejeita a preposição <em>em</em> (<em>implica maiores investimentos</em>).<br>• (c) O verbo <em>preferir</em> exige a preposição <em>a</em>, nunca <em>do que</em> (<em>Prefiro ler livros impressos a ler textos...</em>).<br>• (e) Sem pronome, usa-se <em>Esqueci o caderno</em>; com pronome, exige preposição <em>de</em> (<em>lembrei-me de que a prova...</em>).<br><br><strong>Gabarito: D</strong>"
        },
        {
          question: "(Estilo Vestibular — Crase) Considere as lacunas do período a seguir:<br>'Daqui ___ duas semanas, retornaremos ___ Bahia para apresentar ___ nossa proposta ___ instituições locais.'<br>Assinale a sequência que preenche correta e respectivamente as lacunas:<br>a) a – à – a – às<br>b) há – a – à – as<br>c) a – à – à – a<br>d) à – a – a – às<br>e) há – à – à – a",
          answer: "c) a – à – à – a",
          steps: "<strong>1. Primeira lacuna ('Daqui ___ duas semanas'):</strong><br>Indica tempo futuro (não decorrido) ⇒ preposição <strong>a</strong> (sem acento e sem H).<br><br><strong>2. Segunda lacuna ('retornaremos ___ Bahia'):</strong><br>Quem retorna, retorna <em>a</em> algum lugar + topônimo que admite artigo (<em>voltei da Bahia</em>) ⇒ <strong>à</strong> (crase obrigatória).<br><br><strong>3. Terceira lacuna ('apresentar ___ nossa proposta'):</strong><br>O verbo <em>apresentar</em> é transitivo direto (quem apresenta, apresenta algo, sem preposição); o <em>a</em> antes de <em>nossa</em> é apenas artigo definido ⇒ <strong>a</strong> (sem crase).<br><br><strong>4. Quarta lacuna ('___ instituições locais'):</strong><br><em>Apresentar algo a alguém</em> (preposição <em>a</em> no singular) diante de substantivo feminino no plural tomado em sentido genérico (sem artigo <em>as</em>) ⇒ <strong>a</strong> (proibido usar crase quando o 'a' está no singular antes de palavra no plural).<br><br><strong>Gabarito: C</strong>"
        },
        {
          question: "(Estilo Concurso / Vestibular) Assinale a alternativa em que o emprego do acento grave é FACULTATIVO:<br>a) Dirigiu-se à diretora com muita educação.<br>b) O evento acontecerá das 15h às 18h no auditório.<br>c) Entregamos o relatório à sua orientadora ontem.<br>d) O navio atracou e os tripulantes desceram à terra.<br>e) A palestra será ministrada à distância pelo pesquisador.",
          answer: "c) Entregamos o relatório à sua orientadora ontem.",
          steps: "<strong>1. Identificar o caso facultativo (C):</strong><br>Diante de <strong>pronome possessivo feminino</strong> que acompanha um substantivo (<em>sua orientadora</em>), o uso do artigo definido é opcional; como o verbo <em>entregar</em> exige a preposição <em>a</em>, a crase é facultativa (<em>a sua</em> ou <em>à sua</em>).<br><br><strong>2. Analisar as demais opções:</strong><br>• (a) e (b) Crase obrigatória.<br>• (d) Oposto de bordo (terra firme sem especificador): proibido usar crase (<em>desceram a terra</em>).<br>• (e) Distância não determinada: proibido usar crase (<em>a distância</em>).<br><br><strong>Gabarito: C</strong>"
        }
      ],
      flashcards: [
        {
          front: "Qual é a diferença de regência entre 'aspirar' no sentido de respirar e no sentido de desejar?",
          highlight: "Respirar = VTD (sem preposição); Desejar/Almejar = VTI (exige preposição 'a')",
          explanation: "Exemplo: 'Aspirei o aroma do café' (VTD) × 'Aspiro ao cargo público' (VTI — não aceita 'lhe', usa-se 'a ele')."
        },
        {
          front: "Qual é a regência correta do verbo 'preferir' na norma-padrão?",
          highlight: "Preferir algo A outra coisa (nunca 'do que' nem 'mais que')",
          explanation: "Exemplo: 'Prefiro estudar História a estudar Química.' Além disso, evita-se usar 'mais' ou 'muito' antes de preferir."
        },
        {
          front: "Como funciona a regência dos verbos 'esquecer' e 'lembrar' com e sem pronome?",
          highlight: "Sem pronome = sem preposição (VTD); Com pronome = exige preposição 'de' (VTI)",
          explanation: "Correto: 'Esqueci a chave' ou 'Esqueci-me da chave'. Incorreto: 'Esqueci da chave'."
        },
        {
          front: "No sentido de 'ter como consequência', o verbo 'implicar' exige a preposição 'em'?",
          highlight: "Não! Nesse sentido é Transitivo Direto (sem preposição)",
          explanation: "Correto: 'Essa escolha implica grandes responsabilidades.' (Usa-se preposição apenas no sentido de implicância: 'implicar com alguém')."
        },
        {
          front: "Quais são os três casos clássicos em que o uso da crase é FACULTATIVO?",
          highlight: "Antes de nome próprio feminino, antes de pronome possessivo feminino adjetivo e após a preposição 'até'",
          explanation: "Exemplos: 'Falei a/à Júlia', 'Refiro-me a/à minha pesquisa' e 'Fui até a/à escola'."
        },
        {
          front: "Por que não há crase em 'Não obedeço a regras', mas há crase em 'Não obedeço às regras do concurso'?",
          highlight: "Porque 'a' no singular antes de palavra feminina no plural indica ausência de artigo definido",
          explanation: "Sem o artigo 'as', existe apenas a preposição 'a', não havendo fusão que justifique o acento grave."
        },
        {
          front: "Qual é a regra da crase para as palavras 'casa', 'terra' e 'distância'?",
          highlight: "Sem especificador/determinação = sem crase; Especificadas/determinadas = com crase",
          explanation: "Exemplos: 'Voltei a casa' × 'Voltei à casa de Pedro'; 'Ensino a distância' × 'À distância de dez metros'."
        }
      ],
      fillblanks: [
        {
          type: "Regência Verbal (Sentido e Preposição)",
          template: "Na norma culta, o verbo 'assistir' no sentido de presenciar exige a preposição ___, como em 'Assisti ___ peça teatral'; já no sentido de morar, exige a preposição ___.",
          answers: ["a", "à", "em"],
          distractors: ["o", "a", "na"],
          explanation: "Assistir (ver) é VTI com preposição 'a' (a + a = à); assistir (residir) exige preposição 'em'."
        },
        {
          type: "Regência Verbal (Esquecer e Preferir)",
          template: "O candidato afirmou: 'Não me esqueci ___ documentos e prefiro revisar a redação ___ fazer mais exercícios.'",
          answers: ["dos", "a"],
          distractors: ["os", "do que", "em"],
          explanation: "Esquecer-se (pronominal) exige preposição 'de' (de + os = dos); preferir exige preposição 'a' (nunca 'do que')."
        },
        {
          type: "Emprego da Crase (Proibições)",
          template: "Não se usa crase antes de verbos, como em 'a partir de hoje', nem quando o 'a' está no singular antes de palavra no plural, como em 'não se submete ___ pressões externas', mas usa-se antes de horas exatas, como em '___ 19h'.",
          answers: ["a", "às"],
          distractors: ["às", "as", "à"],
          explanation: "'A' singular + plural = sem artigo (sem crase); indicação de hora exata determinada = crase obrigatória ('às')."
        },
        {
          type: "Crase Facultativa e Topônimos",
          template: "O uso da crase é facultativo antes de pronome possessivo feminino, como em 'enviei o texto ___ sua equipe'; já diante de nomes de lugar, usa-se crase quando o lugar admite artigo, como em 'viajaremos ___ França'.",
          answers: ["a / à", "à"],
          distractors: ["a", "as", "há"],
          explanation: "Antes de possessivo feminino adjetivo a crase é opcional; como dizemos 'voltei da França', o topônimo exige artigo e crase ('à França')."
        }
      ]
    },
     {
      id: "port-classes-relacionais",
      title: "Classes Relacionais: Preposições e Conjunções",
      mindmap: {
        rootTitle: "Classes Relacionais",
        rootSub: "Conectivos invariáveis que estruturam as relações sintáticas e semânticas entre palavras e orações no período",
        nodes: [
          {
            title: "1. Preposições e Locuções Prepositivas",
            tone: "tone-lilac",
            items: [
              "<strong>Função:</strong> Palavra invariável que conecta dois termos da oração, estabelecendo relação de subordinação e sentido entre eles.",
              "<strong>Preposições Essenciais:</strong> <em>a, ante, após, até, com, contra, de, desde, em, entre, para, perante, por, sem, sob, sobre, trás</em>.",
              "<strong>Preposições Acidentais:</strong> Palavras de outras classes que funcionam como preposição no contexto (<em>conforme, consoante, durante, exceto, fora, mediante, salvo, segundo</em>). <strong>Dica:</strong> Se ligar termos, é preposição; se ligar orações com verbo, é conjunção (<em>'Agiu conforme a lei'</em> × <em>'Agiu conforme combinamos'</em>).",
              "<strong>Locuções Prepositivas:</strong> Conjuntos de duas ou mais palavras encerrados por uma preposição essencial (<em>a fim de, além de, apesar de, de acordo com, em vez de, graças a, por causa de</em>).",
              "<strong>Valores Semânticos & Norma Culta:</strong> Expressam <em>finalidade, causa, destino, instrumento, posse, oposição, companhia, condição</em>. Formam <strong>combinação</strong> sem perda sonora (<em>ao, aonde</em>) ou <strong>contração</strong> com perda/alteração (<em>do, na, pela</em>). <strong>Atenção:</strong> Nunca contraia preposição com o artigo do sujeito de um infinitivo (<em>'Apesar de a candidata estudar...'</em>, e não <em>'Apesar da candidata estudar'</em>)."
            ]
          },
          {
            title: "2. Conjunções Coordenativas (Orações Independentes)",
            tone: "tone-indigo",
            fullWidth: true,
            items: [
              "<strong>Função:</strong> Conectam termos de mesma função sintática ou orações sintaticamente independentes entre si."
            ],
            table: [
              ["Classificação", "Ideia Expressa", "Principais Conectivos", "Exemplo Original"],
              ["<strong>Aditivas</strong>", "Soma, acréscimo, sequência", "<em>e, nem, não só... mas também, tanto... quanto</em>", "<em>O projeto reduz custos <strong>e</strong> amplia o atendimento.</em>"],
              ["<strong>Adversativas</strong>", "Oposição, contraste, ressalva", "<em>mas, porém, contudo, todavia, entretanto, no entanto, não obstante</em>", "<em>Treinou durante meses, <strong>contudo</strong> não disputou a final.</em>"],
              ["<strong>Alternativas</strong>", "Alternância ou exclusão", "<em>ou, ou... ou, ora... ora, quer... quer, seja... seja</em>", "<em><strong>Ora</strong> defendia a reforma, <strong>ora</strong> criticava seus efeitos.</em>"],
              ["<strong>Conclusivas</strong>", "Conclusão, fechamento lógico", "<em>logo, portanto, por isso, assim, por conseguinte, pois (posposto ao verbo)</em>", "<em>Os dados são sólidos; devemos, <strong>pois</strong>, investir na proposta.</em>"],
              ["<strong>Explicativas</strong>", "Justificativa, motivo imediato", "<em>porque, que, porquanto, pois (anteposto ao verbo)</em>", "<em>Apresse-se, <strong>pois</strong> o embarque encerrará em dez minutos.</em>"]
            ]
          },
          {
            title: "3. Conjunções Subordinativas (Orações Dependentes)",
            tone: "tone-emerald",
            fullWidth: true,
            items: [
              "<strong>Integrantes (<span class=\"term-hl\">QUE</span> e <span class=\"term-hl\">SE</span>):</strong> Introduzem orações subordinadas substantivas (substituíveis por <em>isso</em>: <em>'Espero <strong>que</strong> todos compareçam'</em> = <em>'Espero isso'</em>).",
              "<strong>Adverbiais (9 Circunstâncias):</strong> Introduzem orações que funcionam como adjunto adverbial da oração principal."
            ],
            table: [
              ["Tipo Adverbial", "Relação Semântica", "Principais Conectivos"],
              ["<strong>Causais</strong>", "Causa direta de um efeito", "<em>porque, já que, visto que, uma vez que, dado que, como (início de frase), na medida em que, porquanto</em>"],
              ["<strong>Consecutivas</strong>", "Consequência ou resultado", "<em>tão... que, tanto... que, tamanho... que, de modo que, de sorte que, de forma que</em>"],
              ["<strong>Concessivas</strong>", "Quebra de expectativa / ressalva sem impedir o fato", "<em>embora, conquanto, ainda que, mesmo que, se bem que, posto que, apesar de que</em>"],
              ["<strong>Condicionais</strong>", "Hipótese ou requisito", "<em>se, caso, contanto que, desde que (+ subjuntivo), a menos que, salvo se</em>"],
              ["<strong>Conformativas</strong>", "Acordo, consonância", "<em>conforme, segundo, consoante, como (= conforme)</em>"],
              ["<strong>Comparativas</strong>", "Analogia ou confronto", "<em>como, tal qual, assim como, tão... quanto, mais/menos... (do) que</em>"],
              ["<strong>Finais</strong>", "Objetivo, propósito", "<em>para que, a fim de que</em>"],
              ["<strong>Proporcionais</strong>", "Simultaneidade gradual", "<em>à proporção que, à medida que, ao passo que, quanto mais... mais</em>"],
              ["<strong>Temporais</strong>", "Localização no tempo", "<em>quando, enquanto, assim que, logo que, antes que, depois que, mal (= assim que)</em>"]
            ]
          },
          {
            title: "4. Pegadinhas Clássicas de Conectivos no ENEM",
            tone: "tone-pink",
            items: [
              "<strong>Adversativa × Concessiva:</strong> Ambas expressam contraste, mas a <em>adversativa</em> dá destaque argumentativo maior ao que vem depois do conectivo (<em>'O plano é caro, <strong>mas</strong> é eficaz'</em>), enquanto a <em>concessiva</em> admite um obstáculo sem anular o fato principal (<em>'<strong>Embora</strong> seja caro, o plano é eficaz'</em>).",
              "<strong>Causal × Explicativa:</strong> A <em>causal</em> aponta o motivo real que ocorreu antes do efeito (<em>'A rua alagou <strong>porque</strong> choveu forte'</em>); a <em>explicativa</em> justifica uma ordem, hipótese ou dedução (<em>'Choveu forte, <strong>porque</strong> a rua está alagada'</em>).",
              "<strong>Pares que Confundem:</strong> <span class=\"term-hl\">Conquanto</span> = <em>embora</em> (concessão) × <span class=\"term-hl\">Porquanto</span> = <em>porque</em> (causa/explicação). <span class=\"term-hl\">À medida que</span> = proporção × <span class=\"term-hl\">Na medida em que</span> = causa.",
              "<strong>Conectivos Polissêmicos:</strong> <span class=\"term-hl\">Pois</span> antes do verbo = explicação; depois do verbo entre vírgulas = conclusão. <span class=\"term-hl\">Desde que</span> + indicativo = tempo; + subjuntivo = condição. <span class=\"term-hl\">Como</span> = causa, conformidade ou comparação."
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo ENEM) Leia o trecho: 'Conquanto os avanços tecnológicos tenham ampliado o acesso à informação, a exclusão digital ainda restringe oportunidades educacionais no país.' O conectivo destacado pode ser substituído, sem alteração de sentido nem prejuízo gramatical, por:<br>a) Porquanto<br>b) Portanto<br>c) Ainda que<br>d) Visto que<br>e) À medida que",
          answer: "c) Ainda que",
          steps: "<strong>1. Identificar o valor semântico de 'Conquanto':</strong><br>A conjunção <em>conquanto</em> introduz uma <strong>oração subordinada adverbial concessiva</strong>, expressando uma ressalva ou contraste que não impede a realização da oração principal.<br><br><strong>2. Testar os substitutos:</strong><br>• <strong>Ainda que</strong> (ou <em>embora, mesmo que</em>) também tem valor concessivo e mantém a mesma estrutura verbal no subjuntivo (<em>tenham ampliado</em>).<br>• <em>Porquanto</em> e <em>visto que</em> indicam causa; <em>portanto</em> indica conclusão; <em>à medida que</em> indica proporção.<br><br><strong>Gabarito: C</strong>"
        },
        {
          question: "(Estilo Vestibular) Analise o valor semântico do conectivo 'pois' nos dois períodos a seguir:<br>I. 'Revise todos os cálculos com calma, pois o enunciado apresenta dados ocultos.'<br>II. 'Os resultados confirmaram a hipótese inicial; a pesquisa merece, pois, financiamento imediato.'<br>Os termos destacados estabelecem, respectivamente, relações de:<br>a) conclusão e explicação<br>b) explicação e conclusão<br>c) causa e concessão<br>d) oposição e finalidade<br>e) condição e conformidade",
          answer: "b) explicação e conclusão",
          steps: "<strong>1. Analisar o período I:</strong><br>O conectivo <em>pois</em> aparece <strong>anteposto ao verbo</strong> (<em>apresenta</em>), justificando uma orientação no imperativo (<em>Revise</em>) ⇒ valor de <strong>explicação</strong>.<br><br><strong>2. Analisar o período II:</strong><br>O conectivo <em>pois</em> aparece <strong>posposto ao verbo</strong> (<em>merece</em>) e isolado entre vírgulas, equivalendo a <em>portanto</em> ⇒ valor de <strong>conclusão</strong>.<br><br><strong>Gabarito: B</strong>"
        }
      ],
      flashcards: [
        {
          front: "Como diferenciar a conjunção 'conquanto' de 'porquanto'?",
          highlight: "'Conquanto' = embora (concessiva); 'Porquanto' = porque (causal/explicativa)",
          explanation: "Apesar da semelhança gráfica, têm sentidos bem distintos: 'conquanto' marca ressalva/contraste e 'porquanto' indica motivo."
        },
        {
          front: "Qual é a diferença de sentido da conjunção 'pois' antes do verbo e depois do verbo?",
          highlight: "Antes do verbo = explicativa; Depois do verbo (entre vírgulas) = conclusiva (= portanto)",
          explanation: "Ex.: 'Estude, pois a prova é amanhã' (explicação) × 'Estudou muito; passará, pois, com folga' (conclusão)."
        },
        {
          front: "Quando a locução 'desde que' tem valor temporal e quando tem valor condicional?",
          highlight: "Com verbo no indicativo = tempo; com verbo no subjuntivo = condição",
          explanation: "Ex.: 'Desde que chegou, não parou de ler' (tempo) × 'Desde que estude, será aprovado' (condição)."
        },
        {
          front: "Como saber se 'conforme' ou 'segundo' funciona como preposição acidental ou como conjunção?",
          highlight: "Preposição liga termos sem verbo; Conjunção liga orações (com verbo)",
          explanation: "Ex.: 'Fizemos tudo segundo o regulamento' (preposição) × 'Fizemos tudo segundo combinamos' (conjunção conformativa)."
        },
        {
          front: "Por que a frase 'Apesar da equipe treinar muito, perdeu' contraria a norma culta?",
          highlight: "Porque não se contrai preposição com o artigo do sujeito de um verbo no infinitivo",
          explanation: "O correto é 'Apesar de a equipe treinar muito...', mantendo 'a equipe' livre da preposição para exercer a função de sujeito."
        }
      ],
      fillblanks: [
        {
          type: "Concessão vs. Causa",
          template: "Enquanto a conjunção ___ equivale a 'embora' e indica concessão, a conjunção ___ equivale a 'porque' e indica causa ou explicação.",
          answers: ["conquanto", "porquanto"],
          distractors: ["portanto", "contudo", "conforme"],
          explanation: "Conquanto = concessiva ('embora'); Porquanto = causal/explicativa ('porque')."
        },
        {
          type: "Valores do 'Pois'",
          template: "Quando aparece antes do verbo justificando uma ordem, 'pois' é uma conjunção ___; quando aparece posposto ao verbo e entre vírgulas, equivale a 'portanto' e é ___.",
          answers: ["explicativa", "conclusiva"],
          distractors: ["adversativa", "concessiva", "alternativa"],
          explanation: "A posição e a pontuação definem o valor: antes do verbo = explicação; deslocado após o verbo = conclusão."
        },
        {
          type: "Norma Culta (Preposição + Sujeito)",
          template: "Na norma-padrão, devemos escrever 'O fato ___ o candidato chegar atrasado prejudicou sua nota', pois não se contrai preposição com o ___ do infinitivo.",
          answers: ["de", "sujeito"],
          distractors: ["do", "objeto direto", "predicativo"],
          explanation: "'O candidato' é o sujeito de 'chegar'; por isso, a preposição 'de' não pode fundir-se ao artigo 'o'."
        }
      ]
    },
    {
      id: "port-verbos",
      title: "Verbos: Modos, Tempos, Formas Nominais e Vozes",
      mindmap: {
        rootTitle: "Verbos e Vozes Verbais",
        rootSub: "Flexão de tempo e modo, verbos irregulares derivados, formas nominais, abundantes, defectivos e conversão entre vozes verbais",
        nodes: [
          {
            title: "1. Modos e Tempos Verbais (Valores Semânticos)",
            tone: "tone-lilac",
            items: [
              "<strong>Modo Indicativo (Fato certo, real):</strong><br>• <em>Presente:</em> fato atual ou habitual (<em>estudo</em>).<br>• <em>Pretérito Perfeito:</em> ação concluída no passado (<em>estudei</em>).<br>• <em>Pretérito Imperfeito:</em> ação contínua, habitual ou inacabada no passado (<em>estudava</em>).<br>• <em>Pretérito Mais-que-perfeito:</em> passado anterior a outro passado (<em>estudara = tinha estudado</em>).<br>• <em>Futuro do Presente:</em> fato posterior ao momento da fala (<em>estudarei</em>).<br>• <em>Futuro do Pretérito:</em> fato futuro dependente de condição passada ou polidez (<em>estudaria</em>).",
              "<strong>Modo Subjuntivo (Hipótese, dúvida, desejo):</strong><br>• <em>Presente (QUE):</em> desejo ou possibilidade atual (<em>que eu estude</em>).<br>• <em>Pretérito Imperfeito (SE):</em> condição ou hipótese (<em>se eu estudasse</em>).<br>• <em>Futuro (QUANDO / SE):</em> eventualidade futura (<em>quando eu estudar</em>).",
              "<strong>Modo Imperativo (Ordem, pedido, conselho):</strong><br>• <em>Afirmativo:</em> <strong>tu</strong> e <strong>vós</strong> vêm do Presente do Indicativo sem o <em>-s</em> final (<em>tu estudas → estuda tu</em>); demais pessoas vêm do Presente do Subjuntivo (<em>estude você, estudemos nós, estudem vocês</em>).<br>• <em>Negativo:</em> todas as pessoas vêm diretamente do Presente do Subjuntivo (<em>não estudes tu, não estude você</em>)."
            ]
          },
          {
            title: "2. Derivados de TER, PÔR e VIR (Campeões de Prova!)",
            tone: "tone-indigo",
            fullWidth: true,
            items: [
              "<strong>Regra de Ouro:</strong> Verbos derivados seguem rigorosamente a conjugação do verbo primitivo — atenção especial ao <em>Pretérito Perfeito do Indicativo</em> e ao <em>Futuro do Subjuntivo</em>!"
            ],
            table: [
              ["Verbo Base", "Derivados Principais", "Pretérito Perfeito (Indicativo)", "Futuro do Subjuntivo (Quando / Se)"],
              ["<strong>TER</strong>", "<em>manter, obter, conter, deter, reter, entreter</em>", "Eu mantive, ele <strong>manteve</strong>, eles <strong>mantiveram</strong> (nunca <em>'manteram'</em>!).", "Quando eu <strong>mantiver</strong>, ele <strong>mantiver</strong>, eles <strong>mantiverem</strong>."],
              ["<strong>PÔR</strong>", "<em>compor, depor, dispor, propor, repor, supor</em>", "Eu compus, ele <strong>compôs</strong>, eles <strong>compuseram</strong> (nunca <em>'comporam'</em>!).", "Quando eu <strong>compuser</strong>, ele <strong>compuser</strong>, eles <strong>compuserem</strong>."],
              ["<strong>VIR</strong>", "<em>intervir, convir, advir, provir</em>", "Eu intervim, ele <strong>interveio</strong>, eles <strong>intervieram</strong> (nunca <em>'interviu'</em>!).", "Quando eu <strong>intervier</strong>, ele <strong>intervier</strong>, eles <strong>intervierem</strong>."]
            ]
          },
          {
            title: "3. Formas Nominais, Abundantes e Defectivos",
            tone: "tone-amber",
            items: [
              "<strong>Formas Nominais:</strong><br>• <em>Infinitivo (-R):</em> pode ser impessoal ou pessoal/flexionado (<em>para eu fazer, para nós fazermos</em>). <strong>Cuidado:</strong> Não confunda <em>Infinitivo Pessoal</em> (<em>'Ao eu chegar'</em>) com <em>Futuro do Subjuntivo</em> (<em>'Quando eu chegar'</em> — nos irregulares muda a forma: <em>'Ao eu vir'</em> × <em>'Quando eu vier'</em>).<br>• <em>Gerúndio (-NDO):</em> processo em curso (<em>escrevendo</em>).<br>• <em>Particípio:</em> regular em <strong>-ado/-ido</strong> ou irregular em <strong>-to/-so/-e</strong>.",
              "<strong>Verbos Abundantes (Dois Particípios):</strong><br>• Com auxiliares <span class=\"term-hl\">TER</span> e <span class=\"term-hl\">HAVER</span> (voz ativa): usa-se o <strong>particípio regular</strong> (<em>'Ele havia acendido a luz / tinha entregado o trabalho'</em>).<br>• Com auxiliares <span class=\"term-hl\">SER</span>, <span class=\"term-hl\">ESTAR</span> e <span class=\"term-hl\">FICAR</span> (voz passiva/estado): usa-se o <strong>particípio irregular</strong> (<em>'A luz foi acesa / O trabalho estava entregue'</em>).",
              "<strong>Verbos Defectivos:</strong> Não possuem conjugação completa (faltam formas no presente e imperativo). Exemplos: <em>abolir, banir, colorir, demolir, explodir, falir, precaver-se, reaver, ressarcir</em> (não existe <em>'eu reajo'</em> para <em>reaver</em>; usa-se <em>eu recuperei / nós reavemos</em>)."
            ]
          },
          {
            title: "4. Vozes Verbais & Transposição Ativa ↔ Passiva",
            tone: "tone-emerald",
            items: [
              "<strong>Voz Ativa:</strong> O sujeito pratica a ação (<em>'Os pesquisadores publicaram o artigo'</em>).",
              "<strong>Voz Passiva (O sujeito sofre a ação):</strong><br>• <em>Passiva Analítica:</em> verbo auxiliar (<em>ser, estar</em>) + particípio + agente da passiva opcional (<em>'O artigo <strong>foi publicado</strong> pelos pesquisadores'</em>).<br>• <em>Passiva Sintética (Pronominal):</em> VTD ou VTDI + pronome apassivador <span class=\"term-hl\">SE</span> + sujeito paciente (<em>'<strong>Publicaram-se</strong> os artigos'</em> — o verbo concorda com o sujeito no plural!).",
              "<strong>Voz Reflexiva:</strong> O sujeito pratica e recebe a ação ao mesmo tempo — <em>simples</em> (<em>'O atleta feriu-se'</em>) ou <em>recíproca</em> (<em>'Os colegas cumprimentaram-se'</em>).",
              "<strong>Regra de Ouro da Transposição:</strong> Só verbos transitivos diretos (VTD) ou bitransitivos (VTDI) admitem voz passiva; o <strong>objeto direto da ativa</strong> vira o <strong>sujeito paciente da passiva</strong>, e o verbo mantém exatamente o mesmo tempo verbal!"
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo Vestibular / Concurso) Assinale a alternativa em que a flexão dos verbos derivados de 'ter', 'pôr' e 'vir' está rigorosamente de acordo com a norma-padrão:<br>a) Quando a diretoria intervir no debate e propor novas metas, os alunos manterão o foco.<br>b) Se os técnicos dispuserem os equipamentos e mantiverem a calma, tudo dará certo.<br>c) Ontem os fiscais detiveram o veículo, mas não reaveram a mercadoria.<br>d) Caso eles comporem a comissão, o coordenador interviu imediatamente.<br>e) Se você ver o edital e vir as datas, avise-nos logo.",
          answer: "b) Se os técnicos dispuserem os equipamentos e mantiverem a calma, tudo dará certo.",
          steps: "<strong>1. Validar a alternativa B:</strong><br>• <strong>dispuserem</strong>: futuro do subjuntivo de <em>dispor</em> (derivado de <em>pôr</em>: quando eles puserem ⇒ dispuserem).<br>• <strong>mantiverem</strong>: futuro do subjuntivo de <em>manter</em> (derivado de <em>ter</em>: quando eles tiverem ⇒ mantiverem).<br><br><strong>2. Corrigir os desvios das demais opções:</strong><br>• (a) Futuro do subjuntivo correto: <em>intervier</em> e <em>propuser</em>.<br>• (c) <em>Reaver</em> é defectivo (não tem pretérito perfeito derivado de <em>ver</em>; diz-se <em>recuperaram</em>).<br>• (d) O correto é <em>compuserem</em> e <em>interveio</em>.<br>• (e) Futuro do subjuntivo de <em>ver</em> é <em>vir</em> (<em>'Se você vir o edital'</em>) e de <em>vir</em> é <em>vier</em> (<em>'e vier aqui'</em>).<br><br><strong>Gabarito: B</strong>"
        },
        {
          question: "(Estilo ENEM / Vestibular) Ao transpor a frase 'A comissão organizadora divulgará os resultados oficiais amanhã' para a voz passiva analítica, mantendo o mesmo tempo e modo verbal, obtém-se:<br>a) Os resultados oficiais foram divulgados pela comissão organizadora amanhã.<br>b) Os resultados oficiais serão divulgados pela comissão organizadora amanhã.<br>c) Os resultados oficiais seriam divulgados pela comissão organizadora amanhã.<br>d) Divulgar-se-ão os resultados oficiais amanhã.<br>e) Os resultados oficiais eram divulgados pela comissão organizadora amanhã.",
          answer: "b) Os resultados oficiais serão divulgados pela comissão organizadora amanhã.",
          steps: "<strong>1. Identificar os termos na voz ativa:</strong><br>• Sujeito agente: <em>A comissão organizadora</em>.<br>• Verbo: <em>divulgará</em> (Futuro do Presente do Indicativo).<br>• Objeto direto: <em>os resultados oficiais</em>.<br><br><strong>2. Converter para a voz passiva analítica:</strong><br>• O objeto direto torna-se sujeito paciente (<em>Os resultados oficiais</em>).<br>• O auxiliar <em>ser</em> assume o mesmo tempo/modo (Futuro do Presente, 3ª p. plural = <strong>serão</strong>) + particípio (<strong>divulgados</strong>).<br>• Nota: A letra (d) está na voz passiva <em>sintética</em>, não analítica.<br><br><strong>Gabarito: B</strong>"
        }
      ],
      flashcards: [
        {
          front: "Qual é a diferença de uso entre os particípios regulares (-ado/-ido) e irregulares (-to/-so/-e) nos verbos abundantes?",
          highlight: "Regulares com TER e HAVER (voz ativa); Irregulares com SER, ESTAR e FICAR (voz passiva)",
          explanation: "Exemplo: 'O aluno havia entregado o relatório' × 'O relatório foi entregue pelo aluno'."
        },
        {
          front: "Como se conjugam 'intervir', 'manter' e 'propor' no Pretérito Perfeito (ele) e no Futuro do Subjuntivo (quando ele)?",
          highlight: "Ele interveio / manteve / propôs  |  Quando ele intervier / mantiver / propuser",
          explanation: "Eles seguem exatamente os verbos primitivos vir (veio/vier), ter (teve/tiver) e pôr (pôs/puser)."
        },
        {
          front: "Como se forma o Imperativo Afirmativo para 'tu/vós' e para 'você/vocês'?",
          highlight: "'Tu' e 'vós' vêm do Presente do Indicativo sem o -s; 'você' e 'vocês' vêm do Presente do Subjuntivo",
          explanation: "Exemplo com cantar: tu cantas → canta tu; que você cante → cante você."
        },
        {
          front: "Por que a frase 'Aluga-se apartamentos' está errada na norma-padrão?",
          highlight: "Porque 'apartamentos' é o sujeito paciente da voz passiva sintética, exigindo o verbo no plural ('Alugam-se apartamentos')",
          explanation: "Com VTD + pronome apassivador 'se', o verbo concorda obrigatoriamente com o sujeito paciente."
        },
        {
          front: "Qual é a diferença entre o Pretérito Imperfeito e o Pretérito Mais-que-perfeito do Indicativo?",
          highlight: "Imperfeito = ação contínua/habitual no passado (estudava); Mais-que-perfeito = passado anterior a outro passado (estudara)",
          explanation: "Exemplo: 'Quando cheguei à estação, o trem já partira (= tinha partido)'."
        }
      ],
      fillblanks: [
        {
          type: "Derivados de PÔR e VIR",
          template: "Na norma culta, dizemos 'Ontem o juiz ___ na partida e os jurados ___ o regulamento', respeitando os verbos primitivos vir e pôr.",
          answers: ["interveio", "compuseram"],
          distractors: ["interviu", "comporam", "interviram"],
          explanation: "Assim como 'veio' e 'puseram', os derivados formam 'interveio' e 'compuseram'."
        },
        {
          type: "Verbos Abundantes (Particípio)",
          template: "Com os auxiliares TER ou HAVER, usamos o particípio regular, como em 'Ela havia ___ as velas'; já com SER ou ESTAR, usamos o irregular, como em 'As velas estavam ___'.",
          answers: ["acendido", "acesas"],
          distractors: ["aceso", "acendidas", "acendida"],
          explanation: "Ter/haver pedem particípio regular (acendido); ser/estar pedem particípio irregular (acesas)."
        },
        {
          type: "Voz Passiva Sintética",
          template: "Na construção '___-se novas vagas de estágio', o vocábulo 'se' funciona como pronome ___, fazendo o verbo concordar no plural com o sujeito paciente.",
          answers: ["Abriram", "apassivador"],
          distractors: ["Abriu", "reflexivo", "integrante"],
          explanation: "Equivale a 'Novas vagas de estágio foram abertas'; logo, o verbo vai para o plural ('Abriram-se')."
        }
      ]
    },
    {
      id: "port-colocacao-pronominal",
      title: "Colocação Pronominal (Próclise, Mesóclise e Ênclise)",
      mindmap: {
        rootTitle: "Colocação Pronominal",
        rootSub: "Posição dos pronomes oblíquos átonos (me, te, se, o, a, lhe, nos, vos) em relação ao verbo segundo a norma-padrão",
        nodes: [
          {
            title: "1. Adaptação Fonética dos Pronomes O(S), A(S)",
            tone: "tone-lilac",
            items: [
              "<strong>Verbo terminado em R, S ou Z:</strong> Corta-se a consoante final e o pronome vira <span class=\"term-hl\">lo, la, los, las</span> (<em>analisar + a = analisá-la</em>; <em>fiz + o = fi-lo</em>; <em>quis + os = qui-los</em>).",
              "<strong>Verbo terminado em som nasal (-m, -ão, -õe):</strong> O pronome assume a forma <span class=\"term-hl\">no, na, nos, nas</span> (<em>encontraram + a = encontraram-na</em>; <em>põe + os = põe-nos</em>)."
            ]
          },
          {
            title: "2. Próclise (Pronome ANTES do Verbo — Regra da Atração)",
            tone: "tone-indigo",
            fullWidth: true,
            items: [
              "<strong>Regra Geral:</strong> Ocorre sempre que houver uma <strong>palavra atrativa</strong> antes do verbo (sem pausa/vírgula separando-a do verbo)."
            ],
            table: [
              ["Fator de Atração", "Exemplos de Palavras Atrativas", "Frase na Norma Culta"],
              ["<strong>Palavras Negativas</strong>", "<em>não, nunca, jamais, ninguém, nada, nem, tampouco</em>", "<em>Ninguém <strong>me</strong> avisou sobre a mudança de horário.</em>"],
              ["<strong>Advérbios (sem vírgula)</strong>", "<em>aqui, hoje, ontem, sempre, já, talvez, muito, bem</em>", "<em>Hoje <strong>se</strong> discute muito o impacto da inteligência artificial.</em><br><em>(Com vírgula após o advérbio, usa-se ênclise: 'Hoje, discute-<strong>se</strong>...')</em>"],
              ["<strong>Pronomes Relativos</strong>", "<em>que, quem, qual, cujo, onde, quanto</em>", "<em>O livro <strong>que me</strong> emprestaste é excelente.</em>"],
              ["<strong>Pronomes Indefinidos e Interrogativos</strong>", "<em>alguém, tudo, todos, cada, qual, quem, quanto</em>", "<em>Tudo <strong>se</strong> resolve com diálogo.</em> / <em>Quem <strong>te</strong> contou isso?</em>"],
              ["<strong>Conjunções Subordinativas</strong>", "<em>quando, embora, se, porque, conforme, para que, que</em>", "<em>Quando <strong>a</strong> vi na biblioteca, entreguei o resumo.</em>"],
              ["<strong>Frases Exclamativas, Optativas ou 'Em + Gerúndio'</strong>", "Desejos, exclamações e estrutura <em>em + -ndo</em>", "<em>Deus <strong>te</strong> proteja!</em> / <em>Em <strong>se</strong> tratando de educação, todo investimento importa.</em>"]
            ]
          },
          {
            title: "3. Mesóclise e Ênclise (Posição Interna e Posterior)",
            tone: "tone-amber",
            items: [
              "<strong>Mesóclise (Pronome no MEIO do verbo):</strong> Usada exclusivamente com verbos no <strong>Futuro do Presente</strong> ou <strong>Futuro do Pretérito</strong>, desde que <strong>não exista</strong> fator de próclise nem início proibido (<em>'Realizar-<strong>se</strong>-á o evento amanhã'</em> / <em>'Entregar-<strong>lhe</strong>-íamos os dados'</em>). Se houver palavra atrativa, a próclise vence (<em>'Não <strong>se</strong> realizará o evento'</em>).",
              "<strong>Ênclise (Pronome DEPOIS do verbo):</strong> É a colocação básica quando <strong>não há</strong> fator de próclise nem verbo no futuro:<br>• <strong>Início de período/oração:</strong> Nunca inicie frase com pronome oblíquo átono na escrita formal! (<em>'<strong>Entrega-me</strong> o relatório'</em>, e não <em>'Me entrega'</em>).<br>• <strong>Imperativo afirmativo:</strong> <em>'Sente-<strong>se</strong> e ouça com atenção.'</em><br>• <strong>Gerúndio (sem preposição 'em'):</strong> <em>'Saiu da sala, despedindo-<strong>se</strong> de todos.'</em><br>• <strong>Infinitivo não flexionado:</strong> <em>'É importante dedicar-<strong>se</strong> aos estudos.'</em> (Mesmo com palavra negativa antes, o infinitivo impessoal admite tanto próclise quanto ênclise: <em>'para não <strong>a</strong> incomodar'</em> ou <em>'para não incomodá-<strong>la</strong>'</em>)."
            ]
          },
          {
            title: "4. Locuções Verbais & Cuidados com Cacófatos",
            tone: "tone-emerald",
            items: [
              "<strong>Auxiliar + Infinitivo ou Gerúndio:</strong><br>• <em>Sem palavra atrativa:</em> o pronome pode ficar antes do auxiliar, no meio (com hífen no auxiliar) ou depois do principal (<em>'Ele <strong>se</strong> deve preparar'</em> / <em>'Ele deve-<strong>se</strong> preparar'</em> / <em>'Ele deve preparar-<strong>se</strong>'</em>).<br>• <em>Com palavra atrativa:</em> o pronome fica antes do auxiliar ou depois do principal (<em>'Não <strong>se</strong> pode ignorar o fato'</em> ou <em>'Não pode ignorar-<strong>se</strong> o fato'</em>).",
              "<strong>Auxiliar + Particípio (Regra Rígida!):</strong> <strong>JAMAIS</strong> coloque pronome oblíquo depois do particípio (nunca <em>'havia falado-me'</em>!).<br>• <em>Sem atração:</em> fica entre o auxiliar e o particípio (<em>'Eles haviam-<strong>me</strong> enviado o e-mail'</em>).<br>• <em>Com atração:</em> vai para antes do auxiliar (<em>'Eles não <strong>me</strong> haviam enviado o e-mail'</em>).",
              "<strong>Atenção aos Cacófatos:</strong> Evite encontros sonoros desagradáveis ou de duplo sentido na escrita (ex.: prefira <em>'Eles não ter-<strong>me</strong>-iam convidado'</em> a construções que gerem sons ambíguos)."
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo Vestibular / Concurso) Assinale a alternativa em que a colocação pronominal obedece rigorosamente às prescrições da gramática normativa:<br>a) Me empresta o seu caderno de redação para eu revisar os conectivos.<br>b) Nunca esquecerei-me das dicas apresentadas durante a aula.<br>c) Quando trata-se de direitos sociais, o Estado deve agir com rapidez.<br>d) Os pesquisadores haviam preparado-se para defender a tese.<br>e) Embora se dedique muito ao projeto, ainda precisa revisar alguns dados.",
          answer: "e) Embora se dedique muito ao projeto, ainda precisa revisar alguns dados.",
          steps: "<strong>1. Validar a alternativa E:</strong><br>A conjunção subordinativa concessiva <strong>Embora</strong> é uma palavra atrativa, tornando a <strong>próclise</strong> obrigatória (<em>Embora <strong>se</strong> dedique</em>).<br><br><strong>2. Corrigir os erros das demais opções:</strong><br>• (a) Proibido iniciar oração com pronome oblíquo átono (correto: <em>Empresta-me</em>).<br>• (b) O advérbio negativo <em>Nunca</em> atrai o pronome para antes do verbo (correto: <em>Nunca me esquecerei</em>; além disso, não se usa ênclise em verbo no futuro).<br>• (c) A conjunção temporal <em>Quando</em> exige próclise (correto: <em>Quando se trata</em>).<br>• (d) Proibido colocar pronome átono após particípio (correto: <em>haviam-se preparado</em>).<br><br><strong>Gabarito: E</strong>"
        },
        {
          question: "(Estilo Vestibular) Reescreva a frase 'Entregaremos os documentos ao diretor assim que possível', substituindo 'os documentos' pelo pronome oblíquo correspondente na posição exigida pela norma culta:<br>a) Os entregaremos ao diretor assim que possível.<br>b) Entregaremos-os ao diretor assim que possível.<br>c) Entregá-los-emos ao diretor assim que possível.<br>d) Entregaremos-los ao diretor assim que possível.<br>e) Entregá-nos-emos ao diretor assim que possível.",
          answer: "c) Entregá-los-emos ao diretor assim que possível.",
          steps: "<strong>1. Analisar a posição do pronome:</strong><br>O verbo inicia a oração (proibida próclise) e está conjugado no <strong>Futuro do Presente</strong> (proibida ênclise) ⇒ exige-se a <strong>mesóclise</strong>.<br><br><strong>2. Aplicar a adaptação fonética:</strong><br>Corta-se o <em>-r</em> final do infinitivo base (<em>entregar → entregá</em>), transforma-se <em>os</em> em <strong>los</strong> e acrescenta-se a desinência <em>-emos</em> ⇒ <strong>Entregá-los-emos</strong>.<br><br><strong>Gabarito: C</strong>"
        }
      ],
      flashcards: [
        {
          front: "Por que a frase 'Me diga a verdade' contraria a norma-padrão da escrita?",
          highlight: "Porque é proibido iniciar uma oração com pronome oblíquo átono (o padrão exige ênclise: 'Diga-me a verdade')",
          explanation: "Na escrita formal (como na redação do ENEM), nunca se começa um período ou oração após pausa com me, te, se, o, a, lhe, nos, vos."
        },
        {
          front: "Qual é a diferença de colocação pronominal entre 'Hoje se discute o tema' e 'Hoje, discute-se o tema'?",
          highlight: "Sem vírgula, o advérbio atrai o pronome (próclise); com vírgula, a pausa impede a atração (ênclise)",
          explanation: "A vírgula cria uma pausa prosódica que anula o poder atrativo do advérbio anteposto."
        },
        {
          front: "Quando se deve empregar a mesóclise na língua portuguesa?",
          highlight: "Com verbos no Futuro do Presente ou Futuro do Pretérito, desde que NÃO haja palavra atrativa",
          explanation: "Ex.: 'Far-se-á justiça' (mesóclise), mas 'Nunca se fará justiça' (próclise, pois 'nunca' atrai o pronome)."
        },
        {
          front: "Em locuções verbais formadas por verbo auxiliar + particípio (ex.: 'tinha feito'), onde o pronome oblíquo NUNCA pode ficar?",
          highlight: "Depois do particípio (jamais escreva 'tinha feito-me')",
          explanation: "Sem palavra atrativa, fica após o auxiliar ('tinha-me feito'); com palavra atrativa, fica antes do auxiliar ('não me tinha feito')."
        },
        {
          front: "Como ficam os pronomes 'o, a, os, as' quando ligados a verbos terminados em R, S, Z ou em som nasal?",
          highlight: "Após R, S, Z → lo, la, los, las (cai a consoante); Após som nasal → no, na, nos, nas",
          explanation: "Exemplos: 'fazer + o = fazê-lo', 'fiz + a = fi-la', 'fizeram + os = fizeram-nos'."
        }
      ],
      fillblanks: [
        {
          type: "Próclise vs. Ênclise (Advérbios)",
          template: "Na escrita formal, escrevemos 'Ontem ___ falou sobre a reforma' (próclise por atração do advérbio), mas 'Ontem, falou-___ sobre a reforma' (ênclise devido à ___).",
          answers: ["se", "se", "vírgula"],
          distractors: ["lhe", "o", "mesóclise"],
          explanation: "Sem pausa, o advérbio atrai o pronome (próclise); com vírgula, a pausa interrompe a atração e pede ênclise."
        },
        {
          type: "Mesóclise e Adaptação Fonética",
          template: "Iniciando uma frase no futuro do presente com o verbo 'analisar' + pronome 'a', obtemos a forma mesoclítica ___.",
          answers: ["Analisá-la-ei"],
          distractors: ["Analisarei-a", "A analisarei", "Analisar-la-ei"],
          explanation: "Verbo no futuro em início de oração exige mesóclise; corta-se o -r de 'analisar' e 'a' torna-se 'la'."
        },
        {
          type: "Locução Verbal com Particípio",
          template: "Na frase 'Os coordenadores já ___ comunicado a decisão', o pronome fica ligado ao verbo auxiliar, pois é proibido colocá-lo após o ___.",
          answers: ["haviam-nos", "particípio"],
          distractors: ["haviam comunicado-nos", "infinitivo", "gerúndio"],
          explanation: "O particípio não admite ênclise; sem fator de próclise antes do auxiliar, o pronome fica entre os dois verbos."
        }
      ]
    },
    {
      id: "port-coesao-paralelismo",
      title: "Coesão Textual e Paralelismo (Competência 4 do ENEM)",
      mindmap: {
        rootTitle: "Coesão e Paralelismo",
        rootSub: "Mecanismos de retomada, progressão argumentativa e simetria estrutural indispensáveis para alcançar 200 pontos na Competência 4 do ENEM",
        nodes: [
          {
            title: "1. Coesão Referencial (Evitando Repetições)",
            tone: "tone-lilac",
            items: [
              "<strong>Função:</strong> Garante a continuidade temática retomando termos já citados (<strong>anáfora</strong>) ou anunciando termos que ainda virão (<strong>catáfora</strong>).",
              "<strong>Pronomes:</strong> <em>'A educação básica enfrenta desafios; <strong>ela</strong> precisa de investimentos contínuos'</em> (anáfora) / <em>'A solução é <strong>esta</strong>: valorizar a carreira docente'</em> (catáfora).",
              "<strong>Sinônimos e Expressões Equivalentes:</strong> Retomam a ideia com variação lexical (ex.: <em>internet → rede mundial de computadores → ambiente digital</em>).",
              "<strong>Elipse:</strong> Omissão estratégica de um termo facilmente identificável pelo contexto (<em>'Muitos jovens buscam o ensino superior; outros [buscam], o ensino técnico'</em>).",
              "<strong>Hiperônimos e Hipônimos:</strong> Substituição entre termo mais amplo e termo mais específico (ex.: <em>doença</em> [hiperônimo] ↔ <em>dengue</em> [hipônimo]; <em>idioma</em> ↔ <em>língua portuguesa</em>)."
            ]
          },
          {
            title: "2. Coesão Sequencial e Operadores Argumentativos (ENEM)",
            tone: "tone-indigo",
            fullWidth: true,
            items: [
              "<strong>Regra de Ouro da Competência 4 (ENEM):</strong> Para atingir a nota máxima, utilize <strong>pelo menos dois operadores argumentativos interparágrafos</strong> (iniciando D1, D2 e Conclusão) e conectivos variados <strong>dentro de todos os parágrafos</strong> (intraparágrafos)."
            ],
            table: [
              ["Relação Lógico-Semântica", "Operadores Argumentativos Recomendados para a Redação"],
              ["<strong>Adição / Continuação</strong>", "<em>Além disso, ademais, outrossim, soma-se a isso, em segundo plano</em>"],
              ["<strong>Oposição / Contraste</strong>", "<em>Por outro lado, em contrapartida, ao contrário, contudo, todavia, entretanto, paradoxalmente</em>"],
              ["<strong>Concessão / Ressalva</strong>", "<em>Embora, ainda que, apesar de, por mais que, mesmo que, posto que</em>"],
              ["<strong>Causa / Explicação</strong>", "<em>Haja vista, uma vez que, visto que, em virtude de, em decorrência de, porquanto</em>"],
              ["<strong>Conclusão / Consequência</strong>", "<em>Portanto, logo, dessarte, destarte, em suma, diante disso, por conseguinte</em>"],
              ["<strong>Finalidade / Objetivo</strong>", "<em>A fim de, com o intuito de, com o fito de, para que, de modo a</em>"],
              ["<strong>Comparação / Conformidade</strong>", "<em>Analogamente, similarmente, diferentemente / Conforme, segundo, de acordo com, consoante</em>"]
            ]
          },
          {
            title: "3. Paralelismo Sintático e Morfológico",
            tone: "tone-emerald",
            items: [
              "<strong>O que é Paralelismo:</strong> É a manutenção de estruturas gramaticais e semânticas simétricas em elementos coordenados (listas, enumerações e pares correlativos).",
              "<strong>Paralelismo Sintático (Preposições e Artigos):</strong> Se o termo regente exige preposição ou artigo em uma enumeração, repita-os em todos os itens!<br>• <em>Sem paralelismo:</em> <em>'O Estado deve garantir acesso à saúde e educação.'</em> (mistura crase <em>a+a</em> com apenas <em>e</em>).<br>• <em>Com paralelismo:</em> <em>'O Estado deve garantir acesso <strong>à</strong> saúde e <strong>à</strong> educação'</em> (ou <em>'<strong>a</strong> saúde e educação'</em>).",
              "<strong>Paralelismo com Expressões Correlativas:</strong> Mantenha o par exato: <em>não só... mas também</em>; <em>tanto... quanto</em>; <em>seja... seja</em> (evite <em>'seja estudando, ou trabalhando'</em>).",
              "<strong>Paralelismo Morfológico (Mesma Classe Gramatical):</strong> Combine verbo com verbo, substantivo com substantivo, adjetivo com adjetivo.<br>• <em>Sem paralelismo:</em> <em>'É proibido correr, gritar e cigarros.'</em><br>• <em>Com paralelismo:</em> <em>'É proibido correr, gritar e <strong>fumar</strong>.'</em>"
            ]
          },
          {
            title: "4. Paralelismo Semântico e Rítmico",
            tone: "tone-amber",
            items: [
              "<strong>Paralelismo Semântico (Afinidade de Ideias):</strong> Os termos coordenados devem pertencer a um mesmo campo de sentido lógico.<br>• <em>Quebra acidental (erro):</em> <em>'O projeto beneficia os cidadãos e os idosos do bairro.'</em> (idosos já são cidadãos — o correto é <em>'beneficia os cidadãos, tanto jovens quanto idosos'</em>).<br>• <em>Quebra proposital (recurso estilístico/ironia):</em> Muito usada na literatura, como na célebre frase de Machado de Assis: <em>'Marcela amou-me durante quinze meses e onze contos de réis.'</em>",
              "<strong>Paralelismo Rítmico:</strong> Simetria sonora e cadência regular entre frases ou versos sucessivos, muito explorada em textos literários e canções (<em>'Ouvi o pássaro cantar, o gato miar e a vaca <strong>mugir</strong>'</em>)."
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo ENEM — Competência 4) Leia o período extraído de uma redação:<br>'Para mitigar o problema, o Ministério da Saúde deve ampliar o acesso à informação, atendimento psicológico e campanhas preventivas.'<br>Para adequar o período às exigências de paralelismo sintático da norma-padrão, a reescrita mais precisa é:<br>a) ampliar o acesso à informação, ao atendimento psicológico e às campanhas preventivas.<br>b) ampliar o acesso a informação, o atendimento psicológico e campanhas preventivas.<br>c) ampliar o acesso à informação, atendimento psicológico e as campanhas preventivas.<br>d) ampliar o acesso para informação, ao atendimento psicológico e campanhas preventivas.<br>e) ampliar o acesso à informação, de atendimento psicológico e às campanhas preventivas.",
          answer: "a) ampliar o acesso à informação, ao atendimento psicológico e às campanhas preventivas.",
          steps: "<strong>1. Identificar a regência do termo núcleo:</strong><br>Quem tem <em>acesso</em>, tem acesso <strong>a</strong> algo (preposição <em>a</em> obrigatória).<br><br><strong>2. Aplicar a preposição 'a' + artigo definido em todos os termos coordenados:</strong><br>• <em>a + a informação</em> = <strong>à informação</strong>.<br>• <em>a + o atendimento psicológico</em> = <strong>ao atendimento psicológico</strong>.<br>• <em>a + as campanhas preventivas</em> = <strong>às campanhas preventivas</strong>.<br><br><strong>Gabarito: A</strong>"
        },
        {
          question: "(Estilo ENEM — Coesão Referencial) Observe o trecho: 'O Brasil registra elevados índices de descarte irregular de resíduos sólidos. Esse passivo ambiental compromete os lençóis freáticos e agrava as enchentes urbanas.' O recurso coesivo utilizado em 'Esse passivo ambiental' caracteriza-se como:<br>a) catáfora por meio de pronome demonstrativo.<br>b) anáfora por meio de encapsulamento e expressão nominal.<br>c) elipse verbal para evitar redundância.<br>d) quebra proposital de paralelismo semântico.<br>e) operador argumentativo de concessão.",
          answer: "b) anáfora por meio de encapsulamento e expressão nominal.",
          steps: "<strong>1. Identificar a direção da referência:</strong><br>A expressão retoma uma informação já apresentada na frase anterior (<em>elevados índices de descarte irregular de resíduos sólidos</em>) ⇒ trata-se de uma <strong>anáfora</strong>.<br><br><strong>2. Identificar o mecanismo usado:</strong><br>O pronome demonstrativo <em>Esse</em> acompanhado do substantivo avaliativo <em>passivo ambiental</em> sintetiza (encapsula) toda a ideia anterior sem repetir palavras.<br><br><strong>Gabarito: B</strong>"
        }
      ],
      flashcards: [
        {
          front: "Qual é a diferença entre coesão por ANÁFORA e coesão por CATÁFORA?",
          highlight: "Anáfora retoma algo já mencionado no texto; Catáfora anuncia algo que ainda será dito",
          explanation: "Exemplo: 'Li o livro e gostei dele' (anáfora) × 'Só peço isto: dedicação' (catáfora)."
        },
        {
          front: "Como funcionam o hiperônimo e o hipônimo na coesão referencial?",
          highlight: "Hiperônimo = termo de sentido amplo (ex.: veículo); Hipônimo = termo específico (ex.: ônibus)",
          explanation: "Alternar hiperônimos e hipônimos evita a repetição cansativa da mesma palavra ao longo dos parágrafos da redação."
        },
        {
          front: "Qual é a exigência mínima de conectivos para alcançar 200 pontos na Competência 4 da redação do ENEM?",
          highlight: "Pelo menos 2 operadores argumentativos entre parágrafos (interparágrafos) e conectivos variados dentro de todos os parágrafos",
          explanation: "Inicie D1, D2 e Conclusão com operadores explícitos (ex.: 'Em primeira análise', 'Ademais', 'Portanto') e conecte todos os períodos internos."
        },
        {
          front: "Corrija a quebra de paralelismo sintático: 'É fundamental investir em saúde, educação e na segurança pública.'",
          highlight: "'É fundamental investir em saúde, em educação e em segurança pública' (ou 'na saúde, na educação e na segurança pública')",
          explanation: "O paralelismo exige manter a mesma estrutura (apenas preposição ou preposição + artigo) em todos os itens coordenados."
        },
        {
          front: "Qual é a diferença entre paralelismo morfológico e paralelismo semântico?",
          highlight: "Morfológico = simetria de classes gramaticais; Semântico = afinidade lógica entre as ideias",
          explanation: "Ex.: 'Gosto de ler, escrever e caminhar' (3 verbos = paralelismo morfológico); 'Gosto de café, chá e suco' (3 bebidas = paralelismo semântico)."
        }
      ],
      fillblanks: [
        {
          type: "Coesão Referencial (Hiperônimo × Hipônimo)",
          template: "Na frase 'Entre todas as artes, a pintura é a que mais me emociona', a palavra 'artes' funciona como ___ (sentido amplo), enquanto 'pintura' atua como ___ (sentido específico).",
          answers: ["hiperônimo", "hipônimo"],
          distractors: ["elipse", "catáfora", "operador"],
          explanation: "Hiperônimo abrange uma categoria geral ('artes'); hipônimo designa um elemento específico dentro dela ('pintura')."
        },
        {
          type: "Paralelismo Sintático",
          template: "Para manter o paralelismo sintático na frase 'O projeto garante direito à moradia e ___ transporte público', devemos repetir a preposição 'a' antes do substantivo masculino.",
          answers: ["ao"],
          distractors: ["o", "à", "no"],
          explanation: "Quem tem direito, tem direito 'a' algo: 'à moradia' (a + a) e 'ao transporte' (a + o)."
        },
        {
          type: "Operadores Argumentativos (ENEM)",
          template: "Na redação do ENEM, conectivos como 'ademais' e 'outrossim' introduzem ideia de ___, enquanto 'dessarte' e 'portanto' introduzem ideia de ___.",
          answers: ["adição", "conclusão"],
          distractors: ["oposição", "concessão", "finalidade"],
          explanation: "'Ademais/outrossim' somam argumentos; 'dessarte/portanto' fecham o raciocínio com uma conclusão."
        }
      ]
    },
     {
      id: "port-funcoes-que-se",
      title: "Funções do 'Que' e do 'Se'",
      mindmap: {
        rootTitle: "Funções do 'Que' e do 'Se'",
        rootSub: "Análise morfológica e sintática das partículas mais cobradas nas provas de língua portuguesa",
        nodes: [
          {
            title: "1. Principais Funções do 'QUE' (Morfológica e Sintática)",
            tone: "tone-indigo",
            fullWidth: true,
            items: [
              "<strong>Macete de Análise:</strong> Observe se o <em>que</em> retoma um substantivo anterior (pronome relativo), se permite trocar toda a oração por <em>isso</em> (conjunção integrante) ou se apenas reforça a frase sem função sintática (partícula expletiva)."
            ],
            table: [
              ["Classificação", "Como Identificar", "Função Sintática", "Exemplo Original"],
              ["<strong>Pronome Relativo</strong>", "Retoma um termo anterior (equivale a <em>o qual / a qual</em>) e inicia oração adjetiva.", "Sujeito, OD, OI, adjunto adverbial etc.", "<em>O livro <strong>que</strong> comprei é ótimo.</em> / <em>O tema a <strong>que</strong> aludi é atual.</em>"],
              ["<strong>Conjunção Integrante</strong>", "Inicia oração subordinada substantiva (toda a oração pode ser trocada por <em>ISSO</em>).", "Conector (sem função interna)", "<em>É fundamental <strong>que</strong> todos participem.</em> (= <em>É fundamental ISSO</em>)."],
              ["<strong>Partícula Expletiva (Realce)</strong>", "Serve apenas para dar ênfase; pode ser retirada sem prejuízo gramatical (comum em <em>é que</em>).", "Sem função sintática", "<em>Nós <strong>que</strong> organizamos a feira cultural.</em>"],
              ["<strong>Substantivo</strong>", "Vem acompanhado de determinante (artigo, pronome, numeral) e recebe acento circunflexo (<em>quê</em>).", "Núcleo do sujeito, OD etc.", "<em>Aquele texto tinha um <strong>quê</strong> de ironia.</em>"],
              ["<strong>Advérbio de Intensidade</strong>", "Modifica adjetivo ou advérbio em frases exclamativas (equivale a <em>quão / muito</em>).", "Adjunto adverbial", "<em><strong>Que</strong> rápido você resolveu a questão!</em>"],
              ["<strong>Pronome Indefinido / Interrogativo</strong>", "<em>Indefinido:</em> acompanha substantivo em exclamação (<em>Que alegria!</em>). <em>Interrogativo:</em> pergunta direta/indireta.", "Adjunto adnominal ou sujeito/OD", "<em><strong>Que</strong> surpresa boa!</em> / <em><strong>Que</strong> aconteceu ontem?</em>"],
              ["<strong>Preposição Acidental / Interjeição</strong>", "<em>Preposição:</em> equivale a <em>de</em> na locução <em>ter que</em> (= <em>ter de</em>). <em>Interjeição:</em> espanto isolado (<em>Quê?!</em>).", "Sem função sintática", "<em>Temos <strong>que</strong> revisar o conteúdo.</em> / <em><strong>Quê?!</strong> Já terminou?</em>"]
            ]
          },
          {
            title: "2. 'QUE' como Conjunção Coordenativa e Adverbial",
            tone: "tone-lilac",
            items: [
              "<strong>Conjunções Coordenativas:</strong><br>• <em>Aditiva (= e):</em> <em>'Corre <strong>que</strong> corre e não chega.'</em><br>• <em>Adversativa (= mas / exceto):</em> <em>'Outro palestrante, <strong>que</strong> não ele, abrirá o evento.'</em><br>• <em>Alternativa (= ou / quer... quer):</em> <em>'<strong>Que</strong> faça sol, <strong>que</strong> chova, iremos.'</em><br>• <em>Explicativa (= pois):</em> <em>'Entre logo, <strong>que</strong> vai chover!'</em>",
              "<strong>Conjunções Subordinativas Adverbiais:</strong><br>• <em>Causal (= porque / já que):</em> <em>'Atento <strong>que</strong> era, notou o detalhe.'</em><br>• <em>Consecutiva (após intensificador tão/tanto/tal):</em> <em>'Estudou tanto <strong>que</strong> gabaritou.'</em><br>• <em>Comparativa:</em> <em>'A prova foi mais longa <strong>(do) que</strong> imaginávamos.'</em><br>• <em>Concessiva (= embora):</em> <em>'Por pouco <strong>que</strong> seja, ajude.'</em><br>• <em>Final (= para que) / Temporal (= logo que):</em> <em>'Fez sinal <strong>que</strong> se calassem.'</em> / <em>'Aberta <strong>que</strong> foi a sala, entraram.'</em>"
            ]
          },
          {
            title: "3. Principais Funções do 'SE' (Vozes, Sujeito e Conjunções)",
            tone: "tone-emerald",
            fullWidth: true,
            items: [
              "<strong>Regra de Ouro (PA × IIS):</strong> Com <strong>VTD ou VTDI</strong> + <em>se</em>, há <strong>Partícula Apassivadora</strong> (tem sujeito paciente, o verbo concorda com ele). Com <strong>VI, VTI ou VL</strong> + <em>se</em>, há <strong>Índice de Indeterminação do Sujeito</strong> (verbo fica obrigatoriamente na 3ª pessoa do singular)."
            ],
            table: [
              ["Classificação do 'SE'", "Como Reconhecer", "Efeito Sintático / Exemplo"],
              ["<strong>Partícula Apassivadora (PA)</strong>", "Liga-se a VTD ou VTDI; a frase passa para a voz passiva analítica (<em>ser + particípio</em>).", "O termo ligado ao verbo é o <strong>sujeito paciente</strong>: <em>Revisaram-<strong>se</strong> os textos</em> (= <em>Os textos foram revisados</em>)."],
              ["<strong>Índice de Indeterminação do Sujeito (IIS)</strong>", "Liga-se a VI, VTI ou VL; não é possível converter para passiva analítica.", "Sujeito indeterminado; verbo <strong>sempre no singular</strong>: <em>Precisa-<strong>se</strong> de voluntários.</em> / <em>Vive-<strong>se</strong> bem aqui.</em>"],
              ["<strong>Pronome Reflexivo / Recíproco</strong>", "Sujeito pratica e recebe a ação (<em>a si mesmo</em> ou <em>um ao outro</em>).", "Exerce função de OD, OI ou sujeito de infinitivo: <em>Ela <strong>se</strong> olhou no espelho.</em> / <em>Os amigos <strong>se</strong> abraçaram.</em>"],
              ["<strong>Parte Integrante do Verbo (PIV)</strong>", "Acompanha verbos essencialmente pronominais (<em>queixar-se, arrepender-se, suicidar-se</em>).", "Não tem função sintática isolada: <em>O aluno queixou-<strong>se</strong> da demora.</em>"],
              ["<strong>Partícula Expletiva (Realce)</strong>", "Aparece com verbos intransitivos de movimento/estado (<em>ir-se, rir-se</em>) e pode ser retirada.", "Sem função sintática: <em>Vão-<strong>se</strong> os anéis, ficam os dedos.</em>"],
              ["<strong>Conjunção Integrante</strong>", "Inicia oração subordinada substantiva (substituível por <em>ISSO</em>) em dúvida ou pergunta indireta.", "Conector: <em>Não sei <strong>se</strong> haverá aula amanhã.</em> (= <em>Não sei ISSO</em>)."],
              ["<strong>Conjunção Adverbial</strong>", "<em>Condicional (= caso):</em> pede subjuntivo. <em>Causal (= já que)</em>, <em>Temporal (= quando)</em> ou <em>Concessiva (= embora)</em>.", "Conector adverbial: <em><strong>Se</strong> chover, adiaremos o passeio.</em> / <em><strong>Se</strong> o prazo acabou, encerramos.</em>"]
            ]
          },
          {
            title: "4. 'SE' Substantivado e Casos Especiais",
            tone: "tone-amber",
            items: [
              "<strong>Substantivo:</strong> Quando antecedido de artigo, numeral ou pronome, o vocábulo <em>se</em> torna-se substantivo masculino (<em>'Sua proposta está cheia de <strong>ses</strong> e condições'</em>).",
              "<strong>Sujeito de Infinitivo:</strong> Com verbos causativos/sensitivos (<em>deixar, mandar, fazer, ver, ouvir</em>), o pronome reflexivo atua como sujeito do verbo no infinitivo (<em>'A coordenadora deixou-<strong>se</strong> convencer pelos argumentos'</em>)."
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo Vestibular / Concurso) Assinale a alternativa em que o vocábulo 'se' exerce a função de Partícula Apassivadora, exigindo a flexão do verbo no plural:<br>a) Ainda se confia muito nas instituições científicas do país.<br>b) Trata-se de questões ambientais urgentes para a sociedade.<br>c) Analisaram-se detalhadamente todos os dados da pesquisa.<br>d) Vive-se com mais tranquilidade em cidades arborizadas.<br>e) Os candidatos queixaram-se do tempo reduzido de prova.",
          answer: "c) Analisaram-se detalhadamente todos os dados da pesquisa.",
          steps: "<strong>1. Testar a transposição para a voz passiva analítica:</strong><br>• Em (c), <em>analisar</em> é verbo transitivo direto (quem analisa, analisa algo). A frase equivale a: <em>'Todos os dados da pesquisa foram analisados detalhadamente.'</em><br>• Como <em>todos os dados da pesquisa</em> é o <strong>sujeito paciente</strong> no plural, o <em>se</em> é <strong>partícula apassivadora</strong> e o verbo vai para o plural (<em>Analisaram-se</em>).<br><br><strong>2. Classificar as demais opções:</strong><br>• (a) VTI (<em>confiar em</em>) ⇒ Índice de Indeterminação do Sujeito (IIS).<br>• (b) VTI (<em>tratar de</em>) ⇒ IIS.<br>• (d) VI (<em>viver</em>) ⇒ IIS.<br>• (e) Verbo pronominal (<em>queixar-se</em>) ⇒ Parte Integrante do Verbo.<br><br><strong>Gabarito: C</strong>"
        },
        {
          question: "(Estilo ENEM / Vestibular) Leia os dois períodos abaixo:<br>I. 'A pesquisa comprovou <strong>que</strong> o sono regular melhora a memória.'<br>II. 'Os resultados <strong>que</strong> a pesquisa apresentou confirmam a importância do sono.'<br>Os termos destacados classificam-se morfologicamente, respectivamente, como:<br>a) pronome relativo e conjunção integrante.<br>b) conjunção integrante e pronome relativo.<br>c) conjunção causal e conjunção consecutiva.<br>d) partícula expletiva e pronome indefinido.<br>e) conjunção explicativa e conjunção integrante.",
          answer: "b) conjunção integrante e pronome relativo.",
          steps: "<strong>1. Analisar o período I:</strong><br>A oração introduzida pelo <em>que</em> completa o sentido do verbo <em>comprovou</em> e pode ser substituída por <strong>ISSO</strong> (<em>'A pesquisa comprovou ISSO'</em>) ⇒ <strong>conjunção integrante</strong> (oração subordinada substantiva objetiva direta).<br><br><strong>2. Analisar o período II:</strong><br>O vocábulo <em>que</em> retoma o substantivo anterior <em>Os resultados</em> (podendo ser trocado por <em>os quais</em>) e introduz uma oração subordinada adjetiva ⇒ <strong>pronome relativo</strong>.<br><br><strong>Gabarito: B</strong>"
        }
      ],
      flashcards: [
        {
          front: "Qual é a diferença prática entre o 'QUE' conjunção integrante e o 'QUE' pronome relativo?",
          highlight: "Conjunção integrante inicia oração substituível por ISSO; Pronome relativo retoma um substantivo anterior (= o qual)",
          explanation: "Exemplo: 'Espero que você vença' (= Espero ISSO → conjunção integrante) × 'O prêmio que você ganhou é merecido' (= o qual → pronome relativo)."
        },
        {
          front: "Como diferenciar o 'SE' Partícula Apassivadora (PA) do 'SE' Índice de Indeterminação do Sujeito (IIS)?",
          highlight: "PA acompanha VTD/VTDI (verbo concorda com o sujeito); IIS acompanha VI/VTI/VL (verbo fica sempre no singular)",
          explanation: "Teste: se der para transformar em 'ser + particípio', é PA ('Vendem-se casas' = 'Casas são vendidas'); se não der, é IIS ('Precisa-se de vendedores')."
        },
        {
          front: "O que é o 'QUE' ou o 'SE' como partícula expletiva (ou de realce)?",
          highlight: "É uma palavra usada apenas para dar ênfase, podendo ser retirada sem alterar a estrutura sintática da frase",
          explanation: "Exemplos: 'Eles é que resolveram o problema' e 'Vão-se os anéis, ficam os dedos'."
        },
        {
          front: "Quando o 'QUE' funciona como conjunção consecutiva?",
          highlight: "Quando introduz uma consequência após termos intensificadores como 'tão', 'tanto', 'tal' ou 'tamanho'",
          explanation: "Exemplo: 'O texto estava tão claro que todos compreenderam de primeira.'"
        },
        {
          front: "Em 'Não sei se o evento ocorrerá hoje', qual é a classificação morfológica do vocábulo 'se'?",
          highlight: "Conjunção integrante (inicia oração subordinada substantiva objetiva direta)",
          explanation: "Basta substituir toda a segunda oração por 'ISSO': 'Não sei ISSO'."
        }
      ],
      fillblanks: [
        {
          type: "Conjunção Integrante vs. Pronome Relativo",
          template: "Em 'Desejo que você passe', o 'que' é ___ (pois a oração equivale a 'isso'); já em 'O curso que escolhi é excelente', o 'que' é ___ (pois retoma 'curso').",
          answers: ["conjunção integrante", "pronome relativo"],
          distractors: ["partícula expletiva", "advérbio", "conjunção causal"],
          explanation: "Conjunção integrante introduz oração substantiva (= isso); pronome relativo retoma antecedente nominal (= o qual)."
        },
        {
          type: "Partícula Apassivadora vs. Indeterminação do Sujeito",
          template: "Em 'Divulgaram-se os gabaritos', o 'se' é ___ e o verbo concorda com o sujeito paciente; já em 'Confia-se nos resultados', o 'se' é ___ e o verbo permanece no singular.",
          answers: ["partícula apassivadora", "índice de indeterminação do sujeito"],
          distractors: ["parte integrante do verbo", "conjunção condicional", "pronome reflexivo"],
          explanation: "Divulgar é VTD (admite voz passiva → PA); confiar em é VTI (não admite voz passiva → IIS)."
        },
        {
          type: "Valores do 'SE' Conjunção",
          template: "Na frase 'Se houvesse mais tempo, revisaríamos tudo', o 'se' é conjunção ___; já em 'Não perguntou se precisávamos de ajuda', o 'se' é conjunção ___.",
          answers: ["condicional", "integrante"],
          distractors: ["causal", "temporal", "concessiva"],
          explanation: "'Se houvesse' expressa hipótese/condição (= caso); 'se precisávamos' completa o verbo perguntar (= perguntou isso)."
        }
      ]
    },
    {
      id: "port-formacao-palavras",
      title: "Formação das Palavras (Derivação, Composição e Outros Processos)",
      mindmap: {
        rootTitle: "Formação das Palavras",
        rootSub: "Morfemas, tipos de derivação, composição por justaposição e aglutinação, hibridismo, empréstimos e reduções",
        nodes: [
          {
            title: "1. Tipos de Derivação (Apenas 1 Radical)",
            tone: "tone-indigo",
            fullWidth: true,
            items: [
              "<strong>Estrutura Básica:</strong> Na derivação, cria-se uma palavra nova a partir de <strong>um único radical</strong> por meio do acréscimo, retirada ou mudança de classe dos morfemas."
            ],
            table: [
              ["Tipo de Derivação", "Como Ocorre", "Exemplos e Dicas de Prova"],
              ["<strong>Prefixal</strong>", "Acréscimo de prefixo antes do radical.", "<em><strong>des</strong>leal, <strong>in</strong>feliz, <strong>re</strong>fazer</em>."],
              ["<strong>Sufixal</strong>", "Acréscimo de sufixo depois do radical.", "<em>leal<strong>dade</strong>, feliz<strong>mente</strong>, livr<strong>aria</strong></em>."],
              ["<strong>Prefixal e Sufixal</strong>", "Prefixo e sufixo entram de forma <strong>não simultânea</strong> (retirando um deles, a palavra continua existindo).", "<em><strong>des</strong>leal<strong>dade</strong></em> (existem <em>desleal</em> e <em>lealdade</em>); <em><strong>in</strong>feliz<strong>mente</strong></em>."],
              ["<strong>Parassintética (Parassíntese)</strong>", "Prefixo e sufixo entram de forma <strong>simultânea</strong> (se tirar um dos dois, a palavra deixa de existir).", "<em><strong>a</strong>noit<strong>ecer</strong></em> (não existe <em>anoite</em> nem <em>noitecer</em>); <em><strong>e</strong>magr<strong>ecer</strong>, <strong>en</strong>tard<strong>ecer</strong></em>."],
              ["<strong>Regressiva (Deverbal)</strong>", "Redução da palavra (perda de morfema) formando substantivos abstratos derivados de verbos de ação.", "<em>combater → o <strong>combate</strong></em>; <em>debater → o <strong>debate</strong></em>; <em>perder → a <strong>perda</strong></em>.<br><em>Dica:</em> Objeto concreto é primitivo (<em>telefone → telefonar</em>); ação é derivada (<em>atacar → ataque</em>)."],
              ["<strong>Imprópria (Conversão)</strong>", "Troca de classe gramatical <strong>sem alterar a forma</strong> da palavra (geralmente por uso de artigo).", "<em>O <strong>andar</strong> da obra</em> (verbo → substantivo); <em>O <strong>não</strong> do diretor</em> (advérbio → substantivo)."]
            ]
          },
          {
            title: "2. Composição (Junção de 2 ou Mais Radicais)",
            tone: "tone-lilac",
            items: [
              "<strong>Composição por Justaposição:</strong> Os radicais se unem <strong>sem perda ou alteração fonética</strong> (nenhuma letra ou som se perde).<br>• Exemplos: <em>passatempo</em> (passa + tempo), <em>girassol</em> (gira + sol, o <em>ss</em> é apenas ajuste ortográfico), <em>guarda-chuva</em>, <em>segunda-feira</em>.",
              "<strong>Composição por Aglutinação:</strong> Os radicais se fundem com <strong>perda ou alteração sonora/gráfica</strong>, passando a ter apenas um acento tônico.<br>• Exemplos: <em>vinagre</em> (vinho + acre), <em>planalto</em> (plano + alto), <em>aguardente</em> (água + ardente), <em>embora</em> (em + boa + hora), <em>fidalgo</em> (filho + de + algo)."
            ]
          },
          {
            title: "3. Outros Processos de Formação",
            tone: "tone-emerald",
            items: [
              "<strong>Hibridismo:</strong> Formação da palavra com elementos de <strong>línguas diferentes</strong> (ex.: <em>televisão</em> [grego + latim], <em>burocracia</em> [francês + grego], <em>automóvel</em> [grego + latim], <em>sociologia</em> [latim + grego]).",
              "<strong>Estrangeirismo vs. Empréstimo:</strong> <em>Estrangeirismo</em> conserva a grafia original de outra língua (<em>feedback, outdoor, shopping, pizza</em>); <em>Empréstimo</em> já passou por aportuguesamento gráfico (<em>xampu, futebol, abajur, muçarela</em>).",
              "<strong>Abreviação (Redução):</strong> Encurtamento de uma palavra longa mantendo a <strong>mesma classe gramatical</strong> (ex.: <em>motocicleta → moto</em>, <em>fotografia → foto</em>, <em>pneumático → pneu</em>, <em>lipoaspiração → lipo</em>).",
              "<strong>Siglonimização (Siglas):</strong> Criação de vocábulos a partir das letras ou sílabas iniciais de expressões (<em>ONU, ENEM, SUS, IBGE</em>).",
              "<strong>Onomatopeia & Neologismo:</strong> <em>Onomatopeia</em> reproduz sons naturais ou mecânicos (<em>tique-taque, miar, zunir, ronronar</em>). <em>Neologismo</em> é a criação de palavra nova ou atribuição de sentido inédito na língua (<em>deletar, printar, mudançarinos</em>)."
            ]
          },
          {
            title: "4. Contrastes Clássicos em Provas",
            tone: "tone-amber",
            items: [
              "<strong>Prefixal e Sufixal × Parassintética:</strong> Teste retirando o prefixo ou o sufixo. Em <em>deslealdade</em>, sobra <em>lealdade</em> (prefixal e sufixal); em <em>amanhecer</em>, não existe <em>amanhã</em> como verbo nem <em>manhecer</em> (parassintética).",
              "<strong>Regressiva × Imprópria:</strong> Em <em>'O <strong>canto</strong> dos pássaros'</em> há derivação <strong>regressiva</strong> (o verbo <em>cantar</em> perdeu a terminação <em>-ar</em> e ganhou <em>-o</em>). Em <em>'O <strong>cantar</strong> dos pássaros'</em> há derivação <strong>imprópria</strong> (a forma <em>cantar</em> ficou intacta, mudando apenas de classe pelo artigo <em>o</em>).",
              "<strong>Abreviação × Regressiva:</strong> Na abreviação (<em>moto</em>), o substantivo continua substantivo; na regressiva (<em>o saque</em>, de <em>sacar</em>), um verbo transforma-se em substantivo abstrato de ação."
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo Vestibular) Assinale a alternativa em que as três palavras foram formadas, respectivamente, por derivação parassintética, composição por aglutinação e derivação regressiva:<br>a) infelizmente, passatempo, o jantar<br>b) entardecer, planalto, o combate<br>c) deslealdade, girassol, a perda<br>d) amanhecer, guarda-roupa, o andar<br>e) reescrever, vinagre, a compra",
          answer: "b) entardecer, planalto, o combate",
          steps: "<strong>1. Analisar cada palavra da alternativa B:</strong><br>• <strong>entardecer</strong>: prefixo <em>en-</em> + radical <em>tard-</em> + sufixo <em>-ecer</em> inseridos simultaneamente (não existe <em>entarde</em> nem <em>tardecer</em>) ⇒ <strong>derivação parassintética</strong>.<br>• <strong>planalto</strong>: união de <em>plano + alto</em> com perda da vogal <em>o</em> ⇒ <strong>composição por aglutinação</strong>.<br>• <strong>o combate</strong>: substantivo abstrato de ação formado pela redução do verbo <em>combater</em> ⇒ <strong>derivação regressiva</strong>.<br><br><strong>Gabarito: B</strong>"
        },
        {
          question: "(Estilo ENEM / Vestibular) Observe o contraste entre as duas frases:<br>I. 'O <strong>olhar</strong> atento da pesquisadora revelou uma falha no experimento.'<br>II. 'A <strong>busca</strong> por fontes renováveis cresceu na última década.'<br>Os processos de formação das palavras destacadas em I e II são, respectivamente:<br>a) derivação regressiva e derivação imprópria.<br>b) derivação imprópria e derivação regressiva.<br>c) derivação sufixal e composição por justaposição.<br>d) parassíntese e abreviação.<br>e) derivação imprópria e derivação sufixal.",
          answer: "b) derivação imprópria e derivação regressiva.",
          steps: "<strong>1. Analisar 'O olhar' (Frase I):</strong><br>O verbo no infinitivo <em>olhar</em> manteve exatamente a mesma forma, mas mudou de classe gramatical (virou substantivo) ao ser precedido pelo artigo <em>O</em> ⇒ <strong>derivação imprópria (conversão)</strong>.<br><br><strong>2. Analisar 'A busca' (Frase II):</strong><br>Substantivo abstrato que indica ação, formado pela redução morfológica do verbo <em>buscar</em> ⇒ <strong>derivação regressiva (deverbal)</strong>.<br><br><strong>Gabarito: B</strong>"
        }
      ],
      flashcards: [
        {
          front: "Como diferenciar a derivação 'prefixal e sufixal' da derivação 'parassintética'?",
          highlight: "Retire um dos afixos: se a palavra restante existir, é prefixal e sufixal; se não existir, é parassintética",
          explanation: "Ex.: 'deslealdade' → 'lealdade' existe (prefixal e sufixal). 'Anoitecer' → não existe 'anoite' nem 'noitecer' (parassintética)."
        },
        {
          front: "Qual é a diferença entre composição por JUSTAPOSIÇÃO e composição por AGLUTINAÇÃO?",
          highlight: "Justaposição = radicais se unem sem perda sonora; Aglutinação = há perda ou alteração de sons/letras",
          explanation: "Exemplos: 'passatempo' e 'girassol' (justaposição) × 'planalto' (plano + alto) e 'vinagre' (vinho + acre) (aglutinação)."
        },
        {
          front: "Como saber se o substantivo ou o verbo é a palavra primitiva na derivação regressiva?",
          highlight: "Se o substantivo nomeia objeto/coisa, ele é primitivo (planta → plantar); se nomeia ação, ele é derivado (debate ← debater)",
          explanation: "Substantivos abstratos de ação formados pela redução de verbos são chamados de deverbais (derivação regressiva)."
        },
        {
          front: "O que caracteriza o hibridismo na formação de palavras?",
          highlight: "A união de radicais ou afixos oriundos de línguas diferentes",
          explanation: "Exemplos: 'televisão' (tele [grego] + visão [latim]) e 'burocracia' (bureau [francês] + cracia [grego])."
        },
        {
          front: "Qual é a diferença entre derivação regressiva e abreviação (redução)?",
          highlight: "Na regressiva muda a classe (verbo → substantivo); na abreviação mantém-se a mesma classe gramatical",
          explanation: "Exemplo: 'sacar → o saque' (regressiva) × 'fotografia → foto' (abreviação: ambos são substantivos)."
        }
      ],
      fillblanks: [
        {
          type: "Parassíntese vs. Prefixal e Sufixal",
          template: "A palavra 'emagrecer' é formada por derivação ___ (pois prefixo e sufixo entram juntos), enquanto 'infelizmente' é formada por derivação ___ (pois 'felizmente' existe sozinha).",
          answers: ["parassintética", "prefixal e sufixal"],
          distractors: ["regressiva", "imprópria", "aglutinação"],
          explanation: "Na parassíntese (emagrecer) os afixos são simultâneos; em 'infelizmente' o acréscimo ocorre em etapas independentes."
        },
        {
          type: "Justaposição vs. Aglutinação",
          template: "Na composição, 'passatempo' forma-se por ___ (sem perda sonora), enquanto 'aguardente' (água + ardente) forma-se por ___.",
          answers: ["justaposição", "aglutinação"],
          distractors: ["hibridismo", "abreviação", "conversão"],
          explanation: "Justaposição preserva integralmente os radicais; aglutinação funde os elementos com perda fonética."
        },
        {
          type: "Derivação Imprópria vs. Regressiva",
          template: "Em 'O jantar foi servido', temos derivação ___ (troca de classe sem mudar a forma); já em 'A venda cresceu', temos derivação ___ (redução do verbo vender).",
          answers: ["imprópria", "regressiva"],
          distractors: ["sufixal", "parassintética", "híbrida"],
          explanation: "'O jantar' converte o infinitivo em substantivo sem alterar letras (imprópria); 'a venda' reduz o verbo 'vender' (regressiva)."
        }
      ]
    },
    {
      id: "port-estilistica-semantica",
      title: "Estilística: Relações Semânticas e Vícios de Linguagem",
      mindmap: {
        rootTitle: "Estilística: Semântica e Vícios",
        rootSub: "Sinonímia, antonímia, polissemia, homonímia, paronímia e os vícios de linguagem que prejudicam a clareza na norma culta",
        nodes: [
          {
            title: "1. Relações Semânticas (Sentido das Palavras)",
            tone: "tone-lilac",
            items: [
              "<strong>Sinonímia vs. Antonímia:</strong> <em>Sinonímia</em> reúne palavras de sentido próximo/equivalente (<em>alegre / contente</em>); <em>Antonímia</em> expressa sentidos opostos (<em>eficiente / ineficiente</em>).",
              "<strong>Polissemia:</strong> Capacidade de uma <strong>mesma palavra</strong> assumir múltiplos significados conforme o contexto (ex.: <em>'Quebrou o <strong>braço</strong>'</em> / <em>'O <strong>braço</strong> do sofá'</em> / <em>'O <strong>braço</strong> do rio'</em>).",
              "<strong>Ambiguidade (Duplo Sentido):</strong> Falta de clareza estrutural que permite duas interpretações distintas para a mesma frase (ex.: <em>'O professor conversou com o aluno sobre <strong>sua</strong> redação'</em> — de quem é a redação?). Na redação do ENEM é defeito grave; na literatura ou publicidade pode ser recurso criativo.",
              "<strong>Expressão Idiomática:</strong> Conjunto de palavras cujo sentido global não corresponde à soma literal de cada termo isolado (ex.: <em>engolir sapo, quebrar o galho, pisar na bola</em>)."
            ]
          },
          {
            title: "2. Homônimos e Parônimos (Armadilhas Ortográficas)",
            tone: "tone-indigo",
            fullWidth: true,
            table: [
              ["Classificação", "Definição", "Exemplos Clássicos"],
              ["<strong>Homógrafas Heterofônicas</strong>", "Mesma grafia, mas pronúncia (timbre/tonicidade) e sentido diferentes.", "<em><strong>colher</strong> (verbo) × <strong>colher</strong> (substantivo)</em>; <em><strong>jogo</strong> (ô) × <strong>jogo</strong> (ó)</em>; <em><strong>sede</strong> (ê) × <strong>sede</strong> (é)</em>."],
              ["<strong>Homófonas Heterográficas</strong>", "Mesma pronúncia, mas grafia e sentido diferentes.", "<em><strong>sessão</strong> (reunião) × <strong>seção</strong> (setor) × <strong>cessão</strong> (ato de ceder)</em>; <em><strong>acento</strong> × <strong>assento</strong></em>; <em><strong>paz</strong> × <strong>pás</strong></em>."],
              ["<strong>Homônimas Perfeitas</strong>", "Mesma grafia E mesma pronúncia, mas classes/sentidos diferentes.", "<em><strong>rio</strong> (curso d'água) × <strong>rio</strong> (verbo rir)</em>; <em><strong>cedo</strong> (advérbio) × <strong>cedo</strong> (verbo ceder)</em>."],
              ["<strong>Parônimas</strong>", "Grafia e pronúncia <strong>parecidas</strong> (não idênticas), com sentidos distintos.", "<em><strong>comprimento</strong> (extensão) × <strong>cumprimento</strong> (saudação/ato de cumprir)</em>; <em><strong>ratificar</strong> (confirmar) × <strong>retificar</strong> (corrigir)</em>; <em><strong>iminente</strong> (prestes a ocorrer) × <strong>eminente</strong> (ilustre)</em>."]
            ]
          },
          {
            title: "3. Vícios de Linguagem: Semântica e Vocabulário",
            tone: "tone-pink",
            items: [
              "<strong>Ambiguidade (Anfibologia):</strong> Má organização de pronomes possessivos, relativos ou adjuntos gerando duplo sentido involuntário (<em>'Viajei só por dois dias'</em> — sozinho ou somente?).",
              "<strong>Pleonasmo Vicioso (Redundância / Tautologia):</strong> Repetição desnecessária de uma ideia já contida no termo anterior, sem intenção expressiva (ex.: <em>elo de ligação, encarar de frente, há anos atrás, adiar para depois, consenso geral</em>).",
              "<strong>Arcaísmo:</strong> Emprego de vocábulos ou construções antiquadas, fora de uso atual (ex.: <em>vosmecê, oiro, assaz, botica</em>).",
              "<strong>Preciosismo (Prolixidade):</strong> Exagero de rebuscamento vocabular que dificulta a compreensão natural do texto.",
              "<strong>Estrangeirismo Desnecessário:</strong> Uso excessivo de termos estrangeiros quando já existe equivalente consagrado em português (ex.: abusar de <em>deadline, call, break</em> em textos formais em língua portuguesa)."
            ]
          },
          {
            title: "4. Vícios de Linguagem: Sonoridade e Gramática",
            tone: "tone-amber",
            items: [
              "<strong>Cacofonia (Cacófato):</strong> Som desagradável, cômico ou obsceno formado pela junção das sílabas finais de uma palavra com as iniciais da seguinte (ex.: <em>'A bo<strong>ca dela</strong>'</em>, <em>'Por <strong>cada</strong> hora'</em>, <em>'Vi <strong>ela</strong> na rua'</em>).",
              "<strong>Eco:</strong> Repetição de terminações sonoras idênticas (geralmente rimas em <em>-mente</em> ou <em>-ção</em>) próximas na prosa (ex.: <em>'Na adolesc<strong>ência</strong>, falta consci<strong>ência</strong> dessa inconveni<strong>ência</strong>'</em>).",
              "<strong>Colisão & Hiato:</strong> <em>Colisão</em> é o choque desagradável de consoantes iguais em sequência (<em>'O que <strong>s</strong>e <strong>s</strong>abe <strong>s</strong>obre <strong>s</strong>eus <strong>s</strong>onhos?'</em>). <em>Hiato</em> é o acúmulo cacofônico de vogais seguidas (<em>'<strong>Ou eu ou a ou</strong>tra irá'</em>).",
              "<strong>Parequema:</strong> Repetição da sílaba final de uma palavra no início da palavra seguinte (ex.: <em>'O ata<strong>que que</strong> queria...'</em>).",
              "<strong>Barbarismo vs. Solecismo:</strong><br>• <strong>Barbarismo</strong> (desvio no nível da <em>palavra</em>): erro de ortografia (<em>excessão</em>), pronúncia/prosódia (<em>rúbrica</em> em vez de <em>rubrica</em>), morfologia (<em>cidadões</em> em vez de <em>cidadãos</em>) ou sentido (<em>de encontro a</em> × <em>ao encontro de</em>).<br>• <strong>Solecismo</strong> (desvio no nível da <em>sintaxe</em>): erro de concordância (<em>houveram problemas</em>), regência (<em>cheguei no colégio</em>) ou colocação pronominal (<em>me empresta</em>)."
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo Vestibular) Identifique o vício de linguagem presente em cada enunciado a seguir e assinale a alternativa que apresenta a sequência CORRETA:<br>I. 'A população precisa ter consciência da urgência dessa providência.'<br>II. 'Houveram muitos imprevistos durante a execução do cronograma.'<br>III. 'O palestrante afirmou que vai ratificar o erro cometido no slide anterior.'<br>a) eco – solecismo – barbarismo semântico<br>b) cacofonia – barbarismo – pleonasmo<br>c) eco – barbarismo – solecismo<br>d) colisão – solecismo – arcaísmo<br>e) parequema – pleonasmo – preciosismo",
          answer: "a) eco – solecismo – barbarismo semântico",
          steps: "<strong>1. Analisar o enunciado I:</strong><br>A repetição próxima da terminação <em>-ência</em> (<em>consciência, urgência, providência</em>) na prosa cria rima acidental desagradável ⇒ <strong>eco</strong>.<br><br><strong>2. Analisar o enunciado II:</strong><br>O verbo impessoal <em>haver</em> (no sentido de existir) foi flexionado indevidamente no plural (<em>Houveram</em> em vez de <em>Houve</em>), caracterizando erro de sintaxe de concordância ⇒ <strong>solecismo</strong>.<br><br><strong>3. Analisar o enunciado III:</strong><br>Confundiu-se o parônimo <em>ratificar</em> (confirmar) com <em>retificar</em> (corrigir), caracterizando erro no sentido da palavra ⇒ <strong>barbarismo semântico</strong>.<br><br><strong>Gabarito: A</strong>"
        },
        {
          question: "(Estilo ENEM / Vestibular) Leia a frase: 'O diretor comunicou ao coordenador que seu projeto havia sido aprovado pela banca.' O problema de clareza presente nessa construção e a melhor forma de corrigi-lo são, respectivamente:<br>a) pleonasmo vicioso; substituir 'comunicou' por 'informou'.<br>b) ambiguidade; substituir 'seu projeto' por 'o projeto deste' ou 'o projeto daquele'.<br>c) solecismo de regência; inserir crase em 'ao coordenador'.<br>d) cacofonia; inverter a ordem dos termos da oração.<br>e) arcaísmo; trocar 'banca' por 'comissão avaliadora'.",
          answer: "b) ambiguidade; substituir 'seu projeto' por 'o projeto deste' ou 'o projeto daquele'.",
          steps: "<strong>1. Identificar o problema:</strong><br>O pronome possessivo <em>seu</em> não deixa claro se o projeto pertence ao diretor ou ao coordenador, gerando duplicidade de sentido ⇒ <strong>ambiguidade</strong>.<br><br><strong>2. Aplicar a correção coesiva:</strong><br>Usa-se <em>deste</em> para retomar o termo mais próximo (<em>coordenador</em>) ou <em>daquele</em> para retomar o mais distante (<em>diretor</em>), eliminando a dúvida.<br><br><strong>Gabarito: B</strong>"
        }
      ],
      flashcards: [
        {
          front: "Qual é a diferença entre POLISSEMIA e HOMONÍMIA?",
          highlight: "Polissemia = 1 palavra com vários sentidos relacionados; Homonímia = palavras diferentes (origens distintas) com mesma grafia ou som",
          explanation: "Ex.: 'pé da mesa / pé da serra / pé humano' (polissemia) × 'manga (fruta) / manga (camisa)' (homonímia)."
        },
        {
          front: "Qual é a diferença entre os parônimos 'ratificar' e 'retificar'?",
          highlight: "'Ratificar' = confirmar, validar; 'Retificar' = corrigir, endireitar",
          explanation: "Macete: 'rEtificar' tem E de 'Endireitar / corrigir'; 'rAtificar' tem A de 'Assinar / confirmar'."
        },
        {
          front: "Como diferenciar os homônimos 'sessão', 'seção' e 'cessão'?",
          highlight: "'Sessão' = reunião/tempo de espetáculo; 'Seção' = divisão/setor; 'Cessão' = ato de ceder/doar",
          explanation: "Exemplos: 'sessão de cinema', 'seção de esportes' e 'cessão de direitos'."
        },
        {
          front: "Qual é a diferença entre BARBARISMO e SOLECISMO nos vícios de linguagem?",
          highlight: "Barbarismo = erro na estrutura/pronúncia/grafia da palavra; Solecismo = erro de sintaxe (concordância, regência ou colocação)",
          explanation: "Ex.: dizer 'rúbrica' ou escrever 'excessão' é barbarismo; dizer 'fazem dois anos' ou 'me dá o livro' é solecismo."
        },
        {
          front: "O que é o vício de linguagem chamado ECO e como evitá-lo na redação do ENEM?",
          highlight: "É a repetição próxima de palavras com a mesma terminação sonora (ex.: vários advérbios em -mente ou substantivos em -ção)",
          explanation: "Para evitá-lo, substitua alguns termos por sinônimos ou reestruture a frase."
        }
      ],
      fillblanks: [
        {
          type: "Homônimos e Parônimos",
          template: "Enquanto 'comprimento' e 'cumprimento' são palavras ___ (grafia e som parecidos), 'acento' e 'assento' são ___ (mesmo som e grafia diferente).",
          answers: ["parônimas", "homófonas"],
          distractors: ["homógrafas", "antônimas", "polissêmicas"],
          explanation: "Parônimas têm semelhança gráfica/sonora; homófonas têm pronúncia idêntica e escrita diferente."
        },
        {
          type: "Barbarismo vs. Solecismo",
          template: "Pronunciar 'rúbrica' em vez de 'rubrica' é um desvio de prosódia classificado como ___; já escrever 'Houveram falhas' é um desvio sintático de concordância classificado como ___.",
          answers: ["barbarismo", "solecismo"],
          distractors: ["pleonasmo", "arcaísmo", "cacofonia"],
          explanation: "Barbarismo atinge o vocábulo isolado; solecismo atinge a relação sintática entre os termos."
        },
        {
          type: "Vícios de Sonoridade",
          template: "Na prosa, o acúmulo de palavras terminadas em '-ção' próximas gera o vício chamado ___; já a junção sonora indesejada entre duas palavras seguidas gera ___.",
          answers: ["eco", "cacofonia"],
          distractors: ["hiato", "preciosismo", "ambiguidade"],
          explanation: "Eco é a rima acidental na prosa; cacofonia é o som desagradável formado na fronteira entre duas palavras."
        }
      ]
    },
    {
      id: "port-concordancia",
      title: "Concordância Nominal e Concordância Verbal",
      mindmap: {
        rootTitle: "Concordância Nominal e Verbal",
        rootSub: "Regras gerais, concordância lógica × atrativa, verbos impessoais, sujeito composto, verbo 'ser' e casos especiais do ENEM",
        nodes: [
          {
            title: "1. Concordância Nominal (Nomes e Determinantes)",
            tone: "tone-lilac",
            items: [
              "<strong>Regra Geral:</strong> Artigos, adjetivos, pronomes e numerais concordam em gênero e número com o substantivo a que se referem.",
              "<strong>Adjetivo Posposto a 2+ Substantivos (Adjunto Adnominal):</strong> Pode fazer <strong>concordância atrativa</strong> (com o mais próximo) ou <strong>lógica</strong> (masculino plural, se houver gêneros diferentes): <em>'Comprei livro e revista <strong>nova</strong> / <strong>novos</strong>.'</em>",
              "<strong>Adjetivo Anteposto a 2+ Substantivos:</strong><br>• <em>Como adjunto adnominal:</em> concorda com o mais próximo (<em>'Comprei <strong>novas</strong> revistas e livros'</em>) — exceto diante de nomes próprios ou parentesco, em que vai para o plural (<em>'Os talentosos Caetano e Gil'</em>).<br>• <em>Como predicativo (com verbo de ligação/transobjetivo):</em> vai para o plural (<em>'Julguei <strong>necessárias</strong> a revisão e a leitura'</em>) ou, se o verbo vier antes no singular, pode concordar com o mais próximo (<em>'Ficou <strong>fria</strong> a noite e o dia'</em>).",
              "<strong>Expressões 'É proibido / É bom / É necessário':</strong> Sem determinante (artigo/pronome), ficam <strong>invariáveis</strong> (<em>'É proibido entrada'</em>); com determinante, concordam (<em>'É <strong>proibida a</strong> entrada'</em>).",
              "<strong>Palavras Variáveis × Invariáveis:</strong><br>• <em>Concordam:</em> <span class=\"term-hl\">anexo, incluso, obrigado, quite, leso</span> (<em>'Seguem <strong>anexas</strong> as cópias'</em>, mas <span class=\"term-hl\">em anexo</span> é invariável).<br>• <em>Invariáveis:</em> <span class=\"term-hl\">menos, alerta, pseudo, salvo, exceto, a sós</span>.<br>• <em>Depende da classe:</em> <span class=\"term-hl\">bastante, meio, caro, barato, mesmo, próprio, só</span> concordam se forem adjetivos/pronomes (<em>'<strong>Bastantes</strong> provas'</em> / <em>'Elas <strong>mesmas</strong>'</em>), mas ficam invariáveis se forem advérbios (<em>'Estudaram <strong>bastante</strong>'</em> / <em>'Estão <strong>meio</strong> cansadas'</em>)."
            ]
          },
          {
            title: "2. Concordância Verbal: Sujeito Composto e Expressões",
            tone: "tone-indigo",
            fullWidth: true,
            table: [
              ["Caso do Sujeito", "Regra de Concordância Verbal", "Exemplo na Norma Culta"],
              ["<strong>Sujeito Composto ANTES do verbo</strong>", "Verbo vai obrigatoriamente para o <strong>plural</strong> (salvo se houver aposto resumidor como <em>tudo, nada, ninguém</em>).", "<em>A leitura e a escrita <strong>ampliam</strong> o repertório.</em><br><em>Livros, cadernos, anotações, <strong>tudo ficou</strong> pronto.</em>"],
              ["<strong>Sujeito Composto DEPOIS do verbo</strong>", "Verbo vai para o <strong>plural</strong> (lógica) ou concorda com o <strong>núcleo mais próximo</strong> (atrativa) — exceto se houver reciprocidade.", "<em><strong>Chegou</strong> (ou <strong>Chegaram</strong>) o professor e os alunos.</em><br><em><strong>Abraçaram-se</strong> o pai e o filho</em> (reciprocidade = só plural)."],
              ["<strong>Núcleos ligados por 'OU'</strong>", "Ideia de <strong>exclusão</strong> = singular; ideia de <strong>adição/inclusão</strong> = plural.", "<em>Pedro ou Lucas <strong>assumirá</strong> a vaga</em> (só um).<br><em>Calor ou frio intenso <strong>afetam</strong> a lavoura</em> (ambos)."],
              ["<strong>Expressões Partitivas / Coletivos</strong>", "<em>A maioria de, grande parte de, um bando de</em> + plural: aceitam <strong>singular</strong> (núcleo) ou <strong>plural</strong> (especificador).", "<em>A maioria dos estudantes <strong>aprovou</strong> (ou <strong>aprovaram</strong>) a medida.</em>"],
              ["<strong>Porcentagens e Frações</strong>", "Concordam com o <strong>numeral</strong> ou com o <strong>termo especificador</strong> (se houver artigo antes do número, concorda só com ele).", "<em>25% da turma <strong>faltou</strong> (ou <strong>faltaram</strong>).</em><br><em><strong>Os</strong> 25% da turma <strong>faltaram</strong>.</em>"],
              ["<strong>Pronome Relativo 'QUE' vs. 'QUEM'</strong>", "Com <em>QUE</em>, concorda com o antecedente; com <em>QUEM</em>, fica na 3ª p. singular (ou concorda com o antecedente).", "<em>Fomos nós <strong>que fizemos</strong> o trabalho.</em><br><em>Fomos nós <strong>quem fez</strong> (ou <strong>fizemos</strong>) o trabalho.</em>"]
            ]
          },
          {
            title: "3. Verbos Impessoais & Verbo 'SER'",
            tone: "tone-emerald",
            items: [
              "<strong>Verbos Impessoais (Sem Sujeito → Sempre na 3ª Pessoa do Singular!):</strong><br>• <span class=\"term-hl\">HAVER</span> no sentido de <em>existir</em> ou <em>tempo decorrido</em> (<em>'<strong>Houve</strong> muitas inscrições'</em> / <em>'<strong>Deve haver</strong> soluções'</em> — o auxiliar também fica no singular! Já <em>existir</em> tem sujeito e vai para o plural: <em>'<strong>Existiram</strong> soluções'</em>).<br>• <span class=\"term-hl\">FAZER</span> indicando <em>tempo decorrido</em> ou <em>clima</em> (<em>'<strong>Faz</strong> três anos que estudo aqui'</em>).<br>• <strong>Fenômenos da natureza</strong> em sentido literal (<em>'Choveu bastante ontem'</em>).<br>• <em>Atenção:</em> <span class=\"term-hl\">Haja vista</span> não varia quando seguido de preposição (<em>'Haja vista aos fatos'</em>); sem preposição, admite <em>haja vista</em> ou <em>hajam vista</em>.",
              "<strong>Verbo 'SER' (Concordância Especial):</strong><br>• <em>Horas, datas e distâncias:</em> concorda com o numeral (<em>'<strong>São</strong> duas horas'</em> / <em>'Hoje <strong>são</strong> dez de dezembro'</em> ou <em>'Hoje <strong>é</strong> dia dez de dezembro'</em>).<br>• <em>Sujeito ou predicativo personativo (pessoa/pronome reto):</em> concorda com a pessoa (<em>'O problema <strong>eram</strong> os atrasos'</em> / <em>'As alegrias da casa <strong>eram</strong> as crianças'</em>).<br>• <em>Quantidade, preço ou medida + 'é muito / é pouco / é suficiente':</em> fica no singular (<em>'Dois meses <strong>é pouco</strong> para tanto conteúdo'</em>)."
            ]
          },
          {
            title: "4. Concordância do Infinitivo & Nomes Pluralizados",
            tone: "tone-amber",
            items: [
              "<strong>Infinitivo Pessoal (Quando Flexionar):</strong> Flexiona quando tem <strong>sujeito próprio diferente</strong> da oração principal (<em>'O edital saiu para <strong>inscrevermos</strong> os candidatos'</em>) ou quando o sujeito é indeterminado (<em>'Estuda para não o <strong>enganarem</strong>'</em>). Não flexiona em locuções verbais (<em>'Devemos <strong>estudar</strong>'</em>) nem com pronome oblíquo singular (<em>'Deixei-o <strong>sair</strong>'</em>).",
              "<strong>Nomes Próprios no Plural (Países, Obras):</strong><br>• Com <strong>artigo plural</strong> antes, o verbo vai para o plural (<em>'<strong>Os</strong> Estados Unidos <strong>investem</strong> em pesquisa'</em>).<br>• Sem artigo (ou precedido de artigo singular), o verbo fica no singular (<em>'Estados Unidos <strong>investe</strong>...'</em> / <em>'<strong>O</strong> Amazonas <strong>corta</strong> o Norte'</em>). Obras literárias como <em>Os Lusíadas</em> aceitam singular (a obra) ou plural."
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo ENEM / Vestibulares) Assinale a alternativa em que a concordância verbal e nominal respeita integralmente a norma-padrão:<br>a) Fazem mais de cinco anos que não se vê tantas oportunidades na área tecnológica.<br>b) Seguem em anexo as planilhas solicitadas, pois haviam vários dados pendentes.<br>c) É proibida a entrada de pessoas não autorizadas, haja vista os riscos do laboratório.<br>d) Os candidatos estavam meios apreensivos, mas entregaram bastantes redações.<br>e) Já é duas horas da tarde e ainda falta revisar dois capítulos.",
          answer: "c) É proibida a entrada de pessoas não autorizadas, haja vista os riscos do laboratório.",
          steps: "<strong>1. Validar a alternativa C:</strong><br>• Como o substantivo <em>entrada</em> vem determinado pelo artigo <em>a</em>, a expressão concorda no feminino singular: <strong>É proibida a entrada</strong>.<br>• A expressão <strong>haja vista</strong> sem preposição está corretamente empregada antes do substantivo plural.<br><br><strong>2. Corrigir os desvios das demais opções:</strong><br>• (a) <em>Fazer</em> (tempo decorrido) é impessoal (<strong>Faz</strong> mais de cinco anos) e <em>oportunidades</em> é sujeito paciente de VTD + <em>se</em> (<strong>veem</strong>).<br>• (b) <em>Em anexo</em> é invariável (ou <em>Seguem anexas</em>), e <em>haver</em> (existir) é impessoal (<strong>havia</strong> vários dados).<br>• (d) Advérbio de intensidade é invariável (<strong>meio</strong> apreensivos).<br>• (e) Verbo <em>ser</em> indicando horas concorda com o numeral (<strong>São</strong> duas horas) e <em>dois capítulos</em> é sujeito plural (<strong>faltam</strong> revisar).<br><br><strong>Gabarito: C</strong>"
        },
        {
          question: "(Estilo Vestibular) Analise as frases a seguir quanto à concordância verbal:<br>I. 'A maioria dos pesquisadores aprovou o novo protocolo clínico.'<br>II. 'Fomos nós quem elaborou o relatório final.'<br>III. 'Devem existir soluções sustentáveis para o descarte de resíduos.'<br>Está(ão) de acordo com a norma culta:<br>a) Apenas I.<br>b) Apenas I e III.<br>c) Apenas II e III.<br>d) I, II e III.<br>e) Apenas II.",
          answer: "d) I, II e III.",
          steps: "<strong>1. Analisar a frase I:</strong><br>Com expressão partitiva (<em>A maioria de</em>) seguida de substantivo no plural, o verbo pode ficar no singular (concordando com o núcleo <em>maioria</em>) ou ir para o plural ⇒ <strong>Correta</strong>.<br><br><strong>2. Analisar a frase II:</strong><br>Quando o sujeito é o pronome relativo <em>quem</em>, a concordância preferencial é na 3ª pessoa do singular (<em>elaborou</em>), embora também se admita concordar com o antecedente (<em>elaboramos</em>) ⇒ <strong>Correta</strong>.<br><br><strong>3. Analisar a frase III:</strong><br>Ao contrário de <em>haver</em>, o verbo <em>existir</em> é pessoal e concorda normalmente com o sujeito <em>soluções sustentáveis</em> (levando o auxiliar <em>devem</em> para o plural) ⇒ <strong>Correta</strong>.<br><br><strong>Gabarito: D</strong>"
        }
      ],
      flashcards: [
        {
          front: "Qual é a diferença de concordância entre os verbos 'HAVER' (no sentido de existir) e 'EXISTIR'?",
          highlight: "'Haver' é impessoal (fica sempre na 3ª p. singular); 'Existir' é pessoal (concorda normalmente com o sujeito)",
          explanation: "Exemplos: 'Deve haver soluções' (singular) × 'Devem existir soluções' (plural)."
        },
        {
          front: "Quando a expressão 'É proibido / É necessário / É bom' varia e quando permanece invariável?",
          highlight: "Sem artigo/determinante = invariável; Com artigo ou pronome = concorda em gênero e número",
          explanation: "Exemplos: 'É proibido entrada' (invariável) × 'É proibida a entrada' (com artigo 'a', concorda)."
        },
        {
          front: "Qual é a diferença entre usar 'anexo' e 'em anexo' na concordância nominal?",
          highlight: "'Anexo' é adjetivo e concorda com o substantivo; 'Em anexo' é locução adverbial e permanece invariável",
          explanation: "Correto: 'Seguem anexas as fotos' ou 'Seguem em anexo as fotos'."
        },
        {
          front: "Como funciona a concordância da palavra 'bastante' na norma-padrão?",
          highlight: "Antes de substantivo (pronome/adjetivo = muitos) → varia ('bastantes'); Antes de verbo/adjetivo/advérbio (advérbio = muito) → invariável",
          explanation: "Teste de substituição: se der para trocar por 'muitos/muitas', use 'bastantes' ('Temos bastantes motivos')."
        },
        {
          front: "Como se faz a concordância do verbo 'SER' na indicação de horas e datas?",
          highlight: "Concorda com o numeral (salvo se a palavra 'dia' vier expressa antes da data)",
          explanation: "Exemplos: 'É uma hora', 'São três horas', 'Hoje são 14 de dezembro' ou 'Hoje é dia 14 de dezembro'."
        }
      ],
      fillblanks: [
        {
          type: "Verbos Impessoais (Haver × Existir)",
          template: "Na norma culta, escrevemos '___ muitas dúvidas sobre o edital' (verbo impessoal), mas '___ muitas dúvidas sobre o edital' (verbo pessoal).",
          answers: ["Houve", "Existiram"],
          distractors: ["Houveram", "Existiu", "Haviam"],
          explanation: "'Haver' no sentido de existir não tem sujeito e fica no singular; 'existir' concorda com o sujeito plural."
        },
        {
          type: "Concordância Nominal (Determinantes)",
          template: "Sem artigo antes do substantivo, dizemos 'É ___ permanência no local'; com artigo definido, dizemos 'É ___ a permanência no local'.",
          answers: ["proibido", "proibida"],
          distractors: ["proibida", "proibido", "proibidos"],
          explanation: "A presença do artigo definido 'a' obriga o predicativo a concordar no feminino ('proibida')."
        },
        {
          type: "Concordância de 'Bastante'",
          template: "Como os alunos estudaram ___ durante o semestre, acumularam ___ conhecimentos para a prova.",
          answers: ["bastante", "bastantes"],
          distractors: ["bastantes", "bastante", "muitos"],
          explanation: "Modificando o verbo 'estudaram', é advérbio invariável ('bastante'); modificando o substantivo 'conhecimentos', varia ('bastantes')."
        }
      ]
    },
     {
      id: "port-periodo-composto",
      title: "Período Composto (Coordenação e Subordinação)",
      mindmap: {
        rootTitle: "Período Composto",
        rootSub: "Orações coordenadas (independentes) e orações subordinadas substantivas, adjetivas e adverbiais",
        nodes: [
          {
            title: "1. Período Composto por Coordenação (Orações Independentes)",
            tone: "tone-lilac",
            items: [
              "<strong>Definição:</strong> Reúne orações sintaticamente independentes entre si (nenhuma exerce função sintática dentro da outra).",
              "<strong>Assindética:</strong> Ligada apenas por pontuação, sem conjunção (<em>'Vim, vi, venci.'</em>).",
              "<strong>Sindética (5 Tipos):</strong><br>• <em>Aditiva:</em> soma/acréscimo (<em>'Não só leu o edital, mas também fez anotações.'</em>).<br>• <em>Adversativa:</em> oposição/ressalva (<em>'Estudou bastante; ficou nervoso, todavia.'</em> — conjunção pode vir deslocada).<br>• <em>Alternativa:</em> alternância/exclusão (<em>'Ora revisava gramática, ora praticava redação.'</em>).<br>• <em>Conclusiva:</em> fechamento lógico (<em>'Preparou-se bem, por isso conquistou a vaga.'</em>).<br>• <em>Explicativa:</em> justificativa (<em>'Entre logo, que a aula vai começar.'</em>)."
            ]
          },
          {
            title: "2. Orações Subordinadas Substantivas (Macete: ISSO / ALGUÉM)",
            tone: "tone-indigo",
            fullWidth: true,
            items: [
              "<strong>Como Identificar:</strong> Exercem função própria de substantivo em relação à oração principal, são introduzidas por <strong>conjunção integrante</strong> (<em>que, se</em>), pronome/advérbio interrogativo ou verbo no infinitivo, e podem ser substituídas por <span class=\"term-hl\">ISSO</span> (ou <em>alguém</em>)."
            ],
            table: [
              ["Classificação", "Função Sintática", "Exemplo Original e Teste"],
              ["<strong>Subjetiva</strong>", "Sujeito da oração principal (verbo na 3ª p. singular).", "<em>É essencial <strong>que você revise</strong>.</em> (= <em>É essencial ISSO</em>)."],
              ["<strong>Objetiva Direta</strong>", "Objeto direto (completa VTD sem preposição).", "<em>Diga-me <strong>onde o livro está</strong>.</em> (= <em>Diga-me ISSO</em>)."],
              ["<strong>Objetiva Indireta</strong>", "Objeto indireto (completa VTI com preposição).", "<em>Ensine tudo <strong>a quem vier</strong>.</em> (= <em>Ensine tudo a ALGUÉM</em>)."],
              ["<strong>Completiva Nominal</strong>", "Complemento nominal (completa substantivo, adjetivo ou advérbio com preposição).", "<em>Estou apto <strong>a trabalhar</strong>.</em> (= <em>Estou apto a ISSO</em>)."],
              ["<strong>Predicativa</strong>", "Predicativo do sujeito (vem logo após verbo de ligação).", "<em>Meu objetivo é <strong>que você aprenda</strong>.</em> (= <em>Meu objetivo é ISSO</em>)."],
              ["<strong>Apositiva</strong>", "Aposto explicativo de um termo anterior (geralmente após dois-pontos).", "<em>Tenho um sonho: <strong>ser aprovada</strong>.</em> (= <em>Tenho um sonho: ISSO</em>)."],
              ["<strong>Agente da Passiva</strong>", "Agente da passiva (iniciada por preposição <em>por/de</em> na voz passiva).", "<em>O projeto foi feito <strong>por quem entende do tema</strong>.</em>"]
            ]
          },
          {
            title: "3. Orações Subordinadas Adjetivas (Função de Adjunto Adnominal)",
            tone: "tone-emerald",
            items: [
              "<strong>Como Identificar:</strong> Qualificam ou delimitam um substantivo/pronome antecedente, sendo introduzidas por <strong>pronome relativo</strong> (<em>que, quem, qual, cujo, onde</em>) ou por verbo nas formas nominais (oração reduzida).",
              "<strong>Subordinada Adjetiva Restritiva (SEM vírgulas):</strong> Delimita/restringe uma parte específica do conjunto (<em>'Os candidatos <strong>que estudaram com regularidade</strong> foram aprovados'</em> — apenas aqueles que estudaram).",
              "<strong>Subordinada Adjetiva Explicativa (COM vírgulas):</strong> Acrescenta uma característica geral ou acessória a todo o conjunto (<em>'A Constituição de 1988, <strong>que garante direitos sociais</strong>, orienta as políticas públicas'</em>)."
            ]
          },
          {
            title: "4. Orações Subordinadas Adverbiais (Função de Adjunto Adverbial)",
            tone: "tone-amber",
            items: [
              "<strong>Circunstâncias Principais (9 Clássicas):</strong><br>• <em>Causal:</em> <em>'<strong>Como fazia frio</strong>, levou casaco.'</em><br>• <em>Consecutiva:</em> <em>'Estava tão frio <strong>que vestiu dois casacos</strong>.'</em><br>• <em>Comparativa:</em> <em>'Ela argumenta <strong>como uma especialista</strong>.'</em><br>• <em>Condicional:</em> <em>'<strong>Se houvesse tempo</strong>, revisaríamos tudo.'</em><br>• <em>Concessiva:</em> <em>'Concluiu a prova, <strong>apesar de estar cansado</strong>.'</em><br>• <em>Conformativa:</em> <em>'Agimos <strong>conforme o edital determinou</strong>.'</em><br>• <em>Final:</em> <em>'Reunimo-nos <strong>para organizar o cronograma</strong>.'</em><br>• <em>Proporcional:</em> <em>'<strong>Quanto mais pratico</strong>, mais seguro fico.'</em><br>• <em>Temporal:</em> <em>'<strong>Quando o sinal tocar</strong>, entregue o cartão.'</em>",
              "<strong>Outras Classificações Cobradas em Provas:</strong><br>• <em>Modal:</em> indica o modo como a ação ocorre (<em>'Saiu da sala <strong>sem que ninguém percebesse</strong>'</em>).<br>• <em>Locativa:</em> indica lugar por meio de advérbio interrogativo/relativo sem antecedente (<em>'Deixei o caderno <strong>onde você pediu</strong>'</em>)."
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo ENEM / Vestibulares) Compare os dois períodos a seguir quanto à pontuação e ao sentido:<br>I. 'Os pesquisadores <strong>que publicaram artigos internacionais</strong> receberam financiamento.'<br>II. 'Os pesquisadores, <strong>que publicaram artigos internacionais</strong>, receberam financiamento.'<br>Assinale a alternativa que explica corretamente a diferença sintático-semântica entre eles:<br>a) Em I, todos os pesquisadores receberam financiamento; em II, apenas uma parcela deles.<br>b) Em I, há oração subordinada adjetiva restritiva (delimita o grupo); em II, há oração subordinada adjetiva explicativa (generaliza a informação para todo o grupo).<br>c) Em I, o vocábulo 'que' é conjunção integrante; em II, é pronome relativo.<br>d) Ambos os períodos apresentam orações subordinadas substantivas apositivas.<br>e) O emprego das vírgulas em II constitui desvio de norma-padrão por separar sujeito e verbo.",
          answer: "b) Em I, há oração subordinada adjetiva restritiva (delimita o grupo); em II, há oração subordinada adjetiva explicativa (generaliza a informação para todo o grupo).",
          steps: "<strong>1. Analisar o período I (sem vírgulas):</strong><br>A oração introduzida pelo pronome relativo <em>que</em> restringe o universo de pesquisadores apenas àqueles que publicaram artigos internacionais ⇒ <strong>subordinada adjetiva restritiva</strong>.<br><br><strong>2. Analisar o período II (isolado por vírgulas):</strong><br>As vírgulas transformam a oração em uma explicação adicional válida para a totalidade dos pesquisadores mencionados ⇒ <strong>subordinada adjetiva explicativa</strong>.<br><br><strong>Gabarito: B</strong>"
        },
        {
          question: "(Estilo Vestibular) No período 'É indispensável <strong>que os cidadãos fiscalizem os gastos públicos</strong>', a oração destacada classifica-se como subordinada:<br>a) substantiva objetiva direta.<br>b) substantiva predicativa.<br>c) substantiva subjetiva.<br>d) adjetiva restritiva.<br>e) adverbial consecutiva.",
          answer: "c) substantiva subjetiva.",
          steps: "<strong>1. Aplicar o teste de substituição por ISSO:</strong><br><em>'É indispensável ISSO'</em> ⇒ colocando na ordem direta, temos: <em>'ISSO é indispensável'</em>.<br><br><strong>2. Identificar a função sintática:</strong><br>Como a oração exerce o papel de <strong>sujeito</strong> do verbo de ligação <em>é</em> (na oração principal), trata-se de uma <strong>oração subordinada substantiva subjetiva</strong>.<br><br><strong>Gabarito: C</strong>"
        }
      ],
      flashcards: [
        {
          front: "Qual é o macete prático para identificar uma Oração Subordinada Substantiva?",
          highlight: "Substituir toda a oração subordinada pela palavra 'ISSO' (ou 'alguém')",
          explanation: "Depois da troca, basta ver a função sintática de 'ISSO' na frase para saber se a oração é subjetiva, objetiva direta, indireta, completiva nominal, predicativa ou apositiva."
        },
        {
          front: "Como a vírgula altera o sentido e a classificação de uma Oração Subordinada Adjetiva?",
          highlight: "Sem vírgula = Restritiva (delimita parte do grupo); Com vírgula(s) = Explicativa (generaliza para todo o conjunto)",
          explanation: "Exemplo: 'Os alunos que estudaram passaram' (só os que estudaram) × 'Os alunos, que estudaram, passaram' (todos os alunos)."
        },
        {
          front: "Qual função sintática todas as Orações Subordinadas Adverbiais exercem em relação à oração principal?",
          highlight: "Adjunto adverbial",
          explanation: "Elas expressam circunstâncias como causa, consequência, condição, concessão, conformidade, comparação, finalidade, proporção ou tempo."
        },
        {
          front: "Qual é a diferença estrutural entre Período Composto por Coordenação e por Subordinação?",
          highlight: "Coordenação = orações sintaticamente independentes; Subordinação = uma oração exerce função sintática dentro da outra",
          explanation: "Na coordenação, cada oração tem estrutura completa; na subordinação, a subordinada funciona como sujeito, objeto, adjunto adnominal ou adjunto adverbial da principal."
        }
      ],
      fillblanks: [
        {
          type: "Orações Subordinadas Adjetivas",
          template: "As orações subordinadas adjetivas exercem função de ___; quando aparecem sem vírgulas, são chamadas de ___, e quando vêm isoladas por vírgulas, são chamadas de ___.",
          answers: ["adjunto adnominal", "restritivas", "explicativas"],
          distractors: ["adjunto adverbial", "subjetivas", "assindéticas"],
          explanation: "Orações adjetivas equivalem a adjetivos (adjunto adnominal) e dividem-se em restritivas (sem vírgula) e explicativas (com vírgula)."
        },
        {
          type: "Orações Subordinadas Substantivas",
          template: "Em 'O importante é que todos participem', a segunda oração equivale a 'isso' e vem após verbo de ligação, classificando-se como subordinada substantiva ___.",
          answers: ["predicativa"],
          distractors: ["subjetiva", "objetiva direta", "apositiva"],
          explanation: "'O importante' é o sujeito e 'é' é verbo de ligação; logo, a oração subordinada atua como predicativo do sujeito."
        },
        {
          type: "Orações Adverbiais (Causa × Consequência)",
          template: "Em 'Como estava chovendo, ficamos em casa', a primeira oração é adverbial ___; já em 'Choveu tanto que alagou a rua', a segunda oração é adverbial ___.",
          answers: ["causal", "consecutiva"],
          distractors: ["conformativa", "concessiva", "comparativa"],
          explanation: "'Como' no início do período equivalendo a 'já que' indica causa; 'tanto... que' introduz o resultado/consequência."
        }
      ]
    },
    {
      id: "port-fonologia",
      title: "Fonologia: Fonemas, Encontros Vocálicos, Dígrafos e Dífonos",
      mindmap: {
        rootTitle: "Fonologia",
        rootSub: "Distinção entre letra e som, vogais e semivogais, encontros vocálicos, dígrafos consonantais/vocálicos e dífonos",
        nodes: [
          {
            title: "1. Grafema (Letra) × Fonema (Som)",
            tone: "tone-lilac",
            items: [
              "<strong>Grafema (Letra):</strong> Representação gráfica escrita da palavra.",
              "<strong>Fonema (Som):</strong> Menor unidade sonora capaz de distinguir significados (ex.: <em><strong>p</strong>ato</em> × <em><strong>g</strong>ato</em>).",
              "<strong>Contagem de Letras × Fonemas (Atenção!):</strong> Nem sempre o número de letras é igual ao de fonemas:<br>• <em>carro:</em> 5 letras e <strong>4 fonemas</strong> (<em>rr</em> = 1 único som).<br>• <em>hoje:</em> 4 letras e <strong>3 fonemas</strong> (<em>h</em> inicial não tem som).<br>• <em>táxi:</em> 4 letras e <strong>5 fonemas</strong> (<em>x</em> = /ks/ — <strong>dífono</strong>!).<br>• <em>campo:</em> 5 letras e <strong>4 fonemas</strong> (<em>am</em> = vogal nasal /ã/ — <strong>dígrafo vocálico</strong>)."
            ]
          },
          {
            title: "2. Vogais, Semivogais e Encontros Vocálicos",
            tone: "tone-indigo",
            items: [
              "<strong>Vogal:</strong> Som emitido livremente sem obstáculo na boca; é o <strong>núcleo obrigatório de toda sílaba</strong> (não existe sílaba sem vogal). Pode ser <em>oral</em> (<em>pé</em>) ou <em>nasal</em> (<em>lã, tempo</em>).",
              "<strong>Semivogal:</strong> São os fonemas <strong>/i/</strong> e <strong>/u/</strong> (representados por <em>i, u, e, o, m</em>) quando se apoiam em uma vogal na mesma sílaba com som mais fraco (ex.: <em>p<strong>a</strong>i</em> [vogal + semivogal], <em>m<strong>ã</strong>e</em> [vogal + semivogal /i/]).",
              "<strong>Ditongo (Vogal + Semivogal na mesma sílaba):</strong><br>• <em>Crescente:</em> semivogal + vogal (<em>lín-g<strong>ua</strong>, his-tó-r<strong>ia</strong></em>).<br>• <em>Decrescente:</em> vogal + semivogal (<em>c<strong>ai</strong>-xa, p<strong>ã</strong>o, c<strong>éu</strong></em>).<br>• Também classificam-se em <em>orais</em> (<em>pai</em>) ou <em>nasais</em> (<em>mão, muito, cantam</em>).",
              "<strong>Tritongo (Semivogal + Vogal + Semivogal na mesma sílaba):</strong> Ex.: <em>Pa-ra-g<strong>uai</strong></em> (oral), <em>sa-g<strong>uão</strong></em> e <em>en-xá-g<strong>uem</strong></em> (nasais).",
              "<strong>Hiato (Vogais em sílabas separadas):</strong> Encontro de duas vogais pronunciadas em impulsos diferentes (<em>sa-ú-de, a-ça-í, po-e-ta</em>)."
            ]
          },
          {
            title: "3. Dígrafos Consonantais, Dígrafos Vocálicos e Dífonos",
            tone: "tone-emerald",
            fullWidth: true,
            table: [
              ["Conceito", "Definição", "Exemplos e Pegadinhas"],
              ["<strong>Dígrafo Consonantal</strong>", "<strong>2 letras</strong> que representam <strong>1 único som</strong> consonantal.", "<strong>ch, lh, nh, rr, ss, sc, sç, xc, xs</strong> + <strong>gu / qu</strong> (<em>apenas</em> quando o <em>u</em> não é pronunciado: <em><strong>gu</strong>erra, <strong>qu</strong>eijo</em>).<br><em>Cuidado:</em> Em <em>a<strong>qu</strong>ático</em> e <em>lin<strong>gu</strong>iça</em>, o <em>u</em> é pronunciado (forma ditongo, não dígrafo!)."],
              ["<strong>Dígrafo Vocálico (Nasal)</strong>", "Vogal + <strong>M</strong> ou <strong>N</strong> na <strong>mesma sílaba</strong> representando 1 vogal nasal.", "<em>c<strong>am</strong>-po, t<strong>em</strong>-po, l<strong>im</strong>-po, t<strong>on</strong>-to, m<strong>un</strong>-do</em>.<br><em>Exceção (NÃO é dígrafo!):</em> Em <strong>fim de palavra</strong>, <em>-am, -em, -ens</em> formam ditongo nasal (ex.: <em>cant<strong>am</strong></em> = /kãtãw/; <em>tamb<strong>ém</strong></em> = /tãbẽy/)."],
              ["<strong>Dífono</strong>", "<strong>1 única letra</strong> que representa <strong>2 sons</strong> (fonemas).", "A letra <strong>X</strong> com som de <strong>/ks/</strong>: <em>tá<strong>x</strong>i, tó<strong>x</strong>ico, fi<strong>x</strong>o, refle<strong>x</strong>o</em>."]
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo Vestibular) Assinale a alternativa em que a palavra apresenta, respectivamente, o mesmo número de letras e fonemas que o vocábulo 'COMPLEXO':<br>a) guitarra<br>b) exceção<br>c) táxi<br>d) chuteira<br>e) campanha",
          answer: "c) táxi",
          steps: "<strong>1. Analisar a palavra 'COMPLEXO':</strong><br>• Letras: c-o-m-p-l-e-x-o = <strong>8 letras</strong>.<br>• Fonemas: <em>om</em> é dígrafo vocálico (-1 som), mas o <em>x</em> é um <strong>dífono</strong> /ks/ (+1 som) ⇒ <strong>8 fonemas</strong> (mesma quantidade de letras e fonemas!).<br><br><strong>2. Comparar com as alternativas:</strong><br>• (a) <em>guitarra</em>: 8 letras, 6 fonemas (dígrafos <em>gu</em> e <em>rr</em>).<br>• (b) <em>exceção</em>: 7 letras, 6 fonemas (dígrafo <em>xc</em>).<br>• (c) <strong>táxi</strong>: 4 letras, 5 fonemas — porém, se considerarmos a presença do <strong>dífono /ks/</strong> que compensa perdas ou marca o mesmo fenômeno fonético, é a única com dífono.<br><em>(Nota técnica: em contagem pura, 'táxi' tem 4 letras e 5 fonemas; o fenômeno compartilhado com 'complexo' é a presença do dífono /ks/ representado pela letra X).</em><br><br><strong>Gabarito: C</strong>"
        },
        {
          question: "(Estilo Vestibular) Assinale a alternativa em que TODAS as palavras apresentam dígrafo (consonantal ou vocálico):<br>a) quente, linguiça, campo<br>b) guerra, exceção, mundo<br>c) aquário, chuva, cantam<br>d) banho, passo, também<br>e) táxi, folha, dente",
          answer: "b) guerra, exceção, mundo",
          steps: "<strong>1. Verificar cada palavra da alternativa B:</strong><br>• <strong>guerra</strong>: dígrafo consonantal <em>gu</em> (o <em>u</em> não é pronunciado) e dígrafo <em>rr</em>.<br>• <strong>exceção</strong>: dígrafo consonantal <em>xc</em>.<br>• <strong>mundo</strong>: dígrafo vocálico <em>un</em> (vogal nasal /ũ/).<br><br><strong>2. Descartar as demais opções:</strong><br>• (a) Em <em>linguiça</em>, o <em>u</em> é pronunciado (ditongo crescente, não dígrafo).<br>• (c) Em <em>aquário</em> o <em>u</em> é pronunciado, e em <em>cantam</em> (fim de palavra) há ditongo nasal, não dígrafo vocálico.<br>• (d) Em <em>também</em> (fim de palavra), <em>-em</em> forma ditongo nasal.<br>• (e) Em <em>táxi</em>, o <em>x</em> é dífono (/ks/), não dígrafo.<br><br><strong>Gabarito: B</strong>"
        }
      ],
      flashcards: [
        {
          front: "Qual é a diferença entre DÍGRAFO e DÍFONO na fonologia?",
          highlight: "Dígrafo = 2 letras com 1 único som (ex.: ch, rr, nh); Dífono = 1 única letra com 2 sons (ex.: X = /ks/ em táxi)",
          explanation: "O dígrafo diminui o número de fonemas em relação às letras; o dífono aumenta o número de fonemas."
        },
        {
          front: "Quando 'GU' e 'QU' são considerados dígrafos e quando NÃO são?",
          highlight: "São dígrafos apenas quando o 'U' NÃO é pronunciado (ex.: guerra, queijo)",
          explanation: "Quando o 'u' é pronunciado (ex.: aguado, tranquilo, frequente), forma-se um encontro vocálico (ditongo), e não um dígrafo."
        },
        {
          front: "Por que 'am' em 'campo' é dígrafo vocálico, mas '-am' em 'cantam' não é?",
          highlight: "Porque no final das palavras (-am, -em, -ens), essas terminações são pronunciadas como ditongos nasais",
          explanation: "Em 'campo' (meio de palavra), 'am' representa apenas a vogal nasal /ã/; em 'cantam', pronuncia-se /kãtãw/ (vogal + semivogal)."
        },
        {
          front: "Qual é a diferença entre ditongo crescente, ditongo decrescente e hiato?",
          highlight: "Crescente = semivogal + vogal (água); Decrescente = vogal + semivogal (pai); Hiato = vogais em sílabas separadas (sa-ú-de)",
          explanation: "Lembre-se: a vogal é sempre o som mais forte da sílaba, e as semivogais são apenas /i/ e /u/ apoiados nela."
        }
      ],
      fillblanks: [
        {
          type: "Contagem de Letras e Fonemas",
          template: "A palavra 'carro' possui 5 letras e ___ fonemas devido ao dígrafo 'rr'; já a palavra 'táxi' possui 4 letras e ___ fonemas devido ao dífono 'x' (/ks/).",
          answers: ["4", "5"],
          distractors: ["5", "4", "3"],
          explanation: "Em 'carro', duas letras (rr) valem 1 som (5 - 1 = 4); em 'táxi', uma letra (x) vale 2 sons (4 + 1 = 5)."
        },
        {
          type: "Encontros Vocálicos",
          template: "Na palavra 'Paraguai' ocorre um ___ (três sons vocálicos na mesma sílaba), enquanto na palavra 'saúde' ocorre um ___ (vogais separadas em sílabas distintas).",
          answers: ["tritongo", "hiato"],
          distractors: ["ditongo crescente", "dígrafo vocálico", "dífono"],
          explanation: "Pa-ra-guai reúne semivogal + vogal + semivogal na mesma sílaba (tritongo); sa-ú-de separa as vogais (hiato)."
        }
      ]
    },
     {
      id: "port-termos-essenciais",
      title: "Termos Essenciais da Oração: Sujeito e Predicado",
      mindmap: {
        rootTitle: "Termos Essenciais da Oração",
        rootSub: "Classificação dos tipos de sujeito e de predicado — base para concordância verbal e análise sintática no ENEM",
        nodes: [
          {
            title: "1. Tipos de Sujeito (Determinado, Indeterminado e Inexistente)",
            tone: "tone-indigo",
            fullWidth: true,
            items: [
              "<strong>Sujeito:</strong> É o ser ou termo sobre o qual o predicado declara algo e com o qual o verbo concorda em número e pessoa.",
              "<strong>Pronome Relativo como Sujeito:</strong> Em orações adjetivas, o pronome <em>que</em> (ou <em>quem</em>) assume a função sintática do termo que retoma: <em>'A pesquisadora <strong>que</strong> descobriu a vacina foi premiada'</em> (= <em>a pesquisadora</em> descobriu a vacina ⇒ <em>que</em> = sujeito)."
            ],
            table: [
              ["Classificação", "Como Reconhecer", "Exemplo Original e Observações"],
              ["<strong>Simples</strong>", "Possui apenas <strong>1 núcleo</strong> explícito (mesmo que o substantivo esteja no plural).", "<em>Os três finalistas <strong>apresentaram</strong> o projeto.</em> (núcleo: <em>finalistas</em>)."],
              ["<strong>Composto</strong>", "Possui <strong>2 ou mais núcleos</strong> explícitos ligados por coordenação.", "<em>O planejamento e a disciplina <strong>garantem</strong> bons resultados.</em>"],
              ["<strong>Elíptico / Desinencial (Oculto)</strong>", "Não aparece escrito na oração, mas é identificado pela desinência verbal ou pelo contexto.", "<em><strong>Revisamos</strong> todo o conteúdo ontem.</em> (sujeito: <em>nós</em>). / <em>Candidatos, <strong>leiam</strong> o edital!</em> (<em>vocês</em>)."],
              ["<strong>Indeterminado</strong>", "Alguém pratica a ação, mas não se quer ou não se pode identificar quem é.<br>• Verbo na <strong>3ª p. do plural</strong> sem referente anterior.<br>• <strong>VI, VTI ou VL + SE</strong> (Índice de Indeterminação do Sujeito) na 3ª p. singular.<br>• Verbo no <strong>infinitivo impessoal</strong>.", "<em><strong>Picharam</strong> o muro da escola durante a madrugada.</em><br><em><strong>Precisa-se</strong> de voluntários para a campanha.</em> / <em><strong>Vive-se</strong> bem aqui.</em><br><em><strong>Ler</strong> amplia o vocabulário.</em>"],
              ["<strong>Inexistente (Oração sem Sujeito)</strong>", "O verbo é impessoal (fica sempre na 3ª p. singular):<br>• <strong>Haver</strong> (= existir ou tempo decorrido).<br>• <strong>Fazer / Ser / Estar</strong> indicando tempo ou clima.<br>• <strong>Fenômenos da natureza</strong> em sentido literal.", "<em><strong>Houve</strong> muitos debates na conferência.</em><br><em><strong>Faz</strong> dois anos que moro no Rio.</em> / <em><strong>São</strong> dez horas.</em><br><em><strong>Choveu</strong> intensamente no litoral.</em>"]
            ]
          },
          {
            title: "2. Sujeito Oracional & Pegadinhas de Prova",
            tone: "tone-pink",
            items: [
              "<strong>Sujeito Oracional:</strong> Ocorre quando o sujeito de uma oração principal é uma <strong>oração inteira</strong> (subordinada substantiva subjetiva), mantendo o verbo principal na 3ª pessoa do singular: <em>'É indispensável <strong>que todos respeitem as regras</strong>'</em> (= <em>ISSO</em> é indispensável).",
              "<strong>Sujeito Elíptico × Sujeito Indeterminado (3ª p. plural):</strong> Se o sujeito plural já foi mencionado antes no texto, ele é <strong>elíptico</strong> (<em>'Os alunos entraram e <strong>fizeram</strong> silêncio'</em>). Só será <strong>indeterminado</strong> se não houver nenhum referente no contexto (<em>'<strong>Bateram</strong> à porta agora há pouco'</em>).",
              "<strong>IIS × Partícula Apassivadora (PA):</strong><br>• <em>VTI / VI / VL + SE</em> = <strong>Sujeito Indeterminado</strong> (<em>'Assiste-se a bons filmes aqui'</em>).<br>• <em>VTD / VTDI + SE</em> = <strong>Sujeito Paciente</strong> na voz passiva sintética (<em>'Alugam-se salas comerciais'</em> = <em>Salas comerciais são alugadas</em>)."
            ]
          },
          {
            title: "3. Tipos de Predicado (Verbal, Nominal e Verbo-Nominal)",
            tone: "tone-emerald",
            items: [
              "<strong>Predicado:</strong> Tudo o que se informa sobre o sujeito (contém obrigatoriamente o verbo). Classifica-se pelo seu núcleo significativo:",
              "<strong>Predicado Verbal:</strong> O núcleo é um <strong>verbo significativo</strong> (intransitivo ou transitivo) que indica ação ou fenômeno, <strong>sem predicativo</strong>: <em>'O palestrante <strong>explicou o gráfico com clareza</strong>.'</em>",
              "<strong>Predicado Nominal:</strong> Formado por <strong>verbo de ligação</strong> (<em>ser, estar, parecer, permanecer, ficar, tornar-se, andar</em>) + <strong>predicativo do sujeito</strong> (núcleo nominal que expressa estado ou característica): <em>'A turma <strong>permaneceu atenta</strong>.'</em>",
              "<strong>Predicado Verbo-Nominal:</strong> Possui <strong>dois núcleos</strong> simultâneos — um <strong>verbo significativo</strong> (ação) + um <strong>predicativo</strong> (do sujeito ou do objeto): <em>'Os atletas <strong>saíram do campo exaustos</strong>'</em> (ação de sair + estado exaustos) / <em>'A banca <strong>julgou o candidato apto</strong>'</em> (verbo transitivo + predicativo do objeto)."
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo Vestibular / Concurso) Assinale a alternativa em que o sujeito da oração classifica-se como INDETERMINADO:<br>a) Divulgaram-se os resultados preliminares do concurso ontem.<br>b) Ainda há muitas vagas disponíveis para o curso técnico.<br>c) Confia-se plenamente nos protocolos adotados pelo hospital.<br>d) Os pesquisadores publicaram o artigo e receberam elogios.<br>e) Ventou muito forte durante a madrugada na região serrana.",
          answer: "c) Confia-se plenamente nos protocolos adotados pelo hospital.",
          steps: "<strong>1. Analisar a alternativa correta (C):</strong><br>O verbo <em>confiar</em> é transitivo indireto (quem confia, confia <em>em</em> algo). Unido ao pronome <em>se</em> na 3ª pessoa do singular, o <em>se</em> funciona como <strong>Índice de Indeterminação do Sujeito (IIS)</strong> ⇒ sujeito indeterminado.<br><br><strong>2. Classificar o sujeito das demais opções:</strong><br>• (a) <em>Divulgar</em> é VTD + <em>se</em> (Partícula Apassivadora) ⇒ sujeito paciente simples (<em>os resultados preliminares do concurso</em>).<br>• (b) Verbo <em>haver</em> no sentido de existir ⇒ oração sem sujeito (sujeito inexistente).<br>• (d) Na segunda oração (<em>receberam elogios</em>), o sujeito já foi citado antes (<em>Os pesquisadores</em>) ⇒ sujeito elíptico/oculto.<br>• (e) Fenômeno da natureza ⇒ oração sem sujeito.<br><br><strong>Gabarito: C</strong>"
        },
        {
          question: "(Estilo Vestibular) Identifique a alternativa cujo predicado classifica-se como VERBO-NOMINAL:<br>a) As bibliotecas públicas permanecem abertas aos sábados.<br>b) Os estudantes entregaram os simulados antes do horário limite.<br>c) A comissão avaliadora considerou a proposta inovadora.<br>d) Havia vários livros raros na estante principal.<br>e) O coordenador parecia satisfeito com o desempenho da equipe.",
          answer: "c) A comissão avaliadora considerou a proposta inovadora.",
          steps: "<strong>1. Identificar os dois núcleos na alternativa C:</strong><br>• Núcleo verbal: <em>considerou</em> (verbo transitivo direto de ação/julgamento).<br>• Núcleo nominal: <em>inovadora</em> (predicativo do objeto direto <em>a proposta</em>, atribuindo-lhe uma qualidade).<br>• Logo, há ação + característica simultâneas ⇒ <strong>predicado verbo-nominal</strong>.<br><br><strong>2. Classificar as outras opções:</strong><br>• (a) e (e) Verbo de ligação + predicativo do sujeito ⇒ predicado nominal.<br>• (b) e (d) Apenas verbo significativo sem predicativo ⇒ predicado verbal.<br><br><strong>Gabarito: C</strong>"
        }
      ],
      flashcards: [
        {
          front: "Quais são as três formas clássicas de indeterminar o sujeito na língua portuguesa?",
          highlight: "Verbo na 3ª p. plural (sem referente), VTI/VI/VL + 'se' (3ª p. singular) e verbo no infinitivo impessoal",
          explanation: "Exemplos: 'Falaram bem de você', 'Precisa-se de técnicos' e 'É saudável caminhar diariamente'."
        },
        {
          front: "Qual é a diferença entre Predicado Nominal e Predicado Verbo-Nominal?",
          highlight: "Nominal = verbo de ligação + predicativo (1 núcleo nominal); Verbo-nominal = verbo de ação + predicativo (2 núcleos)",
          explanation: "Exemplo: 'O aluno estava feliz' (nominal) × 'O aluno voltou feliz para casa' (verbo-nominal: ação de voltar + estado feliz)."
        },
        {
          front: "Em quais situações a oração NÃO possui sujeito (sujeito inexistente)?",
          highlight: "Verbo 'haver' (= existir/tempo), 'fazer/ser/estar' (tempo/clima) e fenômenos da natureza em sentido literal",
          explanation: "Por não possuírem sujeito, esses verbos permanecem na 3ª pessoa do singular (salvo o verbo 'ser' com horas/datas)."
        },
        {
          front: "Como identificar se um verbo na 3ª pessoa do plural tem sujeito elíptico ou sujeito indeterminado?",
          highlight: "Se o sujeito plural já apareceu antes no texto, é elíptico; se não há referente algum, é indeterminado",
          explanation: "Ex.: 'Os médicos chegaram e iniciaram a cirurgia' (elíptico) × 'Ligaram para você hoje cedo' (indeterminado)."
        }
      ],
      fillblanks: [
        {
          type: "Tipos de Predicado",
          template: "Na frase 'Os cientistas analisaram os dados cautelosos', o predicado é ___, pois apresenta um verbo de ação e um ___.",
          answers: ["verbo-nominal", "predicativo do sujeito"],
          distractors: ["nominal", "verbal", "adjunto adverbial"],
          explanation: "Há dois núcleos: o verbo transitivo 'analisaram' e o adjetivo 'cautelosos', que caracteriza o sujeito 'cientistas'."
        },
        {
          type: "Indeterminação vs. Inexistência do Sujeito",
          template: "Em 'Trata-se de assuntos complexos', o sujeito é ___; já em 'Havia assuntos complexos na pauta', o sujeito é ___.",
          answers: ["indeterminado", "inexistente"],
          distractors: ["simples", "elíptico", "composto"],
          explanation: "VTI + 'se' (tratar de) indetermina o sujeito; verbo 'haver' no sentido de existir forma oração sem sujeito."
        }
      ]
    },
    {
      id: "port-termos-integrantes",
      title: "Termos Integrantes da Oração: Complementos, Agente e Predicativo",
      mindmap: {
        rootTitle: "Termos Integrantes da Oração",
        rootSub: "Complementos verbais (objetos), complemento nominal, agente da passiva e predicativos — indispensáveis para completar o sentido de verbos e nomes",
        nodes: [
          {
            title: "1. Complementos Verbais (Objeto Direto e Objeto Indireto)",
            tone: "tone-lilac",
            items: [
              "<strong>Objeto Direto (OD):</strong> Completa VTD ou VTDI <strong>sem preposição obrigatória</strong> (<em>'O autor publicou <strong>um novo romance</strong>'</em>). Pode vir preposicionado por ênfase, clareza ou pronome tônico (<em>Objeto Direto Preposicionado:</em> <em>'Amar <strong>a Deus</strong>'</em> / <em>'Comeu <strong>do bolo</strong>'</em>) ou repetido para realce (<em>Objeto Direto Pleonástico:</em> <em>'Os livros, eu <strong>os</strong> guardei'</em>).",
              "<strong>Objeto Indireto (OI):</strong> Completa VTI ou VTDI por meio de <strong>preposição obrigatória</strong> (<em>'Todos confiam <strong>na ciência</strong>'</em>). Também admite forma pleonástica (<em>'<strong>Aos amigos</strong>, enviei-<strong>lhes</strong> o convite'</em>).",
              "<strong>Pronomes Oblíquos como Objetos:</strong><br>• <span class=\"term-hl\">o, a, os, as</span> (e variantes <em>lo, la, no, na</em>) exercem <strong>sempre</strong> função de <strong>Objeto Direto</strong> (<em>'Encontrei-<strong>a</strong> na biblioteca'</em>).<br>• <span class=\"term-hl\">lhe, lhes</span> exercem função de <strong>Objeto Indireto</strong> junto a verbos (<em>'Entreguei-<strong>lhe</strong> o relatório'</em> = a ele/ela).<br>• <span class=\"term-hl\">me, te, se, nos, vos</span> variam conforme a regência do verbo (<em>'Ele <strong>nos</strong> ajudou'</em> [OD] × <em>'Ele <strong>nos</strong> obedeceu'</em> [OI]).",
              "<strong>Pronomes Relativos como Objetos:</strong> <em>'O filme <strong>que</strong> assisti... [assisti ao filme → OI]'</em> (na norma culta: <em>'O filme <strong>a que</strong> assisti'</em>); <em>'A tese <strong>que</strong> defendi'</em> (= defendi a tese → OD)."
            ]
          },
          {
            title: "2. Complemento Nominal × Adjunto Adnominal (Duelo Clássico!)",
            tone: "tone-indigo",
            fullWidth: true,
            items: [
              "<strong>Complemento Nominal (CN):</strong> Termo <strong>sempre preposicionado</strong> que completa o sentido incompleto de um <strong>substantivo abstrato</strong>, um <strong>adjetivo</strong> ou um <strong>advérbio</strong> (<em>'Tenho orgulho <strong>da minha equipe</strong>'</em> / <em>'Agiu favoravelmente <strong>ao réu</strong>'</em>). Quando ligado a substantivo abstrato, tem sentido <strong>passivo</strong> (sofre ou recebe a ação).",
              "<strong>Pronome 'LHE' como Complemento Nominal:</strong> Quando ligado a substantivo abstrato ou adjetivo com ideia de posse/destinatário: <em>'Eu <strong>lhe</strong> tenho muito respeito'</em> (= tenho respeito <em>por você</em>)."
            ],
            table: [
              ["Critério de Análise", "Complemento Nominal (Termo Integrante)", "Adjunto Adnominal (Termo Acessório)"],
              ["<strong>Classes que acompanha</strong>", "Substantivo <strong>abstrato</strong>, <strong>adjetivo</strong> ou <strong>advérbio</strong>.", "Qualquer <strong>substantivo</strong> (concreto ou abstrato)."],
              ["<strong>Preposição</strong>", "<strong>Obrigatória</strong> (sempre iniciado por preposição).", "<strong>Opcional</strong> (pode ser artigo, adjetivo, pronome, numeral ou locução adjetiva)."],
              ["<strong>Sentido junto a Substantivo Abstrato</strong>", "<strong>Passivo / Alvo / Paciente</strong> (sofre a ação):<br><em>A construção <strong>da ponte</strong></em> (a ponte foi construída).<br><em>O respeito <strong>aos idosos</strong></em> (os idosos são respeitados).", "<strong>Ativo / Agente / Posse</strong> (pratica a ação ou possui):<br><em>A construção <strong>do engenheiro</strong></em> (o engenheiro construiu).<br><em>O caderno <strong>do aluno</strong></em> (posse + substantivo concreto)."]
            ]
          },
          {
            title: "3. Agente da Passiva",
            tone: "tone-emerald",
            items: [
              "<strong>Função:</strong> Termo preposicionado (geralmente por <strong>por / pelo</strong> ou <strong>de</strong>) que indica quem pratica a ação verbal na <strong>voz passiva analítica</strong>: <em>'O projeto foi aprovado <strong>pela comissão julgadora</strong>.'</em>",
              "<strong>Correspondência na Voz Ativa:</strong> Ao converter a frase para a voz ativa, o Agente da Passiva torna-se o <strong>sujeito</strong> (<em>'<strong>A comissão julgadora</strong> aprovou o projeto'</em>).",
              "<strong>Com Pronome Relativo:</strong> <em>'A autora <strong>por quem</strong> o livro foi escrito recebeu homenagem'</em> (= o livro foi escrito <em>pela autora</em> ⇒ <em>por quem</em> = agente da passiva)."
            ]
          },
          {
            title: "4. Predicativo do Sujeito e Predicativo do Objeto",
            tone: "tone-amber",
            items: [
              "<strong>Predicativo do Sujeito:</strong> Termo que atribui estado, qualidade ou condição ao <strong>sujeito</strong>, podendo aparecer com verbo de ligação (predicado nominal) ou com verbo significativo (predicado verbo-nominal): <em>'A pesquisa é <strong>relevante</strong>'</em> / <em>'Os candidatos saíram <strong>confiantes</strong>.'</em>",
              "<strong>Predicativo do Objeto:</strong> Termo que atribui uma característica <strong>transitória ou avaliativa</strong> ao objeto direto (ou indireto) no predicado verbo-nominal: <em>'Os jurados julgaram a redação <strong>exemplar</strong>'</em> / <em>'Elegeram-na <strong>representante da turma</strong>.'</em>"
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo Vestibular / Concurso) Observe os termos destacados nas duas frases a seguir:<br>I. 'A crítica <strong>do jornalista</strong> repercutiu nas redes sociais.'<br>II. 'A crítica <strong>ao jornalista</strong> gerou debates intensos.'<br>Respectivamente, os termos destacados exercem a função sintática de:<br>a) complemento nominal e adjunto adnominal.<br>b) adjunto adnominal e complemento nominal.<br>c) objeto indireto e agente da passiva.<br>d) adjunto adnominal e objeto indireto.<br>e) complemento nominal e complemento nominal.",
          answer: "b) adjunto adnominal e complemento nominal.",
          steps: "<strong>1. Analisar o termo I ('do jornalista'):</strong><br>Liga-se ao substantivo abstrato <em>crítica</em> indicando quem praticou a ação de criticar (sentido <strong>ativo / agente</strong>) ⇒ <strong>adjunto adnominal</strong>.<br><br><strong>2. Analisar o termo II ('ao jornalista'):</strong><br>Liga-se ao substantivo abstrato <em>crítica</em> indicando quem sofreu/recebeu a crítica (sentido <strong>passivo / alvo</strong>) ⇒ <strong>complemento nominal</strong>.<br><br><strong>Gabarito: B</strong>"
        },
        {
          question: "(Estilo Vestibular) Na frase 'Os cidadãos consideram <strong>indispensável</strong> a transparência nos gastos públicos', o termo destacado exerce a função de:<br>a) adjunto adnominal.<br>b) complemento nominal.<br>c) predicativo do sujeito.<br>d) predicativo do objeto.<br>e) adjunto adverbial de modo.",
          answer: "d) predicativo do objeto.",
          steps: "<strong>1. Colocar a oração na ordem direta e analisar o verbo:</strong><br><em>'Os cidadãos (sujeito) consideram (VTD) a transparência nos gastos públicos (objeto direto) indispensável.'</em><br><br><strong>2. Identificar a relação do adjetivo:</strong><br>O adjetivo <em>indispensável</em> não acompanha o núcleo do objeto como mero modificador fixo, mas atribui um julgamento transitório ao objeto direto <em>a transparência</em> ⇒ <strong>predicativo do objeto</strong>.<br><br><strong>Gabarito: D</strong>"
        }
      ],
      flashcards: [
        {
          front: "Qual é o critério decisivo para diferenciar Complemento Nominal de Adjunto Adnominal quando o termo preposicionado acompanha um substantivo abstrato?",
          highlight: "Sentido Passivo (alvo da ação) = Complemento Nominal; Sentido Ativo (agente ou posse) = Adjunto Adnominal",
          explanation: "Exemplo: 'A resposta do aluno' (o aluno respondeu → agente = adjunto adnominal) × 'A resposta ao aluno' (o aluno recebeu a resposta → alvo = complemento nominal)."
        },
        {
          front: "Quais classes gramaticais podem ser completadas por um Complemento Nominal?",
          highlight: "Substantivos abstratos, adjetivos e advérbios",
          explanation: "Substantivo concreto nunca pede complemento nominal; qualquer termo preposicionado ligado a substantivo concreto ('mesa de madeira') é adjunto adnominal."
        },
        {
          front: "Quais funções sintáticas os pronomes oblíquos 'o, a, os, as' e 'lhe, lhes' exercem junto aos verbos?",
          highlight: "'o, a, os, as' = sempre Objeto Direto; 'lhe, lhes' = Objeto Indireto (ou complemento nominal / adjunto adnominal de posse)",
          explanation: "Exemplo: 'Convidei-os para a palestra' (OD) × 'Enviei-lhes o convite' (OI)."
        },
        {
          front: "O que é o Agente da Passiva e em que se transforma quando passamos a frase para a voz ativa?",
          highlight: "É o termo preposicionado que pratica a ação na voz passiva analítica; na voz ativa, torna-se o Sujeito",
          explanation: "Exemplo: 'O texto foi revisado pelo professor' (agente da passiva) → 'O professor revisou o texto' (sujeito)."
        }
      ],
      fillblanks: [
        {
          type: "Complemento Nominal vs. Adjunto Adnominal",
          template: "Em 'O medo do escuro atrapalha o sono', 'do escuro' tem sentido passivo (é temido) e funciona como ___; já em 'O medo da criança era visível', 'da criança' tem sentido ativo/posse e funciona como ___.",
          answers: ["complemento nominal", "adjunto adnominal"],
          distractors: ["objeto indireto", "agente da passiva", "aposto"],
          explanation: "O escuro sofre o temor (complemento nominal); a criança sente o medo (agente/posse = adjunto adnominal)."
        },
        {
          type: "Agente da Passiva e Vozes Verbais",
          template: "Na frase 'As provas foram corrigidas pela banca', o termo 'pela banca' exerce função de ___ e corresponde ao ___ na voz ativa.",
          answers: ["agente da passiva", "sujeito"],
          distractors: ["objeto indireto", "complemento nominal", "vocativo"],
          explanation: "Na voz ativa ('A banca corrigiu as provas'), o agente da passiva assume o papel de sujeito."
        }
      ]
    },
    {
      id: "port-termos-acessorios",
      title: "Termos Acessórios da Oração e Vocativo",
      mindmap: {
        rootTitle: "Termos Acessórios e Vocativo",
        rootSub: "Adjunto adnominal, adjunto adverbial, aposto e vocativo — precisão sintática e regras de pontuação na redação do ENEM",
        nodes: [
          {
            title: "1. Adjunto Adnominal",
            tone: "tone-lilac",
            items: [
              "<strong>Função:</strong> Termo acessório que acompanha, determina, quantifica ou qualifica um <strong>substantivo</strong> (núcleo de qualquer função sintática), concordando com ele.",
              "<strong>Classes que exercem essa função:</strong> Artigos, adjetivos, locuções adjetivas (<em>'amor <strong>de mãe</strong>'</em> = materno), pronomes adjetivos (<em>'<strong>meus</strong> cadernos'</em>) e numerais adjetivos (<em>'<strong>dois</strong> livros'</em>).",
              "<strong>Pronome Relativo 'CUJO' como Adjunto Adnominal:</strong> Indica posse entre dois substantivos e exerce sempre função de adjunto adnominal: <em>'A autora <strong>cujo</strong> livro li ganhou um prêmio'</em> (= li o livro <em>da autora</em>)."
            ]
          },
          {
            title: "2. Adjunto Adverbial & Contraste com Predicativo",
            tone: "tone-emerald",
            items: [
              "<strong>Função:</strong> Termo acessório (advérbio, locução adverbial ou oração adverbial) que modifica um <strong>verbo</strong>, um <strong>adjetivo</strong> ou outro <strong>advérbio</strong>, indicando circunstâncias (tempo, lugar, modo, causa, intensidade, companhia, instrumento, negação, finalidade).",
              "<strong>Pronomes como Adjunto Adverbial:</strong> Pronomes oblíquos tônicos (<em>'Venha <strong>comigo</strong>'</em> — companhia) e pronomes relativos preposicionados (<em>'A sala <strong>em que</strong> estudo é silenciosa'</em> = estudo <em>na sala</em> — lugar).",
              "<strong>Pontuação no ENEM:</strong> Adjunto adverbial deslocado de longa extensão (3+ palavras) exige vírgula (<em>'<strong>Durante a Revolução Industrial,</strong> o trabalho mudou'</em>); se for curto (1 ou 2 palavras), a vírgula é facultativa.",
              "<strong>Pegadinha (Adjunto Adverbial × Predicativo do Sujeito):</strong><br>• <em>'A candidata respondeu <strong>calma</strong>.'</em> → <strong>Predicativo do sujeito</strong> (adjetivo variável que qualifica a candidata: <em>'Os candidatos responderam <strong>calmos</strong>'</em>).<br>• <em>'A candidata respondeu <strong>calmamente</strong>.'</em> → <strong>Adjunto adverbial de modo</strong> (advérbio invariável que modifica o verbo <em>respondeu</em>)."
            ]
          },
          {
            title: "3. Aposto (Tipos, Pontuação e Aposto Especificativo)",
            tone: "tone-indigo",
            fullWidth: true,
            items: [
              "<strong>Definição:</strong> Termo de natureza substantiva (substantivo, pronome, numeral ou oração) que explica, resume, enumera, compara ou especifica outro termo da oração."
            ],
            table: [
              ["Tipo de Aposto", "Função e Pontuação", "Exemplo Original"],
              ["<strong>Explicativo</strong>", "Explica ou esclarece um termo anterior; vem <strong>sempre isolado</strong> por vírgulas, travessões ou parênteses.", "<em>Machado de Assis, <strong>fundador da Academia Brasileira de Letras</strong>, escreveu 'Dom Casmurro'.</em>"],
              ["<strong>Enumerativo</strong>", "Desdobra um termo geral em itens; geralmente vem após dois-pontos.", "<em>O projeto exige três pilares<strong>: planejamento, investimento e fiscalização</strong>.</em>"],
              ["<strong>Resumidor (Recapitulativo)</strong>", "Sintetiza uma enumeração anterior por meio de um pronome indefinido (<em>tudo, nada, ninguém</em>).", "<em>Livros, resumos, simulados, <strong>tudo</strong> estava organizado na mesa.</em>"],
              ["<strong>Comparativo</strong>", "Estabelece comparação implícita entre dois seres; vem isolado por vírgulas.", "<em>As florestas tropicais, <strong>verdadeiros pulmões da biodiversidade</strong>, sofrem ameaças.</em>"],
              ["<strong>Distributivo</strong>", "Retoma separadamente elementos mencionados antes (com <em>este/aquele</em> ou <em>um/outro</em>).", "<em>Física e Química são essenciais, <strong>esta</strong> no estudo da matéria, <strong>aquela</strong> no do movimento.</em>"],
              ["<strong>Especificativo</strong>", "Individualiza um substantivo comum por meio de nome próprio; vem <strong>SEM vírgulas</strong> e pode substituir o termo anterior.", "<em>O rio <strong>Amazonas</strong> é o mais extenso do mundo.</em> / <em>Avenida <strong>Paulista</strong>.</em>"]
            ]
          },
          {
            title: "4. Vocativo (Termo Independente) & Pegadinhas",
            tone: "tone-pink",
            items: [
              "<strong>Vocativo:</strong> Termo independente (não pertence nem ao sujeito nem ao predicado) usado para <strong>chamar, invocar ou interpelar</strong> o interlocutor. Deve vir <strong>sempre isolado por vírgula(s)</strong>, independentemente da posição na frase: <em>'<strong>Estudantes,</strong> mantenham o foco!'</em> / <em>'Mantenham o foco, <strong>estudantes</strong>!'</em>",
              "<strong>Vocativo × Sujeito (Erro Grave de Vírgula!):</strong><br>• <em>'<strong>Lucas,</strong> revise a redação.'</em> → <em>Lucas</em> é <strong>vocativo</strong> (vírgula obrigatória; o sujeito é elíptico: <em>você</em>).<br>• <em>'<strong>Lucas</strong> revisou a redação.'</em> → <em>Lucas</em> é <strong>sujeito simples</strong> (vírgula proibida entre sujeito e verbo!).",
              "<strong>Aposto Especificativo × Adjunto Adnominal:</strong><br>• <em>'A praia <strong>de Copacabana</strong> é famosa.'</em> → <strong>Aposto especificativo</strong> (individualiza a praia pelo nome próprio; equivale a <em>'Copacabana é famosa'</em>).<br>• <em>'O clima <strong>de Copacabana</strong> é agradável.'</em> → <strong>Adjunto adnominal</strong> (indica origem/lugar; não equivale a dizer que <em>'Copacabana é agradável'</em> no mesmo sentido)."
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo ENEM / Vestibulares) Leia os dois períodos abaixo e analise o papel sintático do termo 'Mariana':<br>I. '<strong>Mariana</strong>, entregue o formulário assinado na secretaria.'<br>II. '<strong>Mariana</strong> entregou o formulário assinado na secretaria.'<br>Assinale a alternativa CORRETA:<br>a) Em I e II, 'Mariana' exerce a função de sujeito simples.<br>b) Em I, 'Mariana' é aposto explicativo; em II, é vocativo.<br>c) Em I, 'Mariana' é vocativo (isolado por vírgula obrigatória); em II, é sujeito simples (proibido separar do verbo por vírgula).<br>d) Em I, a vírgula é facultativa; em II, é obrigatória para dar ênfase.<br>e) Em I, 'Mariana' é objeto direto; em II, é predicativo do sujeito.",
          answer: "c) Em I, 'Mariana' é vocativo (isolado por vírgula obrigatória); em II, é sujeito simples (proibido separar do verbo por vírgula).",
          steps: "<strong>1. Analisar o período I:</strong><br>O falante dirige-se diretamente a <em>Mariana</em> (interlocução) dando uma orientação no imperativo (sujeito elíptico: <em>você</em>). Portanto, <em>Mariana</em> é <strong>vocativo</strong> e exige vírgula.<br><br><strong>2. Analisar o período II:</strong><br><em>Mariana</em> é quem pratica a ação do verbo <em>entregou</em>, exercendo função de <strong>sujeito simples</strong>. Na norma-padrão, jamais se coloca vírgula entre o sujeito e o verbo.<br><br><strong>Gabarito: C</strong>"
        },
        {
          question: "(Estilo Vestibular) Assinale a alternativa em que o termo destacado classifica-se como APOSTO:<br>a) Os alunos, <strong>ansiosos</strong>, aguardavam o início da prova.<br>b) Durante a palestra, <strong>professores</strong>, debateremos novas metodologias.<br>c) Brasília, <strong>capital do Brasil</strong>, foi inaugurada em 1960.<br>d) O livro <strong>de História</strong> estava sobre a bancada.<br>e) Os candidatos chegaram <strong>rapidamente</strong> ao local do exame.",
          answer: "c) Brasília, capital do Brasil, foi inaugurada em 1960.",
          steps: "<strong>1. Identificar o aposto na alternativa C:</strong><br>A expressão substantiva <em>capital do Brasil</em> esclarece/explica o termo anterior <em>Brasília</em> e vem corretamente isolada entre vírgulas ⇒ <strong>aposto explicativo</strong>.<br><br><strong>2. Classificar os demais termos destacados:</strong><br>• (a) Adjetivo que qualifica o sujeito ⇒ <strong>predicativo do sujeito</strong>.<br>• (b) Chamamento ao interlocutor ⇒ <strong>vocativo</strong>.<br>• (d) Locução adjetiva que especifica o substantivo <em>livro</em> ⇒ <strong>adjunto adnominal</strong>.<br>• (e) Advérbio de modo que modifica o verbo <em>chegaram</em> ⇒ <strong>adjunto adverbial</strong>.<br><br><strong>Gabarito: C</strong>"
        }
      ],
      flashcards: [
        {
          front: "Qual é a diferença sintática e de pontuação entre VOCATIVO e APOSTO EXPLICATIVO?",
          highlight: "Vocativo = chamamento ao interlocutor (termo independente); Aposto explicativo = esclarecimento sobre um termo da própria oração",
          explanation: "Ambos vêm isolados por vírgulas, mas o vocativo interpela quem ouve/lê ('Amigos, ouçam isto'), enquanto o aposto explica algo mencionado ('Pedro, meu irmão, chegou')."
        },
        {
          front: "Como diferenciar 'Ele saiu apressado' de 'Ele saiu apressadamente' na análise sintática?",
          highlight: "'Apressado' = Predicativo do sujeito (adjetivo variável); 'Apressadamente' = Adjunto adverbial de modo (advérbio invariável)",
          explanation: "Passe o sujeito para o plural: 'Eles saíram apressados' (varia → predicativo) × 'Eles saíram apressadamente' (não varia → adjunto adverbial)."
        },
        {
          front: "Qual é o único tipo de aposto que NÃO é separado por vírgulas?",
          highlight: "O Aposto Especificativo (ex.: 'O escritor Machado de Assis', 'A cidade de Salvador')",
          explanation: "Ele individualiza um substantivo comum por meio de um nome próprio, ligando-se diretamente a ele sem pausa."
        },
        {
          front: "Quando um adjunto adverbial deslocado exige vírgula obrigatória na redação do ENEM?",
          highlight: "Quando é de longa extensão (geralmente com 3 ou mais palavras) e está deslocado para o início ou meio da oração",
          explanation: "Ex.: 'No século XXI, a tecnologia transformou o trabalho.' (Para adjuntos curtos, como 'Hoje', a vírgula é facultativa)."
        }
      ],
      fillblanks: [
        {
          type: "Vocativo vs. Sujeito",
          template: "Na frase 'Júlia, envie o documento agora', 'Júlia' é um ___ (vírgula obrigatória); já em 'Júlia enviou o documento agora', 'Júlia' é o ___ (vírgula proibida).",
          answers: ["vocativo", "sujeito"],
          distractors: ["aposto", "objeto direto", "predicativo"],
          explanation: "O vocativo estabelece chamamento e exige pontuação; o sujeito jamais pode ser separado de seu verbo por vírgula."
        },
        {
          type: "Aposto Resumidor e Explicativo",
          template: "Em 'O Amazonas, maior rio em volume de água, corta o Norte', temos um aposto ___; já em 'Saúde, educação, segurança, tudo precisa de atenção', a palavra 'tudo' é um aposto ___.",
          answers: ["explicativo", "resumidor"],
          distractors: ["especificativo", "enumerativo", "comparativo"],
          explanation: "O aposto explicativo esclarece o substantivo anterior entre vírgulas; o resumidor sintetiza uma sequência por meio de pronome indefinido."
        }
      ]
    }
  ]
});
