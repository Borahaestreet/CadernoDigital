/* ============================================================================
   MATÉRIA: Biologia
   Para adicionar novos tópicos, basta inserir blocos { ... } em topics: [ ]
   ============================================================================ */
STUDY_DATA.push({
  id: "biologia",
  name: "Biologia",
  icon: "🧬",
  accent: "#4D8B47",
  accentBg: "#E3F2DD",
  topics: [
    {
      id: "bio-glicidios",
      title: "Glicídios (Carboidratos)",
      mindmap: {
        rootTitle: "GLICÍDIOS (Carboidratos / Açúcares)",
        rootSub: "Compostos orgânicos: C, H e O • Fórmula geral: Cₙ(H₂O)ₙ",
        nodes: [
          {
            title: "Origem & Respiração Celular",
            tone: "tone-amber",
            items: [
              "<strong>Fotossíntese (autótrofos):</strong> converte luz solar em energia química armazenada na glicose (<span class=\"chem-pill\">C₆H₁₂O₆</span>).",
              "<strong>Respiração celular (aeróbia):</strong> oxida a glicose na presença de <span class=\"chem-pill\">O₂</span> para gerar <span class=\"chem-pill\">ATP</span>."
            ],
            formula: "Fotossíntese: 6 CO₂ + 6 H₂O —(Luz/Clorofila)→ C₆H₁₂O₆ + 6 O₂<br>Respiração: C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O + ATP"
          },
          {
            title: "Funções Biológicas",
            tone: "tone-lilac",
            items: [
              "<strong>Energética (primária):</strong> Fonte rápida de <span class=\"chem-pill\">ATP</span> (Glicose).",
              "<strong>Reserva:</strong> Amido (plantas/algas) e Glicogênio (animais/fungos).",
              "<strong>Estrutural:</strong> Celulose (parede vegetal) e Quitina (artrópodes/fungos).",
              "<strong>Informacional:</strong> Ribose (<span class=\"chem-pill\">RNA</span>) e Desoxirribose (<span class=\"chem-pill\">DNA</span>)."
            ]
          },
          {
            title: "1. Monossacarídeos (Simples)",
            tone: "tone-indigo",
            items: [
              "Não sofrem hidrólise (3 a 7 carbonos; fórmula <span class=\"chem-pill\">Cₙ(H₂O)ₙ</span>).",
              "<strong>Pentoses (5C):</strong> Ribose (<span class=\"chem-pill\">RNA</span>/<span class=\"chem-pill\">ATP</span>) e Desoxirribose (<span class=\"chem-pill\">DNA</span>).",
              "<strong>Hexoses (6C):</strong> Glicose (sangue), Frutose (frutas) e Galactose (leite)."
            ]
          },
          {
            title: "2. Dissacarídeos (2 Monos)",
            tone: "tone-pink",
            items: [
              "Unidos por <strong>ligação glicosídica</strong> (síntese por desidratação: libera 1 <span class=\"chem-pill\">H₂O</span>)."
            ],
            table: [
              ["Dissacarídeo", "Composição", "Fonte"],
              ["Sacarose", "Glicose + Frutose", "Cana-de-açúcar"],
              ["Lactose", "Glicose + Galactose", "Leite"],
              ["Maltose", "Glicose + Glicose", "Malte / Amido"]
            ],
            diagramKey: "glicidios-ligacao"
          },
          {
            title: "3. Polissacarídeos (Polímeros)",
            tone: "tone-emerald",
            items: [
              "Centenas/milhares de monossacarídeos; insolúveis em <span class=\"chem-pill\">H₂O</span> e não doces.",
              "<strong>Amido:</strong> Reserva vegetal (raízes, caules, sementes).",
              "<strong>Glicogênio:</strong> Reserva animal (fígado e músculos) e fungos.",
              "<strong>Celulose:</strong> Parede celular vegetal (fibra alimentar).",
              "<strong>Quitina:</strong> Único nitrogenado; exoesqueleto de artrópodes e parede de fungos."
            ]
          }
        ]
      },
      practice: [
        {
          question: "Por que pessoas com intolerância à lactose apresentam diarreia após consumir leite?",
          answer: "Porque a lactose não digerida torna o interior do intestino hipertônico, atraindo água por osmose.",
          steps: "Sem a enzima lactase, a lactose (dissacarídeo) não é quebrada em glicose + galactose e acumula-se no lúmen intestinal. O excesso de soluto puxa água das células intestinais para o interior do intestino, deixando as fezes líquidas (diarreia osmótica)."
        },
        {
          question: "Qual polissacarídeo atua na reserva energética dos animais e qual forma o exoesqueleto de insetos?",
          answer: "Glicogênio (reserva animal) e Quitina (exoesqueleto de artrópodes).",
          steps: "1) Reserva energética: Amido em plantas; Glicogênio em animais (fígado e músculos) e fungos. 2) Estrutural: Celulose na parede vegetal; Quitina (polissacarídeo nitrogenado) no exoesqueleto de insetos/artrópodes e na parede de fungos."
        }
      ],
      flashcards: [
        {
          front: "Qual é o processo biológico que origina os glicídios nos seres autótrofos?",
          highlight: "Fotossíntese",
          explanation: "Equação: CO₂ + H₂O (com luz e clorofila) → C₆H₁₂O₆ (glicose) + O₂."
        },
        {
          front: "A lactose não digerida no intestino torna o lúmen intestinal ________ (hipertônico / hipotônico).",
          highlight: "hipertônico",
          explanation: "O acúmulo de lactose atrai água por osmose para o interior do intestino, causando diarreia osmótica."
        },
        {
          front: "Quais são as duas principais pentoses (5C) e onde cada uma atua?",
          highlight: "Ribose e Desoxirribose",
          explanation: "Ribose compõe o RNA e o ATP; Desoxirribose compõe o DNA."
        },
        {
          front: "Quais são as três principais hexoses (6C) com função energética?",
          highlight: "Glicose, Frutose e Galactose",
          explanation: "Glicose (combustível celular), Frutose (frutas) e Galactose (leite)."
        },
        {
          front: "Qual ligação une dois monossacarídeos e o que é liberado nessa reação?",
          highlight: "Ligação glicosídica (libera H₂O)",
          explanation: "É uma reação de síntese por desidratação entre dois monossacarídeos."
        },
        {
          front: "Quais monossacarídeos formam Sacarose, Lactose e Maltose?",
          highlight: "Sacarose, Lactose e Maltose",
          explanation: "Sacarose = Glicose + Frutose | Lactose = Glicose + Galactose | Maltose = Glicose + Glicose."
        },
        {
          front: "Quais são os dois polissacarídeos de RESERVA ENERGÉTICA e onde ocorrem?",
          highlight: "Amido e Glicogênio",
          explanation: "Amido (vegetais/algas) e Glicogênio (fígado e músculos dos animais, além de fungos)."
        },
        {
          front: "Qual é o único polissacarídeo nitrogenado e sua dupla função estrutural?",
          highlight: "Quitina",
          explanation: "Forma a parede celular dos fungos e o exoesqueleto dos artrópodes."
        }
      ],
      fillblanks: [
        {
          type: "Reação biológica",
          template: "___ + H₂O —(Luz / Clorofila)→ ___ + O₂",
          answers: ["CO₂", "C₆H₁₂O₆"],
          distractors: ["O₂", "H₂SO₄", "N₂"],
          explanation: "Na fotossíntese, gás carbônico (CO₂) e água reagem sob ação da luz e clorofila formando glicose (C₆H₁₂O₆) e oxigênio."
        },
        {
          type: "Conceito-chave",
          template: "A sacarose é formada por Glicose + ___, enquanto a lactose é formada por Glicose + ___.",
          answers: ["Frutose", "Galactose"],
          distractors: ["Maltose", "Amido", "Quitina"],
          explanation: "Sacarose = Glicose + Frutose (cana-de-açúcar); Lactose = Glicose + Galactose (leite)."
        },
        {
          type: "Conceito-chave",
          template: "O polissacarídeo de reserva vegetal é o ___, e o único polissacarídeo estrutural nitrogenado é a ___.",
          answers: ["amido", "quitina"],
          distractors: ["celulose", "glicogênio", "ribose"],
          explanation: "Plantas reservam energia na forma de amido; a quitina (nitrogenada) forma a parede de fungos e o exoesqueleto de artrópodes."
        }
      ]
    },
    {
      id: "bio-lipidios",
      title: "Lipídios",
      mindmap: {
        rootTitle: "LIPÍDIOS (Apolares e Hidrofóbicos)",
        rootSub: "Insolúveis em H₂O • Solúveis em solventes orgânicos • Ligações éster",
        nodes: [
          {
            title: "Funções Biológicas",
            tone: "tone-lilac",
            items: [
              "<strong>Reserva Secundária:</strong> ~9 kcal/g (mais que o dobro dos glicídios).",
              "<strong>Estrutural:</strong> Bicamada lipídica das membranas celulares.",
              "<strong>Isolante Térmico/Mecânico:</strong> Tecido adiposo subcutâneo.",
              "<strong>Impermeabilizante:</strong> Evita perda de <span class=\"chem-pill\">H₂O</span> (folhas, frutos, penas).",
              "<strong>Hormonal/Vitamínica:</strong> Esteroides e vitaminas <span class=\"chem-pill\">A, D, E, K</span>."
            ]
          },
          {
            title: "Glicerídeos (Óleos e Gorduras)",
            tone: "tone-amber",
            items: [
              "Ésteres de <strong>Glicerol + 1 a 3 ácidos graxos</strong> (triglicerídeos).",
              "<strong>Óleos (vegetal):</strong> Ácidos graxos <em>insaturados</em> (líquidos).",
              "<strong>Gorduras (animal):</strong> Ácidos graxos <em>saturados</em> (sólidos)."
            ]
          },
          {
            title: "Fosfolipídios (Membranas)",
            tone: "tone-indigo",
            items: [
              "Glicerol + 2 ácidos graxos + 1 grupo fosfato (<span class=\"chem-pill\">PO₄³⁻</span>).",
              "Moléculas <strong>anfipáticas</strong>: cabeça polar (hidrofílica) + caudas apolares (hidrofóbicas).",
              "Base da <strong>bicamada lipídica</strong> da membrana plasmática."
            ],
            diagramKey: "lipidios-bicamada"
          },
          {
            title: "Esteroides (Colesterol)",
            tone: "tone-pink",
            items: [
              "4 anéis carbônicos interligados (sem ácidos graxos).",
              "<strong>Colesterol (exclusivo animal):</strong> Fluidez da membrana, hormônios sexuais, vitamina D e sais biliares.",
              "<strong>LDL:</strong> Fígado → tecidos | <strong>HDL:</strong> Tecidos → fígado."
            ]
          },
          {
            title: "Cerídeos & Carotenoides",
            tone: "tone-emerald",
            items: [
              "<strong>Cerídeos (Ceras):</strong> Cera de abelha, cutina (folhas), cerúmen e glândula uropigiana das aves.",
              "<strong>Carotenoides:</strong> Pigmentos vegetais; <strong>Betacaroteno</strong> origina a <strong>Vitamina A</strong> (visão)."
            ]
          }
        ]
      },
      practice: [
        {
          question: "Por que um óleo de soja apresenta rótulo '0% colesterol' mesmo sendo 100% composto por lipídios?",
          answer: "Porque o colesterol é um esteroide exclusivo de células animais.",
          steps: "Vegetais produzem óleos (glicerídeos com ácidos graxos insaturados) e fitoesteróis, mas nunca sintetizam colesterol. Logo, todo óleo vegetal é naturalmente isento de colesterol."
        },
        {
          question: "Em um exame de sangue, por que níveis elevados de LDL preocupam mais que níveis elevados de HDL?",
          answer: "O LDL leva colesterol do fígado para os tecidos e pode se depositar nas artérias; o HDL faz o transporte reverso.",
          steps: "O excesso de LDL favorece a formação de placas de ateroma (aterosclerose). Já o HDL recolhe o excesso de colesterol da circulação e o devolve ao fígado para eliminação via bile."
        }
      ],
      flashcards: [
        {
          front: "Qual é a característica de solubilidade dos lipídios e por que ela ocorre?",
          highlight: "Insolúveis em água (hidrofóbicos)",
          explanation: "São predominantemente apolares, dissolvendo-se apenas em solventes orgânicos (álcool, éter, clorofórmio)."
        },
        {
          front: "Quem fornece mais energia por grama: lipídios ou carboidratos? Qual é gasto primeiro?",
          highlight: "Lipídios (~9 kcal/g vs. ~4 kcal/g)",
          explanation: "Lipídios têm maior densidade calórica, mas são reserva secundária (usados após os carboidratos)."
        },
        {
          front: "Qual a diferença entre ÓLEOS e GORDURAS quanto aos ácidos graxos e estado físico?",
          highlight: "Óleos (insaturados/líquidos) vs. Gorduras (saturados/sólidos)",
          explanation: "Óleos são de origem vegetal; gorduras são de origem animal."
        },
        {
          front: "Por que os fosfolipídios são chamados de moléculas ANFIPÁTICAS?",
          highlight: "Possuem região polar e região apolar",
          explanation: "Cabeça de fosfato hidrofílica e caudas de ácidos graxos hidrofóbicas, formando a bicamada celular."
        },
        {
          front: "Além de compor membranas animais, quais substâncias derivam do COLESTEROL?",
          highlight: "Hormônios sexuais, vitamina D e sais biliares",
          explanation: "Origina testosterona, estrogênio, progesterona e a bile (emulsificação de gorduras)."
        },
        {
          front: "Qual a diferença entre as lipoproteínas LDL e HDL?",
          highlight: "LDL (fígado → tecidos) vs. HDL (tecidos → fígado)",
          explanation: "O excesso de LDL pode formar placas nas artérias; o HDL remove o excesso de colesterol."
        },
        {
          front: "Qual pigmento lipídico vegetal origina a vitamina A e qual função ela desempenha?",
          highlight: "Betacaroteno → Visão (rodopsina)",
          explanation: "Sua deficiência causa cegueira noturna (xeroftalmia)."
        },
        {
          front: "Quais são as quatro vitaminas lipossolúveis?",
          highlight: "Vitaminas A, D, E e K",
          explanation: "Dependem dos sais biliares para absorção e ficam armazenadas no fígado/tecido adiposo."
        }
      ],
      fillblanks: [
        {
          type: "Conceito-chave",
          template: "Óleos vegetais têm ácidos graxos ___ (líquidos), enquanto gorduras animais têm ácidos graxos ___ (sólidos).",
          answers: ["insaturados", "saturados"],
          distractors: ["anfipáticos", "polares", "glicosídicos"],
          explanation: "Duplas ligações (insaturados) deixam os óleos líquidos à temperatura ambiente; ligações simples (saturados) tornam as gorduras sólidas."
        },
        {
          type: "Membrana celular",
          template: "Os fosfolipídios são moléculas ___: possuem cabeça ___ (polar) e caudas hidrofóbicas (apolares).",
          answers: ["anfipáticas", "hidrofílica"],
          distractors: ["hidrofóbicas", "apolares", "proteicas"],
          explanation: "Por serem anfipáticos (parte hidrofílica + parte hidrofóbica), os fosfolipídios organizam-se espontaneamente em bicamada."
        },
        {
          type: "Colesterol e Lipoproteínas",
          template: "A lipoproteína ___ leva colesterol do fígado aos tecidos, enquanto o ___ faz o caminho inverso.",
          answers: ["LDL", "HDL"],
          distractors: ["ATP", "DNA", "Betacaroteno"],
          explanation: "O LDL transporta colesterol para os tecidos (em excesso, pode entupir artérias); o HDL recolhe o excesso de volta ao fígado."
        }
      ]
    },
     {
      id: "bio-proteinas",
      title: "Proteínas: Estrutura, Funções e Desnaturação",
      mindmap: {
        rootTitle: "Proteínas",
        rootSub: "Polímeros de aminoácidos, níveis estruturais, funções biológicas e desnaturação proteica no ENEM",
        nodes: [
          {
            title: "1. Aminoácidos e Ligação Peptídica",
            tone: "tone-lilac",
            items: [
              "<strong>Composição Básica:</strong> São macromoléculas orgânicas formadas por <span class=\"term-hl\">C, H, O e N</span> (e frequentemente enxofre, S), constituídas pela união de <span class=\"term-hl\">aminoácidos</span>.",
              "<strong>Estrutura do Aminoácido:</strong> Um carbono central (<span class=\"term-hl\">carbono alfa</span>) ligado a quatro grupos: um <span class=\"term-hl\">grupo amina (-NH₂)</span>, um <span class=\"term-hl\">grupo carboxila (-COOH)</span>, um átomo de hidrogênio (-H) e um <span class=\"term-hl\">radical variável (R)</span>, que diferencia os 20 tipos de aminoácidos.",
              "<strong>Naturais vs. Essenciais:</strong> Os <span class=\"term-hl\">aminoácidos naturais</span> são sintetizados pelo próprio organismo humano; já os <span class=\"term-hl\">aminoácidos essenciais</span> não são produzidos pelo corpo e precisam ser obtidos pela alimentação.",
              "<strong>Ligação Peptídica:</strong> Ocorre por <span class=\"term-hl\">síntese por desidratação</span> entre o grupo carboxila de um aminoácido e o grupo amina do próximo, liberando <span class=\"term-hl\">1 molécula de água (H₂O)</span> por ligação."
            ],
            formula: "Nº de ligações peptídicas = Nº de aminoácidos − 1 (equivale às moléculas de H₂O liberadas)"
          },
          {
            title: "2. Desnaturação Proteica (Campeão no ENEM!)",
            tone: "tone-pink",
            items: [
              "<strong>O que é Desnaturação:</strong> É a perda da <span class=\"term-hl\">conformação espacial tridimensional</span> (estruturas secundária, terciária ou quaternária) da proteína, fazendo com que ela perca sua função biológica.",
              "<strong>Pegadinha de Prova:</strong> A desnaturação <span class=\"term-hl\">NÃO quebra as ligações peptídicas</span>; portanto, a sequência linear de aminoácidos (<span class=\"term-hl\">estrutura primária</span>) permanece intacta!",
              "<strong>Principais Fatores Causadores:</strong> Elevação excessiva de <span class=\"term-hl\">temperatura</span> e alterações bruscas de <span class=\"term-hl\">pH</span> (acidez ou alcalinidade).",
              "<strong>Exemplos Cotidianos:</strong> Cozinhar ou fritar a clara do ovo (albumina solidifica e fica branca), febre muito alta (risco de inativar proteínas vitais) e alisamento térmico ou químico dos cabelos (rompimento de pontes de hidrogênio e dissulfeto da queratina)."
            ]
          },
          {
            title: "3. Principais Funções Biológicas das Proteínas",
            tone: "tone-emerald",
            fullWidth: true,
            table: [
              ["Função", "Papel no Organismo", "Exemplos Principais"],
              ["<strong>Estrutural / Plástica</strong>", "Sustentação, resistência mecânica e elasticidade dos tecidos.", "<span class=\"term-hl\">Colágeno</span> (pele, ossos, tendões), <span class=\"term-hl\">elastina</span> e <span class=\"term-hl\">queratina</span> (unhas, cabelos, impermeabilização da epiderme)."],
              ["<strong>Defesa Imunológica</strong>", "Reconhecimento e neutralização de antígenos (vírus, bactérias e toxinas).", "<span class=\"term-hl\">Anticorpos (imunoglobulinas)</span> produzidos pelos plasmócitos."],
              ["<strong>Transporte</strong>", "Condução de gases respiratórios e substâncias no sangue ou membranas.", "<span class=\"term-hl\">Hemoglobina</span> (transporta O₂ e CO₂ nas hemácias) e <span class=\"term-hl\">mioglobina</span> (reserva de O₂ nos músculos)."],
              ["<strong>Contração Muscular</strong>", "Deslizamento de filamentos proteicos para gerar movimento.", "<span class=\"term-hl\">Actina</span> e <span class=\"term-hl\">miosina</span> nas fibras musculares."],
              ["<strong>Hormonal / Reguladora</strong>", "Controle metabólico e sinalização entre órgãos.", "<span class=\"term-hl\">Insulina</span> e <span class=\"term-hl\">glucagon</span> (controle da glicemia) e <span class=\"term-hl\">GH</span> (hormônio do crescimento)."],
              ["<strong>Catalisadora (Enzimática)</strong>", "Aceleração de reações químicas celulares sem serem consumidas.", "<span class=\"term-hl\">Enzimas</span> digestivas e metabólicas (ex.: amilase, pepsina, DNA polimerase)."]
            ]
          },
          {
            title: "4. Níveis Estruturais das Proteínas & Esquema Visual",
            tone: "tone-indigo",
            fullWidth: true,
            items: [
              "<div style='display:flex; flex-wrap:wrap; gap:18px; align-items:center;'><div style='flex:1 1 285px; display:flex; flex-direction:column; gap:8px;'><div><strong>Estrutura Primária:</strong> Sequência linear e específica de aminoácidos unidos por <span class=\"term-hl\">ligações peptídicas</span> (determinada diretamente pelo código do DNA).</div><div><strong>Estrutura Secundária:</strong> Dobramento local da cadeia em espiral (<span class=\"term-hl\">alfa-hélice</span>) ou pregas (<span class=\"term-hl\">folha beta</span>), estabilizado por <span class=\"term-hl\">ligações de hidrogênio</span>.</div><div><strong>Estrutura Terciária:</strong> Enovelamento tridimensional global da cadeia polipeptídica, mantido por ligações de hidrogênio, interações hidrofóbicas e <span class=\"term-hl\">pontes dissulfeto</span>.</div><div><strong>Estrutura Quaternária:</strong> Associação de <span class=\"term-hl\">duas ou mais cadeias polipeptídicas</span> distintas formando uma proteína funcional complexa (ex.: <span class=\"term-hl\">hemoglobina</span>, com 4 cadeias).</div></div><div style='flex:1 1 360px; text-align:center;'><svg viewBox='0 0 430 225' style='width:100%; max-width:440px; height:auto; font-family:Nunito, sans-serif;'><rect x='2' y='2' width='426' height='221' rx='12' fill='#F8F6FC' stroke='#DCD2EB' stroke-width='1.5'/><rect x='12' y='10' width='406' height='22' rx='7' fill='#ECE3F5'/><text x='215' y='25' text-anchor='middle' font-size='10.5' font-weight='800' fill='#5E4387'>Níveis de Organização e Desnaturação Proteica</text><rect x='12' y='40' width='95' height='112' rx='8' fill='#FFFFFF' stroke='#C3B3D4' stroke-width='1.2'/><text x='59' y='56' text-anchor='middle' font-size='9.5' font-weight='800' fill='#5E4387'>1. Primária</text><circle cx='30' cy='88' r='7' fill='#E3F2DD' stroke='#4D8B47' stroke-width='1.5'/><line x1='37' y1='88' x2='47' y2='88' stroke='#35234A' stroke-width='1.6'/><circle cx='54' cy='88' r='7' fill='#FAEECD' stroke='#D97706' stroke-width='1.5'/><line x1='61' y1='88' x2='71' y2='88' stroke='#35234A' stroke-width='1.6'/><circle cx='78' cy='88' r='7' fill='#FCEBF3' stroke='#AD2163' stroke-width='1.5'/><text x='59' y='118' text-anchor='middle' font-size='8.5' font-weight='700' fill='#35234A'>Fio linear</text><text x='59' y='131' text-anchor='middle' font-size='8' font-weight='700' fill='#705B8A'>(Lig. Peptídicas)</text><rect x='115' y='40' width='95' height='112' rx='8' fill='#FFFFFF' stroke='#C3B3D4' stroke-width='1.2'/><text x='162' y='56' text-anchor='middle' font-size='9.5' font-weight='800' fill='#3D47A8'>2. Secundária</text><path d='M132,96 Q142,68 152,96 T172,96 T192,96' fill='none' stroke='#3D47A8' stroke-width='2.4'/><text x='162' y='118' text-anchor='middle' font-size='8.5' font-weight='700' fill='#35234A'>Alfa-hélice</text><text x='162' y='131' text-anchor='middle' font-size='8' font-weight='700' fill='#705B8A'>(Pontes de H)</text><rect x='218' y='40' width='95' height='112' rx='8' fill='#FFFFFF' stroke='#C3B3D4' stroke-width='1.2'/><text x='265' y='56' text-anchor='middle' font-size='9.5' font-weight='800' fill='#047857'>3. Terciária</text><path d='M240,86 C235,64 275,64 272,82 C268,98 292,94 286,76 C280,62 246,108 266,102' fill='none' stroke='#059669' stroke-width='2.4' stroke-linecap='round'/><text x='265' y='118' text-anchor='middle' font-size='8.5' font-weight='700' fill='#35234A'>Forma 3D</text><text x='265' y='131' text-anchor='middle' font-size='8' font-weight='700' fill='#705B8A'>(Função ativa)</text><rect x='321' y='40' width='97' height='112' rx='8' fill='#FFFFFF' stroke='#C3B3D4' stroke-width='1.2'/><text x='369' y='56' text-anchor='middle' font-size='9.5' font-weight='800' fill='#AD2163'>4. Quaternária</text><circle cx='358' cy='78' r='11' fill='#E3F2DD' stroke='#4D8B47' stroke-width='1.5'/><circle cx='378' cy='78' r='11' fill='#E9ECFD' stroke='#3D47A8' stroke-width='1.5'/><circle cx='358' cy='96' r='11' fill='#FAEECD' stroke='#D97706' stroke-width='1.5'/><circle cx='378' cy='96' r='11' fill='#FCEBF3' stroke='#AD2163' stroke-width='1.5'/><text x='369' y='121' text-anchor='middle' font-size='8.5' font-weight='700' fill='#35234A'>Várias cadeias</text><text x='369' y='133' text-anchor='middle' font-size='8' font-weight='700' fill='#705B8A'>(Ex.: Hemoglobina)</text><rect x='12' y='160' width='406' height='55' rx='8' fill='#FCEBF3' stroke='#AD2163' stroke-width='1.3'/><text x='215' y='178' text-anchor='middle' font-size='10' font-weight='800' fill='#AD2163'>Desnaturação (Calor ou pH extremo): Estrutura 3D → Volta para Estrutura 1ª</text><text x='215' y='195' text-anchor='middle' font-size='9' font-weight='700' fill='#35234A'>Perde a forma espacial e a função, mas as ligações peptídicas NÃO são rompidas!</text></svg></div></div>"
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo ENEM) Ao cozinhar um ovo, observa-se que a clara líquida e translúcida torna-se sólida e esbranquiçada. Esse fenômeno ocorre porque o aquecimento provoca nas moléculas de albumina:<br>a) a hidrólise completa de todas as ligações peptídicas.<br>b) a alteração da estrutura espacial tridimensional sem romper a sequência primária de aminoácidos.<br>c) a conversão dos aminoácidos essenciais em aminoácidos naturais.<br>d) a substituição dos átomos de nitrogênio por moléculas de água.<br>e) a duplicação da estrutura quaternária da proteína.",
          answer: "b) a alteração da estrutura espacial tridimensional sem romper a sequência primária de aminoácidos.",
          steps: "<strong>1. Identificar o processo descrito:</strong><br>O calor promove a <strong>desnaturação proteica</strong> da albumina presente na clara do ovo.<br><br><strong>2. Recordar o efeito molecular da desnaturação:</strong><br>Ela desfaz as interações fracas (como ligações de hidrogênio) que mantêm a estrutura tridimensional, fazendo a proteína perder sua forma e função original, mas <strong>preservando as ligações peptídicas</strong> (estrutura primária).<br><br><strong>Gabarito: B</strong>"
        },
        {
          question: "(Estilo Vestibular) Um polipeptídeo é formado pela união sequencial de 45 aminoácidos durante a tradução nos ribossomos. Quantas ligações peptídicas foram estabelecidas e quantas moléculas de água foram liberadas na formação dessa cadeia?<br>a) 45 ligações e 45 moléculas de água.<br>b) 44 ligações e 44 moléculas de água.<br>c) 46 ligações e 45 moléculas de água.<br>d) 44 ligações e 22 moléculas de água.<br>e) 45 ligações e 44 moléculas de água.",
          answer: "b) 44 ligações e 44 moléculas de água.",
          steps: "<strong>1. Aplicar a relação entre aminoácidos e ligações peptídicas:</strong><br>Cada ligação peptídica une dois aminoácidos vizinhos e libera 1 molécula de água (síntese por desidratação).<br><br><strong>2. Calcular o total para 45 aminoácidos:</strong><br>Ligações = 45 − 1 = <strong>44 ligações peptídicas</strong> e <strong>44 moléculas de H₂O</strong>.<br><br><strong>Gabarito: B</strong>"
        }
      ],
      flashcards: [
        {
          front: "Qual é a diferença entre aminoácidos NATURAIS e aminoácidos ESSENCIAIS?",
          highlight: "Naturais são fabricados pelo próprio organismo; Essenciais precisam ser ingeridos na alimentação",
          explanation: "O corpo humano utiliza 20 tipos de aminoácidos para montar suas proteínas, divididos entre aqueles que o metabolismo sintetiza e os que vêm da dieta."
        },
        {
          front: "Qual tipo de ligação química une dois aminoácidos e o que é liberado nessa reação?",
          highlight: "Ligação peptídica, com liberação de 1 molécula de água (síntese por desidratação)",
          explanation: "Ela ocorre entre o grupo carboxila (-COOH) de um aminoácido e o grupo amina (-NH₂) do seguinte."
        },
        {
          front: "O que acontece com a estrutura de uma proteína quando ela sofre DESNATURAÇÃO?",
          highlight: "Perde sua forma espacial 3D (estruturas secundária/terciária) e sua função, mas mantém a estrutura primária",
          explanation: "A desnaturação causada por febre alta ou variação de pH não quebra as ligações peptídicas."
        },
        {
          front: "Quais são as proteínas responsáveis pela contração muscular e pelo transporte de oxigênio no sangue?",
          highlight: "Contração = Actina e Miosina  |  Transporte de O₂ = Hemoglobina",
          explanation: "Já o colágeno e a queratina exercem função estrutural nos tecidos e anexos epidérmicos."
        },
        {
          front: "O que caracteriza a estrutura QUATERNÁRIA de uma proteína?",
          highlight: "A união de duas ou mais cadeias polipeptídicas distintas",
          explanation: "Um exemplo clássico é a hemoglobina humana, formada por quatro subunidades proteicas associadas."
        }
      ],
      fillblanks: [
        {
          type: "Estrutura e Ligação Química",
          template: "As proteínas são polímeros formados por ___, que se unem por meio de ligações ___ com liberação de uma molécula de água a cada união.",
          answers: ["aminoácidos", "peptídicas"],
          distractors: ["monossacarídeos", "glicosídicas", "nucleotídeos"],
          explanation: "Aminoácidos são os monômeros das proteínas, conectados por ligações peptídicas via síntese por desidratação."
        },
        {
          type: "Desnaturação Proteica",
          template: "Quando submetida a altas temperaturas ou variação extrema de pH, a proteína sofre ___, perdendo sua forma tridimensional e sua função biológica, mas mantendo intacta sua estrutura ___.",
          answers: ["desnaturação", "primária"],
          distractors: ["hidrólise", "quaternária", "duplicação"],
          explanation: "A desnaturação desfaz o dobramento espacial (estruturas secundária/terciária), mas preserva a sequência linear (estrutura primária)."
        },
        {
          type: "Funções das Proteínas",
          template: "Na defesa do organismo atuam os ___, enquanto na sustentação e elasticidade da pele atua o ___.",
          answers: ["anticorpos", "colágeno"],
          distractors: ["glucagons", "glicogênio", "amido"],
          explanation: "Anticorpos (imunoglobulinas) realizam a defesa imunológica e o colágeno garante resistência estrutural aos tecidos."
        }
      ]
    },
    {
      id: "bio-enzimas",
      title: "Enzimas: Catalisadores Biológicos e Cinética Enzimática",
      mindmap: {
        rootTitle: "Enzimas (Catalisadores Biológicos)",
        rootSub: "Energia de ativação, especificidade substrato-enzima, cofatores, fatores limitantes e tipos de inibição",
        nodes: [
          {
            title: "1. Conceito, Energia de Ativação e Estrutura",
            tone: "tone-lilac",
            items: [
              "<strong>Definição:</strong> São <span class=\"term-hl\">catalisadores biológicos</span> de natureza <span class=\"term-hl\">proteica</span> (exceção: <span class=\"term-hl\">ribozimas</span>, feitas de RNA) que aumentam a velocidade das reações químicas celulares.",
              "<strong>Como Funcionam (<span class=\"term-hl\">Energia de Ativação</span>):</strong> As enzimas <span class=\"term-hl\">diminuem a energia de ativação</span> necessária para a reação iniciar, sem alterar a energia inicial dos reagentes nem a final dos produtos (<span class=\"term-hl\">ΔH permanece igual</span>).",
              "<strong>Reutilização:</strong> Não são consumidas nem alteradas permanentemente durante a reação, podendo atuar repetidas vezes.",
              "<strong>Enzimas Conjugadas (Holoenzima):</strong> Algumas enzimas precisam de um componente não proteico para funcionar: <span class=\"term-hl\">Apoenzima</span> (parte proteica inativa) + <span class=\"term-hl\">Cofator</span> (íon metálico como Mg²⁺, Zn²⁺, Fe²⁺) ou <span class=\"term-hl\">Coenzima</span> (molécula orgânica, geralmente derivada de <span class=\"term-hl\">vitaminas</span>) = <span class=\"term-hl\">Holoenzima</span> (ativa)."
            ]
          },
          {
            title: "2. Especificidade e Inibição Enzimática",
            tone: "tone-amber",
            items: [
              "<strong>Alta Especificidade:</strong> Cada enzima possui um <span class=\"term-hl\">sítio ativo</span> tridimensional específico para seu <span class=\"term-hl\">substrato</span> (modelos <span class=\"term-hl\">Chave-Fechadura</span> e <span class=\"term-hl\">Encaixe Induzido</span>).",
              "<strong>Inibição Competitiva:</strong> O inibidor possui formato semelhante ao do substrato e <span class=\"term-hl\">disputa diretamente o sítio ativo</span> da enzima. Pode ser revertida aumentando a concentração do substrato.",
              "<strong>Inibição Não Competitiva (Alostérica):</strong> O inibidor liga-se a outro ponto da enzima (<span class=\"term-hl\">sítio alostérico</span>), deformando o sítio ativo e impedindo o encaixe do substrato (base de ação de vários fármacos e toxinas)."
            ]
          },
          {
            title: "3. Fatores que Influenciam a Atividade Enzimática",
            tone: "tone-emerald",
            fullWidth: true,
            table: [
              ["Fator", "Comportamento da Velocidade de Reação", "Explicação Biológica (Foco ENEM)"],
              ["<strong>Temperatura</strong>", "Sobe até atingir a <span class=\"term-hl\">temperatura ótima</span> (~36,5 °C a 37 °C nos humanos) e depois <strong>cai bruscamente</strong>.", "O calor excessivo provoca <span class=\"term-hl\">desnaturação</span> da enzima (perda irreversível do sítio ativo). Já o frio apenas reduz a agitação molecular (inativação reversível)."],
              ["<strong>Potencial Hidrogeniônico (<span class=\"term-hl\">pH</span>)</strong>", "Cada enzima possui uma faixa estreita de <span class=\"term-hl\">pH ótimo</span>; fora dela, a atividade despenca.", "Exemplos clássicos da digestão humana: <span class=\"term-hl\">Pepsina</span> (estômago, pH ácido ≈ 2), <span class=\"term-hl\">Amilase salivar</span> (boca, pH neutro ≈ 7) e <span class=\"term-hl\">Tripsina</span> (intestino delgado, pH alcalino ≈ 8)."],
              ["<strong>Concentração de Substrato</strong>", "Aumenta proporcionalmente até atingir um <span class=\"term-hl\">platô constante</span> (velocidade máxima).", "Ocorre <span class=\"term-hl\">saturação enzimática</span>: todos os sítios ativos das enzimas disponíveis já estão ocupados ao mesmo tempo."]
            ]
          },
          {
            title: "4. Esquema Visual: Energia de Ativação e Gráficos Enzimáticos",
            tone: "tone-indigo",
            fullWidth: true,
            items: [
              "<div style='text-align:center; padding:6px 0;'><svg viewBox='0 0 680 195' style='width:100%; max-width:660px; height:auto; font-family:Nunito, sans-serif;'><rect x='4' y='4' width='216' height='187' rx='12' fill='#F8F6FC' stroke='#DCD2EB' stroke-width='1.5'/><text x='112' y='23' text-anchor='middle' font-size='10.5' font-weight='800' fill='#5E4387'>1. Energia de Ativação (Ea)</text><line x1='30' y1='148' x2='202' y2='148' stroke='#35234A' stroke-width='1.5'/><line x1='30' y1='148' x2='30' y2='36' stroke='#35234A' stroke-width='1.5'/><text x='18' y='92' text-anchor='middle' font-size='9' font-weight='800' fill='#35234A' transform='rotate(-90 18 92)'>Energia</text><path d='M32,110 L62,110 Q105,36 148,134 L196,134' fill='none' stroke='#AD2163' stroke-width='2.2'/><path d='M32,110 L62,110 Q105,74 148,134 L196,134' fill='none' stroke='#059669' stroke-width='2.2' stroke-dasharray='4,2'/><text x='110' y='48' text-anchor='middle' font-size='8.5' font-weight='800' fill='#AD2163'>Sem enzima (Ea maior)</text><text x='112' y='88' text-anchor='middle' font-size='8.5' font-weight='800' fill='#047857'>Com enzima (Ea menor)</text><text x='112' y='166' text-anchor='middle' font-size='9' font-weight='800' fill='#35234A'>Reduz a barreira energética</text><text x='112' y='180' text-anchor='middle' font-size='8.5' font-weight='700' fill='#705B8A'>sem alterar reagentes/produtos</text><rect x='232' y='4' width='216' height='187' rx='12' fill='#FFFDF7' stroke='#EFE0B9' stroke-width='1.5'/><text x='340' y='23' text-anchor='middle' font-size='10.5' font-weight='800' fill='#8A5A0A'>2. Efeito do pH Ótimo</text><line x1='258' y1='144' x2='430' y2='144' stroke='#35234A' stroke-width='1.5'/><line x1='258' y1='144' x2='258' y2='36' stroke='#35234A' stroke-width='1.5'/><path d='M264,142 Q288,42 312,142' fill='none' stroke='#B84A4A' stroke-width='2.2'/><path d='M346,142 Q382,42 418,142' fill='none' stroke='#3D47A8' stroke-width='2.2'/><text x='288' y='46' text-anchor='middle' font-size='8.5' font-weight='800' fill='#8F2424'>Pepsina</text><text x='288' y='156' text-anchor='middle' font-size='8.5' font-weight='800' fill='#8F2424'>pH 2</text><text x='382' y='46' text-anchor='middle' font-size='8.5' font-weight='800' fill='#3D47A8'>Tripsina</text><text x='382' y='156' text-anchor='middle' font-size='8.5' font-weight='800' fill='#3D47A8'>pH 8</text><text x='340' y='175' text-anchor='middle' font-size='9' font-weight='800' fill='#35234A'>Estômago (ácido) × Intestino (básico)</text><rect x='460' y='4' width='216' height='187' rx='12' fill='#F4FBF7' stroke='#BCEAD5' stroke-width='1.5'/><text x='568' y='23' text-anchor='middle' font-size='10.5' font-weight='800' fill='#047857'>3. Saturação de Substrato</text><line x1='486' y1='144' x2='658' y2='144' stroke='#35234A' stroke-width='1.5'/><line x1='486' y1='144' x2='486' y2='36' stroke='#35234A' stroke-width='1.5'/><path d='M488,142 Q522,64 575,62 L652,62' fill='none' stroke='#059669' stroke-width='2.4'/><line x1='575' y1='62' x2='575' y2='144' stroke='#D97706' stroke-width='1.3' stroke-dasharray='3,2'/><text x='614' y='54' text-anchor='middle' font-size='8.5' font-weight='800' fill='#047857'>Velocidade Máxima</text><text x='575' y='156' text-anchor='middle' font-size='8.5' font-weight='800' fill='#8A5A0A'>Saturação</text><text x='568' y='175' text-anchor='middle' font-size='9' font-weight='800' fill='#35234A'>Todos os sítios ativos ocupados</text></svg></div>"
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo ENEM) A pepsina é uma enzima digestiva secretada no estômago humano, onde atua na quebra inicial de proteínas em meio fortemente ácido (pH em torno de 2). Quando o quimo alimentar passa do estômago para o duodeno (intestino delgado), recebe a secreção pancreática rica em bicarbonato, elevando o pH para cerca de 8. Nesse novo ambiente, a atividade da pepsina cessa porque:<br>a) o bicarbonato consome todo o substrato proteico.<br>b) a elevação do pH provoca a desnaturação da pepsina, alterando seu sítio ativo.<br>c) a pepsina é transformada em tripsina pelo suco pancreático.<br>d) a energia de ativação das proteínas torna-se nula no intestino.<br>e) a temperatura intestinal é muito inferior à temperatura do estômago.",
          answer: "b) a elevação do pH provoca a desnaturação da pepsina, alterando seu sítio ativo.",
          steps: "<strong>1. Identificar a condição ótima da pepsina:</strong><br>A pepsina possui pH ótimo ácido (em torno de 2,0), típico do suco gástrico.<br><br><strong>2. Analisar o efeito da mudança brusca de pH no duodeno:</strong><br>Ao entrar em contato com o meio alcalino (pH 8), a pepsina sofre <strong>desnaturação</strong>, perdendo a geometria do seu sítio ativo e tornando-se inativa (no intestino passam a atuar enzimas de pH ótimo alcalino, como a tripsina).<br><br><strong>Gabarito: B</strong>"
        },
        {
          question: "(Estilo ENEM) Em um experimento laboratorial, manteve-se constante a quantidade de uma enzima digestiva, a temperatura (37 °C) e o pH ideal, adicionando-se concentrações crescentes de substrato. Observou-se que, a partir de determinado momento, a velocidade da reação estabilizou em um patamar máximo. Essa estabilização ocorre porque:<br>a) todas as moléculas da enzima sofreram desnaturação térmica.<br>b) os produtos formados destruíram a estrutura primária da enzima.<br>c) todos os sítios ativos das enzimas disponíveis estavam saturados com substrato.<br>d) a energia de ativação aumentou proporcionalmente ao excesso de substrato.<br>e) a enzima foi totalmente consumida ao longo da reação.",
          answer: "c) todos os sítios ativos das enzimas disponíveis estavam saturados com substrato.",
          steps: "<strong>1. Analisar as variáveis fixas do experimento:</strong><br>Temperatura (37 °C), pH e quantidade de enzimas foram mantidos constantes; apenas o substrato aumentou.<br><br><strong>2. Explicar o platô de velocidade máxima:</strong><br>Como o número de moléculas de enzima é limitado, chega um ponto em que <strong>todos os sítios ativos ficam ocupados simultaneamente</strong> (ponto de saturação enzimática), impedindo que a velocidade continue subindo.<br><br><strong>Gabarito: C</strong>"
        }
      ],
      flashcards: [
        {
          front: "De que maneira as enzimas aumentam a velocidade das reações químicas no organismo?",
          highlight: "Diminuindo a energia de ativação necessária para a reação ocorrer",
          explanation: "Elas oferecem um caminho alternativo de menor barreira energética, sem alterar a energia dos reagentes nem a dos produtos."
        },
        {
          front: "Por que a atividade enzimática cai drasticamente acima da temperatura ótima, mas apenas fica lenta no frio?",
          highlight: "O calor excessivo causa desnaturação (perda irreversível da forma 3D); o frio apenas reduz a agitação das moléculas",
          explanation: "Ao resfriar um alimento na geladeira, as enzimas bacterianas ficam inativadas temporariamente sem desnaturar."
        },
        {
          front: "Qual é a diferença entre inibição enzimática COMPETITIVA e NÃO COMPETITIVA?",
          highlight: "Competitiva = inibidor disputa o sítio ativo com o substrato; Não competitiva = liga-se a outro ponto (sítio alostérico) e deforma o sítio ativo",
          explanation: "A inibição competitiva pode ser superada aumentando a concentração do substrato; a não competitiva não."
        },
        {
          front: "Quais são os valores aproximados de pH ótimo da Pepsina, da Amilase Salivar e da Tripsina?",
          highlight: "Pepsina ≈ pH 2 (estômago)  |  Amilase salivar ≈ pH 7 (boca)  |  Tripsina ≈ pH 8 (intestino)",
          explanation: "Cada enzima digestiva é adaptada ao pH específico do órgão onde atua."
        },
        {
          front: "Qual é o papel das vitaminas e dos sais minerais no funcionamento de muitas enzimas?",
          highlight: "Atuam como coenzimas (vitaminas) e cofatores (íons minerais) indispensáveis para ativar a apoenzima",
          explanation: "A união da parte proteica (apoenzima) com seu cofator ou coenzima forma a holoenzima funcional."
        }
      ],
      fillblanks: [
        {
          type: "Mecanismo de Catálise",
          template: "As enzimas atuam como catalisadores biológicos que aceleram reações químicas ao ___ a ___ da reação, sem serem consumidas no processo.",
          answers: ["diminuir", "energia de ativação"],
          distractors: ["aumentar", "temperatura ótima", "variação de entalpia"],
          explanation: "Ao reduzir a energia de ativação, a enzima facilita a formação do estado de transição e acelera a conversão de substrato em produto."
        },
        {
          type: "pH Ótimo na Digestão",
          template: "No estômago, a enzima ___ atua em pH ácido próximo de 2; já no intestino delgado, a ___ atua em pH alcalino próximo de 8.",
          answers: ["pepsina", "tripsina"],
          distractors: ["amilase salivar", "lactase", "lipase gástrica"],
          explanation: "Pepsina (estômago, pH ~2) e tripsina (duodeno, pH ~8) exemplificam a especificidade das enzimas ao pH do meio."
        },
        {
          type: "Cinética e Saturação",
          template: "Ao aumentar a concentração de substrato mantendo fixa a quantidade de enzimas, a velocidade sobe até atingir um platô devido à ___ de todos os ___ disponíveis.",
          answers: ["saturação", "sítios ativos"],
          distractors: ["desnaturação", "cofatores", "inibidores"],
          explanation: "Quando todas as enzimas estão ocupadas ao mesmo tempo, a reação atinge sua velocidade máxima."
        }
      ]
    }
  ]
});
