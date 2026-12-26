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
          steps: "1) Hemisférios opostos → soma: 45° + 15° = 60°. 2) Diferença de fuso: 60° ÷ 15° = 4 h. 3) Roma fica a Leste → soma: 10h + 4h = 14h (hora em Roma na decolagem). 4) Soma o voo: 14h + 11h = 25h → 1h do dia seguinte."
        },
        {
          question: "Quando são 15h em Brasília (UTC -3), que horas são em Rio Branco, no Acre (UTC -5)?",
          answer: "13h",
          steps: "Ambos estão a Oeste de Greenwich. A diferença entre UTC -3 e UTC -5 é de 2 horas. Como o Acre está mais a Oeste, subtraímos: 15h - 2h = 13h."
        }
      ],
      flashcards: [
        {
          front: "Quantos graus de longitude correspondem a 1 hora no sistema de fusos horários?",
          highlight: "15° de longitude",
          explanation: "Resulta da divisão da circunferência terrestre (360°) pelas 24 horas do dia."
        },
        {
          front: "Ao viajar para LESTE, as horas aumentam ou diminuem em relação ao ponto de partida?",
          highlight: "Aumentam (+)",
          explanation: "A Terra gira de Oeste para Leste, fazendo o Sol iluminar primeiro as regiões orientais."
        },
        {
          front: "O que acontece no calendário ao cruzar a Linha Internacional de Data (180°) de Leste para Oeste?",
          highlight: "Avança 1 dia (perde-se um dia)",
          explanation: "Ex.: sair dos EUA (Leste) rumo ao Japão (Oeste) avança o calendário em 1 dia."
        },
        {
          front: "Quantos fusos horários oficiais o Brasil possui e em qual hemisfério estão?",
          highlight: "4 fusos horários (todos a Oeste de Greenwich)",
          explanation: "Vão de UTC -2 (ilhas oceânicas) até UTC -5 (Acre e extremo oeste do Amazonas)."
        },
        {
          front: "Qual é o fuso do Horário Oficial de Brasília e seu meridiano central?",
          highlight: "UTC -3 (45° Oeste)",
          explanation: "Abrange Sul, Sudeste, Nordeste, Goiás, DF, Tocantins, Pará e Amapá."
        },
        {
          front: "Como calcular a diferença em graus entre duas cidades em hemisférios opostos (um Leste e outro Oeste)?",
          highlight: "Soma-se os valores em graus",
          explanation: "Em hemisférios iguais subtrai-se; em hemisférios opostos soma-se e depois divide-se por 15°."
        }
      ],
      fillblanks: [
        {
          type: "Cálculo da rotação",
          template: "A Terra completa ___ em 24 horas; portanto, 360° ÷ 24 h = ___ por fuso horário.",
          answers: ["360°", "15°"],
          distractors: ["180°", "30°", "12°"],
          explanation: "A rotação completa de 360° em 24 horas define faixas teóricas de 15° de longitude para cada hora."
        },
        {
          type: "Conceito-chave",
          template: "Ao viajar para ___, as horas aumentam (+); ao viajar para ___, as horas diminuem (-).",
          answers: ["Leste", "Oeste"],
          distractors: ["Norte", "Sul"],
          explanation: "Como a Terra gira de Oeste para Leste, regiões a Leste têm horas adiantadas e a Oeste têm horas atrasadas."
        },
        {
          type: "Fusos do Brasil",
          template: "O Horário Oficial de Brasília corresponde ao fuso ___, centrado no meridiano de ___.",
          answers: ["UTC -3", "45° Oeste"],
          distractors: ["UTC -2", "60° Oeste", "45° Leste"],
          explanation: "O horário oficial de Brasília é UTC -3, cujo meridiano central é 45° Oeste."
        }
      ],
      vestibular: [
        {
          statement: "A Terra realiza um giro completo em torno do próprio eixo em cerca de 24 horas, o que deu origem à divisão em 24 fusos horários de aproximadamente 15 graus de longitude cada. Considerando esse sistema, se um voo parte de uma cidade situada no fuso -3 GMT às 8h, em que horário local chegará a uma cidade no fuso 0 GMT supondo uma viagem instantânea apenas para fins de cálculo?",
          options: ["5h", "8h", "11h", "12h", "14h"],
          correctIndex: 2,
          explanation: "O fuso 0 GMT está 3 horas à frente do fuso -3 GMT (para leste, soma-se horas: 8 + 3 = 11h)."
        },
        {
          statement: "Ao atravessar a Linha Internacional de Data (LID) no sentido de leste para oeste no Oceano Pacífico, um viajante deve:",
          options: [
            "Subtrair 24 horas e atrasar o calendário em um dia.",
            "Somar 24 horas e adiantar o calendário em um dia.",
            "Manter a mesma data, mas alterar o ano.",
            "Subtrair 12 horas e manter o dia da semana.",
            "Somar 3 horas por causa do meridiano de Greenwich."
          ],
          correctIndex: 1,
          explanation: "Ao cruzar a LID de leste para oeste, avança-se um dia no calendário (por exemplo, de domingo para segunda-feira)."
        },
        {
          statement: "O horário oficial de Brasília corresponde, em regra, ao fuso -3 em relação ao UTC. Quando são 15h em Brasília (sem horário de verão), que horas são em uma cidade localizada a 60° Leste?",
          options: ["11h", "17h", "19h", "22h", "23h"],
          correctIndex: 3,
          explanation: "60° Leste equivalem a +4h (60 ÷ 15). A diferença entre +4 e -3 é de 7 horas (15 + 7 = 22h)."
        },
        {
          statement: "Um navio de pesquisa parte do porto de Manaus (aproximadamente 60° Oeste) na segunda-feira às 22h (hora local) e cruza a Linha Internacional de Data no sentido oeste para leste durante uma travessia de 48 horas no relógio. Qual é a principal armadilha de interpretação ao calcular o dia da semana de chegada sem consultar o fuso do destino?",
          options: [
            "Somar 15° por hora em vez de dividir a longitude por 15.",
            "Ignorar que a travessia de leste para oeste atrasa o calendário, enquanto o sentido inverso (oeste para leste) retrocede um dia no calendário, somando-se ao tempo decorrido.",
            "Considerar que a LID coincide exatamente com o meridiano de 0°.",
            "Subtrair o fuso de Brasília duas vezes antes de aplicar o deslocamento solar.",
            "Assumir que o horário solar verdadeiro é idêntico ao fuso legal em qualquer latitude."
          ],
          correctIndex: 1,
          explanation: "A pegadinha clássica é inverter o sinal da LID: cruzar de oeste para leste faz retroceder um dia no calendário, e o cálculo exige separar tempo decorrido do fuso local de destino."
        },
        {
          statement: "Em uma transmissão ao vivo simultânea entre Tóquio (fuso +9), Londres (fuso 0) e Rio de Janeiro (fuso -3), o evento começa no Rio de Janeiro às 21h de terça-feira. Em Tóquio, o relógio marca 9h de quarta-feira. Qual é a pegadinha que leva muitos candidatos a errar o dia da semana nesses problemas?",
          options: [
            "Esquecer que o fuso -3 é mais antigo que o fuso 0.",
            "Não perceber que a soma das diferenças horárias ultrapassou a meia-noite (21h + 12h = 33h, ou seja, 9h do dia seguinte).",
            "Dividir 12 por 24 em vez de multiplicar por 15.",
            "Aplicar a regra da Linha Internacional de Data dentro do continente asiático.",
            "Desconsiderar a inclinação axial da Terra na contagem de horas."
          ],
          correctIndex: 1,
          explanation: "Entre -3 e +9 há 12 horas de diferença. Somar 12 horas às 21h de terça-feira cruza a meia-noite e muda o dia para quarta-feira."
        }
      ]
    },
    {
      id: "geo-sol",
      title: "Orientação Geográfica e Posição do Sol",
      mindmap: {
        rootTitle: "ORIENTAÇÃO GEOGRÁFICA & POSIÇÃO APARENTE DO SOL",
        rootSub: "Relação entre Rosa dos Ventos, Horário do Dia, Latitude e Trópicos",
        nodes: [
          {
            title: "1. Rosa dos Ventos & Direção",
            tone: "tone-lilac",
            items: [
              "<strong>Eixo horizontal (Leste / Oeste):</strong> Oriental = Leste <span class='term-hl'>(Nascente)</span>; Ocidental = Oeste <span class='term-hl'>(Poente)</span>.",
              "<strong>Eixo vertical (Norte / Sul):</strong> Setentrional / Boreal = Norte; Meridional / Austral = Sul.",
              "Dica para prova: Desenhe a cruz (Norte em cima, Sul embaixo, Leste à direita, Oeste à esquerda) e gire a seta do veículo para o sentido do movimento antes de decidir esquerda ou direita."
            ]
          },
          {
            title: "2. Eixo Leste–Oeste (Horário)",
            tone: "tone-amber",
            items: [
              "<strong>Manhã (antes das 12h):</strong> Sol está no lado <span class='term-hl'>Leste</span>.",
              "<strong>Meio-dia (12h):</strong> Sol no ponto mais alto <span class='term-hl'>(zênite)</span>.",
              "<strong>Tarde (após as 12h):</strong> Sol caminha para o lado <span class='term-hl'>Oeste</span>."
            ]
          },
          {
            title: "3. Eixo Norte–Sul (Latitude vs. Trópicos)",
            tone: "tone-pink",
             FullWidth: true,
            items: [
              "O Sol incide perpendicularmente apenas entre os <span class='term-hl'>Trópicos (23°27' N e 23°27' S)</span>.",
              "<strong>Abaixo de 23°27' S</strong> (ex.: Paraná 25° S, RS, SC): O Sol está <span class='term-hl'>sempre ao Norte</span> o ano inteiro.",
              "<strong>Acima de 23°27' N (ex.: EUA, Europa):</strong> O Sol está <span class='term-hl'>sempre ao Sul</span> o ano inteiro."
            ]
          },
          {
            title: "Exemplo Clássico (Foz → Curitiba às 14h)",
            tone: "tone-indigo",
            items: [
              "Voo de Oeste → Leste (frente = Leste, costas = Oeste, esquerda = Norte).",
              "14h (tarde) → Sol no Oeste (<span class='term-hl'>atrás</span> do avião).",
              "Latitude 25° S (sul de Capricórnio) → Sol no Norte (<span class='term-hl'>lado esquerdo</span>)."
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
          question: "Um arquiteto em Porto Alegre (30° S) quer projetar uma janela que receba a maior incidência de sol no inverno. Para qual face ela deve ficar voltada?",
          answer: "Para a face Norte.",
          steps: "Porto Alegre fica abaixo do Trópico de Capricórnio (23°27' S). Por isso, o Sol aparece sempre deslocado para o Norte ao longo de todo o ano, tornando a face norte a mais ensolarada no Sul do Brasil."
        },
        {
          question: "Em um voo de Oeste para Leste às 14h no Paraná (25° S), em qual janela o passageiro evita o sol direto?",
          answer: "Na janela da direita (voltada para o Sul).",
          steps: "Indo de Oeste para Leste, o Norte fica à esquerda e o Sul à direita. Como 25° S está abaixo de Capricórnio, o Sol incide pelo Norte (lado esquerdo), deixando a janela direita (Sul) na sombra."
        }
      ],
      flashcards: [
        {
          front: "Quais são os sinônimos geográficos para Norte, Sul, Leste e Oeste?",
          highlight: "Norte (Setentrional/Boreal) • Sul (Meridional/Austral)",
          explanation: "Leste é Oriental (Nascente) e Oeste é Ocidental (Poente)."
        },
        {
          front: "Em qual direção cardeal o Sol se encontra no período da tarde (após as 12h)?",
          highlight: "Oeste",
          explanation: "Pela manhã o Sol está a Leste; à tarde desloca-se rumo ao poente (Oeste)."
        },
        {
          front: "Para quem está em Curitiba (25° Sul), em qual direção (Norte ou Sul) o Sol aparece ao longo do ano?",
          highlight: "Sempre deslocado para o Norte",
          explanation: "Como 25° S fica além do Trópico de Capricórnio (23°27' S), o Sol nunca passa ao sul dessa latitude."
        },
        {
          front: "Para quem mora na Europa ou nos EUA (acima de 23°27' N), onde o Sol aparece ao meio-dia?",
          highlight: "Sempre deslocado para o Sul",
          explanation: "Os raios solares perpendiculares ficam limitados à zona intertropical (até o Trópico de Câncer)."
        },
        {
          front: "Se você viaja de Oeste para Leste, qual ponto cardeal fica à sua esquerda e qual fica à sua direita?",
          highlight: "Esquerda = Norte  |  Direita = Sul",
          explanation: "Olhando para o Leste (frente), suas costas apontam para o Oeste, esquerda para o Norte e direita para o Sul."
        }
      ],
      fillblanks: [
        {
          type: "Rosa dos Ventos",
          template: "O ponto cardeal Norte equivale a ___, enquanto o Sul equivale a ___.",
          answers: ["Setentrional / Boreal", "Meridional / Austral"],
          distractors: ["Oriental", "Ocidental"],
          explanation: "Norte = Setentrional/Boreal; Sul = Meridional/Austral; Leste = Oriental; Oeste = Ocidental."
        },
        {
          type: "Horário do dia",
          template: "Pela manhã (antes das 12h), o Sol está a ___; à tarde (após as 12h), desloca-se para ___.",
          answers: ["Leste", "Oeste"],
          distractors: ["Norte", "Sul"],
          explanation: "O movimento aparente do Sol ocorre de Leste (nascente, manhã) para Oeste (poente, tarde)."
        },
        {
          type: "Latitude e Trópicos",
          template: "Em cidades ao sul de 23°27' S (como Curitiba, 25° S), o Sol aparece sempre deslocado para o ___; acima de 23°27' N, sempre para o ___.",
          answers: ["Norte", "Sul"],
          distractors: ["Leste", "Oeste"],
          explanation: "O Sol incide perpendicularmente apenas entre os Trópicos; fora dessa faixa, fica sempre deslocado em direção à Linha do Equador."
        }
      ],
      vestibular: [
        {
          statement: "Em um dia ensolarado no hemisfério sul, ao meio-dia solar, um observador voltado para o norte tem o Sol:",
          options: [
            "exatamente às suas costas, ao sul.",
            "à sua esquerda, a oeste.",
            "à sua direita, a leste.",
            "no horizonte oeste, indicando o pôr do sol.",
            "no polo celeste austral."
          ],
          correctIndex: 0,
          explanation: "Em latitudes extratropicais do <span class='term-hl'>hemisfério sul</span>, o Sol culmina ao norte ao meio-dia solar, projetando a sombra para o sul."
        },
        {
          statement: "Durante o movimento aparente diário do Sol, o ponto cardeal em que ele nasce no horizonte é aproximadamente:",
          options: ["o sul.", "o norte.", "o leste.", "o oeste.", "o zênite."],
          correctIndex: 2,
          explanation: "A <span class='term-hl'>rotação da Terra</span> de oeste para leste faz o Sol nascer aparentemente a leste."
        },
        {
          statement: "Se a sombra de um poste ao meio-dia solar aponta para o sul, em qual hemisfério o observador está mais provavelmente situado (fora da faixa tropical)?",
          options: [
            "Hemisfério norte.",
            "Hemisfério sul.",
            "Sobre a linha do Equador no equinócio.",
            "Sobre o Círculo Polar Ártico na meia-noite.",
            "Em qualquer ponto de longitude 0°."
          ],
          correctIndex: 1,
          explanation: "Se a sombra aponta para o sul, a incidência vem do norte, o que é típico do <span class='term-hl'>hemisfério sul</span> fora da faixa tropical."
        },
        {
          statement: "Um arquiteto projeta uma janela em Copacabana (hemisfério sul, próximo ao Trópico de Capricórnio) para captar o máximo de insolação no inverno austral (junho). Ele afirma que, durante todo o dia de junho, o Sol nascerá a noroeste e se porá a sudoeste, mantendo-se sempre ao norte. Qual é a pegadinha dessa afirmação?",
          options: [
            "No solstício de junho, o Sol nasce a nordeste e se põe a noroeste, não a noroeste e sudoeste.",
            "No inverno do hemisfério sul, o Sol nasce a sudeste e se põe a sudoeste.",
            "O movimento aparente do Sol independe da estação do ano em qualquer latitude.",
            "Em junho, o Sol permanece no quadrante sul durante todo o dia no Rio de Janeiro.",
            "A declinação solar em junho é nula sobre o Equador."
          ],
          correctIndex: 0,
          explanation: "No <span class='term-hl'>solstício de junho</span>, o nascente desloca-se para nordeste e o poente para noroeste."
        },
        {
          statement: "Um estudante observa que, às 6h da manhã em uma cidade brasileira, a sombra de uma árvore aponta para oeste. Ele conclui que o Sol está a oeste. Onde está o erro de raciocínio?",
          options: [
            "A sombra sempre aponta na mesma direção do Sol.",
            "A sombra projeta-se no sentido oposto ao da fonte luminosa; se aponta para oeste, o Sol está a leste.",
            "Às 6h da manhã não existe sombra em latitudes tropicais.",
            "O fenômeno só ocorre em fusos positivos.",
            "A rosa dos ventos inverte leste e oeste em áreas urbanas."
          ],
          correctIndex: 1,
          explanation: "A <span class='term-hl'>sombra</span> projeta-se sempre no sentido oposto à posição aparente do Sol."
        }
      ]
    },
    {
      id: "geo-cartografia",
      title: "Cartografia",
      mindmap: {
        rootTitle: "Cartografia",
        rootSub: "Coordenadas geográficas, projeções, escalas, mapas temáticos, curvas de nível e sensoriamento remoto",
        nodes: [
          {
            title: "Coordenadas Geográficas (Latitude & Longitude)",
            tone: "tone-lilac",
            fullWidth: true,
            items: [
              "<strong>Latitude (Paralelos):</strong> Distância em graus a partir da <span class='term-hl'>Linha do Equador (0°)</span>, variando de 0° a 90° para Norte (Setentrional/Boreal) ou Sul (Meridional/Austral). Paralelos notáveis: Trópicos (23°27') e Círculos Polares (66°33').",
              "<strong>Longitude (Meridianos):</strong> Distância em graus a partir do <span class='term-hl'>Meridiano de Greenwich (0°)</span>, variando de 0° a 180° para Leste (Oriental) ou Oeste (Ocidental).",
              "<strong>Leitura de Quadrantes:</strong> Se os valores de latitude crescem para baixo, estamos no <span class='term-hl'>Hemisfério Sul</span>; se os valores de longitude crescem para a esquerda, estamos no Hemisfério Oeste."
            ]
          },
          {
            title: "Projeções Cartográficas (Campeão no ENEM)",
            tone: "tone-indigo",
            fullWidth: true,
            items: [
              "<strong>Regra de Ouro:</strong> Toda projeção cartográfica apresenta alguma distorção (pois planifica uma esfera). O cartógrafo escolhe o que preservar: forma (conforme), área (equivalente) ou distância (equidistante)."
            ],
            table: [
              ["Tipo / Projeção", "Melhor Representação", "Características e Visão de Mundo"],
              ["Cilíndrica — Mercator (Conforme)", "Baixas latitudes (Equador)", "Preserva formas e ângulos (ótima para navegação), mas distorce áreas nas altas latitudes (Groenlândia parece gigante). Visão eurocêntrica."],
              ["Cilíndrica — Peters (Equivalente)", "Proporção real das áreas", "Preserva o tamanho real das áreas, mas alonga/distorce as formas. Visão terceiro-mundista (valoriza o Sul Global)."],
              ["Cônica", "Médias latitudes (zona temperada)", "Meridianos convergem para um polo e paralelos são arcos concêntricos."],
              ["Plana ou Azimutal", "Altas latitudes (polos) / centro", "Distorções crescem do centro para as bordas. Muito usada em geopolítica (ex.: bandeira da ONU e alcance de mísseis)."],
              ["Afiláticas (Robinson / Mollweide)", "Planisférios gerais", "Não preservam exatamente forma nem área, mas equilibram e reduzem as distorções extremas."]
            ]
          },
          {
            title: "Esquema Visual: Superfícies de Projeção",
            tone: "tone-indigo",
            fullWidth: true,
            items: [
              "<div style='text-align:center; padding:8px 0;'><svg viewBox='0 0 660 190' style='width:100%; max-width:640px; height:auto; font-family:sans-serif;'><rect x='5' y='5' width='205' height='180' rx='12' fill='#F7F4FC' stroke='#D8CCF0'/><rect x='228' y='5' width='205' height='180' rx='12' fill='#F7F4FC' stroke='#D8CCF0'/><rect x='450' y='5' width='205' height='180' rx='12' fill='#F7F4FC' stroke='#D8CCF0'/><ellipse cx='107' cy='38' rx='42' ry='10' fill='none' stroke='#7E5AA6' stroke-width='2'/><line x1='65' y1='38' x2='65' y2='122' stroke='#7E5AA6' stroke-width='2'/><line x1='149' y1='38' x2='149' y2='122' stroke='#7E5AA6' stroke-width='2'/><ellipse cx='107' cy='122' rx='42' ry='10' fill='none' stroke='#7E5AA6' stroke-width='2'/><circle cx='107' cy='80' r='36' fill='#B7D8F2' stroke='#4A779D' stroke-width='1.8'/><line x1='71' y1='80' x2='143' y2='80' stroke='#D9534F' stroke-width='2' stroke-dasharray='4,2'/><text x='107' y='152' text-anchor='middle' font-size='13' font-weight='bold' fill='#3B2E5A'>CILÍNDRICA</text><text x='107' y='170' text-anchor='middle' font-size='11' fill='#555'>Baixas latitudes (Equador)</text><polygon points='330,22 275,126 385,126' fill='none' stroke='#7E5AA6' stroke-width='2'/><circle cx='330' cy='88' r='34' fill='#B7D8F2' stroke='#4A779D' stroke-width='1.8'/><ellipse cx='330' cy='72' rx='30' ry='6' fill='none' stroke='#D9534F' stroke-width='2' stroke-dasharray='4,2'/><text x='330' y='152' text-anchor='middle' font-size='13' font-weight='bold' fill='#3B2E5A'>CÔNICA</text><text x='330' y='170' text-anchor='middle' font-size='11' fill='#555'>Médias latitudes (Temperada)</text><polygon points='495,52 552,28 610,52 552,76' fill='#ECE3F5' fill-opacity='0.75' stroke='#7E5AA6' stroke-width='2'/><circle cx='552' cy='90' r='34' fill='#B7D8F2' stroke='#4A779D' stroke-width='1.8'/><circle cx='552' cy='56' r='3.5' fill='#D9534F'/><text x='552' y='152' text-anchor='middle' font-size='13' font-weight='bold' fill='#3B2E5A'>PLANA / AZIMUTAL</text><text x='552' y='170' text-anchor='middle' font-size='11' fill='#555'>Altas latitudes (Polos / Centro)</text></svg></div>"
            ]
          },
          {
            title: "Escala Cartográfica (Numérica & Gráfica)",
            tone: "tone-emerald",
            items: [
              "<strong>Escala Numérica (ex.: 1:1.000.000):</strong> Indica que 1 cm no mapa equivale a 1.000.000 cm (ou 10 km) na realidade. Atalho: corte 5 zeros para converter cm em km.",
              "<strong>Escala Gráfica:</strong> Segmento de reta graduado que indica diretamente a distância real; continua válida mesmo se o mapa for ampliado ou reduzido.",
              "<strong>Relação Inversa:</strong> Escala Grande (denominador pequeno, ex.: 1:10.000, planta) tem mais detalhes; Escala Pequena (denominador grande, ex.: 1:50.000.000, mapa-múndi) tem maior generalização."
            ],
            formula: "D = d × E  |  d = D / E  |  E = D / d  (D = Distância real; d = Distância no mapa)"
          },
          {
            title: "Mapas Temáticos, Anamorfose & Curvas de Nível",
            tone: "tone-amber",
            items: [
              "<strong>Elementos Obrigatórios do Mapa:</strong> Título, legenda, símbolos, orientação (rosa dos ventos), escala, projeção e fonte.",
              "<strong>Anamorfose Geográfica:</strong> Mapa em que o tamanho dos países ou estados é deformado proporcionalmente a um dado estatístico (como população, PIB ou produção de petróleo).",
              "<strong>Curvas de Nível (Isoípsas):</strong> Linhas que unem pontos de mesma altitude. Linhas muito próximas indicam relevo íngreme (alta declividade); linhas afastadas indicam relevo suave ou plano."
            ]
          },
          {
            title: "Esquema Visual: Principais Tipos de Mapas",
            tone: "tone-amber",
            fullWidth: true,
            items: [
              "<div style='text-align:center; padding:8px 0;'><svg viewBox='0 0 680 195' style='width:100%; max-width:660px; height:auto; font-family:sans-serif;'><rect x='5' y='5' width='158' height='185' rx='12' fill='#FFFDF7' stroke='#EFE0B9'/><rect x='176' y='5' width='158' height='185' rx='12' fill='#FFFDF7' stroke='#EFE0B9'/><rect x='347' y='5' width='158' height='185' rx='12' fill='#FFFDF7' stroke='#EFE0B9'/><rect x='518' y='5' width='158' height='185' rx='12' fill='#FFFDF7' stroke='#EFE0B9'/><polygon points='30,28 84,22 92,72 36,78' fill='#F6C6C6' stroke='#8C4A4A' stroke-width='1.5'/><polygon points='84,22 138,34 132,84 92,72' fill='#C8E2F8' stroke='#4A6D8C' stroke-width='1.5'/><polygon points='36,78 92,72 118,120 46,118' fill='#F9E3A6' stroke='#8C7230' stroke-width='1.5'/><circle cx='66' cy='50' r='3.5' fill='#B84A4A'/><circle cx='112' cy='54' r='3.5' fill='#3B6998'/><text x='84' y='152' text-anchor='middle' font-size='12.5' font-weight='bold' fill='#3E2A0D'>POLÍTICO</text><text x='84' y='169' text-anchor='middle' font-size='10.5' fill='#555'>Fronteiras e capitais</text><rect x='200' y='24' width='110' height='96' rx='8' fill='#D5ECD4' stroke='#8EB88C'/><path d='M205,112 L235,55 L260,82 L285,38 L308,112 Z' fill='#C69C6D' stroke='#8C6239' stroke-width='1.5'/><path d='M202,94 Q240,86 258,100 T308,92' fill='none' stroke='#3A86C8' stroke-width='3'/><text x='255' y='152' text-anchor='middle' font-size='12.5' font-weight='bold' fill='#3E2A0D'>FÍSICO</text><text x='255' y='169' text-anchor='middle' font-size='10.5' fill='#555'>Relevo, rios e clima</text><rect x='372' y='24' width='52' height='46' fill='#FCE7B2' stroke='#B38B4D'/><rect x='424' y='24' width='56' height='46' fill='#F2A65A' stroke='#B38B4D'/><rect x='372' y='70' width='52' height='48' fill='#E87A3E' stroke='#B38B4D'/><rect x='424' y='70' width='56' height='48' fill='#B83B2A' stroke='#B38B4D'/><text x='426' y='152' text-anchor='middle' font-size='12.5' font-weight='bold' fill='#3E2A0D'>DEMOGRÁFICO</text><text x='426' y='169' text-anchor='middle' font-size='10.5' fill='#555'>Cores por intensidade</text><path d='M542,40 C556,16 616,18 632,46 C648,74 632,116 594,118 C556,120 532,96 542,40 Z' fill='#D96B43' stroke='#8A3416' stroke-width='1.6'/><ellipse cx='644' cy='96' rx='12' ry='8' fill='#F4C7A1' stroke='#8A3416' stroke-width='1.4'/><text x='588' y='74' text-anchor='middle' font-size='10.5' font-weight='bold' fill='#FFF'>PIB / Pop.</text><text x='597' y='152' text-anchor='middle' font-size='12.5' font-weight='bold' fill='#3E2A0D'>ANAMORFOSE</text><text x='597' y='169' text-anchor='middle' font-size='10.5' fill='#555'>Área proporcional ao dado</text></svg></div>"
            ]
          },
          {
            title: "Esquema Visual: Leitura de Curvas de Nível (Isoípsas)",
            tone: "tone-amber",
            fullWidth: true,
            items: [
              "<div style='text-align:center; padding:8px 0;'><svg viewBox='0 0 640 190' style='width:100%; max-width:620px; height:auto; font-family:sans-serif;'><rect x='5' y='5' width='630' height='180' rx='12' fill='#FFFDF7' stroke='#F0DFB8'/><ellipse cx='310' cy='98' rx='220' ry='68' fill='#F4EAD2' stroke='#B38B4D' stroke-width='1.8'/><ellipse cx='275' cy='98' rx='165' ry='52' fill='#EBD9B4' stroke='#B38B4D' stroke-width='1.8'/><ellipse cx='242' cy='98' rx='112' ry='36' fill='#DFC48F' stroke='#9C7438' stroke-width='1.8'/><ellipse cx='212' cy='98' rx='62' ry='22' fill='#D1AE6E' stroke='#855F26' stroke-width='2'/><text x='212' y='102' text-anchor='middle' font-size='12' font-weight='bold' fill='#3E2A0D'>400 m (Topo)</text><text x='325' y='102' font-size='11' fill='#5C431C'>300 m</text><text x='410' y='102' font-size='11' fill='#5C431C'>200 m</text><text x='492' y='102' font-size='11' fill='#5C431C'>100 m</text><line x1='85' y1='42' x2='148' y2='75' stroke='#C94A4A' stroke-width='2'/><text x='18' y='28' font-size='12' font-weight='bold' fill='#C94A4A'>Linhas muito próximas</text><text x='18' y='44' font-size='11' fill='#555'>Alta declividade (íngreme)</text><line x1='470' y1='42' x2='430' y2='70' stroke='#2E7D5B' stroke-width='2'/><text x='460' y='28' font-size='12' font-weight='bold' fill='#2E7D5B'>Linhas afastadas</text><text x='460' y='44' font-size='11' fill='#555'>Baixa declividade (suave)</text></svg></div>"
            ]
          },
          {
            title: "Geotecnologias (Sensoriamento Remoto & SIG)",
            tone: "tone-pink",
            fullWidth: true,
            items: [
              "<strong>Sensoriamento Remoto:</strong> Obtenção de dados da superfície terrestre à distância, sem contato físico, pela captação de radiação eletromagnética. Sensor passivo depende do <span class='term-hl'>albedo</span> dos corpos; sensor ativo (radares) emite energia própria.",
              "<strong>SIG (Sistema de Informação Geográfica):</strong> Software que coleta, armazena, cruza e analisa camadas de dados espaciais.",
              "<strong>Aerofotogrametria:</strong> Mapeamento detalhado feito por fotografias aéreas sobrepostas."
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Fuvest) Considerando a distância de 6 cm entre dois municípios em um mapa com escala numérica de 1:1.000.000, qual é a distância real, em linha reta, entre eles?",
          answer: "60 km",
          steps: "D = 6 cm × 1.000.000 = 6.000.000 cm ÷ 100.000 = 60 km."
        },
        {
          question: "(ENEM) Em sistemas de sensoriamento remoto por satélite com sensor passivo, a geração de imagens depende diretamente da variação do(a):",
          answer: "albedo dos corpos físicos.",
          steps: "Cada superfície reflete uma porcentagem diferente de luz solar (albedo)."
        },
        {
          question: "(Estilo ENEM / Fusos Horários) Os atletas da Bulgária (45° E) partem para Tóquio (135° E) em 02/07/2021 às 8h, em voo de 11 horas. A que horas chegam?",
          answer: "1 hora do dia 03/07/2021.",
          steps: "Diferença: 90° ÷ 15° = 6h. 8h + 6h + 11h = 25h → 1h do dia seguinte."
        }
      ],
      flashcards: [
        {
          front: "Qual é a diferença principal entre a Projeção de Mercator e a Projeção de Peters?",
          highlight: "Mercator = conforme (formas); Peters = equivalente (áreas)",
          explanation: "Mercator favorece a navegação e exagera áreas em altas latitudes; Peters preserva a proporção real das áreas."
        },
        {
          front: "Qual projeção cartográfica é a mais indicada para altas latitudes ou mapas geopolíticos centrados nos polos?",
          highlight: "Projeção Plana (ou Azimutal)",
          explanation: "Distorções crescem do centro para as bordas."
        },
        {
          front: "Um mapa de escala 1:10.000 tem escala MAIOR ou MENOR do que 1:1.000.000?",
          highlight: "Escala MAIOR (1:10.000)",
          explanation: "Menor denominador indica menor redução e mais detalhes."
        },
        {
          front: "O que é uma Anamorfose Geográfica?",
          highlight: "Mapa que deforma o tamanho dos territórios proporcionalmente a um dado estatístico",
          explanation: "Ex.: população, PIB ou produção de petróleo."
        },
        {
          front: "Em curvas de nível, o que indicam linhas muito próximas?",
          highlight: "Relevo íngreme (alta declividade)",
          explanation: "Linhas afastadas indicam declividade suave."
        }
      ],
      fillblanks: [
        {
          type: "Projeções Cartográficas",
          template: "A projeção de Mercator é ___ porque preserva formas, enquanto a de Peters é ___ porque preserva áreas.",
          answers: ["conforme", "equivalente"],
          distractors: ["equidistante", "afilática", "azimutal"],
          explanation: "Conforme preserva ângulos/formas; equivalente preserva áreas."
        },
        {
          type: "Escala Cartográfica",
          template: "Quanto menor o denominador de uma escala numérica, ___ é a escala do mapa e ___ o detalhamento.",
          answers: ["maior", "maior"],
          distractors: ["menor", "igual"],
          explanation: "Relação inversa entre denominador e escala."
        },
        {
          type: "Curvas de Nível",
          template: "Curvas de nível ligam pontos de igual ___; muito próximas, indicam ___ declividade.",
          answers: ["altitude", "alta"],
          distractors: ["latitude", "baixa"],
          explanation: "Grande desnível em curta distância horizontal."
        }
      ],
      vestibular: [
        {
          statement: "Em um mapa com escala numérica de 1:250.000, cada 1 centímetro medido no papel corresponde, na realidade, a:",
          options: ["250 metros.", "2,5 quilômetros.", "25 quilômetros.", "250 quilômetros.", "2.500 quilômetros."],
          correctIndex: 1,
          explanation: "250.000 cm equivalem a 2,5 km."
        },
        {
          statement: "As linhas imaginárias que medem a distância em graus a partir da linha do Equador, variando de 0° a 90° para norte ou para sul, são chamadas de:",
          options: ["longitudes.", "meridianos.", "latitudes.", "isóbatas.", "azimutes."],
          correctIndex: 2,
          explanation: "Latitudes são distâncias angulares em relação ao Equador."
        },
        {
          statement: "Qual projeção cartográfica mantém os ângulos locais (conformidade), sendo muito usada na navegação, mas distorce fortemente as áreas em altas latitudes como a Groenlândia?",
          options: [
            "Projeção de Peters.",
            "Projeção cilíndrica conforme de Mercator.",
            "Projeção azimutal equidistante.",
            "Projeção cônica descontínua.",
            "Projeção anamórfica."
          ],
          correctIndex: 1,
          explanation: "A projeção de Mercator preserva ângulos e formas locais."
        },
        {
          statement: "Um aluno compara dois mapas da mesma região: o Mapa A tem escala 1:10.000 e o Mapa B tem escala 1:100.000. Qual é a pegadinha conceitual ao chamar o Mapa B de escala grande?",
          options: [
            "Escalas são medidas em milhas.",
            "Quanto maior o denominador, menor é a escala; 1:10.000 é escala maior que 1:100.000.",
            "Mapas de escala grande não possuem legenda.",
            "A escala 1:100.000 só se aplica a projeções planas.",
            "Não há diferença entre elas."
          ],
          correctIndex: 1,
          explanation: "Como fração, 1/10.000 é maior que 1/100.000."
        },
        {
          statement: "Em um mapa topográfico com curvas de nível equidistantes de 20 metros, duas curvas muito próximas entre si indicam:",
          options: [
            "uma planície aluvial extensa.",
            "um terreno de declividade acentuada (encosta íngreme).",
            "um fundo oceânico plano.",
            "ausência de variação altimétrica.",
            "erro de generalização."
          ],
          correctIndex: 1,
          explanation: "Curvas próximas indicam grande desnível em curta distância."
        }
      ]
    },
   {
      id: "geo-fenomenos-enos",
      title: "Fenômenos Atmosféricos e ENOS (El Niño / La Niña)",
      mindmap: {
        rootTitle: "Dinâmica Atmosférica e ENOS",
        rootSub: "Pressão, Coriolis, ciclones, tornados, El Niño e La Niña",
        nodes: [
          {
            title: "1. Pressão, Coriolis e Vórtices",
            tone: "tone-lilac",
            items: [
              "<strong>Pressão atmosférica:</strong> Ar frio e denso desce (<span class='term-hl'>alta pressão</span>, divergente); ar quente sobe (<span class='term-hl'>baixa pressão</span>, convergente).",
              "<strong>Efeito Coriolis:</strong> Desvia ventos e ciclones pela rotação da Terra, organizando furacões, tufões e ciclones tropicais (escala Saffir-Simpson) e ciclones extratropicais (como o ciclone bomba no Sul).",
              "<strong>Tornados:</strong> Vórtices de curta duração e alta intensidade (escala Fujita)."
            ]
          },
          {
            title: "2. El Niño vs. La Niña (ENOS)",
            tone: "tone-amber",
            fullWidth: true,
            items: [
              "<strong>El Niño:</strong> Aquecimento anômalo do Pacífico Equatorial com enfraquecimento dos alísios; tende a deixar Norte e Nordeste mais secos e aumentar chuvas no Sul.",
              "<strong>La Niña:</strong> Resfriamento anômalo do Pacífico Equatorial, invertendo padrões de temperatura e precipitação em escala global."
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo ENEM) Durante um episódio intenso de El Niño, o enfraquecimento dos ventos alísios altera a distribuição de chuvas na América do Sul. Qual contraste regional costuma se destacar no Brasil?",
          answer: "Maior seca no Norte e Nordeste e tendência a chuvas mais frequentes no Sul.",
          steps: "O aquecimento do Pacífico Equatorial reorganiza a convecção e o trajeto de frentes frias sobre o país."
        }
      ],
      flashcards: [
        {
          front: "O que diferencia um ciclone extratropical ('ciclone bomba') de um tornado?",
          highlight: "Escala, duração e queda brusca de pressão vs. vórtice concentrado",
          explanation: "Ciclones extratropicais envolvem forte contraste térmico; tornados têm funil estreito avaliado pela escala Fujita."
        }
      ],
      fillblanks: [
        {
          type: "ENOS",
          template: "No <span class='term-hl'>El Niño</span> ocorre ___ das águas do Pacífico Equatorial; na <span class='term-hl'>La Niña</span>, ocorre ___.",
          answers: ["aquecimento", "resfriamento"],
          distractors: ["congelamento", "salinização", "estabilização"],
          explanation: "Ambas as fases integram a oscilação oceano-atmosfera do Pacífico Equatorial."
        }
      ],
      vestibular: [
        {
          statement: "Em episódios de El Niño, o enfraquecimento dos ventos alísios associa-se ao aquecimento anômalo das águas superficiais do Pacífico Equatorial. Em relação ao Brasil, esse padrão costuma favorecer:",
          options: [
            "chuvas torrenciais uniformes no sertão nordestino e seca severa no Rio Grande do Sul.",
            "tempo mais seco no Norte e Nordeste e maior frequência de frentes frias e chuvas no Sul.",
            "ausência total de massas de ar no Centro-Oeste durante o verão.",
            "resfriamento imediato do Atlântico Sul com extinção da ZCIT.",
            "substituição dos ciclones extratropicais por marés de sizígia."
          ],
          correctIndex: 1,
          explanation: "O <span class='term-hl'>El Niño</span> altera a circulação tropical, reduzindo chuvas no Norte/Nordeste e elevando a umidade no Sul."
        },
        {
          statement: "A escala Saffir-Simpson é empregada para classificar a intensidade de ciclones tropicais, furacões e tufões com base em:",
          options: [
            "profundidade do manto superior.",
            "velocidade dos ventos associados ao sistema.",
            "concentração de ozônio estratosférico.",
            "altitude das curvas de nível litorâneas.",
            "salinidade média das correntes polares."
          ],
          correctIndex: 1,
          explanation: "A <span class='term-hl'>escala Saffir-Simpson</span> organiza tempestades tropicais e furacões por faixas de velocidade do vento."
        },
        {
          statement: "Um ciclone bomba registrado no Sul do Brasil caracteriza-se, do ponto de vista meteorológico, por:",
          options: [
            "formar-se exclusivamente sobre o Equador sem contraste térmico.",
            "ser um ciclone extratropical marcado por queda abrupta de pressão e forte contraste de temperaturas.",
            "apresentar ausência de ventos intensos na superfície.",
            "corresponder a um anticiclone permanente de ar seco.",
            "resultar apenas da evaporação de lagos glaciais."
          ],
          correctIndex: 1,
          explanation: "O termo associa-se à intensificação rápida com queda acentuada de pressão em área extratropical/subtropical."
        },
        {
          statement: "A deflexão aparente dos ventos e das trajetórias de sistemas ciclônicos em escala planetária decorre principalmente:",
          options: [
            "do efeito Coriolis associado à rotação terrestre.",
            "da inclinação das placas tectônicas oceânicas.",
            "da variação diária do meridiano de Greenwich.",
            "da absorção de radiação pela litosfera.",
            "da ausência de vapor d'água na troposfera."
          ],
          correctIndex: 0,
          explanation: "O <span class='term-hl'>efeito Coriolis</span> desvia fluxos em movimento sobre a Terra em rotação."
        },
        {
          statement: "Ao comparar o ENOS em suas duas fases extremas, o monitoramento por anomalia de temperatura da superfície do mar permite distinguir:",
          options: [
            "El Niño (resfriamento) e La Niña (aquecimento).",
            "El Niño (aquecimento do Pacífico Equatorial) e La Niña (resfriamento do Pacífico Equatorial).",
            "El Niño (fluxo restrito ao Índico) e La Niña (fluxo restrito ao Ártico).",
            "ambas como fenômenos exclusivamente continentais.",
            "ambas como sinônimos de tornados."
          ],
          correctIndex: 1,
          explanation: "O <span class='term-hl'>ENOS</span> alterna fases quentes (El Niño) e frias (La Niña) no Pacífico Equatorial."
        }
      ]
    },
    {
      id: "geo-atmosfera-dinamica-climatica",
      title: "Atmosfera e Climas",
      mindmap: {
        rootTitle: "ATMOSFERA E CLIMAS",
        rootSub: "Camadas, fatores climáticos, umidade, nuvens, circulação geral, ciclones, ENOS e climogramas",
        nodes: [
          {
            title: "1. Composição, Camadas e Tempo × Clima",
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
              "<div style='text-align:center; padding:6px 0;'><svg viewBox='0 0 680 185' style='width:100%; max-width:660px; height:auto; font-family:Nunito, sans-serif;'><rect x='4' y='4' width='214' height='177' rx='10' fill='#FFFDF7' stroke='#EED69A' stroke-width='1.5'/><text x='111' y='26' text-anchor='middle' font-size='10.5' font-weight='800' fill='#8A5A0A'>1. OROGRÁFICA (RELEVO)</text><polygon points='28,150 112,68 196,150' fill='#C69C6D' stroke='#8C6239' stroke-width='1.5'/><path d='M36,120 L86,78' stroke='#28527A' stroke-width='2.5'/><polygon points='92,73 81,76 87,84' fill='#28527A'/><text x='54' y='92' font-size='8.5' font-weight='700' fill='#28527A'>Barlavento</text><text x='56' y='103' font-size='8' fill='#28527A'>(úmido)</text><path d='M132,78 L178,120' stroke='#B45309' stroke-width='2.5'/><polygon points='183,125 173,121 179,114' fill='#B45309'/><text x='146' y='92' font-size='8.5' font-weight='700' fill='#B45309'>Sotavento</text><text x='150' y='103' font-size='8' fill='#B45309'>(seco)</text><text x='111' y='168' text-anchor='middle' font-size='8.5' font-weight='700' fill='#35234A'>Barreira de relevo</text><rect x='233' y='4' width='214' height='177' rx='10' fill='#FFFDF7' stroke='#B5E3CF' stroke-width='1.5'/><text x='340' y='26' text-anchor='middle' font-size='10.5' font-weight='800' fill='#047857'>2. CONVECTIVA</text><line x='255' y1='150' x2='425' y2='150' stroke='#35234A' stroke-width='1.5'/><line x='310' y1='144' x2='310' y2='86' stroke='#AD2163' stroke-width='2.8'/><polygon points='310,78 303,90 317,90' fill='#AD2163'/><text x='282' y='124' font-size='8.5' font-weight='700' fill='#AD2163'>Ar quente</text><line x1='372' y1='86' x2='372' y2='142' stroke='#28527A' stroke-width='2.5'/><polygon points='372,148 365,136 379,136' fill='#28527A'/><text x='382' y='124' font-size='8.5' font-weight='700' fill='#28527A'>Chuva</text><ellipse cx='340' cy='68' rx='46' ry='18' fill='#CFE3F5' stroke='#4A779D' stroke-width='1.4'/><text x='340' y='168' text-anchor='middle' font-size='8.5' font-weight='700' fill='#35234A'>Subida rápida de ar quente</text><rect x='462' y='4' width='214' height='177' rx='10' fill='#FFFDF7' stroke='#C5CEFA' stroke-width='1.5'/><text x='569' y='26' text-anchor='middle' font-size='10.5' font-weight='800' fill='#3D47A8'>3. FRONTAL</text><line x1='484' y1='150' x2='654' y2='150' stroke='#35234A' stroke-width='1.5'/><polygon points='492,148 564,148 564,96' fill='#CFE3F5' opacity='0.85' stroke='#28527A' stroke-width='1.2'/><text x='524' y='138' font-size='8.5' font-weight='800' fill='#28527A'>Ar frio</text><path d='M636,136 L576,94' stroke='#AD2163' stroke-width='2.6'/><polygon points='570,90 582,91 577,100' fill='#AD2163'/><text x='594' y='126' font-size='8.5' font-weight='800' fill='#AD2163'>Ar quente</text><ellipse cx='569' cy='68' rx='48' ry='16' fill='#E9ECFD' stroke='#4F46E5' stroke-width='1.4'/><text x='569' y='168' text-anchor='middle' font-size='8.5' font-weight='700' fill='#35234A'>Choque de massas distintas</text></svg></div>"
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
            title: "6. Massas de Ar e Climas do Brasil",
            tone: "tone-lilac",
            fullWidth: true,
            items: [
              "<strong>Massas de ar:</strong> <span class='term-hl'>mEc</span>, <span class='term-hl'>mEa</span> e <span class='term-hl'>mTa</span> (quentes e úmidas), <span class='term-hl'>mTc</span> (quente e seca) e <span class='term-hl'>mPa</span> (fria e úmida; friagem no inverno).",
              "<strong>Sistemas associados:</strong> <span class='term-hl'>ZCAS</span> (faixa persistente de chuva do sul da Amazônia ao Atlântico) e frentes frias.",
              "<strong>Climogramas:</strong> Colunas indicam chuva (mm) e a linha indica temperatura média (°C)."
            ],
            table: [
              ["Clima", "Exemplo", "Padrão"],
              ["Equatorial", "São Gabriel da Cachoeira (AM)", "Quente e chuvoso o ano todo; baixa amplitude."],
              ["Tropical", "Brasília (DF) / Cuiabá (MT)", "Verão chuvoso e inverno seco."],
              ["Semiárido", "Quixeramobim (CE) / Ouricuri (PE)", "Chuvas escassas e irregulares."],
              ["Tropical de altitude", "Belo Horizonte (MG)", "Temperaturas amenas pelo relevo."],
              ["Litorâneo úmido", "Recife (PE)", "Umidade trazida por massas oceânicas."],
              ["Subtropical", "Florianópolis (SC)", "Maior amplitude térmica; invernos mais frios."]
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
          question: "(Estilo ENEM) Durante um episódio intenso de El Niño, o enfraquecimento dos ventos alísios altera a distribuição de chuvas na América do Sul. Qual contraste regional costuma se destacar no Brasil?",
          answer: "Maior seca no Norte e Nordeste e tendência a chuvas mais frequentes no Sul.",
          steps: "O aquecimento do Pacífico Equatorial reorganiza a convecção e o trajeto de frentes frias sobre o país."
        }
      ],
      flashcards: [
        {
          front: "O que diferencia um ciclone extratropical ('ciclone bomba') de um tornado?",
          highlight: "Escala, duração e queda brusca de pressão vs. vórtice concentrado",
          explanation: "Ciclones extratropicais envolvem forte contraste térmico; tornados têm funil estreito avaliado pela escala Fujita."
        }
      ],
      fillblanks: [
        {
          type: "ENOS",
          template: "No <span class='term-hl'>El Niño</span> ocorre ___ das águas do Pacífico Equatorial; na <span class='term-hl'>La Niña</span>, ocorre ___.",
          answers: ["aquecimento", "resfriamento"],
          distractors: ["congelamento", "salinização", "estabilização"],
          explanation: "Ambas as fases integram a oscilação oceano-atmosfera do Pacífico Equatorial."
        }
      ],
      vestibular: [
        {
          statement: "Em episódios de El Niño, o enfraquecimento dos ventos alísios associa-se ao aquecimento anômalo das águas superficiais do Pacífico Equatorial. Em relação ao Brasil, esse padrão costuma favorecer:",
          options: [
            "chuvas torrenciais uniformes no sertão nordestino e seca severa no Rio Grande do Sul.",
            "tempo mais seco no Norte e Nordeste e maior frequência de frentes frias e chuvas no Sul.",
            "ausência total de massas de ar no Centro-Oeste durante o verão.",
            "resfriamento imediato do Atlântico Sul com extinção da ZCIT.",
            "substituição dos ciclones extratropicais por marés de sizígia."
          ],
          correctIndex: 1,
          explanation: "O <span class='term-hl'>El Niño</span> altera a circulação tropical, reduzindo chuvas no Norte/Nordeste e elevando a umidade no Sul."
        },
        {
          statement: "A escala Saffir-Simpson é empregada para classificar a intensidade de ciclones tropicais, furacões e tufões com base em:",
          options: [
            "profundidade do manto superior.",
            "velocidade dos ventos associados ao sistema.",
            "concentração de ozônio estratosférico.",
            "altitude das curvas de nível litorâneas.",
            "salinidade média das correntes polares."
          ],
          correctIndex: 1,
          explanation: "A <span class='term-hl'>escala Saffir-Simpson</span> organiza tempestades tropicais e furacões por faixas de velocidade do vento."
        },
        {
          statement: "Um ciclone bomba registrado no Sul do Brasil caracteriza-se, do ponto de vista meteorológico, por:",
          options: [
            "formar-se exclusivamente sobre o Equador sem contraste térmico.",
            "ser um ciclone extratropical marcado por queda abrupta de pressão e forte contraste de temperaturas.",
            "apresentar ausência de ventos intensos na superfície.",
            "corresponder a um anticiclone permanente de ar seco.",
            "resultar apenas da evaporação de lagos glaciais."
          ],
          correctIndex: 1,
          explanation: "O termo associa-se à intensificação rápida com queda acentuada de pressão em área extratropical/subtropical."
        },
        {
          statement: "A deflexão aparente dos ventos e das trajetórias de sistemas ciclônicos em escala planetária decorre principalmente:",
          options: [
            "do efeito Coriolis associado à rotação terrestre.",
            "da inclinação das placas tectônicas oceânicas.",
            "da variação diária do meridiano de Greenwich.",
            "da absorção de radiação pela litosfera.",
            "da ausência de vapor d'água na troposfera."
          ],
          correctIndex: 0,
          explanation: "O <span class='term-hl'>efeito Coriolis</span> desvia fluxos em movimento sobre a Terra em rotação."
        },
        {
          statement: "Ao comparar o ENOS em suas duas fases extremas, o monitoramento por anomalia de temperatura da superfície do mar permite distinguir:",
          options: [
            "El Niño (resfriamento) e La Niña (aquecimento).",
            "El Niño (aquecimento do Pacífico Equatorial) e La Niña (resfriamento do Pacífico Equatorial).",
            "El Niño (fluxo restrito ao Índico) e La Niña (fluxo restrito ao Ártico).",
            "ambas como fenômenos exclusivamente continentais.",
            "ambas como sinônimos de tornados."
          ],
          correctIndex: 1,
          explanation: "O <span class='term-hl'>ENOS</span> alterna fases quentes (El Niño) e frias (La Niña) no Pacífico Equatorial."
        }
      ]
    },
    {
      id: "geo-climas-climogramas-br",
      title: "Tipos de Clima, Climogramas e Climas do Brasil",
      mindmap: {
        rootTitle: "Climas do Mundo, do Brasil e Climogramas",
        rootSub: "Leitura termopluviométrica, amplitude térmica e domínios climáticos",
        nodes: [
          {
            title: "1. Como Ler um Climograma",
            tone: "tone-lilac",
            items: [
              "<strong>Barras vs. linha:</strong> Barras mostram precipitação (mm); linha mostra temperatura média (°C).",
              "<strong>Amplitude e sazonalidade:</strong> Baixa amplitude indica proximidade equatorial; inversão da curva térmica indica hemisfério oposto."
            ]
          },
          {
            title: "2. Climas do Brasil e Globais",
            tone: "tone-emerald",
            fullWidth: true,
            items: [
              "<strong>Brasil:</strong> Equatorial úmido, tropical semiárido, tropical típico, tropical de altitude, litorâneo úmido e subtropical úmido.",
              "<strong>Mundo:</strong> Árido, mediterrâneo, temperado continental/oceânico, polar, subpolar e de montanha."
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo ENEM) Ao comparar um climograma de São Gabriel da Cachoeira (AM) com o de São Joaquim (SC), qual contraste térmico é mais nítido?",
          answer: "Menor amplitude térmica anual na Amazônia e temperaturas mais baixas no inverno serrano do Sul.",
          steps: "A latitude equatorial mantém médias elevadas o ano todo, enquanto altitude e latitude elevadas ampliam a variação no Sul."
        }
      ],
      flashcards: [
        {
          front: "Qual característica distingue o clima tropical típico do clima subtropical úmido no Brasil?",
          highlight: "Sazonalidade das chuvas e amplitude térmica",
          explanation: "O tropical típico concentra chuvas no verão; o subtropical apresenta temperaturas médias mais baixas e maior amplitude."
        }
      ],
      fillblanks: [
        {
          type: "Climogramas",
          template: "Em um climograma, as colunas indicam a ___ e a linha contínua indica a ___.",
          answers: ["precipitação", "temperatura média"],
          distractors: ["pressão", "altitude", "umidade relativa"],
          explanation: "A leitura conjunta permite identificar estação seca, úmida e amplitude anual."
        }
      ],
      vestibular: [
        {
          statement: "Um climograma apresenta temperaturas médias elevadas o ano inteiro (em torno de 24 °C a 26 °C), baixa amplitude térmica anual e chuvas abundantes em praticamente todos os meses. Esse padrão corresponde, no Brasil, ao clima:",
          options: ["subtropical úmido.", "tropical semiárido.", "equatorial úmido.", "frio de montanha.", "mediterrâneo."],
          correctIndex: 2,
          explanation: "O <span class='term-hl'>equatorial úmido</span> reúne calor constante e elevada pluviosidade."
        },
        {
          statement: "No Brasil, o clima tropical semiárido (como em áreas do sertão nordestino) associa-se principalmente:",
          options: [
            "à distribuição regular de chuvas orográficas durante todo o inverno.",
            "a temperaturas elevadas e precipitação reduzida e irregular, influenciada pela dinâmica das massas de ar.",
            "a invernos rigorosos com ocorrência frequente de neve.",
            "à ausência de estação seca em qualquer mês do ano.",
            "ao domínio exclusivo de massas polares marítimas."
          ],
          correctIndex: 1,
          explanation: "O <span class='term-hl'>tropical semiárido</span> combina calor e escassez/irregularidade pluviométrica."
        },
        {
          statement: "Ao comparar o clima tropical típico (como em Cuiabá) com o tropical de altitude (como em Belo Horizonte), o fator que mais explica temperaturas mais amenas em áreas serranas de latitude semelhante é:",
          options: [
            "a altitude.",
            "a maritimidade equatorial.",
            "a ausência de radiação solar.",
            "a proximidade com a Linha Internacional de Data.",
            "a corrente fria das Malvinas."
          ],
          correctIndex: 0,
          explanation: "A <span class='term-hl'>altitude</span> reduz as médias térmicas mesmo em faixas tropicais."
        },
        {
          statement: "Em climogramas de latitudes médias do hemisfério norte, como o mediterrâneo (ex.: Argel), a concentração relativa de chuvas tende a ocorrer:",
          options: [
            "no pico do verão seco.",
            "no semestre de inverno, em contraste com verões mais secos.",
            "de modo idêntico ao polar antártico.",
            "apenas em altitudes acima de 4.000 m.",
            "sem qualquer variação térmica anual."
          ],
          correctIndex: 1,
          explanation: "O clima <span class='term-hl'>mediterrâneo</span> apresenta verões mais secos e invernos mais úmidos."
        },
        {
          statement: "No Sul do Brasil, o clima subtropical úmido difere da faixa amazônica por apresentar:",
          options: [
            "maior amplitude térmica anual e invernos mais frios.",
            "ausência de influência de frentes frias.",
            "pluviosidade anual inferior a 100 mm.",
            "temperaturas médias superiores a 35 °C em julho.",
            "predomínio de vegetação xerófita de caatinga."
          ],
          correctIndex: 0,
          explanation: "A latitude mais elevada e a atuação de massas polares ampliam a <span class='term-hl'>amplitude térmica</span> no Sul."
        }
      ]
    }
  ]
});
