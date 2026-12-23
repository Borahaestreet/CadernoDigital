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
             fullwidth: true,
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
              "<strong>Composição e funções:</strong> A camada gasosa reúne cerca de 78% de <span class='term-hl'>nitrogênio</span>, 21% de <span class='term-hl'>oxigênio</span> e 1% de outros gases (como argônio, vapor d'água e gases do <span class='term-hl'>efeito estufa</span>). Ela protege contra meteoritos, filtra radiações nocivas e retém calor suficiente para manter a vida.",
              "<strong>Camadas verticais:</strong> <span class='term-hl'>Troposfera</span> (até cerca de 12 km; concentra mais de 80% dos gases e os fenômenos meteorológicos), <span class='term-hl'>Estratosfera</span> (até cerca de 50 km; abriga a camada de ozônio), <span class='term-hl'>Mesosfera</span> (até cerca de 80 km; menores temperaturas), <span class='term-hl'>Termosfera / Ionosfera</span> (até cerca de 600 km; auroras polares e reflexão de ondas de rádio) e <span class='term-hl'>Exosfera</span> (transição para o espaço).",
              "<strong>Tempo × Clima:</strong> O <span class='term-hl'>tempo atmosférico</span> retrata as condições momentâneas e passageiras do ar em um dia específico. Já o <span class='term-hl'>clima</span> corresponde ao comportamento habitual dessas condições ao longo de décadas."
            ]
          },
          {
            title: "Esquema Visual: Camadas da Atmosfera",
            tone: "tone-lilac",
            fullWidth: true,
            items: [
              "<div style='text-align:center; padding:6px 0;'><svg viewBox='0 0 680 210' style='width:100%; max-width:660px; height:auto; font-family:Nunito, sans-serif;'><rect x='4' y='4' width='672' height='202' rx='12' fill='#F8F6FC' stroke='#DCD2EB' stroke-width='1.5'/><rect x='16' y='12' width='648' height='22' rx='7' fill='#ECE3F5'/><text x='340' y='27' text-anchor='middle' font-size='11' font-weight='800' fill='#5E4387'>Camadas da Atmosfera Terrestre</text><rect x='24' y='42' width='632' height='26' rx='6' fill='#EFE8F6' stroke='#CDBDE3'/><text x='40' y='59' font-size='10' font-weight='800' fill='#5E4387'>EXOSFERA</text><text x='180' y='59' font-size='9.5' font-weight='600' fill='#35234A'>Acima de ~600 km • Limite superior / transição para o espaço</text><rect x='24' y='72' width='632' height='26' rx='6' fill='#E4D9F2' stroke='#B8A3D9'/><text x='40' y='89' font-size='10' font-weight='800' fill='#5E4387'>TERMOSFERA (IONOSFERA)</text><text x='235' y='89' font-size='9.5' font-weight='600' fill='#35234A'>~80 a 600 km • Aurora boreal e reflexão de ondas de rádio</text><rect x='24' y='102' width='632' height='26' rx='6' fill='#D9CBEB' stroke='#A28BC7'/><text x='40' y='119' font-size='10' font-weight='800' fill='#4B3963'>MESOSFERA</text><text x='180' y='119' font-size='9.5' font-weight='600' fill='#35234A'>~50 a 80 km • Registra as menores temperaturas (~ -90 °C)</text><rect x='24' y='132' width='632' height='26' rx='6' fill='#CFE3F5' stroke='#8BB6DE'/><text x='40' y='149' font-size='10' font-weight='800' fill='#28527A'>ESTRATOSFERA</text><text x='180' y='149' font-size='9.5' font-weight='600' fill='#1E122B'>~12 a 50 km • Camada de ozônio (O₃): filtra raios UV</text><rect x='24' y='162' width='632' height='28' rx='6' fill='#FAEECD' stroke='#D9B35F'/><text x='40' y='180' font-size='10.5' font-weight='800' fill='#8A5A0A'>TROPOSFERA</text><text x='180' y='180' font-size='9.5' font-weight='700' fill='#35234A'>0 a ~12 km • +80% dos gases e fenômenos meteorológicos</text><rect x='24' y='192' width='632' height='8' rx='4' fill='#7B5EA7'/></svg></div>"
            ]
          },
          {
            title: "2. Fatores do Clima e Rios Voadores",
            tone: "tone-indigo",
            items: [
              "<strong>Latitude e zonas térmicas:</strong> Quanto mais afastado do Equador, mais inclinados chegam os raios solares e menores tendem a ser as médias térmicas.",
              "<strong>Altitude:</strong> O ar fica mais rarefeito em pontos elevados, retendo menos calor. Por isso, a temperatura média e a pressão diminuem com a altitude.",
              "<strong>Maritimidade × Continentalidade:</strong> Oceanos moderam a <span class='term-hl'>amplitude térmica</span> do litoral; no interior continental, os extremos são maiores.",
              "<strong>Vegetação e Rios Voadores:</strong> A <span class='term-hl'>evapotranspiração</span> amazônica forma corredores aéreos de umidade (<span class='term-hl'>rios voadores</span>) que alimentam chuvas no Centro-Oeste, Sudeste e Sul."
            ]
          },
          {
            title: "3. Pressão, Isóbaras e Circulação Geral",
            tone: "tone-emerald",
            items: [
              "<strong>Pressão atmosférica e isóbaras:</strong> Força exercida pelo peso da coluna de gases, medida em milibares (mb). Em cartas sinóticas, <span class='term-hl'>isóbaras</span> ligam pontos de igual pressão.",
              "<strong>Alta × Baixa pressão:</strong> Ar frio e denso desce (<span class='term-hl'>alta pressão</span>, anticiclone, dispersora); ar quente e leve sobe (<span class='term-hl'>baixa pressão</span>, ciclone, receptora).",
              "<strong>Células de Hadley e alísios:</strong> No Equador (baixa pressão), o ar sobe e gera chuvas na <span class='term-hl'>ZCIT</span>. Em altitude retorna como contra-alísios, desce perto de 30° (alta pressão, áreas secas) e volta ao Equador como <span class='term-hl'>ventos alísios</span>.",
              "<strong>Brisas e monções:</strong> Brisas alternam dia (mar para terra) e noite (terra para mar). As <span class='term-hl'>monções</span> invertem-se entre verão úmido e inverno seco na Ásia."
            ]
          },
          {
            title: "Esquema Visual: Alta Pressão (Anticiclone) × Baixa Pressão (Ciclone)",
            tone: "tone-emerald",
            fullWidth: true,
            items: [
              "<div style='text-align:center; padding:6px 0;'><svg viewBox='0 0 680 185' style='width:100%; max-width:660px; height:auto; font-family:Nunito, sans-serif;'><rect x='4' y='4' width='672' height='177' rx='12' fill='#F7FCF9' stroke='#B5E3CF' stroke-width='1.5'/><rect x='20' y='18' width='308' height='148' rx='10' fill='#E9F4FC' stroke='#4A779D' stroke-width='1.6'/><text x='174' y='40' text-anchor='middle' font-size='11.5' font-weight='800' fill='#28527A'>ALTA PRESSÃO (ANTICICLONE)</text><text x='174' y='58' text-anchor='middle' font-size='9.5' font-weight='700' fill='#35234A'>Ar frio e mais denso</text><line x1='174' y1='68' x2='174' y2='116' stroke='#28527A' stroke-width='4'/><polygon points='174,126 164,112 184,112' fill='#28527A'/><line x1='154' y1='132' x2='96' y2='132' stroke='#28527A' stroke-width='3'/><polygon points='88,132 100,126 100,138' fill='#28527A'/><line x1='194' y1='132' x2='252' y2='132' stroke='#28527A' stroke-width='3'/><polygon points='260,132 248,126 248,138' fill='#28527A'/><text x='174' y='154' text-anchor='middle' font-size='9.5' font-weight='800' fill='#28527A'>Zona DISPERSORA de ventos</text><rect x='352' y='18' width='308' height='148' rx='10' fill='#FCEBF3' stroke='#AD2163' stroke-width='1.6'/><text x='506' y='40' text-anchor='middle' font-size='11.5' font-weight='800' fill='#AD2163'>BAIXA PRESSÃO (CICLONE)</text><text x='506' y='58' text-anchor='middle' font-size='9.5' font-weight='700' fill='#35234A'>Ar quente e menos denso</text><line x1='506' y1='124' x2='506' y2='76' stroke='#AD2163' stroke-width='4'/><polygon points='506,66 496,80 516,80' fill='#AD2163'/><line x1='418' y1='132' x2='476' y2='132' stroke='#AD2163' stroke-width='3'/><polygon points='484,132 472,126 472,138' fill='#AD2163'/><line x1='594' y1='132' x2='536' y2='132' stroke='#AD2163' stroke-width='3'/><polygon points='528,132 540,126 540,138' fill='#AD2163'/><text x='506' y='154' text-anchor='middle' font-size='9.5' font-weight='800' fill='#AD2163'>Zona RECEPTORA de ventos</text></svg></div>"
            ]
          },
          {
            title: "Esquema Visual: Células de Hadley e ZCIT",
            tone: "tone-indigo",
            fullWidth: true,
            items: [
              "<div style='text-align:center; padding:6px 0;'><svg viewBox='0 0 680 175' style='width:100%; max-width:660px; height:auto; font-family:Nunito, sans-serif;'><rect x='4' y='4' width='672' height='167' rx='12' fill='#F7F4FC' stroke='#C5CEFA' stroke-width='1.5'/><rect x='16' y='12' width='648' height='22' rx='7' fill='#E9ECFD'/><text x='340' y='27' text-anchor='middle' font-size='11' font-weight='800' fill='#3D47A8'>Circulação Geral: ZCIT (0°), Alísios e Contra-alísios</text><line x1='40' y1='140' x2='640' y2='140' stroke='#35234A' stroke-width='2'/><text x='120' y='158' text-anchor='middle' font-size='9.5' font-weight='800' fill='#28527A'>30° N (Alta Pressão)</text><text x='340' y='158' text-anchor='middle' font-size='9.5' font-weight='800' fill='#AD2163'>0° Equador • ZCIT (Baixa)</text><text x='560' y='158' text-anchor='middle' font-size='9.5' font-weight='800' fill='#28527A'>30° S (Alta Pressão)</text><line x1='120' y1='52' x2='120' y2='124' stroke='#28527A' stroke-width='3'/><polygon points='120,132 113,120 127,120' fill='#28527A'/><line x1='560' y1='52' x2='560' y2='124' stroke='#28527A' stroke-width='3'/><polygon points='560,132 553,120 567,120' fill='#28527A'/><line x1='340' y1='128' x2='340' y2='60' stroke='#AD2163' stroke-width='3.5'/><polygon points='340,50 332,64 348,64' fill='#AD2163'/><line x1='132' y1='130' x2='320' y2='130' stroke='#D97706' stroke-width='2.8'/><polygon points='328,130 316,124 316,136' fill='#D97706'/><text x='226' y='123' text-anchor='middle' font-size='9' font-weight='800' fill='#8A5A0A'>Alísios</text><line x1='548' y1='130' x2='360' y2='130' stroke='#D97706' stroke-width='2.8'/><polygon points='352,130 364,124 364,136' fill='#D97706'/><text x='454' y='123' text-anchor='middle' font-size='9' font-weight='800' fill='#8A5A0A'>Alísios</text><line x1='328' y1='50' x2='132' y2='50' stroke='#4F46E5' stroke-width='2.4' stroke-dasharray='5,3'/><polygon points='124,50 136,44 136,56' fill='#4F46E5'/><text x='226' y='44' text-anchor='middle' font-size='9' font-weight='700' fill='#3D47A8'>Contra-alísios</text><line x1='352' y1='50' x2='548' y2='50' stroke='#4F46E5' stroke-width='2.4' stroke-dasharray='5,3'/><polygon points='556,50 544,44 544,56' fill='#4F46E5'/><text x='454' y='44' text-anchor='middle' font-size='9' font-weight='700' fill='#3D47A8'>Contra-alísios</text><text x='340' y='88' text-anchor='middle' font-size='9' font-weight='800' fill='#28527A'>☁ Chuvas convectivas</text></svg></div>"
            ]
          },
          {
            title: "4. Umidade, Nuvens e Tipos de Precipitação",
            tone: "tone-amber",
            fullWidth: true,
            items: [
              "<strong>Umidade do ar:</strong> A <span class='term-hl'>umidade absoluta</span> mede o vapor em g/m³; a <span class='term-hl'>umidade relativa</span> compara esse valor com o <span class='term-hl'>ponto de saturação</span> (ou ponto de orvalho).",
              "<strong>Meteoros:</strong> <span class='term-hl'>Orvalho</span> (condensação líquida na superfície), <span class='term-hl'>geada</span> (cristais de gelo sobre solo e plantas), <span class='term-hl'>granizo</span> (congelamento em correntes ascendentes de nuvens cumulonimbus) e <span class='term-hl'>neve</span> (cristais formados entre -20 °C e -40 °C).",
              "<strong>Nuvens por altitude:</strong> Altas (cirrus, cirrocumulus, cirrostratus), médias (altocumulus, altostratus), baixas (stratus, stratocumulus, nimbostratus) e verticais (cumulonimbus)."
            ]
          },
          {
            title: "Esquema Visual: Tipos de Chuva",
            tone: "tone-amber",
            fullWidth: true,
            items: [
              "<div style='text-align:center; padding:6px 0;'><svg viewBox='0 0 680 185' style='width:100%; max-width:660px; height:auto; font-family:Nunito, sans-serif;'><rect x='4' y='4' width='214' height='177' rx='10' fill='#FFFDF7' stroke='#EED69A' stroke-width='1.5'/><text x='111' y='26' text-anchor='middle' font-size='10.5' font-weight='800' fill='#8A5A0A'>1. OROGRÁFICA (RELEVO)</text><polygon points='28,150 112,68 196,150' fill='#C69C6D' stroke='#8C6239' stroke-width='1.5'/><path d='M36,120 L86,78' stroke='#28527A' stroke-width='2.5'/><polygon points='92,73 81,76 87,84' fill='#28527A'/><text x='54' y='92' font-size='8.5' font-weight='700' fill='#28527A'>Barlavento</text><text x='56' y='103' font-size='8' fill='#28527A'>(úmido)</text><path d='M132,78 L178,120' stroke='#B45309' stroke-width='2.5'/><polygon points='183,125 173,121 179,114' fill='#B45309'/><text x='146' y='92' font-size='8.5' font-weight='700' fill='#B45309'>Sotavento</text><text x='150' y='103' font-size='8' fill='#B45309'>(seco)</text><text x='111' y='168' text-anchor='middle' font-size='8.5' font-weight='700' fill='#35234A'>Barreira de relevo</text><rect x='233' y='4' width='214' height='177' rx='10' fill='#FFFDF7' stroke='#B5E3CF' stroke-width='1.5'/><text x='340' y='26' text-anchor='middle' font-size='10.5' font-weight='800' fill='#047857'>2. CONVECTIVA</text><line x1='255' y1='150' x2='425' y2='150' stroke='#35234A' stroke-width='1.5'/><line x1='310' y1='144' x2='310' y2='86' stroke='#AD2163' stroke-width='2.8'/><polygon points='310,78 303,90 317,90' fill='#AD2163'/><text x='282' y='124' font-size='8.5' font-weight='700' fill='#AD2163'>Ar quente</text><line x1='372' y1='86' x2='372' y2='142' stroke='#28527A' stroke-width='2.5'/><polygon points='372,148 365,136 379,136' fill='#28527A'/><text x='382' y='124' font-size='8.5' font-weight='700' fill='#28527A'>Chuva</text><ellipse cx='340' cy='68' rx='46' ry='18' fill='#CFE3F5' stroke='#4A779D' stroke-width='1.4'/><text x='340' y='168' text-anchor='middle' font-size='8.5' font-weight='700' fill='#35234A'>Subida rápida de ar quente</text><rect x='462' y='4' width='214' height='177' rx='10' fill='#FFFDF7' stroke='#C5CEFA' stroke-width='1.5'/><text x='569' y='26' text-anchor='middle' font-size='10.5' font-weight='800' fill='#3D47A8'>3. FRONTAL</text><line x1='484' y1='150' x2='654' y2='150' stroke='#35234A' stroke-width='1.5'/><polygon points='492,148 564,148 564,96' fill='#CFE3F5' opacity='0.85' stroke='#28527A' stroke-width='1.2'/><text x='524' y='138' font-size='8.5' font-weight='800' fill='#28527A'>Ar frio</text><path d='M636,136 L576,94' stroke='#AD2163' stroke-width='2.6'/><polygon points='570,90 582,91 577,100' fill='#AD2163'/><text x='594' y='126' font-size='8.5' font-weight='800' fill='#AD2163'>Ar quente</text><ellipse cx='569' cy='68' rx='48' ry='16' fill='#E9ECFD' stroke='#4F46E5' stroke-width='1.4'/><text x='569' y='168' text-anchor='middle' font-size='8.5' font-weight='700' fill='#35234A'>Choque de massas distintas</text></svg></div>"
            ]
          },
          {
            title: "5. Ciclones, Escala Saffir-Simpson e ENOS",
            tone: "tone-pink",
            fullWidth: true,
            items: [
              "<strong>Furacão, tufão e ciclone tropical:</strong> Núcleo de baixa pressão sobre oceanos quentes organizado pelo <span class='term-hl'>efeito Coriolis</span>. O nome varia conforme a bacia oceânica.",
              "<strong>ENOS (El Niño e La Niña):</strong> No <span class='term-hl'>El Niño</span>, o Pacífico Equatorial aquece, tendendo a deixar Norte e Nordeste mais secos e aumentar chuvas no Sul. Na <span class='term-hl'>La Niña</span>, ocorre resfriamento anômalo."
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
              "<strong>Massas de ar no Brasil:</strong> <span class='term-hl'>mEc</span>, <span class='term-hl'>mEa</span> e <span class='term-hl'>mTa</span> (quentes e úmidas), <span class='term-hl'>mTc</span> (quente e seca) e <span class='term-hl'>mPa</span> (fria e úmida; friagem no inverno).",
              "<strong>ZCAS:</strong> Faixa persistente de nuvens e chuva do sul da Amazônia até o Atlântico Sul-Central.",
              "<strong>Climogramas:</strong> Colunas mostram chuva (mm) e a linha mostra temperatura média (°C)."
            ],
            table: [
              ["Domínio Climático", "Região / Exemplo", "Características Principais"],
              ["Equatorial úmido", "São Gabriel da Cachoeira (AM)", "Quente o ano todo, baixa amplitude e chuvas abundantes."],
              ["Tropical típico", "Brasília (DF) / Cuiabá (MT)", "Verão chuvoso e inverno seco."],
              ["Tropical semiárido", "Ouricuri (PE) / Quixeramobim (CE)", "Chuvas escassas e irregulares."],
              ["Tropical de altitude", "Belo Horizonte (MG)", "Temperaturas suavizadas pelo relevo."],
              ["Tropical úmido (litorâneo)", "Recife (PE)", "Forte influência das massas marítimas."],
              ["Subtropical úmido", "Florianópolis (SC)", "Maior amplitude térmica anual."],
              ["Árido / Desértico", "In Salah (Argélia)", "Pluviosidade muito baixa."],
              ["Mediterrâneo", "Argel (Argélia)", "Verões secos e invernos chuvosos."],
              ["Temperado continental", "Varsóvia (Polônia)", "Alta amplitude térmica."],
              ["Frio / Subpolar", "Salekhard (Rússia)", "Muitas temperaturas negativas."],
              ["Frio de montanha", "Hoher Sonnblick (Áustria)", "Frio acentuado pela altitude."]
            ]
          },
           {
            title: "Esquema Visual: Massas de Ar, ZCAS e Climogramas",
            tone: "tone-lilac",
            fullWidth: true,
            items: [
              "<div style='text-align:center; padding:6px 0;'><svg viewBox='0 0 680 220' style='width:100%; max-width:660px; height:auto; font-family:Nunito, sans-serif;'><rect x='4' y='4' width='672' height='212' rx='12' fill='#F8F6FC' stroke='#DCD2EB' stroke-width='1.5'/><rect x='16' y='12' width='316' height='194' rx='10' fill='#FFFFFF' stroke='#C3B3D4' stroke-width='1.4'/><text x='174' y='32' text-anchor='middle' font-size='10.5' font-weight='800' fill='#5E4387'>Brasil: Massas de Ar &amp; ZCAS</text><path d='M95,54 C145,42 225,52 265,92 C295,122 275,168 235,188 C195,198 145,176 112,148 C82,122 65,78 95,54 Z' fill='#EFE8F6' stroke='#7B5EA7' stroke-width='1.6'/><line x1='115' y1='64' x2='252' y2='168' stroke='#AD2163' stroke-width='3.5' stroke-dasharray='6,4'/><text x='232' y='132' font-size='9' font-weight='800' fill='#AD2163'>ZCAS</text><circle cx='155' cy='96' r='16' fill='#E3F7EF' stroke='#059669' stroke-width='1.2'/><text x='155' y='99' text-anchor='middle' font-size='8.5' font-weight='800' fill='#047857'>mEc</text><circle cx='252' cy='76' r='16' fill='#E3F7EF' stroke='#059669' stroke-width='1.2'/><text x='252' y='79' text-anchor='middle' font-size='8.5' font-weight='800' fill='#047857'>mEa</text><circle cx='262' cy='148' r='16' fill='#E9ECFD' stroke='#3D47A8' stroke-width='1.2'/><text x='262' y='151' text-anchor='middle' font-size='8.5' font-weight='800' fill='#3D47A8'>mTa</text><circle cx='178' cy='146' r='16' fill='#FAEECD' stroke='#D97706' stroke-width='1.2'/><text x='178' y='149' text-anchor='middle' font-size='8.5' font-weight='800' fill='#8A5A0A'>mTc</text><circle cx='188' cy='192' r='16' fill='#FCEBF3' stroke='#AD2163' stroke-width='1.2'/><text x='188' y='195' text-anchor='middle' font-size='8.5' font-weight='800' fill='#AD2163'>mPa</text><rect x='348' y='12' width='316' height='194' rx='10' fill='#FFFFFF' stroke='#C3B3D4' stroke-width='1.4'/><text x='506' y='32' text-anchor='middle' font-size='10.5' font-weight='800' fill='#5E4387'>Leitura de Climograma (mm × °C)</text><line x1='382' y1='168' x2='642' y2='168' stroke='#35234A' stroke-width='1.5'/><line x1='382' y1='52' x2='382' y2='168' stroke='#35234A' stroke-width='1.5'/><rect x='394' y='88' width='16' height='80' fill='#C4DAE8'/><rect x='416' y='108' width='16' height='60' fill='#C4DAE8'/><rect x='438' y='128' width='16' height='40' fill='#C4DAE8'/><rect x='460' y='152' width='16' height='16' fill='#C4DAE8'/><rect x='482' y='160' width='16' height='8' fill='#C4DAE8'/><rect x='504' y='162' width='16' height='6' fill='#C4DAE8'/><rect x='526' y='158' width='16' height='10' fill='#C4DAE8'/><rect x='548' y='142' width='16' height='26' fill='#C4DAE8'/><rect x='570' y='118' width='16' height='50' fill='#C4DAE8'/><rect x='592' y='96' width='16' height='72' fill='#C4DAE8'/><rect x='614' y='74' width='16' height='94' fill='#C4DAE8'/><polyline points='402,72 424,76 446,88 468,104 490,114 512,110 534,96 556,82 578,72 600,68 622,70' fill='none' stroke='#AD2163' stroke-width='2.4'/><text x='506' y='188' text-anchor='middle' font-size='8.8' font-weight='700' fill='#35234A'>Barras: chuva (mm) • Linha: temp. (°C)</text></svg></div>"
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
