/* ============================================================================
   MATÉRIA: Geografia
   Para adicionar novos tópicos, basta inserir blocos { ... } em topics: [ ]
   ============================================================================ */
STUDY_DATA.push({
  id: "geografia",
  name: "Geografia",
  icon: "🌍",
  accent: "#7E5AA6",
  accentBg: "#ECE3F5",
  topics: [
    {
      id: "geo-fusos",
      title: "Fusos Horários e Linha de Data",
      mindmap: {
        rootTitle: "FUSOS HORÁRIOS & LINHA INTERNACIONAL DE DATA",
        rootSub: "Baseado no movimento de Rotação da Terra (360° ÷ 24h = 15° por hora)",
        nodes: [
          {
            title: "Referência: GMT / UTC (0°)",
            tone: "tone-lilac",
            items: [
              "<strong>Meridiano de Greenwich (0°):</strong> Marco inicial em Londres.",
              "<strong>Para Leste (+):</strong> Horas <span class='term-hl'>aumentam</span> (Sol nasce primeiro).",
              "<strong>Para Oeste (-):</strong> Horas <span class='term-hl'>diminuem</span> (horas atrasadas)."
            ]
          },
          {
            title: "Linha Internacional de Data (180°)",
            tone: "tone-pink",
            items: [
              "Antimeridiano de Greenwich (no Oceano Pacífico).",
              "Cruzar de <strong>Oeste → Leste</strong> (Japão → EUA): <span class='term-hl'>Ganha 1 dia</span> (volta no calendário).",
              "Cruzar de <strong>Leste → Oeste</strong> (EUA → Japão): <span class='term-hl'>Perde 1 dia</span> (avança no calendário)."
            ]
          },
          {
            title: "Os 4 Fusos do Brasil (Todos a Oeste)",
            tone: "tone-amber",
            table: [
              ["Fuso", "Meridiano", "Abrangência"],
              ["UTC -2", "30° O", "Ilhas oceânicas (Noronha)"],
              ["UTC -3", "45° O", "Brasília (Sul, SE, NE, GO, DF, TO, PA, AP)"],
              ["UTC -4", "60° O", "MT, MS, RO, RR e maior parte do AM"],
              ["UTC -5", "75° O", "Acre e extremo oeste do AM"]
            ]
          },
          {
            title: "Passo a Passo de Resolução",
            tone: "tone-emerald",
            items: [
              "<strong>1. Graus:</strong> Hemisférios iguais = subtrai; diferentes = soma.",
              "<strong>2. Horas:</strong> Divide o resultado por <span class='term-hl'>15°</span>.",
              "<strong>3. Sentido:</strong> Destino a Leste = soma horas; Oeste = subtrai.",
              "<strong>4. Viagem:</strong> Sempre <span class='term-hl'>some o tempo de voo</span> ao final."
            ]
          },
          {
            title: "Esquema Visual: Meridianos, Greenwich e Fusos do Brasil",
            tone: "tone-indigo",
            fullWidth: true,
            diagramKey: "geo-fusos-visual"
          }
        ]
      },
      practice: [
        {
          question: "Um avião decola de Brasília (45° O) às 10h rumo a Roma (15° L) em um voo de 11 horas. A que horas locais ele pousará em Roma?",
          answer: "Às 1h da manhã do dia seguinte.",
          steps: "1) Hemisférios opostos → soma: 45° + 15° = 60°. 2) Diferença de fuso: 60° ÷ 15° = 4 h. 3) Roma fica a Leste → soma: 10h + 4h = 14h. 4) Soma o voo: 14h + 11h = 25h → 1h do dia seguinte."
        },
        {
          question: "Quando são 15h em Brasília (UTC -3), que horas são em Rio Branco, no Acre (UTC -5)?",
          answer: "13h",
          steps: "Ambos estão a Oeste de Greenwich. A diferença é de 2 horas; subtraindo: 15h - 2h = 13h."
        }
      ],
      flashcards: [
        {
          front: "Quantos graus de longitude correspondem a 1 hora no sistema de fusos horários?",
          highlight: "15° de longitude",
          explanation: "Resulta da divisão de 360° pelas 24 horas do dia."
        },
        {
          front: "Ao viajar para LESTE, as horas aumentam ou diminuem?",
          highlight: "Aumentam (+)",
          explanation: "A Terra gira de Oeste para Leste, fazendo o Sol nascer primeiro a Leste."
        },
        {
          front: "O que acontece ao cruzar a Linha Internacional de Data (180°) de Leste para Oeste?",
          highlight: "Avança 1 dia (perde-se um dia)",
          explanation: "Exemplo: sair dos EUA rumo ao Japão avança o calendário em 1 dia."
        },
        {
          front: "Quantos fusos horários oficiais o Brasil possui?",
          highlight: "4 fusos horários (todos a Oeste de Greenwich)",
          explanation: "Vão de UTC -2 a UTC -5."
        }
      ],
      fillblanks: [
        {
          type: "Cálculo da rotação",
          template: "A Terra completa ___ em 24 horas; portanto, 360° ÷ 24 h = ___ por fuso horário.",
          answers: ["360°", "15°"],
          distractors: ["180°", "30°", "12°"],
          explanation: "Cada fuso teórico corresponde a 15° de longitude."
        },
        {
          type: "Fusos do Brasil",
          template: "O Horário Oficial de Brasília corresponde ao fuso ___, centrado no meridiano de ___.",
          answers: ["UTC -3", "45° Oeste"],
          distractors: ["UTC -2", "60° Oeste", "45° Leste"],
          explanation: "É a referência legal da maior parte do território brasileiro."
        }
      ],
      vestibular: [
        {
          statement: "Se um voo parte de uma cidade no fuso UTC -3 às 8h, em que horário local chegará a uma cidade no fuso UTC 0 supondo viagem instantânea?",
          options: ["5h", "8h", "11h", "12h", "14h"],
          correctIndex: 2,
          explanation: "UTC 0 está 3 horas à frente de UTC -3: 8h + 3h = 11h."
        },
        {
          statement: "Ao atravessar a Linha Internacional de Data (LID) de leste para oeste no Pacífico, o viajante deve:",
          options: [
            "subtrair 24 horas e atrasar o calendário em um dia.",
            "avançar o calendário em um dia.",
            "manter a mesma data e alterar o ano.",
            "subtrair 12 horas sem mudar o dia.",
            "somar 3 horas por causa de Greenwich."
          ],
          correctIndex: 1,
          explanation: "Cruzar a <span class='term-hl'>LID</span> de leste para oeste avança um dia no calendário."
        },
        {
          statement: "Quando são 15h em Brasília (UTC -3), que horas são em uma cidade a 60° Leste (UTC +4)?",
          options: ["11h", "17h", "19h", "22h", "23h"],
          correctIndex: 3,
          explanation: "A diferença entre +4 e -3 é 7 horas: 15h + 7h = 22h."
        },
        {
          statement: "Qual é a armadilha mais comum ao calcular mudança de data em viagens transpacíficas?",
          options: [
            "Multiplicar longitude por 24.",
            "Inverter o sentido da LID ou misturar tempo de voo com diferença de fuso.",
            "Considerar a LID sobre o meridiano de 0°.",
            "Aplicar o fuso de Brasília duas vezes.",
            "Ignorar a rotação terrestre."
          ],
          correctIndex: 1,
          explanation: "Separe sempre <span class='term-hl'>diferença de fuso</span>, sentido da LID e duração do voo."
        },
        {
          statement: "Em uma transmissão simultânea entre Rio (UTC -3, 21h de terça) e Tóquio (UTC +9), o horário em Tóquio é:",
          options: ["9h de terça", "21h de terça", "9h de quarta", "3h de quarta", "15h de quarta"],
          correctIndex: 2,
          explanation: "São 12 horas à frente: 21h + 12h = 9h do dia seguinte."
        }
      ]
    },
    {
      id: "geo-sol",
      title: "Orientação Geográfica e Posição do Sol",
      mindmap: {
        rootTitle: "ORIENTAÇÃO GEOGRÁFICA & POSIÇÃO APARENTE DO SOL",
        rootSub: "Rosa dos Ventos, horário do dia, latitude e trópicos",
        nodes: [
          {
            title: "1. Rosa dos Ventos & Direção",
            tone: "tone-lilac",
            items: [
              "<strong>Leste / Oeste:</strong> Oriental <span class='term-hl'>(Nascente)</span>; Ocidental <span class='term-hl'>(Poente)</span>.",
              "<strong>Norte / Sul:</strong> Setentrional / Boreal; Meridional / Austral.",
              "Desenhe a cruz cardeal e gire o sentido do deslocamento antes de decidir esquerda ou direita."
            ]
          },
          {
            title: "2. Eixo Leste–Oeste (Horário)",
            tone: "tone-amber",
            items: [
              "<strong>Manhã:</strong> Sol mais a <span class='term-hl'>Leste</span>.",
              "<strong>Meio-dia:</strong> Ponto mais alto (zênite).",
              "<strong>Tarde:</strong> Sol caminha para <span class='term-hl'>Oeste</span>."
            ]
          },
          {
            title: "3. Eixo Norte–Sul (Latitude vs. Trópicos)",
            tone: "tone-pink",
            items: [
              "Incidência perpendicular apenas entre os <span class='term-hl'>Trópicos (23°27' N e S)</span>.",
              "<strong>Abaixo de 23°27' S:</strong> Sol sempre deslocado ao <span class='term-hl'>Norte</span>.",
              "<strong>Acima de 23°27' N:</strong> Sol sempre deslocado ao <span class='term-hl'>Sul</span>."
            ]
          },
          {
            title: "Esquema Visual: Trópicos, Incidência Solar e Rosa dos Ventos",
            tone: "tone-emerald",
            fullWidth: true,
            diagramKey: "geo-sol-visual"
          }
        ]
      },
      practice: [
        {
          question: "Em Porto Alegre (30° S), para qual face deve ficar uma janela que busque maior insolação no inverno?",
          answer: "Para a face Norte.",
          steps: "Abaixo do Trópico de Capricórnio, o Sol permanece deslocado para o Norte ao longo do ano."
        }
      ],
      flashcards: [
        {
          front: "Quais são os sinônimos de Norte e Sul?",
          highlight: "Norte (Setentrional/Boreal) • Sul (Meridional/Austral)",
          explanation: "Leste é Oriental e Oeste é Ocidental."
        },
        {
          front: "Em Curitiba (25° S), onde o Sol aparece ao longo do ano?",
          highlight: "Sempre deslocado para o Norte",
          explanation: "A cidade está ao sul do Trópico de Capricórnio."
        }
      ],
      fillblanks: [
        {
          type: "Horário do dia",
          template: "Pela manhã, o Sol está a ___; à tarde, desloca-se para ___.",
          answers: ["Leste", "Oeste"],
          distractors: ["Norte", "Sul"],
          explanation: "Movimento aparente de Leste para Oeste."
        }
      ],
      vestibular: [
        {
          statement: "No hemisfério sul extratropical, ao meio-dia solar, um observador voltado para o norte tem o Sol:",
          options: [
            "exatamente às suas costas, ao sul.",
            "à sua esquerda, a oeste.",
            "à sua direita, a leste.",
            "no horizonte oeste.",
            "no polo austral."
          ],
          correctIndex: 0,
          explanation: "Em latitudes ao sul de Capricórnio, a culminação solar ocorre ao <span class='term-hl'>norte</span>."
        },
        {
          statement: "Durante o movimento aparente diário, o Sol nasce aproximadamente a:",
          options: ["sul", "norte", "leste", "oeste", "zênite"],
          correctIndex: 2,
          explanation: "A rotação de oeste para leste define o nascente a <span class='term-hl'>leste</span>."
        },
        {
          statement: "Se a sombra ao meio-dia aponta para o sul (fora da faixa tropical), o observador está em:",
          options: [
            "hemisfério norte.",
            "hemisfério sul.",
            "equinócio equatorial.",
            "círculo polar à meia-noite.",
            "longitude 0°."
          ],
          correctIndex: 1,
          explanation: "Sombra para o sul indica incidência vinda do <span class='term-hl'>norte</span>."
        },
        {
          statement: "No solstício de junho, qual erro aparece ao afirmar que o Sol nasce a noroeste e se põe a sudoeste em latitudes subtropicais?",
          options: [
            "O nascente desloca-se para nordeste e o poente para noroeste.",
            "O Sol nasce a sudeste e se põe a sudoeste no inverno austral.",
            "Não há mudança sazonal.",
            "O Sol fica ao sul o dia inteiro.",
            "A declinação é nula."
          ],
          correctIndex: 0,
          explanation: "A sazonalidade altera os pontos de nascente e poente ao longo do ano."
        },
        {
          statement: "Se às 6h a sombra de uma árvore aponta para oeste, o Sol está a:",
          options: ["oeste", "leste", "sul", "norte", "nadir"],
          correctIndex: 1,
          explanation: "A <span class='term-hl'>sombra</span> projeta-se no sentido oposto à fonte de luz."
        }
      ]
    },
    {
      id: "geo-cartografia",
      title: "Cartografia",
      mindmap: {
        rootTitle: "Cartografia",
        rootSub: "Coordenadas, projeções, escalas, mapas temáticos, curvas de nível e geotecnologias",
        nodes: [
          {
            title: "Coordenadas Geográficas",
            tone: "tone-lilac",
            fullWidth: true,
            items: [
              "<strong>Latitude:</strong> 0° a 90° a partir do <span class='term-hl'>Equador</span>.",
              "<strong>Longitude:</strong> 0° a 180° a partir de <span class='term-hl'>Greenwich</span>."
            ]
          },
          {
            title: "Projeções Cartográficas",
            tone: "tone-indigo",
            fullWidth: true,
            table: [
              ["Projeção", "Preservação", "Uso principal"],
              ["Mercator (cilíndrica)", "Formas / ângulos", "Navegação; exagera áreas em altas latitudes."],
              ["Peters (cilíndrica)", "Áreas", "Proporção territorial; deforma formas."],
              ["Cônica", "Médias latitudes", "Áreas temperadas."],
              ["Plana / Azimutal", "Polos / centro", "Geopolítica e rotas polares."],
              ["Afilática", "Equilíbrio geral", "Planisférios didáticos."]
            ]
          },
          {
            title: "Escalas e Curvas de Nível",
            tone: "tone-emerald",
            items: [
              "<strong>Escala:</strong> Denominador menor = escala maior (mais detalhes); corte 5 zeros para passar de cm a km.",
              "<strong>Curvas de nível:</strong> Linhas próximas = relevo íngreme; afastadas = declividade suave."
            ],
            formula: "D = d × E  |  d = D / E  |  E = D / d"
          },
          {
            title: "Geotecnologias e Mapas Temáticos",
            tone: "tone-amber",
            items: [
              "<strong>Sensoriamento remoto:</strong> Passivo usa <span class='term-hl'>albedo</span>; ativo (radar) emite energia própria.",
              "<strong>SIG:</strong> Cruza camadas de dados espaciais.",
              "<strong>Anamorfose:</strong> Deforma áreas proporcionalmente a um dado estatístico."
            ]
          }
        ]
      },
      practice: [
        {
          question: "Em um mapa 1:1.000.000, 6 cm equivalem a qual distância real?",
          answer: "60 km",
          steps: "6 × 1.000.000 = 6.000.000 cm ÷ 100.000 = 60 km."
        }
      ],
      flashcards: [
        {
          front: "Qual a diferença entre Mercator e Peters?",
          highlight: "Mercator = conforme; Peters = equivalente",
          explanation: "Conforme preserva ângulos; equivalente preserva áreas."
        },
        {
          front: "1:10.000 é escala maior ou menor que 1:1.000.000?",
          highlight: "Escala maior",
          explanation: "Menor denominador indica menor redução e mais detalhes."
        }
      ],
      fillblanks: [
        {
          type: "Curvas de nível",
          template: "Curvas de nível muito próximas indicam ___ declividade; sensoriamento passivo depende do ___.",
          answers: ["alta", "albedo"],
          distractors: ["baixa", "magnetismo"],
          explanation: "A proximidade das isoípsas indica encosta mais íngreme."
        }
      ],
      vestibular: [
        {
          statement: "Em um mapa 1:250.000, 1 cm equivale a:",
          options: ["250 m", "2,5 km", "25 km", "250 km", "2.500 km"],
          correctIndex: 1,
          explanation: "250.000 cm equivalem a <span class='term-hl'>2,5 km</span>."
        },
        {
          statement: "A projeção cilíndrica conforme de Mercator destaca-se por:",
          options: [
            "preservar áreas em altas latitudes.",
            "preservar formas e ângulos, com exagero de áreas polares.",
            "eliminar todas as distorções.",
            "representar apenas o hemisfério sul.",
            "dispensar paralelos."
          ],
          correctIndex: 1,
          explanation: "A conformidade favorece a navegação, mas distorce áreas em <span class='term-hl'>altas latitudes</span>."
        },
        {
          statement: "Em uma anamorfose de PIB, um país pequeno pode parecer maior porque:",
          options: [
            "a escala mudou para milhas.",
            "a área foi proporcionalizada ao dado temático.",
            "o Equador foi deslocado.",
            "não há legenda.",
            "a altitude foi invertida."
          ],
          correctIndex: 1,
          explanation: "A <span class='term-hl'>anamorfose</span> reescala o território conforme o indicador."
        },
        {
          statement: "Sensores ativos (radares) são vantajosos sobre áreas nubladas porque:",
          options: [
            "dependem apenas do Sol.",
            "emitem energia própria e operam de dia ou à noite.",
            "não usam coordenadas.",
            "medem apenas batimetria.",
            "substituem escalas."
          ],
          correctIndex: 1,
          explanation: "Sensores <span class='term-hl'>ativos</span> independem da iluminação solar direta."
        },
        {
          statement: "Curvas de nível muito próximas indicam:",
          options: [
            "planície homogênea.",
            "relevo íngreme / alta declividade.",
            "fundo oceânico plano.",
            "ausência de altitude.",
            "erro de projeção."
          ],
          correctIndex: 1,
          explanation: "Grande variação altimétrica em curta distância caracteriza <span class='term-hl'>alta declividade</span>."
        }
      ]
    },
    {
      id: "geo-atmosfera-dinamica-climatica",
      title: "Atmosfera, Massas de Ar, ENOS e Climas",
      mindmap: {
        rootTitle: "ATMOSFERA, MASSAS, ENOS & CLIMAS",
        rootSub: "Camadas, fatores climáticos, umidade, nuvens, circulação geral, ciclones, ENOS e climogramas do Brasil e do mundo",
        nodes: [
          {
            title: "1. Camadas da Atmosfera e Tempo × Clima",
            tone: "tone-lilac",
            fullWidth: true,
            items: [
              "<strong>Composição e funções:</strong> A camada gasosa que envolve a Terra reúne cerca de 78% de <span class='term-hl'>nitrogênio</span>, 21% de <span class='term-hl'>oxigênio</span> e 1% de outros gases (como argônio, vapor d'água e gases do <span class='term-hl'>efeito estufa</span>). Ela protege contra meteoritos, filtra radiações nocivas e retém calor suficiente para manter a vida.",
              "<strong>Camadas verticais:</strong> <span class='term-hl'>Troposfera</span> (até cerca de 12 km; concentra mais de 80% dos gases e quase todos os fenômenos meteorológicos), <span class='term-hl'>Estratosfera</span> (até cerca de 50 km; abriga a camada de ozônio, responsável por absorver raios ultravioleta), <span class='term-hl'>Mesosfera</span> (até cerca de 80 km; registra as menores temperaturas da atmosfera), <span class='term-hl'>Termosfera / Ionosfera</span> (até cerca de 600 km; onde ocorrem as auroras polares e a reflexão de ondas de rádio) e <span class='term-hl'>Exosfera</span> (faixa mais externa, de transição para o espaço).",
              "<strong>Tempo × Clima:</strong> O <span class='term-hl'>tempo atmosférico</span> retrata as condições momentâneas e passageiras do ar em um dia específico. Já o <span class='term-hl'>clima</span> corresponde ao comportamento habitual e recorrente dessas condições ao longo de várias décadas."
            ]
          },
          {
            title: "2. Fatores do Clima e Rios Voadores",
            tone: "tone-indigo",
            items: [
              "<strong>Latitude e zonas térmicas:</strong> Quanto mais afastado do Equador, mais inclinados chegam os raios solares e menores tendem a ser as médias térmicas. Entre os Trópicos (23°27' N e S) está a zona intertropical; entre trópicos e círculos polares (66°33'), as zonas temperadas; acima disso, as zonas glaciais.",
              "<strong>Altitude:</strong> O ar fica mais rarefeito em pontos elevados, retendo menos calor. Por isso, a temperatura média e a pressão atmosférica diminuem conforme se sobe uma serra.",
              "<strong>Maritimidade × Continentalidade e Correntes:</strong> Oceanos demoram mais para aquecer e resfriar, moderando a <span class='term-hl'>amplitude térmica</span> do litoral. No interior dos continentes, os extremos entre verão e inverno são mais acentuados. Já as <span class='term-hl'>correntes marítimas</span> quentes aumentam evaporação e umidade, enquanto correntes frias reduzem a evaporação costeira.",
              "<strong>Vegetação e Rios Voadores:</strong> Florestas densas como a Amazônia devolvem grandes volumes de vapor d'água para o ar pela <span class='term-hl'>evapotranspiração</span>, formando corredores aéreos de umidade (<span class='term-hl'>rios voadores</span>) que alimentam chuvas no Centro-Oeste, Sudeste e Sul do Brasil."
            ]
          },
          {
            title: "3. Pressão, Isóbaras e Circulação Geral",
            tone: "tone-emerald",
            items: [
              "<strong>Pressão atmosférica e isóbaras:</strong> É a força exercida pelo peso da coluna de gases sobre a superfície, geralmente expressa em milibares (mb) ou hectopascais. Em cartas sinóticas, linhas que ligam pontos de igual pressão são chamadas de <span class='term-hl'>isóbaras</span>.",
              "<strong>Alta × Baixa pressão:</strong> Ar frio e denso desce e gera <span class='term-hl'>alta pressão</span> (anticiclone, zona dispersora de ventos). Ar quente e leve sobe e cria <span class='term-hl'>baixa pressão</span> (ciclone, zona receptora de ventos).",
              "<strong>Células de Hadley e ventos alísios:</strong> Na zona equatorial (baixa pressão), o ar sobe, condensa e gera chuvas intensas na <span class='term-hl'>Zona de Convergência Intertropical (ZCIT)</span>. Em altitude, esse ar desloca-se rumo aos trópicos (contra-alísios), desce por volta de 30° de latitude (alta pressão, áreas secas) e retorna ao Equador como <span class='term-hl'>ventos alísios</span> de nordeste e sudeste.",
              "<strong>Brisas e monções:</strong> As brisas mudam diariamente entre o dia (mar para terra) e a noite (terra para mar). No Sul e Sudeste da Ásia, as <span class='term-hl'>monções</span> invertem-se conforme a estação: no verão, sopram do oceano para o continente trazendo muita chuva; no inverno, sopram do continente seco para o mar."
            ]
          },
          {
            title: "4. Umidade, Nuvens e Tipos de Precipitação",
            tone: "tone-amber",
            items: [
              "<strong>Umidade do ar:</strong> A <span class='term-hl'>umidade absoluta</span> mede a quantidade real de vapor em gramas por metro cúbico (g/m³). A <span class='term-hl'>umidade relativa</span> compara esse valor com o máximo que o ar suporta naquela temperatura, chamado de <span class='term-hl'>ponto de saturação</span> (ou ponto de orvalho).",
              "<strong>Tipos de chuva:</strong> A <span class='term-hl'>chuva orográfica</span> (de relevo) ocorre quando o ar úmido sobe a encosta voltada ao mar (<span class='term-hl'>barlavento</span>), esfria e precipita, descendo mais seco no lado oposto (<span class='term-hl'>sotavento</span>). A <span class='term-hl'>convectiva</span> nasce da subida rápida de ar quente e úmido. A <span class='term-hl'>frontal</span> surge no choque entre uma massa de ar frio e uma de ar quente.",
              "<strong>Fenômenos de condensação e congelamento:</strong> O <span class='term-hl'>orvalho</span> é a condensação do vapor sobre superfícies frias. A <span class='term-hl'>geada</span> ocorre quando o vapor se deposita diretamente como cristais de gelo sobre solo e plantas. O <span class='term-hl'>granizo</span> forma-se por gotas congeladas repetidamente em correntes ascendentes dentro de nuvens <span class='term-hl'>cumulonimbus</span>. A <span class='term-hl'>neve</span> origina-se do congelamento do vapor em nuvens muito frias (entre -20 °C e -40 °C), sem derreter antes de atingir o solo.",
              "<strong>Nuvens por altitude:</strong> Altas (cirrus, cirrocumulus e cirrostratus), médias (altocumulus e altostratus), baixas (stratus, stratocumulus e nimbostratus) e de grande desenvolvimento vertical (cumulonimbus)."
            ]
          },
          {
            title: "5. Ciclones, Escala Saffir-Simpson e ENOS",
            tone: "tone-pink",
            fullWidth: true,
            items: [
              "<strong>Furacão, tufão e ciclone tropical:</strong> São o mesmo fenômeno (núcleo de baixa pressão sobre oceanos quentes, organizado pelo <span class='term-hl'>efeito Coriolis</span>), mudando apenas o nome conforme a região: furacão (Atlântico e Pacífico Leste), tufão (Pacífico Oeste) e ciclone tropical (Índico e Pacífico Sul). No Brasil, um caso raro e marcante foi o ciclone Catarina (2004), entre Santa Catarina e Rio Grande do Sul.",
              "<strong>Tornados:</strong> Diferentemente dos grandes ciclones oceânicos, têm diâmetro muito menor, curta duração e ventos extremamente concentrados que descem da base de nuvens de tempestade.",
              "<strong>ENOS (El Niño e La Niña):</strong> Variação periódica da temperatura das águas superficiais do Pacífico Equatorial. No <span class='term-hl'>El Niño</span>, o enfraquecimento dos alísios aquece o oceano, tendendo a deixar o Norte e o Nordeste do Brasil mais secos e a aumentar as frentes frias e chuvas no Sul, além de tornar o inverno do Sudeste e Centro-Oeste mais quente e seco. Na <span class='term-hl'>La Niña</span>, ocorre resfriamento anômalo, invertendo parte desses padrões."
            ],
            table: [
              ["Classificação (Saffir-Simpson)", "Velocidade do Vento", "Observação"],
              ["Depressão tropical", "Menos de 62 km/h", "Sistema organizado de baixa pressão"],
              ["Tempestade tropical", "63 a 118 km/h", "Ventos fortes e chuvas intensas"],
              ["Categoria 1", "119 a 153 km/h", "Início da classificação de furacão"],
              ["Categoria 2", "154 a 177 km/h", "Danos moderados a significativos"],
              ["Categoria 3", "178 a 208 km/h", "Furacão de grande porte"],
              ["Categoria 4", "209 a 251 km/h", "Alto potencial destrutivo"],
              ["Categoria 5", "Igual ou acima de 252 km/h", "Nível máximo da escala"]
            ]
          },
          {
            title: "6. Massas de Ar do Brasil, ZCAS e Climogramas",
            tone: "tone-lilac",
            fullWidth: true,
            items: [
              "<strong>Massas de ar no Brasil:</strong> Uma massa de ar é um grande volume atmosférico com temperatura e umidade relativamente uniformes. Atuam no país: <span class='term-hl'>mEc</span> (equatorial continental, quente e úmida), <span class='term-hl'>mEa</span> (equatorial atlântica, quente e úmida), <span class='term-hl'>mTa</span> (tropical atlântica, quente e úmida), <span class='term-hl'>mTc</span> (tropical continental, quente e seca) e <span class='term-hl'>mPa</span> (polar atlântica, fria e úmida, responsável por frentes frias e friagem no inverno).",
              "<strong>ZCAS:</strong> A <span class='term-hl'>Zona de Convergência do Atlântico Sul</span> é uma extensa faixa persistente de nuvens e chuva que se estende do sul da Amazônia até o Atlântico Sul-Central, no sentido noroeste-sudeste.",
              "<strong>Como ler climogramas:</strong> As colunas (barras) mostram o índice pluviométrico em milímetros (mm) e a linha indica a temperatura média em graus Celsius (°C). Curvas térmicas mais altas em junho e julho indicam o hemisfério norte; mais baixas em junho e julho indicam o hemisfério sul."
            ],
            table: [
              ["Domínio Climático", "Região / Exemplo", "Características Principais"],
              ["Equatorial úmido", "São Gabriel da Cachoeira (AM)", "Quente o ano todo, baixa amplitude térmica e chuvas muito abundantes."],
              ["Tropical típico", "Brasília (DF) / Cuiabá (MT)", "Duas estações bem definidas: verão chuvoso e inverno seco."],
              ["Tropical semiárido", "Ouricuri (PE) / Quixeramobim (CE)", "Temperaturas altas com chuvas escassas e irregulares."],
              ["Tropical de altitude", "Belo Horizonte (MG)", "Temperaturas suavizadas pelo relevo; chuvas concentradas no verão."],
              ["Tropical úmido (litorâneo)", "Recife (PE)", "Forte influência das massas marítimas atlânticas."],
              ["Subtropical úmido", "Florianópolis (SC)", "Maior amplitude térmica anual e chuvas mais distribuídas."],
              ["Árido / Desértico", "In Salah (Argélia)", "Pluviosidade muito baixa e grande amplitude térmica."],
              ["Mediterrâneo", "Argel (Argélia)", "Verões quentes e secos; invernos mais amenos e chuvosos."],
              ["Temperado continental", "Varsóvia (Polônia)", "Invernos rigorosos e verões quentes (alta amplitude térmica)."],
              ["Temperado oceânico", "Faixa costeira temperada", "Invernos menos severos e chuvas distribuídas pela maritimidade."],
              ["Frio / Subpolar", "Salekhard (Rússia)", "Muitas temperaturas negativas ao longo do ano e baixa precipitação."],
              ["Frio de montanha", "Hoher Sonnblick (Áustria)", "Frio acentuado pela elevada altitude."]
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo UNESP) Na circulação geral da atmosfera (células de Hadley), quais tipos de pressão predominam aproximadamente nas latitudes de 0° e de 30°?",
          answer: "Baixa pressão em 0° (Equador) e alta pressão em 30° (próximo aos trópicos).",
          steps: "No Equador o ar quente sobe, gerando baixa pressão e chuvas na ZCIT. Por volta de 30° o ar resfriado desce, criando cinturões de alta pressão e maior aridez."
        },
        {
          question: "Por que a chuva de granizo está associada a nuvens do tipo cumulonimbus e não a nuvens rasas e baixas?",
          answer: "Porque as cumulonimbus têm fortes correntes ascendentes que levam as gotas para camadas muito frias em grandes altitudes.",
          steps: "O congelamento repetido forma pedras de gelo pesadas demais para serem sustentadas pelo ar, que então precipitam."
        }
      ],
      flashcards: [
        {
          front: "Qual é a diferença entre umidade absoluta, umidade relativa e ponto de saturação?",
          highlight: "Absoluta = g/m³ real; Relativa = % do máximo; Saturação = limite máximo",
          explanation: "Quando o vapor atinge o ponto de saturação (ou de orvalho), ocorre a condensação."
        },
        {
          front: "O que são os 'rios voadores' na América do Sul?",
          highlight: "Corredores de umidade formados pela evapotranspiração amazônica",
          explanation: "Ajudam a abastecer chuvas no Centro-Oeste, Sudeste e Sul do Brasil."
        },
        {
          front: "Qual é a diferença entre orvalho e geada?",
          highlight: "Orvalho = gotas líquidas; Geada = cristais de gelo sobre superfícies",
          explanation: "Ambos ocorrem quando a superfície resfria abaixo da temperatura do ar adjacente."
        },
        {
          front: "Em climogramas, como identificar rapidamente se a cidade fica no hemisfério norte ou sul?",
          highlight: "Pela curva de temperatura em junho/julho",
          explanation: "Pico térmico em junho/julho aponta para o hemisfério norte; vale térmico nesses meses aponta para o hemisfério sul."
        }
      ],
      fillblanks: [
        {
          type: "Circulação Geral",
          template: "Na ZCIT ocorre encontro dos ventos ___ em uma zona de ___ pressão.",
          answers: ["alísios", "baixa"],
          distractors: ["polares", "alta", "monçônicos"],
          explanation: "A convergência dos alísios próximos ao Equador força a subida do ar e provoca chuvas frequentes."
        },
        {
          type: "Precipitação e Nuvens",
          template: "O ___ forma-se por congelamento em fortes correntes ascendentes de nuvens ___, enquanto a ___ surge do contato do vapor com superfícies abaixo de zero.",
          answers: ["granizo", "cumulonimbus", "geada"],
          distractors: ["orvalho", "cirrus", "neblina"],
          explanation: "Cada meteoro atmosférico exige uma condição específica de temperatura e dinâmica vertical."
        }
      ],
      vestibular: [
        {
          statement: "No estudo da circulação geral da atmosfera, as faixas de latitude próximas a 30° N e 30° S tendem a concentrar grandes desertos principalmente porque nelas predominam:",
          options: [
            "correntes ascendentes e baixa pressão permanentes.",
            "correntes descendentes e alta pressão atmosférica, inibindo a formação de nuvens de chuva.",
            "encontro constante de ventos alísios úmidos.",
            "ausência total de radiação solar no verão.",
            "ação exclusiva de frentes frias polares."
          ],
          correctIndex: 1,
          explanation: "Nos ramos descendentes das <span class='term-hl'>células de Hadley</span> predominam alta pressão e maior aridez."
        },
        {
          statement: "O fenômeno dos 'rios voadores' evidencia a importância climática da Floresta Amazônica porque:",
          options: [
            "a floresta bloqueia totalmente os ventos alísios vindos do Atlântico.",
            "a intensa evapotranspiração recicla umidade e a transporta para outras regiões do Brasil.",
            "reduz a pluviosidade do Centro-Oeste durante o verão.",
            "substitui a atuação da corrente fria das Malvinas.",
            "impede a formação da ZCAS."
          ],
          correctIndex: 1,
          explanation: "A <span class='term-hl'>evapotranspiração</span> amazônica alimenta corredores de vapor essenciais para as chuvas no centro-sul."
        },
        {
          statement: "A diferença fundamental entre geada e granizo reside no fato de que:",
          options: [
            "a geada é um depósito de gelo cristalino sobre superfícies expostas ao ar frio, enquanto o granizo forma-se em correntes ascendentes dentro de nuvens cumulonimbus.",
            "o granizo ocorre apenas sobre o mar e a geada apenas na troposfera superior.",
            "ambos são sinônimos de orvalho em regiões equatoriais.",
            "a geada depende de nuvens cirrus e o granizo de alta pressão seca.",
            "o granizo ocorre apenas quando a temperatura do solo é inferior a -20 °C."
          ],
          correctIndex: 0,
          explanation: "A <span class='term-hl'>geada</span> forma-se junto à superfície; o <span class='term-hl'>granizo</span> origina-se no topo frio de nuvens de tempestade."
        },
        {
          statement: "Ao comparar o climograma de Argel (mediterrâneo) com o de Brasília (tropical típico), observa-se que:",
          options: [
            "ambos apresentam chuvas concentradas no verão.",
            "Argel concentra as chuvas no inverno (verão seco), enquanto Brasília tem verão chuvoso e inverno seco.",
            "Brasília possui amplitude térmica muito maior que Varsóvia.",
            "Argel registra temperaturas negativas durante todo o ano.",
            "não há estação seca em nenhuma das duas cidades."
          ],
          correctIndex: 1,
          explanation: "O clima <span class='term-hl'>mediterrâneo</span> tem a marca clássica do verão seco e inverno mais úmido."
        },
        {
          statement: "Em uma carta sinótica com linhas isóbaras marcadas em milibares (mb), uma região central com valores de 990 mb cercada por 1000 mb e 1010 mb caracteriza:",
          options: [
            "uma área anticiclonal de alta pressão e dispersão de ventos.",
            "uma área ciclonal de baixa pressão, receptora de ventos.",
            "uma zona de estabilidade térmica sem circulação horizontal.",
            "a exosfera terrestre.",
            "o ponto de orvalho médio anual."
          ],
          correctIndex: 1,
          explanation: "Valores menores no centro indicam <span class='term-hl'>baixa pressão</span> (área ciclonal), para onde convergem os ventos."
        }
      ]
    }
  ]
});