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
        rootSub: "Camadas, fatores climáticos, ventos, chuvas, ciclones e climogramas do Brasil",
        nodes: [
          {
            title: "1. Camadas e Tempo × Clima",
            tone: "tone-lilac",
            fullWidth: true,
            items: [
              "<strong>Composição:</strong> ~78% <span class='term-hl'>nitrogênio</span>, ~21% <span class='term-hl'>oxigênio</span> e ~1% outros gases (incluindo efeito estufa)[cite: 20].",
              "<strong>Camadas:</strong> Troposfera (até ~12 km, +80% dos gases e fenômenos meteorológicos), Estratosfera (ozônio), Mesosfera (menores temperaturas), Termosfera/Ionosfera (ondas de rádio e auroras) e Exosfera[cite: 19, 20].",
              "<strong>Tempo × Clima:</strong> Tempo é momentâneo; clima é a sucessão habitual[cite: 20, 21]."
            ]
          },
          {
            title: "2. Fatores e Pressão Atmosférica",
            tone: "tone-indigo",
            items: [
              "<strong>Altitude e latitude:</strong> Maior altitude reduz temperatura e pressão; maritimidade modera a amplitude térmica[cite: 21, 22, 24].",
              "<strong>Pressão:</strong> Alta pressão (ar descendente, dispersora); baixa pressão (ar ascendente, receptora)[cite: 24].",
              "<strong>Vegetação:</strong> Evapotranspiração favorece umidade e equilíbrio térmico[cite: 23]."
            ]
          },
          {
            title: "3. Ventos, Chuvas e Ciclones",
            tone: "tone-emerald",
            items: [
              "<strong>Brisas e monções:</strong> Brisas alternam dia/noite; monções invertem-se entre verão (úmido) e inverno (seco) na Ásia[cite: 25].",
              "<strong>Chuvas:</strong> Orográfica (barlavento/sotavento), convectiva e frontal[cite: 27].",
              "<strong>Vórtices:</strong> Ciclones tropicais/furacões/tufões (Saffir-Simpson), ciclones extratropicais e tornados (Fujita)."
            ]
          },
          {
            title: "4. ENOS e Massas de Ar do Brasil",
            tone: "tone-amber",
            items: [
              "<strong>ENOS:</strong> El Niño (aquecimento do Pacífico Equatorial; seca no Norte/Nordeste e mais chuva no Sul); La Niña (resfriamento).",
              "<strong>Massas:</strong> mEc, mEa e mTa (quentes e úmidas), mTc (quente e seca) e mPa (fria e úmida; friagem no inverno)[cite: 23].",
              "<strong>Sistemas:</strong> ZCIT, ZCAS e frentes frias."
            ]
          },
          {
            title: "5. Climogramas do Brasil e do Mundo",
            tone: "tone-pink",
            fullWidth: true,
            table: [
              ["Domínio", "Padrão", "Referência"],
              ["Equatorial úmido", "Quente e muito úmido", "São Gabriel da Cachoeira - AM[cite: 29]"],
              ["Tropical semiárido", "Chuvas escassas e irregulares", "Quixeramobim - CE[cite: 30]"],
              ["Tropical típico", "Verão úmido / inverno seco", "Cuiabá - MT[cite: 30]"],
              ["Tropical de altitude", "Ameno pelo relevo", "Belo Horizonte - MG[cite: 31]"],
              ["Litorâneo úmido", "Influência marítima", "Recife - PE[cite: 31]"],
              ["Subtropical úmido", "Maior amplitude térmica", "São Joaquim - SC[cite: 31]"]
            ]
          }
        ]
      },
      practice: [
        {
          question: "Por que a encosta a barlavento é mais úmida que a sotavento?",
          answer: "O ar úmido sobe, resfria, condensa e precipita antes de descer mais seco[cite: 27].",
          steps: "Efeito orográfico associado ao relevo[cite: 27]."
        }
      ],
      flashcards: [
        {
          front: "Qual camada concentra mais de 80% dos gases e o tempo meteorológico?",
          highlight: "Troposfera",
          explanation: "Camada inferior da atmosfera[cite: 19, 20]."
        },
        {
          front: "Qual massa de ar brasileira é quente e seca?",
          highlight: "mTc",
          explanation: "Distingue-se de mEc, mEa, mTa e mPa[cite: 23]."
        }
      ],
      fillblanks: [
        {
          type: "Atmosfera e ENOS",
          template: "A camada de ozônio fica na ___; no El Niño há ___ do Pacífico Equatorial.",
          answers: ["Estratosfera", "aquecimento"],
          distractors: ["Mesosfera", "resfriamento"],
          explanation: "Camadas e oscilações oceano-atmosfera[cite: 19, 20]."
        }
      ],
      vestibular: [
        {
          statement: "A camada atmosférica com maior concentração de gases e fenômenos meteorológicos é a:",
          options: ["Exosfera", "Termosfera", "Mesosfera", "Estratosfera", "Troposfera"],
          correctIndex: 4,
          explanation: "A <span class='term-hl'>troposfera</span> concentra a maior parte da massa gasosa[cite: 19, 20]."
        },
        {
          statement: "Entre Santos (0 m), São Paulo (730 m) e Campos do Jordão (1.600 m), o aumento de altitude tende a:",
          options: [
            "elevar a pressão e a temperatura.",
            "reduzir temperatura média e pressão atmosférica.",
            "anular a amplitude térmica.",
            "inverter a rotação.",
            "eliminar o efeito estufa."
          ],
          correctIndex: 1,
          explanation: "Maior <span class='term-hl'>altitude</span> reduz pressão e médias térmicas[cite: 21, 24]."
        },
        {
          statement: "A combinação correta de umidade para mTc e mPa é:",
          options: [
            "quente e úmida; fria e seca.",
            "quente e seca; fria e úmida.",
            "fria e úmida; quente e seca.",
            "quente e úmida; quente e seca.",
            "fria e seca; fria e seca."
          ],
          correctIndex: 1,
          explanation: "<span class='term-hl'>mTc</span> é quente e seca; <span class='term-hl'>mPa</span> é fria e úmida[cite: 23]."
        },
        {
          statement: "Em episódios de El Niño, o padrão típico no Brasil inclui:",
          options: [
            "seca generalizada no Sul.",
            "maior secura no Norte/Nordeste e chuvas mais frequentes no Sul.",
            "ausência de frentes frias.",
            "extinção da ZCIT.",
            "queda de neve no equador."
          ],
          correctIndex: 1,
          explanation: "O <span class='term-hl'>El Niño</span> altera o regime de chuvas em escala continental."
        },
        {
          statement: "Em um climograma, barras e linha representam, respectivamente:",
          options: [
            "pressão e umidade.",
            "precipitação e temperatura média.",
            "altitude e longitude.",
            "vento e radiação.",
            "maré e salinidade."
          ],
          correctIndex: 1,
          explanation: "Colunas indicam <span class='term-hl'>precipitação</span> e a linha, temperatura média."
        }
      ]
    }
  ]
});