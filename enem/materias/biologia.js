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
      id: "bio-niveis-metodo",
      title: "Introdução",
      mindmap: {
        rootTitle: "Níveis de Organização",
        rootSub: "Hierarquia estrutural dos seres vivos e etapas da investigação científica",
        nodes: [
          {
            title: "1. Níveis de Organização",
            tone: "tone-lilac",
            items: [
              "<strong>Nível Microscópico (Químico e Celular):</strong> <span class=\"term-hl\">Átomo</span> (como H, C, O, P, S, N) → <span class=\"term-hl\">Molécula</span> → <span class=\"term-hl\">Organela</span> → <span class=\"term-hl\">Célula</span> (unidade básica da vida, dividida em <span class=\"term-hl\">procarionte</span> ou <span class=\"term-hl\">eucarionte</span>).",
              "<strong>Nível Pluricelular e Orgânico:</strong> <span class=\"term-hl\">Tecido</span> (epitelial, conjuntivo, nervoso e muscular) → <span class=\"term-hl\">Órgão</span> → <span class=\"term-hl\">Sistema</span> → <span class=\"term-hl\">Organismo</span> (indivíduo completo).",
              "<strong>Nível Ecológico (Macroscópico):</strong> <span class=\"term-hl\">População</span> (indivíduos da mesma espécie na mesma área) → <span class=\"term-hl\">Comunidade</span> (conjunto de populações diferentes) → <span class=\"term-hl\">Ecossistema</span> (comunidade + fatores abióticos) → <span class=\"term-hl\">Biosfera</span> (conjunto de todos os ecossistemas da Terra)."
            ]
          },
          {
            title: "2. Método Científico",
            tone: "tone-emerald",
            items: [
              "<strong>Definição:</strong> Conjunto de regras básicas e procedimentos organizados que produzem o <span class=\"term-hl\">conhecimento científico</span>.",
              "<strong>1. Observação de um fato:</strong> Identificação de um fenômeno natural (ex.: <em>as plantas murcharam</em>).",
              "<strong>2. Questionamento:</strong> Formulação de uma pergunta sobre o ocorrido (ex.: <em>Por que elas murcharam?</em>).",
              "<strong>3. Hipótese:</strong> Possível resposta ou explicação provisória que pode ser <span class=\"term-hl\">verdadeira ou refutada</span> (ex.: <em>Elas murcharam porque falta água</em>).",
              "<strong>4. Experimento:</strong> Teste prático controlado comparando um grupo experimental (planta que recebe água) com um <span class=\"term-hl\">grupo controle</span> (planta que permanece sem água, nas mesmas condições).",
              "<strong>5. Resultado e 6. Conclusão:</strong> Análise dos dados obtidos (a planta que recebeu água voltou ao normal) para validar ou rejeitar a hipótese inicial (<em>a hipótese é válida</em>)."
            ]
          },
          {
            title: "3. Esquema Visual: Escala Biológica e Grupo Controle",
            tone: "tone-indigo",
            fullWidth: true,
            items: [
              "<div style='text-align:center; padding:6px 0;'><svg viewBox='0 0 680 185' style='width:100%; max-width:660px; height:auto; font-family:Nunito, sans-serif;'><rect x='4' y='4' width='672' height='177' rx='12' fill='#F8F6FC' stroke='#DCD2EB' stroke-width='1.5'/><rect x='16' y='12' width='648' height='22' rx='7' fill='#ECE3F5'/><text x='340' y='27' text-anchor='middle' font-size='11' font-weight='800' fill='#5E4387'>Escala Crescente de Complexidade Biológica (Do Átomo à Biosfera)</text><rect x='18' y='46' width='146' height='54' rx='8' fill='#FFFFFF' stroke='#7B5EA7' stroke-width='1.5'/><text x='91' y='67' text-anchor='middle' font-size='10' font-weight='800' fill='#5E4387'>Químico &amp; Celular</text><text x='91' y='85' text-anchor='middle' font-size='8.8' font-weight='700' fill='#1E122B'>Átomo → Molécula → Organela</text><line x1='168' y1='73' x2='184' y2='73' stroke='#7B5EA7' stroke-width='2'/><polygon points='188,73 181,69 181,77' fill='#7B5EA7'/><rect x='192' y='46' width='146' height='54' rx='8' fill='#E3F7EF' stroke='#059669' stroke-width='1.5'/><text x='265' y='67' text-anchor='middle' font-size='10' font-weight='800' fill='#047857'>Unidade Viva</text><text x='265' y='85' text-anchor='middle' font-size='8.8' font-weight='700' fill='#1E122B'>Célula → Tecido → Órgão</text><line x1='342' y1='73' x2='358' y2='73' stroke='#059669' stroke-width='2'/><polygon points='362,73 355,69 355,77' fill='#059669'/><rect x='366' y='46' width='140' height='54' rx='8' fill='#FAEECD' stroke='#D97706' stroke-width='1.5'/><text x='436' y='67' text-anchor='middle' font-size='10' font-weight='800' fill='#8A5A0A'>Indivíduo</text><text x='436' y='85' text-anchor='middle' font-size='8.8' font-weight='700' fill='#1E122B'>Sistema → Organismo</text><line x1='510' y1='73' x2='526' y2='73' stroke='#D97706' stroke-width='2'/><polygon points='530,73 523,69 523,77' fill='#D97706'/><rect x='534' y='46' width='128' height='54' rx='8' fill='#FCEBF3' stroke='#AD2163' stroke-width='1.5'/><text x='598' y='67' text-anchor='middle' font-size='10' font-weight='800' fill='#AD2163'>Ecologia</text><text x='598' y='85' text-anchor='middle' font-size='8.5' font-weight='700' fill='#1E122B'>Pop. → Com. → Ecoss. → Biosfera</text><rect x='18' y='112' width='644' height='56' rx='9' fill='#FFFFFF' stroke='#DCD2EB' stroke-width='1.3'/><text x='340' y='131' text-anchor='middle' font-size='10' font-weight='800' fill='#047857'>Importância do Grupo Controle no Experimento:</text><text x='340' y='148' text-anchor='middle' font-size='9.2' font-weight='700' fill='#1E122B'>Serve como padrão de comparação sem a variável testada (ex.: planta sem rega), provando que foi a água que recuperou a planta.</text></svg></div>"
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo ENEM) Em uma investigação científica sobre o murchamento de mudas ornamentais em uma estufa, um pesquisador separou dois lotes idênticos de plantas sob a mesma luminosidade e temperatura. O lote A recebeu irrigação diária, enquanto o lote B permaneceu sem irrigação (grupo controle). Após três dias, apenas as plantas do lote A recuperaram o turgor foliar. No método científico, a função do lote B nesse experimento é:<br>a) aumentar o número de hipóteses formuladas pelo pesquisador.<br>b) servir como parâmetro de comparação para confirmar o efeito da variável testada.<br>c) eliminar a necessidade de observação prévia do fenômeno.<br>d) comprovar que toda hipótese científica é definitiva e irrefutável.<br>e) substituir a etapa de conclusão dos resultados obtidos.",
          answer: "b) servir como parâmetro de comparação para confirmar o efeito da variável testada.",
          steps: "<strong>1. Identificar o papel do grupo controle:</strong><br>O grupo controle mantém todas as condições ambientais idênticas ao grupo experimental, exceto o fator que está sendo testado (neste caso, a água).<br><br><strong>2. Concluir sua utilidade:</strong><br>Sem o grupo controle, não seria possível afirmar com segurança se a recuperação das plantas ocorreu pela água ou por outro fator ambiental.<br><br><strong>Gabarito: B</strong>"
        }
      ],
      flashcards: [
        {
          front: "Qual é a sequência completa dos níveis de organização biológica, do átomo até a biosfera?",
          highlight: "Átomo → Molécula → Organela → Célula → Tecido → Órgão → Sistema → Organismo → População → Comunidade → Ecossistema → Biosfera",
          explanation: "A organização parte do nível submicroscópico até o conjunto de todos os ecossistemas do planeta.",
          lesson: "Lembre-se da transição entre os níveis: conjuntos de <span class='term-hl'>células</span> semelhantes formam <span class='term-hl'>tecidos</span>; tecidos formam <span class='term-hl'>órgãos</span>; órgãos integrados formam <span class='term-hl'>sistemas</span>. Na ecologia, vários indivíduos da mesma espécie formam uma <span class='term-hl'>população</span>, e populações diferentes formam uma <span class='term-hl'>comunidade</span>."
        },
        {
          front: "Qual é a diferença entre População e Comunidade nos níveis de organização?",
          highlight: "População = indivíduos da mesma espécie; Comunidade = conjunto de populações de espécies diferentes na mesma área",
          explanation: "Quando somamos a comunidade aos fatores físicos e químicos (água, solo, luz), temos um ecossistema.",
          lesson: "Para não confundir na prova: <span class='term-hl'>população</span> envolve apenas uma espécie convivendo no mesmo local e tempo; <span class='term-hl'>comunidade</span> (ou biocenose) reúne todas as populações de espécies diferentes que interagem naquele ambiente."
        },
        {
          front: "Qual é a ordem das etapas do Método Científico e qual o papel do grupo controle?",
          highlight: "Observação → Questionamento → Hipótese → Experimento (com grupo controle) → Resultado → Conclusão",
          explanation: "O grupo controle não recebe o fator testado e serve de comparação para validar ou refutar a hipótese.",
          lesson: "No <span class='term-hl'>método científico</span>, a <span class='term-hl'>hipótese</span> é sempre uma explicação provisória que pode ser confirmada ou refutada pelo <span class='term-hl'>experimento</span>. O <span class='term-hl'>grupo controle</span> isola a variável testada ao servir como referência de comparação."
        }
      ],
      fillblanks: [
        {
          type: "Hierarquia Biológica",
          template: "Na organização dos seres vivos, um conjunto de células semelhantes forma um ___, enquanto vários indivíduos da mesma espécie reunidos formam uma ___.",
          answers: ["tecido", "população"],
          distractors: ["órgão", "comunidade", "organela"],
          explanation: "Células formam tecidos; indivíduos da mesma espécie formam uma população.",
          lesson: "A sequência correta da base celular até a ecologia segue: <span class='term-hl'>célula → tecido → órgão → sistema → organismo → população → comunidade</span>."
        },
        {
          type: "Etapas da Ciência",
          template: "Após observar um fenômeno e levantar uma dúvida, o cientista formula uma ___, que será testada por meio de um ___ com grupo controle.",
          answers: ["hipótese", "experimento"],
          distractors: ["biosfera", "conclusão", "organela"],
          explanation: "A hipótese é a suposição inicial colocada à prova durante o experimento controlado.",
          lesson: "No método científico, a <span class='term-hl'>hipótese</span> responde provisoriamente ao questionamento e precisa passar pelo teste prático do <span class='term-hl'>experimento</span> antes de gerar uma conclusão."
        }
      ]
    },
    {
      id: "bio-intro-bioquimica",
      title: "Introdução à Bioquímica",
      mindmap: {
        rootTitle: "Introdução à Bioquímica",
        rootSub: "Substâncias orgânicas e inorgânicas, composição química celular e o papel dos elementos CHONPS",
        nodes: [
          {
            title: "1. Substâncias Orgânicas vs. Inorgânicas",
            tone: "tone-lilac",
            items: [
              "<strong>Substâncias Orgânicas:</strong> Possuem o <span class=\"term-hl\">carbono (C)</span> como elemento principal, geralmente ligado a <span class=\"term-hl\">H, O, N, P e S</span> (nem todos aparecem em todas as moléculas). São elas: <span class=\"term-hl\">proteínas</span>, <span class=\"term-hl\">lipídios</span>, <span class=\"term-hl\">carboidratos</span>, <span class=\"term-hl\">ácidos nucleicos</span> e <span class=\"term-hl\">vitaminas</span>.",
              "<strong>Substâncias Inorgânicas:</strong> <span class=\"term-hl\">Não possuem cadeias de carbono</span> como elemento estrutural principal. São representadas pela <span class=\"term-hl\">água</span> e pelos <span class=\"term-hl\">sais minerais</span>."
            ]
          },
          {
            title: "2. Composição Química dos Seres Vivos",
            tone: "tone-emerald",
            items: [
              "<strong>Água (Inorgânica):</strong> <span class=\"term-hl\">75% a 80%</span> (substância mais abundante da matéria viva).",
              "<strong>Proteínas (Orgânica):</strong> <span class=\"term-hl\">10% a 15%</span> (macromolécula orgânica mais abundante na célula).",
              "<strong>Lipídios (Orgânica):</strong> <span class=\"term-hl\">2% a 3%</span>.",
              "<strong>Carboidratos (Orgânica):</strong> <span class=\"term-hl\">1%</span>.",
              "<strong>Ácidos Nucleicos (Orgânica):</strong> <span class=\"term-hl\">1%</span>.",
              "<strong>Outras substâncias (Sais minerais e vitaminas):</strong> <span class=\"term-hl\">1%</span>."
            ]
          },
          {
            title: "3. Extra: Como Funcionam os Elementos CHONPS (98% da Massa Corporal)",
            tone: "tone-amber",
            fullWidth: true,
            items: [
              "<strong>Por que esses 6 elementos dominam a vida?</strong> <span class=\"term-hl\">Carbono (C)</span>, <span class=\"term-hl\">Hidrogênio (H)</span>, <span class=\"term-hl\">Oxigênio (O)</span>, <span class=\"term-hl\">Nitrogênio (N)</span>, <span class=\"term-hl\">Fósforo (P)</span> e <span class=\"term-hl\">Enxofre (S)</span> são átomos leves que formam <span class=\"term-hl\">ligações covalentes fortes e estáveis</span> por compartilhamento de elétrons."
            ],
            table: [
              ["Elemento", "Como Faz Ligações", "Onde Aparece nos Seres Vivos"],
              ["<strong>C (Carbono)</strong>", "É <span class=\"term-hl\">tetravalente</span> (faz 4 ligações covalentes) e forma longas cadeias, anéis e ligações simples, duplas ou triplas.", "Esqueleto estrutural de <strong>todas</strong> as moléculas orgânicas (carboidratos, lipídios, proteínas, vitaminas e DNA/RNA)."],
              ["<strong>H (Hidrogênio)</strong>", "Faz <span class=\"term-hl\">1 ligação covalente</span>; participa das <span class=\"term-hl\">ligações de hidrogênio</span> que estabilizam a água, o DNA e as proteínas.", "Presente na <strong>água (H₂O)</strong> e em praticamente todas as moléculas orgânicas."],
              ["<strong>O (Oxigênio)</strong>", "Faz <span class=\"term-hl\">2 ligações covalentes</span> e é muito eletronegativo, gerando polaridade nas moléculas.", "Presente na <strong>água</strong>, carboidratos, lipídios, proteínas, ácidos nucleicos e essencial na respiração celular aeróbica."],
              ["<strong>N (Nitrogênio)</strong>", "Faz <span class=\"term-hl\">3 ligações covalentes</span> (como no grupo amina -NH₂).", "Indispensável nas <span class=\"term-hl\">proteínas</span> (aminoácidos), nos <span class=\"term-hl\">ácidos nucleicos</span> (bases nitrogenadas), no ATP e em muitas vitaminas."],
              ["<strong>P (Fósforo)</strong>", "Forma grupos <span class=\"term-hl\">fosfato (PO₄³⁻)</span> ricos em energia e com carga negativa.", "Presente nos <span class=\"term-hl\">ácidos nucleicos</span> (DNA e RNA), na moeda energética <span class=\"term-hl\">ATP</span>, nos <span class=\"term-hl\">fosfolipídios</span> das membranas e nos ossos."],
              ["<strong>S (Enxofre)</strong>", "Faz <span class=\"term-hl\">2 ligações covalentes</span> e forma <span class=\"term-hl\">pontes dissulfeto (-S-S-)</span>.", "Presente em alguns aminoácidos (cisteína e metionina), ajudando a estabilizar a forma tridimensional das <span class=\"term-hl\">proteínas</span> (como a queratina)."]
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo ENEM) Os elementos químicos carbono (C), hidrogênio (H), oxigênio (O), nitrogênio (N), fósforo (P) e enxofre (S) correspondem a cerca de 98% da massa corporal dos seres vivos. Entre as biomoléculas celulares, aquelas que obrigatoriamente apresentam nitrogênio e fósforo em sua composição básica são:<br>a) os triglicerídeos e o amido.<br>b) a celulose e o glicogênio.<br>c) os ácidos nucleicos (DNA e RNA).<br>d) a glicose e a sacarose.<br>e) os sais minerais e a água.",
          answer: "c) os ácidos nucleicos (DNA e RNA).",
          steps: "<strong>1. Analisar a composição dos grupos citados:</strong><br>• Carboidratos simples (glicose, amido, celulose, glicogênio) e triglicerídeos são formados basicamente por C, H e O.<br>• Os <strong>ácidos nucleicos</strong> são formados por nucleotídeos, que contêm uma pentose (C, H, O), uma <strong>base nitrogenada (N)</strong> e um <strong>grupo fosfato (P)</strong>.<br><br><strong>Gabarito: C</strong>"
        }
      ],
      flashcards: [
        {
          front: "Quais são os dois grupos de substâncias INORGÂNICAS e os cinco grupos de substâncias ORGÂNICAS dos seres vivos?",
          highlight: "Inorgânicas = Água e Sais Minerais  |  Orgânicas = Carboidratos, Lipídios, Proteínas, Ácidos Nucleicos e Vitaminas",
          explanation: "As orgânicas têm o carbono como elemento estrutural principal; as inorgânicas não.",
          lesson: "Na bioquímica celular, as substâncias <span class='term-hl'>inorgânicas</span> (água e sais minerais) não possuem cadeias carbônicas estruturais, enquanto as <span class='term-hl'>orgânicas</span> (carboidratos, lipídios, proteínas, ácidos nucleicos e vitaminas) são construídas sobre esqueletos de <span class='term-hl'>carbono</span>."
        },
        {
          front: "Qual é a substância mais abundante na célula no geral e qual é a substância ORGÂNICA mais abundante?",
          highlight: "No geral = Água (75% a 80%)  |  Orgânica = Proteínas (10% a 15%)",
          explanation: "Lipídios (2% a 3%), carboidratos (1%), ácidos nucleicos (1%) e outras substâncias (1%) completam a composição.",
          lesson: "Atenção à pegadinha clássica: a <span class='term-hl'>água</span> representa de 75% a 80% da massa celular, mas é inorgânica. Entre os compostos <span class='term-hl'>orgânicos</span>, as <span class='term-hl'>proteínas</span> ocupam o primeiro lugar (10% a 15%)."
        },
        {
          front: "Por que o Carbono (C) é considerado a base estrutural de todas as moléculas orgânicas?",
          highlight: "Porque é tetravalente (faz 4 ligações covalentes) e forma longas cadeias e anéis estáveis",
          explanation: "Ele se une facilmente a H, O, N, P e S para gerar a enorme diversidade das biomoléculas.",
          lesson: "Por possuir 4 elétrons na camada de valência (<span class='term-hl'>tetravalência</span>), o <span class='term-hl'>carbono</span> estabelece 4 ligações covalentes estáveis, formando cadeias abertas, ramificadas ou fechadas."
        },
        {
          front: "Em quais biomoléculas importantes encontramos o Nitrogênio (N), o Fósforo (P) e o Enxofre (S)?",
          highlight: "N = Proteínas e DNA/RNA  |  P = DNA/RNA, ATP e Fosfolipídios  |  S = Proteínas (pontes dissulfeto)",
          explanation: "Esses elementos complementam C, H e O para dar função química específica às biomoléculas.",
          lesson: "Enquanto carboidratos e triglicerídeos têm apenas C, H e O, o <span class='term-hl'>nitrogênio (N)</span> caracteriza aminoácidos e bases nitrogenadas, o <span class='term-hl'>fósforo (P)</span> compõe nucleotídeos, ATP e fosfolipídios, e o <span class='term-hl'>enxofre (S)</span> estabiliza proteínas."
        }
      ],
      fillblanks: [
        {
          type: "Substâncias Orgânicas e Inorgânicas",
          template: "Nos seres vivos, a ___ e os sais minerais são substâncias inorgânicas, enquanto proteínas, lipídios, carboidratos, ácidos nucleicos e vitaminas são substâncias ___.",
          answers: ["água", "orgânicas"],
          distractors: ["enzimas", "inorgânicas", "minerais"],
          explanation: "As substâncias orgânicas têm o carbono como elemento principal; água e sais minerais são inorgânicos.",
          lesson: "Lembre-se da divisão básica da bioquímica: <span class='term-hl'>inorgânicas</span> (água e sais minerais) versus <span class='term-hl'>orgânicas</span> (carboidratos, lipídios, proteínas, ácidos nucleicos e vitaminas)."
        },
        {
          type: "Elementos CHONPS",
          template: "Os seis elementos que formam cerca de 98% da massa corporal (CHONPS) são carbono, hidrogênio, oxigênio, ___, ___ e enxofre.",
          answers: ["nitrogênio", "fósforo"],
          distractors: ["sódio", "cálcio", "potássio"],
          explanation: "CHONPS corresponde a Carbono, Hidrogênio, Oxigênio, Nitrogênio (N), Fósforo (P) e Enxofre (S).",
          lesson: "A sigla <span class='term-hl'>CHONPS</span> reúne os seis principais elementos não metálicos da matéria viva: C (carbono), H (hidrogênio), O (oxigênio), <span class='term-hl'>N (nitrogênio)</span>, <span class='term-hl'>P (fósforo)</span> e S (enxofre)."
        }
      ],
      vestibular: [
        {
          statement: "Durante uma aula de prática, um estudante testou três amostras aquosas: <strong>sacarose, cloreto de sódio e bicarbonato de sódio</strong>. Considerando o critério de classificação em bioquímica, qual justificativa explica corretamente por que o bicarbonato de sódio exige atenção quanto a sua classificação?",
          options: [
            "Por conter carbono, mas comportar-se como composto inorgânico em reações ácido-base.",
            "Por não possuir ligações covalentes em sua estrutura molecular.",
            "Por ser um polímero formado por aminoácidos e sais minerais.",
            "Por apresentar apenas ligações iônicas e não possuir carbono em sua composição.",
            "Por ser um carboidrato simples que se dissolve em água, mas não é considerado orgânico."
          ],
          correctIndex: 0,
          explanation: "A presença de carbono não basta para definir função orgânica: <span class='term-hl'>carbonatos</span>, <span class='term-hl'>bicarbonatos</span> e óxidos simples são tratados como <span class='term-hl'>substâncias inorgânicas</span>."
        },
        {
          statement: "Em um ecossistema aquático, a decomposição aeróbica de matéria orgânica libera gás carbônico e íons minerais que retornam ao meio. Esse processo evidencia que as substâncias inorgânicas:",
          options: [
            "Substituem totalmente os carboidratos na produção de ATP.",
            "Participam do ciclo biogeoquímico sustentando a síntese orgânica.",
            "São produzidas apenas por organismos heterotróficos.",
            "Possuem maior densidade energética por grama que os lipídios.",
            "Não sofrem ionização em soluções aquosas."
          ],
          correctIndex: 1,
          explanation: "A <span class='term-hl'>mineralização</span> devolve nutrientes inorgânicos ao ambiente, permitindo que produtores refaçam <span class='term-hl'>moléculas orgânicas</span>."
        },
        {
          statement: "Ao analisar o rótulo nutricional de um suplemento, um aluno identificou glicose, ácido ascórbico, fosfato de cálcio e água. Qual conjunto reúne apenas substâncias orgânicas desse rótulo?",
          options: [
            "Glicose e água.",
            "Ácido ascórbico e fosfato de cálcio.",
            "Glicose e ácido ascórbico.",
            "Fosfato de cálcio e água.",
            "Glicose, água e fosfato de cálcio."
          ],
          correctIndex: 2,
          explanation: "<span class='term-hl'>Glicose</span> e <span class='term-hl'>ácido ascórbico</span> são orgânicos; <span class='term-hl'>água</span> e <span class='term-hl'>fosfato de cálcio</span> são inorgânicos."
        },
        {
          statement: "Em um experimento de marcação isotópica, pesquisadores forneceram a células animais um aminoácido contendo enxofre radioativo. Em qual estrutura celular o marcador aparecerá com maior frequência?",
          options: [
            "Nos fosfolipídios da membrana plasmática.",
            "Nas cadeias de celulose da parede celular.",
            "Nas proteínas, especialmente em pontes dissulfeto.",
            "No esqueleto de pentoses do RNA ribossômico.",
            "Nos triglicerídeos do tecido adiposo."
          ],
          correctIndex: 2,
          explanation: "Entre os elementos <span class='term-hl'>CHONPS</span>, o <span class='term-hl'>enxofre (S)</span> destaca-se em aminoácidos como cisteína e metionina, estabilizando <span class='term-hl'>pontes dissulfeto</span>."
        },
        {
          statement: "A versatilidade estrutural da bioquímica depende da combinação de carbono, hidrogênio, oxigênio, nitrogênio, fósforo e enxofre. Qual propriedade do carbono sustenta a diversidade de cadeias nas biomoléculas?",
          options: [
            "Alta eletronegatividade que impede ligações covalentes.",
            "Tetravalência e capacidade de formar cadeias estáveis.",
            "Tendência a formar apenas ligações iônicas em água.",
            "Ausência de ressonância em anéis aromáticos.",
            "Incapacidade de se ligar a átomos de nitrogênio."
          ],
          correctIndex: 1,
          explanation: "A <span class='term-hl'>tetravalência do carbono</span> permite ligações simples, duplas e triplas em cadeias longas, ramificadas ou cíclicas."
        },
        {
          statement: "Um biólogo compara a composição elementar de um polissacarídeo de reserva com a de um nucleotídeo. A diferença elementar mínima esperada entre eles envolve a presença de:",
          options: [
            "fósforo e nitrogênio no nucleotídeo.",
            "enxofre e cálcio no polissacarídeo.",
            "oxigênio e hidrogênio apenas no nucleotídeo.",
            "carbono e nitrogênio apenas no polissacarídeo.",
            "sódio e potássio na cadeia fosfodiéster."
          ],
          correctIndex: 0,
          explanation: "Carboidratos típicos contêm <span class='term-hl'>C, H e O</span>, enquanto <span class='term-hl'>nucleotídeos</span> incorporam <span class='term-hl'>nitrogênio (N)</span> nas bases e <span class='term-hl'>fósforo (P)</span> no grupo fosfato."
        }
      ]
    },
    {
      id: "bio-agua",
      title: "Água",
      mindmap: {
        rootTitle: "Água (H₂O)",
        rootSub: "Polaridade molecular, ligações de hidrogênio, calor específico, coesão, adesão e reações celulares",
        nodes: [
          {
            title: "1. Estrutura Molecular e Ligações de Hidrogênio",
            tone: "tone-lilac",
            items: [
              "<strong>Composto Mais Abundante:</strong> Representa de <span class=\"term-hl\">75% a 80%</span> da massa dos seres vivos (varia conforme a idade, a espécie e a <span class=\"term-hl\">atividade metabólica</span> do tecido).",
              "<strong>Ligação Intramolecular (Dentro da Molécula):</strong> Os átomos de H e O unem-se por <span class=\"term-hl\">ligação covalente polar</span> (compartilhamento desigual de elétrons: o oxigênio fica com polo negativo δ⁻ e os hidrogênios com polos positivos δ⁺).",
              "<strong>Ligação Intermolecular (Entre Moléculas):</strong> Uma molécula de H₂O atrai as vizinhas por meio de <span class=\"term-hl\">ligações (pontes) de hidrogênio</span>, conferindo fluidez e coesão à água."
            ]
          },
          {
            title: "2. Estados Físicos",
            tone: "tone-indigo",
            items: [
              "<strong>A 0 °C (Estado Sólido / Gelo):</strong> As ligações de hidrogênio organizam as moléculas em uma rede cristalina mais espaçada; por isso, <span class=\"term-hl\">a água expande ao congelar</span> (o gelo fica menos denso e flutua, isolando termicamente a água líquida abaixo).",
              "<strong>Entre 0 °C e 100 °C (Estado Líquido):</strong> As ligações de hidrogênio se rompem e se refazem continuamente, permitindo o fluxo de nutrientes e reações celulares.",
              "<strong>Acima de 100 °C (Estado Gasoso / Vapor):</strong> As ligações de hidrogênio se rompem completamente e as moléculas escapam como vapor."
            ]
          },
          {
            title: "3. Propriedades",
            tone: "tone-emerald",
            items: [
              "<strong>Solvente Universal:</strong> Por ser polar, dissolve facilmente substâncias polares e iônicas (<span class=\"term-hl\">hidrofílicas</span>), permitindo o transporte de nutrientes e excretas no sangue e na seiva.",
              "<strong>Alto Calor Específico:</strong> Precisa absorver ou perder muito calor para variar sua temperatura (aquece e esfria devagar). Atua como <span class=\"term-hl\">regulador térmico</span> dos organismos e dos ambientes (ex.: o mar leva até a noite para aquecer e esfria lentamente).",
              "<strong>Coesão, Adesão e Capilaridade:</strong> A <span class=\"term-hl\">coesão</span> (atração entre moléculas de água) gera a <span class=\"term-hl\">tensão superficial</span>; a <span class=\"term-hl\">adesão</span> é a união da água a outras superfícies polares. Juntas, produzem a <span class=\"term-hl\">capilaridade</span> (subida da água por tubos finos, como o <span class=\"term-hl\">xilema</span> das plantas)."
            ]
          },
          {
            title: "4. Reações Químicas",
            tone: "tone-amber",
            items: [
              "<strong>Hidrólise (Quebra pela Água):</strong> A água entra como <span class=\"term-hl\">reagente</span> para quebrar uma ligação química (ex.: digestão de macromoléculas em unidades menores).",
              "<strong>Síntese por Desidratação (Formação com Saída de Água):</strong> Duas moléculas se unem formando uma ligação química e liberando uma molécula de H₂O como <span class=\"term-hl\">produto</span>.",
              "<div style='text-align:center; margin-top:6px;'><svg viewBox='0 0 340 165' style='width:100%; max-width:340px; height:auto; font-family:Nunito, sans-serif;'><rect x='2' y='2' width='336' height='161' rx='10' fill='#FFFDF7' stroke='#EFE0B9' stroke-width='1.5'/><text x='170' y='20' text-anchor='middle' font-size='10' font-weight='800' fill='#5E4387'>Polaridade da H₂O e Ligações de Hidrogênio</text><circle cx='85' cy='62' r='14' fill='#FCEBF3' stroke='#AD2163' stroke-width='1.8'/><text x='85' y='66' text-anchor='middle' font-size='10' font-weight='800' fill='#AD2163'>O (δ⁻)</text><line x1='74' y1='72' x2='56' y2='90' stroke='#35234A' stroke-width='2'/><line x1='96' y1='72' x2='114' y2='90' stroke='#35234A' stroke-width='2'/><circle cx='50' cy='96' r='11' fill='#E9ECFD' stroke='#3D47A8' stroke-width='1.5'/><text x='50' y='100' text-anchor='middle' font-size='9' font-weight='800' fill='#3D47A8'>H⁺</text><circle cx='120' cy='96' r='11' fill='#E9ECFD' stroke='#3D47A8' stroke-width='1.5'/><text x='120' y='100' text-anchor='middle' font-size='9' font-weight='800' fill='#3D47A8'>H⁺</text><line x1='132' y1='96' x2='176' y2='96' stroke='#059669' stroke-width='2' stroke-dasharray='4,3'/><text x='154' y='88' text-anchor='middle' font-size='7.5' font-weight='800' fill='#047857'>Ponte de H</text><circle cx='226' cy='96' r='14' fill='#FCEBF3' stroke='#AD2163' stroke-width='1.8'/><text x='226' y='100' text-anchor='middle' font-size='10' font-weight='800' fill='#AD2163'>O (δ⁻)</text><line x1='240' y1='90' x2='262' y2='76' stroke='#35234A' stroke-width='2'/><line x1='240' y1='102' x2='262' y2='116' stroke='#35234A' stroke-width='2'/><circle cx='270' cy='72' r='10' fill='#E9ECFD' stroke='#3D47A8' stroke-width='1.5'/><text x='270' y='75' text-anchor='middle' font-size='8.5' font-weight='800' fill='#3D47A8'>H⁺</text><circle cx='270' cy='120' r='10' fill='#E9ECFD' stroke='#3D47A8' stroke-width='1.5'/><text x='270' y='123' text-anchor='middle' font-size='8.5' font-weight='800' fill='#3D47A8'>H⁺</text><rect x='14' y='132' width='312' height='24' rx='6' fill='#E3F7EF'/><text x='170' y='148' text-anchor='middle' font-size='8.6' font-weight='800' fill='#047857'>Hidrólise: AB + H₂O → A + B  |  Desidratação: A + B → AB + H₂O</text></svg></div>"
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo ENEM) Nas árvores de grande porte, a água absorvida pelas raízes sobe continuamente até as folhas através dos vasos lenhosos (xilema), vencendo a força da gravidade. Esse transporte ascendente depende diretamente de duas propriedades físico-químicas da água associadas às ligações de hidrogênio, denominadas:<br>a) hidrólise e densidade máxima.<br>b) coesão e adesão (capilaridade).<br>c) caráter apolar e baixo calor específico.<br>d) desnaturação e síntese por desidratação.<br>e) tensão superficial e ionização.",
          answer: "b) coesão e adesão (capilaridade).",
          steps: "<strong>1. Identificar o fenômeno descrito:</strong><br>A subida da água em tubos muito finos como o xilema é chamada de <strong>capilaridade</strong>.<br><br><strong>2. Relacionar às propriedades da água:</strong><br>Ela ocorre porque as moléculas de água se mantêm unidas entre si (<strong>coesão</strong>) e se atraem pelas paredes polares dos vasos condutores (<strong>adesão</strong>).<br><br><strong>Gabarito: B</strong>"
        }
      ],
      flashcards: [
        {
          front: "Qual é a diferença entre a ligação DENTRO da molécula de água e a ligação ENTRE moléculas de água vizinhas?",
          highlight: "Dentro = Ligação covalente polar  |  Entre moléculas vizinhas = Ligações (pontes) de hidrogênio",
          explanation: "O oxigênio atrai mais os elétrons (polo negativo) e os hidrogênios ficam positivos, permitindo a atração entre moléculas.",
          lesson: "Não confunda: os átomos de H e O dentro da mesma molécula ligam-se por <span class='term-hl'>ligação covalente polar</span>. Já a atração elétrica entre uma molécula de água e outra vizinha ocorre por <span class='term-hl'>ligações (pontes) de hidrogênio</span>."
        },
        {
          front: "Por que a água é fundamental como reguladora térmica dos seres vivos e dos oceanos?",
          highlight: "Porque possui alto calor específico, absorvendo ou liberando muito calor com pequena variação de temperatura",
          explanation: "Grande parte do calor recebido é usada para romper ligações de hidrogênio antes de agitar as moléculas.",
          lesson: "O <span class='term-hl'>alto calor específico</span> significa que a água precisa ganhar ou perder muita energia térmica para alterar sua temperatura, protegendo as células contra choques térmicos."
        },
        {
          front: "Como se diferenciam Coesão, Adesão e Capilaridade na água?",
          highlight: "Coesão = água ligada à própria água; Adesão = água ligada a superfícies polares; Capilaridade = subida em tubos finos",
          explanation: "A capilaridade resulta da ação conjunta da coesão e da adesão no xilema das plantas.",
          lesson: "A <span class='term-hl'>coesão</span> mantém as moléculas de água unidas (gerando tensão superficial); a <span class='term-hl'>adesão</span> prende a água às paredes polares; juntas, promovem a <span class='term-hl'>capilaridade</span>."
        },
        {
          front: "Qual é a diferença entre Hidrólise e Síntese por Desidratação?",
          highlight: "Hidrólise = usa água como reagente para quebrar ligações; Desidratação = libera água como produto ao unir moléculas",
          explanation: "A digestão ocorre por hidrólise; a formação de proteínas e polissacarídeos ocorre por desidratação.",
          lesson: "Na <span class='term-hl'>hidrólise</span> (lise = quebra), a água entra para romper uma ligação química. Na <span class='term-hl'>síntese por desidratação</span>, duas moléculas se unem e liberam H₂O."
        }
      ],
      fillblanks: [
        {
          type: "Propriedades da Água",
          template: "Graças ao seu elevado ___, a água absorve grande quantidade de energia térmica com pouca variação de temperatura, atuando como excelente ___.",
          answers: ["calor específico", "regulador térmico"],
          distractors: ["ponto de fusão", "solvente apolar", "catalisador"],
          explanation: "O alto calor específico impede mudanças bruscas de temperatura nos organismos.",
          lesson: "O <span class='term-hl'>alto calor específico</span> da água exige muita energia para romper suas ligações de hidrogênio, garantindo estabilidade térmica (<span class='term-hl'>regulação térmica</span>)."
        },
        {
          type: "Reações com Água",
          template: "Na ___, a água atua como reagente promovendo a quebra de ligações; já na ___, a união de moléculas libera água como produto.",
          answers: ["hidrólise", "síntese por desidratação"],
          distractors: ["capilaridade", "coesão", "desnaturação"],
          explanation: "Hidrólise quebra moléculas usando H₂O; síntese por desidratação une moléculas liberando H₂O.",
          lesson: "Guarde a oposição: <span class='term-hl'>hidrólise</span> consome água para quebrar ligações, enquanto a <span class='term-hl'>síntese por desidratação</span> forma ligações liberando água."
        }
      ],
      vestibular: [
        {
          statement: "A manutenção da temperatura corporal em mamíferos, mesmo durante exercícios intensos, relaciona-se diretamente a qual propriedade físico-química da água?",
          options: [
            "Baixo calor específico.",
            "Alto calor latente de vaporização e alto calor específico.",
            "Insolubilidade de compostos polares.",
            "Menor densidade da fase líquida em relação ao gelo.",
            "Ausência de interações intermoleculares."
          ],
          correctIndex: 1,
          explanation: "As <span class='term-hl'>ligações de hidrogênio</span> conferem à água <span class='term-hl'>alto calor específico</span> e <span class='term-hl'>calor de vaporização</span>, dissipando calor pela transpiração."
        },
        {
          statement: "Em lagos de regiões temperadas, a formação de uma camada de gelo na superfície protege a fauna aquática durante o inverno porque:",
          options: [
            "o gelo impede a troca gasosa definitiva com a atmosfera.",
            "a água sólida é mais densa e afunda até o fundo.",
            "a expansão na solidificação torna o gelo menos denso que a água líquida.",
            "o sal dissolvido eleva o ponto de fusão do lago.",
            "a condução térmica do gelo é superior à dos metais."
          ],
          correctIndex: 2,
          explanation: "Na congelação, o arranjo cristalino afasta as moléculas, reduzindo a <span class='term-hl'>densidade do gelo</span> e mantendo líquido o ambiente inferior."
        },
        {
          statement: "A ascensão da seiva bruta em vasos do xilema depende da continuidade da coluna líquida, favorecida pela interação entre moléculas de água e entre elas e as paredes celulares. Esses fenômenos são, respectivamente:",
          options: [
            "difusão e osmose.",
            "coesão e adesão.",
            "capilaridade e plasmólise.",
            "tensão superficial e fagocitose.",
            "solvatação e diálise."
          ],
          correctIndex: 1,
          explanation: "<span class='term-hl'>Coesão</span> mantém as moléculas de água unidas entre si, e <span class='term-hl'>adesão</span> fixa a coluna às paredes do xilema."
        }
      ]
    },
    {
      id: "bio-sais-minerais",
      title: "Sais Minerais",
      mindmap: {
        rootTitle: "Sais Minerais",
        rootSub: "Micronutrientes inorgânicos, macroelementos, microelementos e funções dos principais íons",
        nodes: [
          {
            title: "1. Conceito, Formas e Classificação",
            tone: "tone-lilac",
            items: [
              "<strong>Obtenção:</strong> São substâncias <span class=\"term-hl\">inorgânicas</span> que <span class=\"term-hl\">não são produzidas pelo organismo</span>, devendo ser obtidas pela alimentação e pela água.",
              "<strong>Papel Geral:</strong> Atuam como <span class=\"term-hl\">reguladores enzimáticos</span> (cofatores), mantêm o <span class=\"term-hl\">equilíbrio osmótico</span> e o pH celular.",
              "<strong>Duas Formas no Corpo:</strong><br>• <span class=\"term-hl\">Imobilizados (Estruturais):</span> Sais pouco solúveis que dão rigidez (ex.: fosfato de cálcio nos ossos e dentes).<br>• <span class=\"term-hl\">Dissolvidos em Íons (+ ou −):</span> Cátions e ânions livres na água celular participando do metabolismo.",
              "<strong>Macroelementos vs. Microelementos:</strong><br>• <span class=\"term-hl\">Macroelementos:</span> Necessários em quantidade <span class=\"term-hl\">maior que 100 mg/dia</span> (ex.: sódio, potássio, cálcio, fósforo, cloro).<br>• <span class=\"term-hl\">Microelementos (Oligoelementos):</span> Necessários em quantidade <span class=\"term-hl\">menor que 20 mg/dia</span> (ex.: ferro, iodo, flúor, zinco)."
            ]
          },
          {
            title: "2. Bomba de Sódio e Potássio",
            tone: "tone-pink",
            items: [
              "<strong>Distribuição Iônica:</strong> O <span class=\"term-hl\">Sódio (Na⁺)</span> é o principal cátion <span class=\"term-hl\">fora da célula</span> (meio extracelular), enquanto o <span class=\"term-hl\">Potássio (K⁺)</span> é o principal cátion <span class=\"term-hl\">dentro da célula</span> (meio intracelular).",
              "<strong>Transporte Ativo:</strong> A bomba de sódio e potássio gasta ATP para manter essa diferença de concentração, garantindo o <span class=\"term-hl\">impulso nervoso</span> e o equilíbrio osmótico.",
              "<div style='text-align:center; margin-top:6px;'><svg viewBox='0 0 340 155' style='width:100%; max-width:340px; height:auto; font-family:Nunito, sans-serif;'><rect x='2' y='2' width='336' height='151' rx='10' fill='#FFFDF7' stroke='#F3C2DA' stroke-width='1.5'/><text x='170' y='20' text-anchor='middle' font-size='10' font-weight='800' fill='#AD2163'>Concentração de Íons na Célula (Na⁺ fora × K⁺ dentro)</text><ellipse cx='170' cy='86' rx='84' ry='48' fill='#EFE8F6' stroke='#7B5EA7' stroke-width='2.2'/><text x='170' y='74' text-anchor='middle' font-size='10' font-weight='800' fill='#5E4387'>Meio Intracelular</text><text x='170' y='92' text-anchor='middle' font-size='11' font-weight='800' fill='#047857'>Muito K⁺ (Potássio)</text><text x='170' y='108' text-anchor='middle' font-size='8.5' font-weight='700' fill='#35234A'>Pouco Na⁺</text><rect x='14' y='38' width='68' height='36' rx='7' fill='#FCEBF3' stroke='#AD2163' stroke-width='1.2'/><text x='48' y='54' text-anchor='middle' font-size='9.5' font-weight='800' fill='#AD2163'>Fora: Na⁺</text><text x='48' y='67' text-anchor='middle' font-size='8' font-weight='700' fill='#35234A'>(Extracelular)</text><rect x='258' y='38' width='68' height='36' rx='7' fill='#FCEBF3' stroke='#AD2163' stroke-width='1.2'/><text x='292' y='54' text-anchor='middle' font-size='9.5' font-weight='800' fill='#AD2163'>Fora: Na⁺</text><text x='292' y='67' text-anchor='middle' font-size='8' font-weight='700' fill='#35234A'>(Extracelular)</text><text x='170' y='145' text-anchor='middle' font-size='8.6' font-weight='800' fill='#8A5A0A'>Excesso de Sódio (Na⁺) retém água e favorece a hipertensão arterial</text></svg></div>"
            ]
          },
          {
            title: "3. Principais Sais Minerais",
            tone: "tone-emerald",
            fullWidth: true,
            table: [
              ["Sal Mineral (Íon)", "Principais Funções no Organismo", "Fontes Alimentares e Observações"],
              ["<strong>Sódio (<span class=\"term-hl\">Na⁺</span>)</strong>", "Condução do <span class=\"term-hl\">impulso nervoso</span> (bomba Na⁺/K⁺), equilíbrio osmótico e principal cátion extracelular.", "Sal de cozinha e alimentos em geral. <strong>Excesso:</strong> retenção hídrica e <span class=\"term-hl\">hipertensão</span>."],
              ["<strong>Potássio (<span class=\"term-hl\">K⁺</span>)</strong>", "Condução do <span class=\"term-hl\">impulso nervoso</span>, contração muscular, equilíbrio osmótico e principal cátion intracelular.", "Carnes, leite, frutas (banana, laranja) e verduras."],
              ["<strong>Cálcio (<span class=\"term-hl\">Ca²⁺</span>)</strong>", "Compõe <span class=\"term-hl\">ossos e dentes</span>, atua na <span class=\"term-hl\">coagulação sanguínea</span>, na contração muscular e na sinapse nervosa.", "Leite e derivados, vegetais verde-escuros. Depende da vitamina D para absorção."],
              ["<strong>Ferro (<span class=\"term-hl\">Fe²⁺</span>)</strong>", "Compõe a <span class=\"term-hl\">hemoglobina</span> (afinidade com O₂) e citocromos da <span class=\"term-hl\">respiração celular</span>.", "Carnes vermelhas, fígado, feijão e vegetais verde-escuros. <strong>Carência:</strong> <span class=\"term-hl\">anemia ferropriva</span>."],
              ["<strong>Fósforo (<span class=\"term-hl\">PO₄³⁻</span>)</strong>", "Componente energético do <span class=\"term-hl\">ATP</span>, estrutura do <span class=\"term-hl\">DNA e RNA</span>, fosfolipídios e ossos/dentes.", "Leite, cereais, carnes, ovos e leguminosas."],
              ["<strong>Iodo (<span class=\"term-hl\">I⁻</span>)</strong>", "Componente essencial dos <span class=\"term-hl\">hormônios da tireoide</span> (T3 e T4), que regulam o metabolismo.", "Frutos do mar e <span class=\"term-hl\">sal iodado</span>. <strong>Carência:</strong> <span class=\"term-hl\">bócio endêmico</span> (inchaço da tireoide)."],
              ["<strong>Flúor (<span class=\"term-hl\">F⁻</span>)</strong>", "Fortalece o esmalte dos <span class=\"term-hl\">ossos e dentes</span>, evitando a desmineralização e as <span class=\"term-hl\">cáries</span>.", "Peixes e água fluoretada (abastecimento público)."],
              ["<strong>Zinco (<span class=\"term-hl\">Zn²⁺</span>)</strong>", "Cofator de dezenas de <span class=\"term-hl\">enzimas</span> (inclusive na digestão e imunidade) e síntese proteica.", "Carnes, fígado, ovos, frutos do mar e cereais integrais."],
              ["<strong>Cloro (<span class=\"term-hl\">Cl⁻</span>)</strong>", "Principal ânion extracelular; mantém o <span class=\"term-hl\">balanço de líquidos</span> e forma o ácido clorídrico (HCl) do suco gástrico.", "Sal de cozinha (cloreto de sódio, NaCl)."]
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo ENEM) No Brasil, a legislação obriga a adição de iodato de potássio ao sal de cozinha destinado ao consumo humano. Essa medida de saúde pública tem como objetivo prevenir o bócio endêmico, doença caracterizada pelo aumento de volume da glândula tireoide devido à:<br>a) incapacidade de absorver cálcio nos ossos.<br>b) deficiência de iodo necessário para a síntese dos hormônios tireoidianos.<br>c) falha na condução do impulso nervoso pela bomba de sódio e potássio.<br>d) redução na produção de hemoglobina pelas hemácias.<br>e) perda excessiva de flúor no esmalte dentário.",
          answer: "b) deficiência de iodo necessário para a síntese dos hormônios tireoidianos.",
          steps: "<strong>1. Relacionar o mineral à glândula:</strong><br>O <strong>iodo</strong> é matéria-prima indispensável para a glândula tireoide produzir os hormônios T3 e T4.<br><br><strong>2. Explicar o inchaço da glândula (bócio):</strong><br>Na falta de iodo, a hipófise estimula continuamente a tireoide (via TSH), fazendo suas células hipertrofiarem e causarem o <strong>bócio</strong>.<br><br><strong>Gabarito: B</strong>"
        }
      ],
      flashcards: [
        {
          front: "Qual é a diferença entre Macroelementos e Microelementos nos sais minerais?",
          highlight: "Macroelementos = mais de 100 mg/dia (ex.: Na, K, Ca)  |  Microelementos = menos de 20 mg/dia (ex.: Fe, I, F, Zn)",
          explanation: "Ambos são essenciais e não são sintetizados pelo corpo, devendo vir da dieta.",
          lesson: "Os <span class='term-hl'>macroelementos</span> são exigidos em doses superiores a 100 mg diários (sódio, potássio, cálcio, fósforo, cloro), enquanto os <span class='term-hl'>microelementos</span> (ferro, iodo, flúor, zinco) atuam em quantidades menores que 20 mg/dia."
        },
        {
          front: "Quais são as três principais funções fisiológicas do Cálcio (Ca²⁺) no organismo?",
          highlight: "1) Formação de ossos e dentes  |  2) Coagulação sanguínea  |  3) Contração muscular e impulso nervoso",
          explanation: "O cálcio atua tanto imobilizado no esqueleto quanto dissolvido como íon no sangue e músculos.",
          lesson: "Além da função estrutural em <span class='term-hl'>ossos e dentes</span>, o íon <span class='term-hl'>Ca²⁺</span> é indispensável para ativar a cascata de <span class='term-hl'>coagulação sanguínea</span> e desencadear a <span class='term-hl'>contração muscular</span>."
        },
        {
          front: "Qual mineral compõe a hemoglobina e qual compõe os hormônios da tireoide?",
          highlight: "Hemoglobina = Ferro (Fe²⁺)  |  Hormônios da tireoide = Iodo (I⁻)",
          explanation: "A falta de ferro causa anemia ferropriva; a falta de iodo causa o bócio endêmico.",
          lesson: "O <span class='term-hl'>ferro</span> liga-se ao oxigênio na <span class='term-hl'>hemoglobina</span> e atua na respiração celular. Já o <span class='term-hl'>iodo</span> integra os hormônios da <span class='term-hl'>tireoide</span>, e sua carência provoca o <span class='term-hl'>bócio</span>."
        },
        {
          front: "Qual íon predomina FORA da célula e qual predomina DENTRO da célula na bomba de sódio e potássio?",
          highlight: "Fora da célula (extracelular) = Sódio (Na⁺)  |  Dentro da célula (intracelular) = Potássio (K⁺)",
          explanation: "Essa distribuição mantém o equilíbrio osmótico e permite a propagação do impulso nervoso.",
          lesson: "Na membrana plasmática, a bomba mantém alta concentração de <span class='term-hl'>sódio (Na⁺) fora</span> e de <span class='term-hl'>potássio (K⁺) dentro</span> da célula, base elétrica do <span class='term-hl'>impulso nervoso</span>."
        }
      ],
      fillblanks: [
        {
          type: "Principais Íons e Funções",
          template: "O íon ___ é essencial para o transporte de oxigênio na hemoglobina, enquanto o ___ participa da coagulação sanguínea, da contração muscular e da formação dos ossos.",
          answers: ["ferro", "cálcio"],
          distractors: ["iodo", "flúor", "cloro"],
          explanation: "Ferro compõe a hemoglobina; cálcio atua nos ossos, músculos e coagulação.",
          lesson: "Associe sempre: <span class='term-hl'>ferro</span> = hemoglobina e respiração celular; <span class='term-hl'>cálcio</span> = ossos, coagulação sanguínea e contração muscular."
        },
        {
          type: "Saúde Pública e Minerais",
          template: "No Brasil, o sal de cozinha recebe adição de ___ para prevenir o bócio na tireoide, e a água tratada recebe ___ para proteger o esmalte dos dentes contra cáries.",
          answers: ["iodo", "flúor"],
          distractors: ["zinco", "potássio", "fósforo"],
          explanation: "Iodo previne o bócio endêmico; flúor fortalece ossos e dentes contra cáries.",
          lesson: "O <span class='term-hl'>iodo</span> evita o aumento da tireoide (<span class='term-hl'>bócio</span>), e o <span class='term-hl'>flúor</span> mineraliza os dentes reduzindo a incidência de cáries."
        }
      ],
      vestibular: [
        {
          statement: "Associe os elementos químicos da lista superior com as funções orgânicas abaixo:<br><strong>1. Magnésio | 2. Potássio | 3. Iodo | 4. Cálcio | 5. Sódio | 6. Ferro</strong><br><br>( ) formação do tecido ósseo<br>( ) transporte de oxigênio<br>( ) assimilação de energia luminosa<br>( ) equilíbrio de água no corpo<br>( ) transmissão de impulso nervoso<br><br>A sequência numérica correta, de cima para baixo, é",
          options: [
            "4 - 3 - 1 - 5 - 2.",
            "5 - 6 - 3 - 4 - 1.",
            "4 - 6 - 1 - 5 - 2.",
            "5 - 4 - 3 - 6 - 1.",
            "6 - 4 - 2 - 3 - 1."
          ],
          correctIndex: 2,
          explanation: "A correspondência correta associa: <span class='term-hl'>Cálcio (4)</span> à mineralização de ossos e dentes; <span class='term-hl'>Ferro (6)</span> à hemoglobina no transporte de oxigênio; <span class='term-hl'>Magnésio (1)</span> à molécula de clorofila na fotossíntese; <span class='term-hl'>Sódio (5)</span> ao equilíbrio osmótico e hídrico; e <span class='term-hl'>Potássio (2)</span> à condução do impulso nervoso."
        },
        {
          statement: "Os animais necessitam de elementos minerais para uma variedade de funções. A nutrição mineral inadequada pode levar a doenças de deficiência. Embora, há mais de um século, o ferro tenha sido reconhecido como nutriente essencial, sua deficiência constitui um dos maiores problemas de saúde não apenas do Brasil, mas do mundo. O estágio final da deficiência do ferro se manifesta por:",
          options: [
            "Anemia hipocrômica, microcítica.",
            "Neutropenia.",
            "Calvície.",
            "Anormalidades ósseas.",
            "Lesões na pele."
          ],
          correctIndex: 0,
          explanation: "O <span class='term-hl'>ferro (Fe²⁺)</span> é componente essencial do grupo heme da <span class='term-hl'>hemoglobina</span>. Sua deficiência grave provoca <span class='term-hl'>anemia ferropriva</span>, caracterizada por hemácias menores que o normal (microcíticas) e com menor teor de pigmento respiratório (hipocrômicas)."
        },
        {
          statement: "Alimentos como carnes, legumes, vegetais verde-escuros, fígado e gema de ovo contribuem para aumentar, principalmente, o teor de",
          options: [
            "ferro do sangue.",
            "cálcio dos ossos.",
            "fósforo do cérebro.",
            "flúor dos dentes.",
            "magnésio dos nervos."
          ],
          correctIndex: 0,
          explanation: "Carnes vermelhas, vísceras como o fígado, gema de ovo, leguminosas e folhas verde-escuras são as principais fontes alimentares de <span class='term-hl'>ferro</span>, mineral utilizado na síntese de <span class='term-hl'>hemoglobina</span> nas hemácias do sangue."
        },
        {
          statement: "Os distúrbios por deficiência de iodo (DDI) são fenômenos naturais e permanentes amplamente distribuídos em várias regiões do mundo. Populações que vivem em áreas deficientes em iodo têm o risco de apresentar os distúrbios causados por essa deficiência, cujos impactos sobre os níveis de desenvolvimento humano, social e econômico são muito graves. No Brasil, vigora uma lei que obriga os produtores de sal de cozinha a incluírem em seu produto certa quantidade de iodeto de potássio. Essa inclusão visa prevenir problemas em qual glândula humana?",
          options: [
            "Hipófise.",
            "Tireoide.",
            "Pâncreas.",
            "Suprarrenal.",
            "Paratireoide."
          ],
          correctIndex: 1,
          explanation: "O <span class='term-hl'>iodo</span> é matéria-prima indispensável para a glândula <span class='term-hl'>tireoide</span> sintetizar os hormônios T3 e T4. Sua carência na alimentação provoca o aumento compensatório da glândula, quadro conhecido como <span class='term-hl'>bócio endêmico</span>."
        },
        {
          statement: "O elemento químico fundamental no processo de contração e relaxamento muscular é o",
          options: [
            "mercúrio.",
            "cálcio.",
            "enxofre.",
            "argônio."
          ],
          correctIndex: 1,
          explanation: "Além de integrar ossos e dentes e atuar na coagulação sanguínea, o íon <span class='term-hl'>cálcio (Ca²⁺)</span> é liberado pelo retículo sarcoplasmático nas fibras musculares para permitir o deslizamento entre actina e miosina durante a <span class='term-hl'>contração muscular</span>."
        }
      ]
    },
    {
      id: "bio-glicidios",
      title: "Glicídios",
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
            fullWidth: true,
            items: [
              "Centenas ou milhares de monossacarídeos; insolúveis em <span class=\"term-hl\">H₂O</span> e sem sabor doce.",
              "<strong><span class=\"term-hl\">Amido</span>:</strong> Reserva energética vegetal (raízes, caules e sementes).",
              "<strong><span class=\"term-hl\">Glicogênio</span>:</strong> Reserva energética animal (fígado e músculos) e de fungos.",
              "<strong><span class=\"term-hl\">Celulose</span>:</strong> Parede celular vegetal (fibra alimentar).",
              "<strong><span class=\"term-hl\">Quitina</span>:</strong> Único nitrogenado; exoesqueleto de artrópodes e parede de fungos.",
              "<div style='text-align:center; padding:6px 0;'><svg viewBox='0 0 680 150' style='width:100%; max-width:660px; height:auto; font-family:Nunito, sans-serif;'><rect x='4' y='4' width='672' height='142' rx='12' fill='#F2FBF6' stroke='#BBE5CE' stroke-width='1.5'/><rect x='16' y='12' width='648' height='22' rx='7' fill='#DDF3E7'/><text x='340' y='27' text-anchor='middle' font-size='11' font-weight='800' fill='#1F573B'>Resumo Visual dos Polissacarídeos</text><rect x='24' y='48' width='304' height='40' rx='8' fill='#FFFFFF' stroke='#2E7D5B' stroke-width='1.2'/><text x='176' y='65' text-anchor='middle' font-size='9.5' font-weight='800' fill='#1F573B'>Reserva Energética</text><text x='176' y='80' text-anchor='middle' font-size='8.5' font-weight='700' fill='#3A2E28'>Amido (plantas) • Glicogênio (animais e fungos)</text><rect x='352' y='48' width='304' height='40' rx='8' fill='#FFFFFF' stroke='#7B5EA7' stroke-width='1.2'/><text x='504' y='65' text-anchor='middle' font-size='9.5' font-weight='800' fill='#4C3370'>Função Estrutural</text><text x='504' y='80' text-anchor='middle' font-size='8.5' font-weight='700' fill='#3A2E28'>Celulose (vegetais) • Quitina (artrópodes e fungos)</text><rect x='24' y='98' width='632' height='34' rx='8' fill='#FEF8E2' stroke='#D4AF4A' stroke-width='1.2'/><text x='340' y='119' text-anchor='middle' font-size='9' font-weight='800' fill='#3A2E28'>Atenção de prova: Quitina contém nitrogênio e celulose não é digerida por enzimas humanas.</text></svg></div>"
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
        },
        {
          type: "Digestão de Polissacarídeos",
          template: "Ruminantes e outros herbívoros aproveitam os três polissacarídeos alimentares porque conseguem digerir diretamente o ___ e o ___, enquanto microrganismos mutualísticos em seu tubo digestório degradam a ___.",
          answers: ["amido", "glicogênio", "celulose"],
          distractors: ["quitina", "sacarose", "lactose"],
          explanation: "Animais possuem enzimas para quebrar o amido e o glicogênio em glicose, mas dependem de bactérias e protozoários simbiontes para produzir celulase e digerir a celulose.",
          lesson: "Enquanto o <span class='term-hl'>amido</span> e o <span class='term-hl'>glicogênio</span> são digeridos pelas enzimas próprias do animal, a <span class='term-hl'>celulose</span> só é aproveitada graças à enzima celulase produzida por microrganismos em associação mutualística."
        }
      ],
      vestibular: [
        {
          statement: "Alimentos de origem vegetal e animal fornecem nutrientes utilizados pelo nosso organismo para a obtenção de energia e para a síntese de moléculas. Após determinada refeição, completadas a digestão e a absorção, o nutriente majoritariamente absorvido foi a glicose. Considerando as alternativas abaixo, é correto afirmar que essa refeição estava constituída de",
          options: [
            "contrafilé na brasa.",
            "camarão na chapa.",
            "ovo frito.",
            "frango assado.",
            "arroz e feijão."
          ],
          correctIndex: 4,
          explanation: "A <span class='term-hl'>glicose</span> é o produto final da digestão de carboidratos complexos como o <span class='term-hl'>amido</span>, abundante em alimentos de origem vegetal como o arroz e o feijão. Já carnes, camarão, ovo e frango são fontes predominantes de proteínas e lipídios."
        },
        {
          statement: "O destino de uma molécula de celulose presente nas fibras encontradas na alface ingerida por uma pessoa, numa refeição, é",
          options: [
            "entrar nas células e ser \"queimada\" nas mitocôndrias, liberando energia para o organismo.",
            "ser \"desmontada\" no tubo digestório, fornecendo energia para as células.",
            "servir de matéria-prima para a síntese da glicose.",
            "entrar nas células e ser utilizada pelos ribossomos na síntese de proteínas.",
            "ser eliminada pelas fezes, sem sofrer alteração no tubo digestório."
          ],
          correctIndex: 4,
          explanation: "Embora seja um polímero de glicose, a <span class='term-hl'>celulose</span> apresenta ligações entre moléculas de beta-glicose que o sistema digestório humano não consegue quebrar por não produzir a enzima <span class='term-hl'>celulase</span>. Por isso, ela passa intacta pelo intestino, formando o bolo fecal."
        },
        {
          statement: "O glicogênio e o amido, ambos polímeros da D-glicose, constituem polissacarídeos de reserva e são encontrados:",
          options: [
            "nas células do músculo estriado esquelético.",
            "nas células animal e vegetal, respectivamente.",
            "nas células hepáticas em diferentes quantidades.",
            "nas células vegetal e animal, respectivamente.",
            "tanto nas células animais quanto vegetais, na mesma proporção."
          ],
          correctIndex: 1,
          explanation: "O <span class='term-hl'>glicogênio</span> é o polissacarídeo de reserva energética dos <span class='term-hl'>animais</span> (estocado no fígado e nos músculos) e dos fungos, enquanto o <span class='term-hl'>amido</span> exerce essa mesma função de reserva nas células <span class='term-hl'>vegetais</span>."
        },
        {
          statement: "Os animais que consomem as folhas de um livro alimentam-se da celulose contida no papel. Em uma planta, a celulose é encontrada",
          options: [
            "armazenada no vacúolo presente no citoplasma.",
            "em todos os órgãos, como componente da parede celular.",
            "apenas nas folhas, associada ao parênquima.",
            "apenas nos órgãos de reserva, como caule e raiz.",
            "apenas nos tecidos condutores do xilema e do floema."
          ],
          correctIndex: 1,
          explanation: "A <span class='term-hl'>celulose</span> é um polissacarídeo com função <span class='term-hl'>estrutural</span> que reveste externamente todas as células vegetais, compondo a <span class='term-hl'>parede celular</span> em raiz, caule, folhas, flores e frutos."
        },
        {
          statement: "Em uma dieta alimentar foram recomendados ao paciente alimentos ricos em fibras. Embora não sejamos capazes de digeri-las, elas são importantes e úteis na alimentação, por absorverem água, estimularem as contrações musculares do intestino, etc. Nessa dieta alimentar, o paciente deve consumir alimentos com maior quantidade de",
          options: [
            "amido.",
            "lipídio.",
            "proteína.",
            "celulose.",
            "sacarose."
          ],
          correctIndex: 3,
          explanation: "As fibras alimentares insolúveis presentes nos vegetais são constituídas principalmente por <span class='term-hl'>celulose</span>, carboidrato não digerível pelos humanos que hidrata o bolo fecal e estimula o <span class='term-hl'>peristaltismo intestinal</span>."
        },
        {
          statement: "A produção de biocombustíveis é resultado direto do fomento a pesquisas científicas em biotecnologia que ocorreu no Brasil nas últimas décadas. A escolha do vegetal a ser usado considera, entre outros aspectos, a produtividade da matéria-prima em termos de rendimento e custo associados. O etanol é produzido a partir da fermentação de carboidratos e quanto mais simples a molécula de glicídio, mais eficiente é o processo.<br><br>O vegetal que apresenta maior eficiência na produção de etanol é",
          options: [
            "o milho, pois apresenta sementes com alto teor de amido.",
            "a mandioca, pois apresenta raízes com alto teor de celulose.",
            "a soja, pois apresenta sementes com alto teor de glicogênio.",
            "o feijão, pois apresenta sementes com alto teor de quitina.",
            "a cana-de-açúcar, pois apresenta colmos com alto teor de sacarose."
          ],
          correctIndex: 4,
          explanation: "A <span class='term-hl'>cana-de-açúcar</span> acumula grande quantidade de <span class='term-hl'>sacarose</span> (um dissacarídeo simples formado por glicose e frutose), que é fermentada diretamente pelas leveduras sem exigir etapas prévias de quebra de longas cadeias como ocorre no amido do milho."
        },
        {
          statement: "As algas são uma opção sustentável na produção de biocombustível, pois possuem estrutura simples e se reproduzem mais rapidamente que os vegetais, além da grande capacidade de absorverem dióxido de carbono. Esses organismos não são constituídos por tecidos heterogêneos, entretanto, assim como os vegetais, possuem parede celular.<br><br>Para obtenção de biocombustível a partir de algas e vegetais, é necessário utilizar no processo a enzima",
          options: [
            "amilase.",
            "maltase.",
            "celulase.",
            "fosfatase.",
            "quitinase."
          ],
          correctIndex: 2,
          explanation: "Como a parede celular de algas e plantas é rica em <span class='term-hl'>celulose</span>, utiliza-se a enzima <span class='term-hl'>celulase</span> para hidrolisar esse polissacarídeo em moléculas livres de glicose, que depois serão fermentadas para gerar etanol."
        },
        {
          statement: "Os carboidratos são compostos que representam fontes de energia de grande importância para as células vegetais e animais. Eles desempenham também funções estruturais e estão associados a outras substâncias tais como as proteínas e ácidos nucleicos. São exemplos de polissacarídeos:",
          options: [
            "galactose, maltose e amido.",
            "sacarose, frutose e celulose.",
            "amido, celulose e ácido hialurônico.",
            "lactose, glicogênio e ribose.",
            "glicose, frutose e galactose."
          ],
          correctIndex: 2,
          explanation: "Os <span class='term-hl'>polissacarídeos</span> são macromoléculas formadas pela união de centenas ou milhares de monossacarídeos. São exemplos dessa classe o <span class='term-hl'>amido</span> (reserva vegetal), a <span class='term-hl'>celulose</span> (parede celular) e o <span class='term-hl'>ácido hialurônico</span> (matriz extracelular)."
        },
        {
          statement: "A intolerância à lactose é uma inabilidade para digerir completamente a lactose, o açúcar predominante do leite. A lactose é um dissacarídeo e sua absorção requer hidrólise prévia no intestino delgado por uma beta-galactosidase da borda em escova, comumente chamada lactase. A deficiência de lactase conduz à má-digestão da lactose e à consequente intolerância. A lactose não digerida, conforme passa pelo cólon, é fermentada por bactérias colônicas, havendo produção de ácidos orgânicos de cadeia curta e gases. Isto resulta em cólicas, flatulência, dor e diarreia osmótica.<br><br>A ação da beta-galactosidase da borda em escova, comumente chamada lactase, sobre a lactose produz:",
          options: [
            "Um polissacarídeo de galactose e um monossacarídeo de glicose.",
            "Um dissacarídeo de glicose e uma proteína de reserva do leite.",
            "Um monossacarídeo de glicose e um monossacarídeo de galactose.",
            "Um monossacarídeo de glicose e um polissacarídeo de glicogênio.",
            "Uma proteína do leite e uma substância de reserva vegetal."
          ],
          correctIndex: 2,
          explanation: "A <span class='term-hl'>lactose</span> é um dissacarídeo constituído pela união de duas hexoses. Quando sofre hidrólise catalisada pela enzima <span class='term-hl'>lactase</span>, ela se divide em um monossacarídeo de <span class='term-hl'>glicose</span> e um monossacarídeo de <span class='term-hl'>galactose</span>."
        },
        {
          statement: "Pesquisadores franceses identificaram um gene chamado de RN, que, quando mutado, altera o metabolismo energético do músculo de suínos, provocando um acúmulo de glicogênio muscular, o que prejudica a qualidade da carne e a produção de presunto.<br><br>Com base nos conhecimentos sobre o glicogênio e o seu acúmulo como reserva nos vertebrados, é correto afirmar:",
          options: [
            "É um tipo de glicolipídeo de reserva muscular acumulado pela ação da adrenalina.",
            "É um tipo de glicoproteína de reserva muscular acumulado pela ação do glucagon.",
            "É um polímero de glicose estocado no fígado e nos músculos pela ação da insulina.",
            "É um polímero de frutose, presente apenas em músculos de suínos.",
            "É um polímero proteico estocado no fígado e nos músculos pela ação do glucagon."
          ],
          correctIndex: 2,
          explanation: "O <span class='term-hl'>glicogênio</span> é um polissacarídeo (polímero de <span class='term-hl'>glicose</span>) armazenado principalmente nas células do fígado e dos músculos esqueléticos. Sua síntese (glicogênese) é estimulada pelo hormônio <span class='term-hl'>insulina</span> após as refeições."
        },
        {
          statement: "No processo industrial de produção de etanol a partir do milho, os grãos passam inicialmente por uma etapa de hidrólise antes de seguirem para a fermentação realizada por leveduras.<br><br>A etapa de hidrólise na produção de etanol a partir do milho é fundamental para que",
          options: [
            "a glicose seja convertida em sacarose.",
            "as enzimas dessa planta sejam ativadas.",
            "a maceração favoreça a solubilização em água.",
            "o amido seja transformado em substratos utilizáveis pela levedura.",
            "os grãos com diferentes composições químicas sejam padronizados."
          ],
          correctIndex: 3,
          explanation: "O milho armazena energia na forma de <span class='term-hl'>amido</span>, um polissacarídeo grande que as leveduras não conseguem fermentar diretamente. A <span class='term-hl'>hidrólise</span> quebra o amido em moléculas menores de <span class='term-hl'>glicose</span>, tornando o substrato aproveitável na fermentação alcoólica."
        },
        {
          statement: "A tabela abaixo mostra o teor de proteínas, carboidratos e lipídios em alguns alimentos, expresso em gramas por 100 g de peso seco:<br>• <strong>Carne seca:</strong> 48,0 g de proteínas | 0 g de carboidratos | 11,0 g de lipídios<br>• <strong>Farinha de mandioca:</strong> 1,3 g de proteínas | 80,8 g de carboidratos | 0,5 g de lipídios<br>• <strong>Arroz:</strong> 8,0 g de proteínas | 76,5 g de carboidratos | 1,4 g de lipídios<br>• <strong>Toucinho:</strong> 9,7 g de proteínas | 0 g de carboidratos | 64,0 g de lipídios<br><br>Com base nos dados da tabela, assinale a alternativa que contém a dieta mais adequada para um jogador de futebol antes de uma competição.",
          options: [
            "Arroz com farinha de mandioca.",
            "Arroz com toucinho.",
            "Carne seca com farinha de mandioca.",
            "Carne seca com toucinho."
          ],
          correctIndex: 0,
          explanation: "Antes de atividades físicas intensas, o organismo necessita de energia rápida e de fácil digestão, fornecida principalmente pelos <span class='term-hl'>carboidratos</span>. De acordo com a tabela, o <span class='term-hl'>arroz</span> (76,5 g) e a <span class='term-hl'>farinha de mandioca</span> (80,8 g) apresentam as maiores concentrações desse nutriente energético."
        },
        {
          statement: "A equação química a seguir esquematiza a ação de certas carboidratases:<br><strong>C₁₂H₂₂O₁₁ + H₂O → 2 C₆H₁₂O₆</strong><br><br>Se o produto da reação for somente glicose, o carboidrato hidrolisado e a enzima que age sobre ele são",
          options: [
            "sacarose e invertase.",
            "amilose e amilase.",
            "lactose e lactase.",
            "levulose e levulase.",
            "maltose e maltase."
          ],
          correctIndex: 4,
          explanation: "A <span class='term-hl'>maltose</span> é um dissacarídeo formado exclusivamente por duas moléculas de glicose. Ao sofrer hidrólise catalisada pela enzima <span class='term-hl'>maltase</span>, cada molécula de maltose origina <span class='term-hl'>duas moléculas de glicose</span>."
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
              "<strong>Reserva Secundária:</strong> ~9 kcal/g (mais que o dobro dos glicídios - por isso seu foco é de reserva e não de consumo).",
              "<strong>Estrutural:</strong> Bicamada lipídica das membranas celulares.",
              "<strong>Isolante Térmico/Mecânico:</strong> Tecido adiposo subcutâneo.",
              "<strong>Impermeabilizante:</strong> Evita perda de <span class=\"chem-pill\">H₂O</span> (folhas, frutos, penas).",
              "<strong>Hormonal/Vitamínica:</strong> Esteroides e vitaminas <span class=\"chem-pill\">A, D, E, K</span>."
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
            title: "Glicerídeos (Óleos e Gorduras)",
            tone: "tone-amber",
            fullWidth: true,
            items: [
              "Ésteres de <strong>Glicerol + 1 a 3 ácidos graxos</strong> (triglicerídeos).",
              "<strong>Óleos (vegetal):</strong> Ácidos graxos <em>insaturados</em> (líquidos).",
              "<strong>Gorduras (animal):</strong> Ácidos graxos <em>saturados</em> (sólidos)."
            ]
          },
          {
            title: "Esteroides (Colesterol)",
            tone: "tone-pink",
            fullWidth: true,
            items: [
              "4 anéis carbônicos interligados (sem ácidos graxos).",
              "<strong>Colesterol (exclusivo animal):</strong> Fluidez da membrana, hormônios sexuais, vitamina D e sais biliares.",
              "<strong>LDL:</strong> Fígado → tecidos | <strong>HDL:</strong> Tecidos → fígado."
            ]
          },
          {
            title: "Cerídeos & Carotenoides",
            tone: "tone-emerald",
            fullWidth: true,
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
      ],
      vestibular: [
        {
          statement: "Óleos vegetais costumam ser líquidos à temperatura ambiente, enquanto gorduras de origem animal tendem a ser sólidas. Essa diferença estrutural associa-se principalmente à:",
          options: [
            "presença de ligações peptídicas em óleos.",
            "maior proporção de ácidos graxos insaturados nos óleos.",
            "ausência de glicerol nas gorduras animais.",
            "menor massa molar dos triglicerídeos saturados.",
            "solubilidade completa em água fria."
          ],
          correctIndex: 1,
          explanation: "Insaturações criam dobras nas cadeias de <span class='term-hl'>ácidos graxos</span>, dificultando o empacotamento e reduzindo o ponto de fusão em <span class='term-hl'>óleos vegetais</span>."
        },
        {
          statement: "A impermeabilização de folhas e frutos contra a perda excessiva de água por evaporação é desempenhada sobretudo por:",
          options: [
            "ceras.",
            "fosfolipídios.",
            "colesterol.",
            "glicogênio.",
            "albumina."
          ],
          correctIndex: 0,
          explanation: "<span class='term-hl'>Ceras</span> são lipídios de caráter fortemente hidrofóbico que formam barreiras protetoras em superfícies vegetais e animais."
        },
        {
          statement: "Na membrana plasmática, os fosfolipídios organizam-se em bicamada porque possuem caráter anfipático, caracterizado por:",
          options: [
            "cabeça apolar e caudas polares.",
            "cabeça polar hidrofílica e caudas apolares hidrofóbicas.",
            "duas extremidades iônicas carregadas positivamente.",
            "ausência de grupos acila em meio aquoso.",
            "ligações glicosídicas entre ácidos graxos."
          ],
          correctIndex: 1,
          explanation: "A <span class='term-hl'>bicamada lipídica</span> expõe grupos fosfato polares à água e esconde as <span class='term-hl'>caudas apolares</span> no interior."
        }
      ]
    },
    {
      id: "bio-proteinas",
      title: "Proteínas",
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
      ],
      vestibular: [
        {
          statement: "A anemia falciforme resulta da substituição de um único aminoácido na cadeia beta da hemoglobina, alterando sua solubilidade e formato. Esse evento demonstra que a alteração na estrutura primária pode comprometer:",
          options: [
            "apenas a transcrição do DNA mitocondrial.",
            "a estrutura tridimensional e a função biológica da proteína.",
            "a sequência de bases do RNA transportador.",
            "a ligação fosfodiéster entre aminoácidos.",
            "a reserva energética de glicogênio."
          ],
          correctIndex: 1,
          explanation: "A <span class='term-hl'>estrutura primária</span> determina o dobramento em níveis superiores; mudanças pontuais afetam a <span class='term-hl'>conformação</span> e o transporte de O2."
        },
        {
          statement: "Durante a fritura de um ovo, a albumina da clara torna-se opaca e firme. Esse processo denomina-se desnaturação e envolve, em regra:",
          options: [
            "quebra das ligações peptídicas com liberação de aminoácidos livres.",
            "perda da conformação espacial sem romper necessariamente a cadeia primária.",
            "conversão de aminoácidos em ácidos graxos saturados.",
            "adição de grupos fosfato a cada resíduo.",
            "duplicação do código genético."
          ],
          correctIndex: 1,
          explanation: "A <span class='term-hl'>desnaturação</span> desfaz interações que mantêm estruturas secundárias, terciárias e quaternárias, comprometendo a função."
        },
        {
          statement: "A ligação peptídica que une dois aminoácidos ocorre entre:",
          options: [
            "o grupo amina de um e o grupo carboxila do outro, com liberação de água.",
            "dois grupos fosfato, com consumo de glicose.",
            "o radical R apolar e uma molécula de colesterol.",
            "o grupo hidroxila e uma base nitrogenada.",
            "dois átomos de enxofre em meio neutro."
          ],
          correctIndex: 0,
          explanation: "A <span class='term-hl'>ligação peptídica</span> é uma síntese por desidratação entre <span class='term-hl'>-NH2</span> e <span class='term-hl'>-COOH</span>."
        }
      ]
    },
    {
      id: "bio-enzimas",
      title: "Enzimas",
      mindmap: {
        rootTitle: "Enzimas (Catalisadores Biológicos)",
        rootSub: "Energia de ativação, especificidade substrato-enzima, cofatores, fatores limitantes e tipos de inibição",
        nodes: [
          {
            title: "1. Conceito, Energia de Ativação e Estrutura",
            tone: "tone-lilac",
            fullWidth: true,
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
      ],
      vestibular: [
        {
          statement: "Em um ensaio bioquímico, a velocidade de uma reação catalisada por enzima aumenta até um patamar máximo e estabiliza mesmo com o acréscimo de substrato. Esse platô ocorre porque:",
          options: [
            "a enzima é consumida permanentemente na reação.",
            "todos os sítios ativos estão saturados pelo substrato.",
            "a energia de ativação passa a ser negativa.",
            "o pH do meio cai a zero.",
            "o produto passa a inibir a transcrição."
          ],
          correctIndex: 1,
          explanation: "A <span class='term-hl'>saturação enzimática</span> indica que os <span class='term-hl'>sítios ativos</span> trabalham na capacidade máxima de conversão."
        },
        {
          statement: "Um inibidor competitivo reduz a atividade de uma enzima principalmente ao:",
          options: [
            "hidrolisar a membrana lisossômica.",
            "ligar-se ao sítio ativo, impedindo o acesso do substrato.",
            "aumentar a temperatura ótima do organismo.",
            "converter coenzimas em carboidratos.",
            "eliminar a especificidade da reação."
          ],
          correctIndex: 1,
          explanation: "A <span class='term-hl'>inibição competitiva</span> disputa o <span class='term-hl'>sítio ativo</span> com o substrato e pode ser revertida pelo aumento da concentração deste."
        },
        {
          statement: "Ao elevar a temperatura de uma reação enzimática muito além do valor ótimo, observa-se queda brusca da velocidade. O mecanismo central desse efeito é:",
          options: [
            "a redução da energia cinética molecular a zero.",
            "a desnaturação térmica da estrutura proteica da enzima.",
            "o consumo excessivo de água por osmose.",
            "a transformação do substrato em DNA.",
            "o bloqueio da difusão facilitada."
          ],
          correctIndex: 1,
          explanation: "Temperaturas excessivas rompem interações estabilizadoras e provocam <span class='term-hl'>desnaturação enzimática</span>, perdendo a forma do sítio ativo."
        }
      ]
    },
    {
      id: "bio-vitaminas",
      title: "Vitaminas",
      mindmap: {
        rootTitle: "Vitaminas",
        rootSub: "Micronutrientes reguladores, atuação como coenzimas e doenças causadas por carência nutricional",
        nodes: [
          {
            title: "1. Conceito Geral e Classificação",
            tone: "tone-lilac",
            items: [
              "<strong>Natureza Química:</strong> São compostos orgânicos <span class=\"term-hl\">reguladores</span> (micronutrientes) necessários em pequenas quantidades diárias. <span class=\"term-hl\">Não fornecem energia</span> (calorias) nem exercem função estrutural.",
              "<strong>Atuação Metabólica:</strong> Muitas funcionam como <span class=\"term-hl\">coenzimas</span>, ativando enzimas indispensáveis para o metabolismo celular.",
              "<strong>Obtenção:</strong> A maioria não é sintetizada pelo corpo humano em quantidade suficiente, devendo ser obtida pela alimentação (exceções: <span class=\"term-hl\">vitamina D</span>, sintetizada na pele com raios UV, e <span class=\"term-hl\">vitamina K</span> e algumas do complexo B, produzidas pela microbiota intestinal).",
              "<strong>Hipovitaminose vs. Hipervitaminose:</strong> A falta causa doenças específicas (<span class=\"term-hl\">hipovitaminose</span> ou avitaminose); o excesso de vitaminas lipossolúveis pode gerar toxicidade (<span class=\"term-hl\">hipervitaminose</span>)."
            ]
          },
          {
            title: "2. Vitaminas Lipossolúveis (K, A, D, E)",
            tone: "tone-amber",
            items: [
              "<strong>Solubilidade e Armazenamento:</strong> Solúveis em <span class=\"term-hl\">lipídios</span> (dependem da bile para absorção intestinal) e ficam <span class=\"term-hl\">armazenadas no fígado</span> e no tecido adiposo.",
              "<strong>Vitamina A (<span class=\"term-hl\">Retinol</span>):</strong> Saúde visual (formação da rodopsina) e manutenção dos epitélios. Carência causa <span class=\"term-hl\">cegueira noturna</span> (hemeralopia) e xeroftalmia (ressecamento da córnea).",
              "<strong>Vitamina D (<span class=\"term-hl\">Calciferol</span>):</strong> Estimula a absorção intestinal de <span class=\"term-hl\">cálcio e fósforo</span> para mineralização óssea. Carência causa <span class=\"term-hl\">raquitismo</span> (crianças) e <span class=\"term-hl\">osteomalácia</span> (adultos).",
              "<strong>Vitamina E (<span class=\"term-hl\">Tocoferol</span>):</strong> Potente <span class=\"term-hl\">antioxidante</span> que protege as membranas celulares contra radicais livres. Carência provoca anemia hemolítica e alterações neuromusculares.",
              "<strong>Vitamina K (<span class=\"term-hl\">Filoquinona</span>):</strong> Essencial para a <span class=\"term-hl\">coagulação sanguínea</span> (síntese de protrombina no fígado). Carência provoca <span class=\"term-hl\">hemorragias</span>."
            ]
          },
          {
            title: "3. Vitaminas Hidrossolúveis (Complexo B e Vitamina C)",
            tone: "tone-emerald",
            fullWidth: true,
            items: [
              "<strong>Características Gerais:</strong> Solúveis em <span class=\"term-hl\">água</span>, não ficam armazenadas em grandes reservas no corpo e seu excesso é <span class=\"term-hl\">eliminado na urina</span>, exigindo ingestão diária regular."
            ],
            table: [
              ["Vitamina", "Principais Fontes", "Função no Organismo", "Doença por Carência (Hipovitaminose)"],
              ["<strong>B1 (<span class=\"term-hl\">Tiamina</span>)</strong>", "Cereais integrais, carnes, leguminosas", "Coenzima na respiração celular e funcionamento neural", "<span class=\"term-hl\">Beribéri</span> (fraqueza muscular e inflamação dos nervos)"],
              ["<strong>B3 (<span class=\"term-hl\">Niacina</span>)</strong>", "Carnes, amendoim, grãos integrais", "Forma coenzimas <span class=\"term-hl\">NAD</span> e <span class=\"term-hl\">NADP</span> (metabolismo energético)", "<span class=\"term-hl\">Pelagra</span> (doença dos 3 Ds: dermatite, diarreia e demência)"],
              ["<strong>B9 (<span class=\"term-hl\">Ácido Fólico</span>)</strong>", "Vegetais verde-escuros, feijão, fígado", "Síntese de DNA e divisão celular (essencial na gestação)", "Anemia megaloblástica e <span class=\"term-hl\">má-formação do tubo neural</span> fetal"],
              ["<strong>B12 (<span class=\"term-hl\">Cobalamina</span>)</strong>", "Alimentos de origem animal (carnes, ovos, leite)", "Maturação das hemácias e manutenção da bainha de mielina", "<span class=\"term-hl\">Anemia perniciosa</span> e distúrbios neurológicos"],
              ["<strong>C (<span class=\"term-hl\">Ácido Ascórbico</span>)</strong>", "Frutas cítricas (acerola, laranja, limão), caju", "Antioxidante e cofator na síntese de <span class=\"term-hl\">colágeno</span>", "<span class=\"term-hl\">Escorbuto</span> (sangramento gengival e queda dos dentes)"]
            ]
          },
          {
            title: "4. Esquema Visual: Lipossolúveis vs. Hidrossolúveis",
            tone: "tone-indigo",
            fullWidth: true,
            items: [
              "<div style='text-align:center; padding:6px 0;'><svg viewBox='0 0 680 195' style='width:100%; max-width:660px; height:auto; font-family:Nunito, sans-serif;'><rect x='4' y='4' width='328' height='187' rx='12' fill='#FFFDF7' stroke='#EFE0B9' stroke-width='1.5'/><rect x='16' y='14' width='304' height='24' rx='7' fill='#FAEECD'/><text x='168' y='30' text-anchor='middle' font-size='11.5' font-weight='800' fill='#8A5A0A'>Lipossolúveis (Macete: KADE)</text><rect x='24' y='48' width='64' height='46' rx='8' fill='#FFFFFF' stroke='#D97706' stroke-width='1.4'/><text x='56' y='66' text-anchor='middle' font-size='13' font-weight='800' fill='#8F2424'>Vit. K</text><text x='56' y='83' text-anchor='middle' font-size='9' font-weight='700' fill='#35234A'>Coagulação</text><rect x='98' y='48' width='64' height='46' rx='8' fill='#FFFFFF' stroke='#D97706' stroke-width='1.4'/><text x='130' y='66' text-anchor='middle' font-size='13' font-weight='800' fill='#8F2424'>Vit. A</text><text x='130' y='83' text-anchor='middle' font-size='9' font-weight='700' fill='#35234A'>Visão / Pele</text><rect x='172' y='48' width='64' height='46' rx='8' fill='#FFFFFF' stroke='#D97706' stroke-width='1.4'/><text x='204' y='66' text-anchor='middle' font-size='13' font-weight='800' fill='#8F2424'>Vit. D</text><text x='204' y='83' text-anchor='middle' font-size='9' font-weight='700' fill='#35234A'>Ossos / Ca<tspan baseline-shift='super' font-size='70%'>2+</tspan></text><rect x='246' y='48' width='64' height='46' rx='8' fill='#FFFFFF' stroke='#D97706' stroke-width='1.4'/><text x='278' y='66' text-anchor='middle' font-size='13' font-weight='800' fill='#8F2424'>Vit. E</text><text x='278' y='83' text-anchor='middle' font-size='9' font-weight='700' fill='#35234A'>Antioxidante</text><rect x='24' y='106' width='286' height='70' rx='8' fill='#FFFFFF' stroke='#EFE0B9' stroke-width='1.2'/><text x='167' y='125' text-anchor='middle' font-size='10' font-weight='800' fill='#8A5A0A'>Solúveis em Gorduras (Absorção com ajuda da Bile)</text><text x='167' y='143' text-anchor='middle' font-size='9.5' font-weight='700' fill='#35234A'>• Armazenadas no fígado e tecido adiposo</text><text x='167' y='160' text-anchor='middle' font-size='9.5' font-weight='700' fill='#AD2163'>• Excesso pode causar hipervitaminose (toxicidade)</text><rect x='348' y='4' width='328' height='187' rx='12' fill='#F4FBF7' stroke='#BCEAD5' stroke-width='1.5'/><rect x='360' y='14' width='304' height='24' rx='7' fill='#E3F7EF'/><text x='512' y='30' text-anchor='middle' font-size='11.5' font-weight='800' fill='#047857'>Hidrossolúveis (Complexo B e Vitamina C)</text><rect x='368' y='48' width='138' height='46' rx='8' fill='#FFFFFF' stroke='#059669' stroke-width='1.4'/><text x='437' y='66' text-anchor='middle' font-size='12' font-weight='800' fill='#047857'>Complexo B</text><text x='437' y='83' text-anchor='middle' font-size='9' font-weight='700' fill='#35234A'>B1, B2, B3, B5, B6, B9, B12</text><rect x='516' y='48' width='138' height='46' rx='8' fill='#FFFFFF' stroke='#059669' stroke-width='1.4'/><text x='585' y='66' text-anchor='middle' font-size='12' font-weight='800' fill='#047857'>Vitamina C</text><text x='585' y='83' text-anchor='middle' font-size='9' font-weight='700' fill='#35234A'>Colágeno / Escorbuto</text><rect x='368' y='106' width='286' height='70' rx='8' fill='#FFFFFF' stroke='#BCEAD5' stroke-width='1.2'/><text x='511' y='125' text-anchor='middle' font-size='10' font-weight='800' fill='#047857'>Solúveis em Água (Fácil absorção intestinal)</text><text x='511' y='143' text-anchor='middle' font-size='9.5' font-weight='700' fill='#35234A'>• Não acumulam reservas (excesso sai na urina)</text><text x='511' y='160' text-anchor='middle' font-size='9.5' font-weight='700' fill='#3D47A8'>• Exigem reposição diária constante na dieta</text></svg></div>"
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo ENEM) A vitamina D desempenha papel fundamental na homeostase mineral do organismo humano, regulando a absorção intestinal de cálcio e fósforo. Em regiões de alta latitude, onde a incidência solar durante o inverno é reduzida, observa-se maior predisposição populacional ao raquitismo infantil e à osteomalácia em adultos. Essa relação ocorre porque a radiação ultravioleta B (UVB) é necessária para:<br>a) hidrolisar as moléculas de cálcio presentes no sangue.<br>b) converter um precursor lipídico na pele em vitamina D ativa.<br>c) estimular a excreção renal de vitaminas lipossolúveis.<br>d) substituir a ação da vitamina K na coagulação sanguínea.<br>e) promover a síntese de colágeno nas cartilagens articulares.",
          answer: "b) converter um precursor lipídico na pele em vitamina D ativa.",
          steps: "<strong>1. Recordar a origem da vitamina D:</strong><br>Embora também possa ser obtida em alimentos (peixes gordurosos, gema de ovo), a principal fonte humana de vitamina D é a síntese cutânea a partir de um derivado do colesterol estimulada pelos raios solares UVB.<br><br><strong>2. Relacionar à função óssea:</strong><br>Sem vitamina D suficiente, o intestino reduz a absorção de cálcio, prejudicando a mineralização dos ossos.<br><br><strong>Gabarito: B</strong>"
        },
        {
          question: "(Estilo Vestibular) Durante longas viagens marítimas nos séculos XV e XVI, muitos tripulantes desenvolviam sangramento nas gengivas, perda de dentes, hemorragias subcutâneas e dificuldade de cicatrização, quadro conhecido como escorbuto. A inclusão de frutas cítricas na dieta prevenia a doença por fornecer:<br>a) vitamina A, essencial para a integridade dos epitélios.<br>b) vitamina B12, necessária à maturação das hemácias.<br>c) vitamina C, indispensável como cofator na síntese de colágeno.<br>d) vitamina K, responsável pela ativação da protrombina.<br>e) vitamina B1, atuante na respiração aeróbica dos neurônios.",
          answer: "c) vitamina C, indispensável como cofator na síntese de colágeno.",
          steps: "<strong>1. Identificar a hipovitaminose:</strong><br>O <strong>escorbuto</strong> é provocado pela deficiência grave de <strong>vitamina C (ácido ascórbico)</strong>.<br><br><strong>2. Explicar o mecanismo fisiológico:</strong><br>A vitamina C atua como cofator na síntese e estabilização das fibras de <strong>colágeno</strong>, proteína que sustenta vasos sanguíneos, gengivas e pele.<br><br><strong>Gabarito: C</strong>"
        }
      ],
      flashcards: [
        {
          front: "Quais são as quatro vitaminas LIPOSSOLÚVEIS e onde ficam armazenadas no corpo humano?",
          highlight: "Vitaminas K, A, D e E (macete: KADE); armazenadas no fígado e no tecido adiposo",
          explanation: "Por serem solúveis em lipídios, dependem da bile para serem absorvidas no intestino e podem causar toxicidade em excesso."
        },
        {
          front: "Qual vitamina previne a cegueira noturna e qual previne o escorbuto?",
          highlight: "Cegueira noturna = Vitamina A (Retinol)  |  Escorbuto = Vitamina C (Ácido Ascórbico)",
          explanation: "A vitamina A participa dos pigmentos visuais da retina; a vitamina C é essencial na síntese de colágeno."
        },
        {
          front: "Por que gestantes recebem suplementação de vitamina B9 (ácido fólico) no início da gravidez?",
          highlight: "Para prevenir defeitos no fechamento do tubo neural do embrião (como espinha bífida)",
          explanation: "O ácido fólico é indispensável para a síntese de DNA e a intensa multiplicação celular embrionária."
        },
        {
          front: "Por que pessoas com dieta estritamente vegana precisam monitorar e suplementar a vitamina B12?",
          highlight: "Porque a vitamina B12 (cobalamina) é encontrada naturalmente apenas em alimentos de origem animal",
          explanation: "Sua deficiência causa anemia perniciosa (megaloblástica) e danos neurológicos."
        }
      ],
      fillblanks: [
        {
          type: "Vitaminas Lipossolúveis",
          template: "A deficiência de vitamina ___ compromete a coagulação sanguínea e provoca hemorragias, enquanto a falta de vitamina ___ prejudica a absorção de cálcio e causa raquitismo.",
          answers: ["K", "D"],
          distractors: ["C", "B1", "E"],
          explanation: "Vitamina K atua na coagulação (síntese de protrombina); vitamina D regula a absorção de cálcio e a mineralização óssea."
        },
        {
          type: "Vitaminas Hidrossolúveis",
          template: "As vitaminas hidrossolúveis (complexo B e vitamina C) não formam grandes reservas no organismo, pois seu excesso é excretado na ___, exigindo reposição ___.",
          answers: ["urina", "diária"],
          distractors: ["bile", "mensal", "gordura"],
          explanation: "Por dissolverem-se em água, são filtradas pelos rins e eliminadas na urina."
        }
      ],
      vestibular: [
        {
          statement: "A deficiência prolongada de vitamina D em crianças compromete a mineralização óssea por reduzir, em especial:",
          options: [
            "a coagulação plaquetária no plasma.",
            "a absorção intestinal de cálcio e fósforo.",
            "a síntese de hemoglobina na medula óssea.",
            "a formação de rodopsina na retina.",
            "a oxidação de ácidos graxos no fígado."
          ],
          correctIndex: 1,
          explanation: "A <span class='term-hl'>vitamina D</span> atua na homeostase do <span class='term-hl'>cálcio</span> e do <span class='term-hl'>fósforo</span>, prevenindo o raquitismo."
        },
        {
          statement: "O uso contínuo de antibióticos de amplo espectro pode alterar a microbiota intestinal e favorecer quadros hemorrágicos associados à queda de qual vitamina?",
          options: [
            "Vitamina A.",
            "Vitamina B12.",
            "Vitamina C.",
            "Vitamina K.",
            "Vitamina D."
          ],
          correctIndex: 3,
          explanation: "A <span class='term-hl'>vitamina K</span> é essencial para fatores de <span class='term-hl'>coagulação sanguínea</span> e parte dela é produzida por bactérias intestinais."
        },
        {
          statement: "Vitaminas hidrossolúveis, como o ácido ascórbico (vitamina C) e as do complexo B, diferem das lipossolúveis porque:",
          options: [
            "acumulam-se indefinidamente no tecido adiposo.",
            "são excretadas com maior facilidade na urina, exigindo reposição mais frequente.",
            "são sintetizadas em excesso pela epiderme sob luz solar.",
            "substituem os fosfolipídios nas membranas celulares.",
            "não participam de reações metabólicas."
          ],
          correctIndex: 1,
          explanation: "Por serem <span class='term-hl'>hidrossolúveis</span>, excedentes costumam ser eliminados na urina, reduzindo o acúmulo lipídico em comparação às vitaminas A, D, E e K."
        }
      ]
    },
    {
      id: "bio-acidos-nucleicos-basico",
      title: "Ácidos Nucleicos - parte 1",
      mindmap: {
        rootTitle: "Ácidos Nucleicos (DNA e RNA)",
        rootSub: "Nucleotídeos, pentoses, bases nitrogenadas, regra de Chargaff e diferenças estruturais entre DNA e RNA",
        nodes: [
          {
            title: "1. Nucleotídeos e Ligação Fosfodiéster",
            tone: "tone-lilac",
            items: [
              "<strong>Definição:</strong> Ácidos nucleicos são polímeros informacionais formados pela união de monômeros chamados <span class=\"term-hl\">nucleotídeos</span>.",
              "<strong>Os 3 Componentes de um Nucleotídeo:</strong><br>1) Um <span class=\"term-hl\">grupo fosfato</span> (PO₄³⁻), que confere caráter ácido e carga negativa.<br>2) Uma <span class=\"term-hl\">pentose</span> (açúcar de 5 carbonos): <span class=\"term-hl\">desoxirribose</span> no DNA ou <span class=\"term-hl\">ribose</span> no RNA.<br>3) Uma <span class=\"term-hl\">base nitrogenada</span> ligada ao carbono 1' da pentose.",
              "<strong>Ligação Fosfodiéster:</strong> Une o fosfato (carbono 5') de um nucleotídeo à hidroxila (carbono 3') do nucleotídeo seguinte, formando o esqueleto <span class=\"term-hl\">açúcar-fosfato</span> no sentido <span class=\"term-hl\">5' → 3'</span>."
            ]
          },
          {
            title: "2. Bases Nitrogenadas e Regra de Chargaff",
            tone: "tone-pink",
            items: [
              "<strong>Bases Púricas (2 anéis carbônicos):</strong> <span class=\"term-hl\">Adenina (A)</span> e <span class=\"term-hl\">Guanina (G)</span> (presentes tanto no DNA quanto no RNA).",
              "<strong>Bases Pirimídicas (1 anel carbônico):</strong> <span class=\"term-hl\">Citosina (C)</span> (comum a ambos), <span class=\"term-hl\">Timina (T)</span> (exclusiva do DNA) e <span class=\"term-hl\">Uracila (U)</span> (exclusiva do RNA).",
              "<strong>Pareamento Específico (Pontes de Hidrogênio):</strong> Uma base púrica sempre se liga a uma pirimídica:<br>• No DNA: <span class=\"term-hl\">A = T</span> (2 ligações de hidrogênio) e <span class=\"term-hl\">C ≡ G</span> (3 ligações de hidrogênio — região mais estável ao calor!).<br>• No RNA (pareamento com DNA ou dobra interna): <span class=\"term-hl\">A = U</span> e <span class=\"term-hl\">C ≡ G</span>.",
              "<strong>Regra de Chargaff (DNA Dupla Fita):</strong> A quantidade de adenina é igual à de timina (<span class=\"term-hl\">A = T</span>) e a de citosina é igual à de guanina (<span class=\"term-hl\">C = G</span>), logo a razão <span class=\"term-hl\">(A + G) / (T + C) = 1</span>."
            ]
          },
          {
            title: "3. Comparativo Completo: DNA vs. RNA",
            tone: "tone-emerald",
            fullWidth: true,
            table: [
              ["Característica", "DNA (Ácido Desoxirribonucleico)", "RNA (Ácido Ribonucleico)"],
              ["<strong>Pentose (Açúcar)</strong>", "<span class=\"term-hl\">Desoxirribose</span> (possui um oxigênio a menos no carbono 2')", "<span class=\"term-hl\">Ribose</span>"],
              ["<strong>Bases Nitrogenadas</strong>", "Adenina (A), Guanina (G), Citosina (C) e <span class=\"term-hl\">Timina (T)</span>", "Adenina (A), Guanina (G), Citosina (C) e <span class=\"term-hl\">Uracila (U)</span>"],
              ["<strong>Estrutura Espacial</strong>", "<span class=\"term-hl\">Dupla fita</span> helicoidal e <span class=\"term-hl\">antiparalela</span> (uma 5'→3' e outra 3'→5')", "<span class=\"term-hl\">Fita simples</span> (pode dobrar-se sobre si mesma no RNAt e RNAr)"],
              ["<strong>Localização (Eucariontes)</strong>", "Núcleo (cromossomos), <span class=\"term-hl\">mitocôndrias</span> e <span class=\"term-hl\">cloroplastos</span>", "Produzido no núcleo e atua principalmente no <span class=\"term-hl\">citoplasma</span>"],
              ["<strong>Função e Tipos</strong>", "Armazenar e transmitir a informação genética hereditária", "Executar a síntese proteica: <span class=\"term-hl\">RNAm</span> (mensageiro), <span class=\"term-hl\">RNAt</span> (transportador) e <span class=\"term-hl\">RNAr</span> (ribossômico)"]
            ]
          },
          {
            title: "4. Esquema Visual: Nucleotídeo, Bases e Dupla Hélice",
            tone: "tone-indigo",
            fullWidth: true,
            items: [
              "<div style='text-align:center; padding:6px 0;'><svg viewBox='0 0 680 205' style='width:100%; max-width:660px; height:auto; font-family:Nunito, sans-serif;'><rect x='4' y='4' width='328' height='197' rx='12' fill='#F8F6FC' stroke='#DCD2EB' stroke-width='1.5'/><rect x='16' y='14' width='304' height='24' rx='7' fill='#ECE3F5'/><text x='168' y='30' text-anchor='middle' font-size='11.5' font-weight='800' fill='#5E4387'>Estrutura do Nucleotídeo (Monômero)</text><circle cx='62' cy='98' r='22' fill='#FAEECD' stroke='#D97706' stroke-width='1.8'/><text x='62' y='102' text-anchor='middle' font-size='11' font-weight='800' fill='#8A5A0A'>Fosfato</text><line x1='84' y1='98' x2='114' y2='98' stroke='#35234A' stroke-width='2'/><polygon points='154,72 192,94 178,132 130,132 116,94' fill='#E3F7EF' stroke='#059669' stroke-width='1.8'/><text x='154' y='106' text-anchor='middle' font-size='10.5' font-weight='800' fill='#047857'>Pentose</text><line x1='192' y1='94' x2='220' y2='94' stroke='#35234A' stroke-width='2'/><rect x='220' y='74' width='94' height='40' rx='8' fill='#F8DEDE' stroke='#B84A4A' stroke-width='1.8'/><text x='267' y='92' text-anchor='middle' font-size='10.5' font-weight='800' fill='#8F2424'>Base</text><text x='267' y='106' text-anchor='middle' font-size='10' font-weight='800' fill='#8F2424'>Nitrogenada</text><rect x='20' y='146' width='296' height='44' rx='8' fill='#FFFFFF' stroke='#DCD2EB' stroke-width='1.2'/><text x='168' y='164' text-anchor='middle' font-size='9.5' font-weight='800' fill='#5E4387'>Púricas (2 anéis): Adenina e Guanina (Água Pura)</text><text x='168' y='180' text-anchor='middle' font-size='9.5' font-weight='700' fill='#35234A'>Pirimídicas (1 anel): Citosina, Timina (DNA) e Uracila (RNA)</text><rect x='348' y='4' width='328' height='197' rx='12' fill='#F4FBF7' stroke='#BCEAD5' stroke-width='1.5'/><rect x='360' y='14' width='304' height='24' rx='7' fill='#E3F7EF'/><text x='512' y='30' text-anchor='middle' font-size='11.5' font-weight='800' fill='#047857'>Pareamento DNA (Antiparalelo) vs. RNA</text><line x1='386' y1='52' x2='386' y2='142' stroke='#7B5EA7' stroke-width='3'/><line x1='474' y1='52' x2='474' y2='142' stroke='#7B5EA7' stroke-width='3'/><text x='374' y='56' font-size='9' font-weight='800' fill='#7B5EA7'>5'</text><text x='374' y='144' font-size='9' font-weight='800' fill='#7B5EA7'>3'</text><text x='484' y='56' font-size='9' font-weight='800' fill='#7B5EA7'>3'</text><text x='484' y='144' font-size='9' font-weight='800' fill='#7B5EA7'>5'</text><text x='430' y='72' text-anchor='middle' font-size='10.5' font-weight='800' fill='#8F2424'>A == T (2 pontes)</text><text x='430' y='100' text-anchor='middle' font-size='10.5' font-weight='800' fill='#047857'>C ≡≡ G (3 pontes)</text><text x='430' y='128' text-anchor='middle' font-size='10.5' font-weight='800' fill='#8F2424'>T == A (2 pontes)</text><text x='430' y='162' text-anchor='middle' font-size='10' font-weight='800' fill='#35234A'>DNA: Dupla Fita (A = T, C = G)</text><line x1='522' y1='48' x2='522' y2='186' stroke='#BCEAD5' stroke-width='1.5'/><line x1='564' y1='52' x2='564' y2='142' stroke='#D97706' stroke-width='3'/><text x='552' y='56' font-size='9' font-weight='800' fill='#D97706'>5'</text><text x='552' y='144' font-size='9' font-weight='800' fill='#D97706'>3'</text><rect x='566' y='62' width='26' height='16' rx='4' fill='#FAEECD' stroke='#D97706'/><text x='579' y='74' text-anchor='middle' font-size='9.5' font-weight='800' fill='#35234A'>A</text><rect x='566' y='84' width='26' height='16' rx='4' fill='#FCEBF3' stroke='#AD2163'/><text x='579' y='96' text-anchor='middle' font-size='9.5' font-weight='800' fill='#AD2163'>U</text><rect x='566' y='106' width='26' height='16' rx='4' fill='#E3F7EF' stroke='#059669'/><text x='579' y='118' text-anchor='middle' font-size='9.5' font-weight='800' fill='#35234A'>G</text><rect x='566' y='128' width='26' height='16' rx='4' fill='#E9ECFD' stroke='#3D47A8'/><text x='579' y='140' text-anchor='middle' font-size='9.5' font-weight='800' fill='#35234A'>C</text><text x='606' y='162' text-anchor='middle' font-size='10' font-weight='800' fill='#8A5A0A'>RNA: Fita Simples (com Uracila)</text></svg></div>"
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo ENEM / Vestibular) Ao analisar a composição de bases nitrogenadas de uma amostra de ácido nucleico extraída de um vírus recém-descoberto, um laboratório encontrou os seguintes percentuais: Adenina = 28%, Uracila = 22%, Guanina = 30% e Citosina = 20%. Com base nesses dados, conclui-se que o material genético desse vírus é constituído por:<br>a) DNA de fita dupla, pois a soma das bases totaliza 100%.<br>b) DNA de fita simples, devido à ausência de timina.<br>c) RNA de fita dupla, pois apresenta pareamento exato entre A e U.<br>d) RNA de fita simples, pois possui uracila e não obedece à igualdade A = U e C = G.<br>e) híbrido de DNA e RNA em proporções equivalentes.",
          answer: "d) RNA de fita simples, pois possui uracila e não obedece à igualdade A = U e C = G.",
          steps: "<strong>1. Identificar o tipo de ácido nucleico pela base exclusiva:</strong><br>A presença de <strong>uracila (U)</strong> no lugar de timina comprova que se trata de <strong>RNA</strong>.<br><br><strong>2. Verificar se a fita é simples ou dupla pela Regra de Chargaff:</strong><br>Em moléculas de fita dupla, os percentuais de bases complementares seriam iguais (A = U e C = G). Como A (28%) ≠ U (22%) e G (30%) ≠ C (20%), trata-se de <strong>RNA de fita simples</strong>.<br><br><strong>Gabarito: D</strong>"
        },
        {
          question: "(Estilo Vestibular) Em uma molécula de DNA de dupla fita com 400 nucleotídeos, constatou-se que 20% das bases nitrogenadas são de adenina. Quantos nucleotídeos de citosina existem nessa molécula de DNA?<br>a) 80 | b) 120 | c) 160 | d) 200 | e) 240",
          answer: "b) 120 nucleotídeos de citosina",
          steps: "<strong>1. Aplicar a Regra de Chargaff em porcentagem (Total = 100%):</strong><br>• Se Adenina (A) = 20%, então Timina (T) = 20% (juntas somam 40%).<br>• Restam 100% - 40% = 60% para dividir igualmente entre Citosina (C) e Guanina (G) ⇒ <strong>C = 30%</strong> e <strong>G = 30%</strong>.<br><br><strong>2. Calcular 30% do total de 400 nucleotídeos:</strong><br>30% de 400 = 0,30 · 400 = <strong>120 nucleotídeos de citosina</strong>.<br><br><strong>Gabarito: B</strong>"
        }
      ],
      flashcards: [
        {
          front: "Quais são os três componentes estruturais que formam um nucleotídeo?",
          highlight: "Um grupo fosfato, uma pentose (açúcar de 5 carbonos) e uma base nitrogenada",
          explanation: "No DNA a pentose é a desoxirribose; no RNA a pentose é a ribose."
        },
        {
          front: "Qual é a diferença entre bases nitrogenadas PÚRICAS e PIRIMÍDICAS?",
          highlight: "Púricas (Adenina e Guanina) têm 2 anéis; Pirimídicas (Citosina, Timina e Uracila) têm 1 anel",
          explanation: "Macete: 'Água Pura' = Adenina e Guanina são púricas."
        },
        {
          front: "Por que uma região de DNA rica em pares C-G é mais resistente à desnaturação pelo calor do que uma região rica em A-T?",
          highlight: "Porque C e G se unem por 3 ligações de hidrogênio, enquanto A e T se unem por apenas 2",
          explanation: "Quanto maior o percentual de C-G, maior a temperatura necessária para separar as duas fitas do DNA."
        },
        {
          front: "Além do núcleo celular, em quais organelas de células eucarióticas encontramos moléculas próprias de DNA?",
          highlight: "Nas mitocôndrias e nos cloroplastos",
          explanation: "Esse DNA próprio (circular e sem histonas) é uma das principais evidências da Teoria Endossimbiótica."
        }
      ],
      fillblanks: [
        {
          type: "Estrutura dos Ácidos Nucleicos",
          template: "Enquanto o DNA possui a pentose chamada ___ e a base exclusiva timina, o RNA possui a pentose ___ e a base exclusiva ___.",
          answers: ["desoxirribose", "ribose", "uracila"],
          distractors: ["glicose", "adenina", "guanina"],
          explanation: "O DNA diferencia-se quimicamente do RNA pela pentose (desoxirribose vs. ribose) e pela substituição da timina pela uracila."
        },
        {
          type: "Regra de Chargaff",
          template: "Em uma molécula de DNA dupla fita com 15% de guanina, haverá também 15% de ___ e 35% de ___.",
          answers: ["citosina", "adenina"],
          distractors: ["uracila", "ribose", "20%"],
          explanation: "C = G = 15% (total 30%); os 70% restantes dividem-se igualmente entre A (35%) e T (35%)."
        }
      ],
      vestibular: [
        {
          statement: "Em uma amostra de DNA dupla-fita, constatou-se que 20% das bases nitrogenadas são adenina. Segundo as regras de pareamento complementar, a porcentagem de guanina nessa amostra é:",
          options: [
            "10%.",
            "20%.",
            "30%.",
            "40%.",
            "60%."
          ],
          correctIndex: 2,
          explanation: "Pela regra de <span class='term-hl'>Chargaff</span>, <span class='term-hl'>A = T = 20%</span> (40% juntos). Restam 60% para <span class='term-hl'>C + G</span>, logo <span class='term-hl'>G = 30%</span>."
        },
        {
          statement: "Entre os componentes estruturais que diferenciam diretamente o DNA do RNA em células eucarióticas, destacam-se:",
          options: [
            "a pentose (desoxirribose no DNA; ribose no RNA) e a base pirimídica (timina no DNA; uracila no RNA).",
            "a presença de grupos fosfato apenas no RNA.",
            "a ausência de ligações de hidrogênio no DNA.",
            "a ocorrência de citosina apenas no RNA.",
            "a localização exclusiva no citoplasma para o DNA."
          ],
          correctIndex: 0,
          explanation: "O <span class='term-hl'>DNA</span> possui <span class='term-hl'>desoxirribose</span> e <span class='term-hl'>timina</span>; o <span class='term-hl'>RNA</span> apresenta <span class='term-hl'>ribose</span> e <span class='term-hl'>uracila</span>."
        },
        {
          statement: "A dupla hélice de DNA apresenta fitas antiparalelas e complementares mantidas, entre as bases pareadas, por:",
          options: [
            "ligações peptídicas.",
            "pontes dissulfeto.",
            "ligações de hidrogênio.",
            "ligações glicosídicas entre bases.",
            "atração eletrostática entre fosfatos."
          ],
          correctIndex: 2,
          explanation: "As bases complementares em fitas opostas interagem por <span class='term-hl'>ligações de hidrogênio</span> (duas entre A e T; três entre C e G)."
        }
      ]
    },
    {
      id: "bio-dogma-central-sintese",
      title: "Ácidos Nucleicos - parte 2 (síntese proteica)",
      mindmap: {
        rootTitle: "Fluxo da Informação Genética",
        rootSub: "Replicação semiconservativa do DNA, transcrição e splicing do RNA, código genético e tradução nos ribossomos",
        nodes: [
          {
            title: "1. Replicação (Duplicação) do DNA",
            tone: "tone-lilac",
            items: [
              "<strong>Quando Ocorre:</strong> Na <span class=\"term-hl\">fase S da interfase</span>, antes da divisão celular, garantindo que cada célula-filha receba uma cópia idêntica do genoma.",
              "<strong>Natureza Semiconservativa:</strong> Cada nova molécula de DNA formada conserva <span class=\"term-hl\">uma fita antiga (molde)</span> e sintetiza <span class=\"term-hl\">uma fita nova</span> complementar.",
              "<strong>Principais Enzimas Envolvidas:</strong><br>• <span class=\"term-hl\">DNA Helicase:</span> rompe as ligações de hidrogênio e abre a dupla hélice (forquilha de replicação).<br>• <span class=\"term-hl\">DNA Polimerase:</span> adiciona novos nucleotídeos complementares sempre no sentido <span class=\"term-hl\">5' → 3'</span> e realiza revisão de erros.<br>• <span class=\"term-hl\">DNA Ligase:</span> une os fragmentos descontínuos (<span class=\"term-hl\">fragmentos de Okazaki</span>) da fita retardada."
            ]
          },
          {
            title: "2. Transcrição e Processamento do RNA (Splicing)",
            tone: "tone-amber",
            items: [
              "<strong>Transcrição (DNA → RNA):</strong> Síntese de uma molécula de RNA a partir de uma das fitas do DNA (fita molde), catalisada pela enzima <span class=\"term-hl\">RNA polimerase</span> (também no sentido <span class=\"term-hl\">5' → 3'</span>, pareando <span class=\"term-hl\">A do DNA com U no RNA</span>).",
              "<strong>Splicing (Exclusivo de Eucariontes):</strong> O pré-RNAm recém-transcrito possui trechos não codificantes (<span class=\"term-hl\">íntrons</span>) intercalados com trechos codificantes (<span class=\"term-hl\">éxons</span>). No splicing, os íntrons são removidos e os éxons são unidos para formar o RNAm maduro.",
              "<strong>Splicing Alternativo (Pegadinha ENEM!):</strong> Um <span class=\"term-hl\">mesmo gene</span> pode gerar <span class=\"term-hl\">diferentes proteínas</span> conforme a combinação de éxons mantida durante o splicing, explicando como humanos produzem muito mais proteínas do que o número total de genes."
            ]
          },
          {
            title: "3. Tradução (Síntese Proteica) e Código Genético",
            tone: "tone-emerald",
            fullWidth: true,
            items: [
              "<strong>Tradução (RNAm → Proteína):</strong> Leitura da sequência de nucleotídeos do <span class=\"term-hl\">RNAm</span> pelos <span class=\"term-hl\">ribossomos</span> (RNAr + proteínas) no citoplasma, com auxílio do <span class=\"term-hl\">RNAt (transportador)</span>, que traz cada aminoácido correspondente.",
              "<strong>Códon vs. Anticódon:</strong> Cada trinca de bases no RNAm chama-se <span class=\"term-hl\">códon</span> (ex.: <span class=\"term-hl\">AUG</span> é o códon de iniciação que codifica Metionina; <span class=\"term-hl\">UAA, UAG e UGA</span> são códons de parada/stop). No RNAt fica a trinca complementar chamada <span class=\"term-hl\">anticódon</span>.",
              "<strong>Propriedades do Código Genético (4³ = 64 códons para 20 aminoácidos):</strong><br>• <span class=\"term-hl\">Degenerado (ou Redundante):</span> vários códons diferentes podem codificar o <span class=\"term-hl\">mesmo aminoácido</span> (protege contra mutações silenciosas), mas um códon nunca codifica dois aminoácidos diferentes.<br>• <span class=\"term-hl\">Universal:</span> praticamente todos os seres vivos (bactérias, plantas e humanos) usam os mesmos códons para os mesmos aminoácidos (base da <span class=\"term-hl\">transgenia</span>)."
            ]
          },
          {
            title: "4. Esquema Visual: Dogma Central da Biologia Molecular",
            tone: "tone-indigo",
            fullWidth: true,
            items: [
              "<div style='text-align:center; padding:6px 0;'><svg viewBox='0 0 680 215' style='width:100%; max-width:660px; height:auto; font-family:Nunito, sans-serif;'><rect x='4' y='4' width='672' height='207' rx='12' fill='#F8F6FC' stroke='#DCD2EB' stroke-width='1.5'/><rect x='16' y='14' width='648' height='24' rx='7' fill='#ECE3F5'/><text x='340' y='30' text-anchor='middle' font-size='11.5' font-weight='800' fill='#5E4387'>Fluxo da Informação Genética e Exemplo de Leitura (DNA → RNAm → Proteína)</text><rect x='24' y='52' width='126' height='58' rx='10' fill='#FFFFFF' stroke='#7B5EA7' stroke-width='2'/><text x='87' y='74' text-anchor='middle' font-size='13' font-weight='800' fill='#5E4387'>DNA</text><text x='87' y='92' text-anchor='middle' font-size='9.5' font-weight='700' fill='#35234A'>Fita molde 3'→5'</text><path d='M 44 52 C 44 38, 130 38, 130 50' fill='none' stroke='#B84A4A' stroke-width='1.8'/><polygon points='130,52 126,45 134,45' fill='#B84A4A'/><text x='87' y='46' text-anchor='middle' font-size='8.5' font-weight='800' fill='#B84A4A'>Replicação (DNA Pol.)</text><line x1='154' y1='81' x2='244' y2='81' stroke='#059669' stroke-width='2.2'/><polygon points='248,81 240,76 240,86' fill='#059669'/><text x='200' y='72' text-anchor='middle' font-size='9.5' font-weight='800' fill='#047857'>Transcrição</text><text x='200' y='95' text-anchor='middle' font-size='8.5' font-weight='700' fill='#4B3963'>(RNA Polimerase)</text><rect x='252' y='52' width='146' height='58' rx='10' fill='#E3F7EF' stroke='#059669' stroke-width='2'/><text x='325' y='74' text-anchor='middle' font-size='13' font-weight='800' fill='#047857'>RNAm (Códons)</text><text x='325' y='92' text-anchor='middle' font-size='9.5' font-weight='700' fill='#35234A'>Splicing: tira íntrons</text><line x1='402' y1='81' x2='494' y2='81' stroke='#D97706' stroke-width='2.2'/><polygon points='498,81 490,76 490,86' fill='#D97706'/><text x='448' y='72' text-anchor='middle' font-size='9.5' font-weight='800' fill='#8A5A0A'>Tradução</text><text x='448' y='95' text-anchor='middle' font-size='8.5' font-weight='700' fill='#4B3963'>(Ribossomo + RNAt)</text><rect x='502' y='52' width='154' height='58' rx='10' fill='#FAEECD' stroke='#D97706' stroke-width='2'/><text x='579' y='74' text-anchor='middle' font-size='13' font-weight='800' fill='#8A5A0A'>PROTEÍNA</text><text x='579' y='92' text-anchor='middle' font-size='9.5' font-weight='700' fill='#35234A'>Cadeia de aminoácidos</text><rect x='24' y='124' width='632' height='74' rx='9' fill='#FFFFFF' stroke='#DCD2EB' stroke-width='1.3'/><text x='340' y='143' text-anchor='middle' font-size='10.5' font-weight='800' fill='#35234A'>Exemplo Prático de Conversão de Trincas:</text><text x='130' y='166' text-anchor='middle' font-size='11' font-weight='800' fill='#5E4387'>DNA molde: 3' TAC - GGA - ATT 5'</text><text x='252' y='166' text-anchor='middle' font-size='12' font-weight='800' fill='#047857'>→</text><text x='375' y='166' text-anchor='middle' font-size='11' font-weight='800' fill='#047857'>RNAm: 5' AUG - CCU - UAA 3'</text><text x='496' y='166' text-anchor='middle' font-size='12' font-weight='800' fill='#8F2424'>→</text><text x='580' y='166' text-anchor='middle' font-size='11' font-weight='800' fill='#8F2424'>Met — Pro — STOP</text><text x='340' y='187' text-anchor='middle' font-size='9' font-weight='700' fill='#705B8A'>Atenção: o códon de parada (UAA) encerra a tradução e NÃO adiciona aminoácido!</text></svg></div>"
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo ENEM) Em um experimento clássico de Meselson e Stahl, bactérias cultivadas inicialmente em meio contendo nitrogênio pesado (¹⁵N) tiveram todo o seu DNA marcado. Em seguida, foram transferidas para um meio contendo apenas nitrogênio leve (¹⁴N), onde se dividiram por duas gerações sucessivas. Ao final da segunda geração, a proporção de moléculas de DNA totalmente leves (¹⁴N/¹⁴N) e híbridas (¹⁵N/¹⁴N) encontrada foi, respectivamente:<br>a) 100% leves e 0% híbridas.<br>b) 75% leves e 25% híbridas.<br>c) 50% leves e 50% híbridas.<br>d) 25% leves e 75% híbridas.<br>e) 0% leves e 100% híbridas.",
          answer: "c) 50% leves e 50% híbridas.",
          steps: "<strong>1. Aplicar a replicação semiconservativa na 1ª geração (de 1 para 2 moléculas):</strong><br>As duas fitas pesadas originais (¹⁵N) se separam e cada uma ganha uma fita nova leve (¹⁴N) ⇒ <strong>2 moléculas híbridas (100% híbridas)</strong>.<br><br><strong>2. Aplicar a replicação na 2ª geração (de 2 para 4 moléculas):</strong><br>• As 2 fitas pesadas originais formam <strong>2 moléculas híbridas</strong>.<br>• As 2 fitas leves da 1ª geração formam <strong>2 moléculas totalmente leves</strong>.<br>• Proporção final: 2 de 4 = <strong>50% leves e 50% híbridas</strong>.<br><br><strong>Gabarito: C</strong>"
        },
        {
          question: "(Estilo ENEM) Durante o estudo do genoma humano, surpreendeu aos cientistas o fato de nossa espécie possuir cerca de 20 mil genes codificadores de proteínas, mas produzir mais de 100 mil proteínas diferentes. O mecanismo molecular que explica essa ampliação da diversidade proteica a partir de um mesmo gene é:<br>a) a replicação semiconservativa acelerada pela DNA helicase.<br>b) a substituição da uracila por timina durante a tradução.<br>c) o splicing alternativo, que combina diferentes éxons de um mesmo pré-RNAm.<br>d) a atuação de múltiplos códons de parada no início da cadeia.<br>e) a degeneração do código genético nos ribossomos.",
          answer: "c) o splicing alternativo, que combina diferentes éxons de um mesmo pré-RNAm.",
          steps: "<strong>1. Recordar o processamento do RNA em eucariontes:</strong><br>Após a transcrição, o pré-RNAm passa pelo <strong>splicing</strong>, processo em que os íntrons são removidos e os éxons são unidos.<br><br><strong>2. Conectar ao conceito de splicing alternativo:</strong><br>Ao unir diferentes conjuntos de éxons de um mesmo transcrito primário, uma célula pode gerar vários tipos de RNAm maduros e, consequentemente, <strong>diferentes proteínas a partir de um único gene</strong>.<br><br><strong>Gabarito: C</strong>"
        },
        {
          question: "(Estilo Vestibular) Considere a sequência de bases de uma fita molde de DNA: <strong>3' TAC - GGG - CTA - ACT 5'</strong>. Sabendo que o códon UGA é um códon de parada (stop), quantos aminoácidos terá o peptídeo formado após a transcrição e tradução completas desse trecho?<br>a) 2 aminoácidos | b) 3 aminoácidos | c) 4 aminoácidos | d) 6 aminoácidos | e) 12 aminoácidos",
          answer: "b) 3 aminoácidos",
          steps: "<strong>1. Transcrever o DNA molde (3'→5') para RNAm (5'→3'):</strong><br>• TAC → <strong>AUG</strong> (Metionina — início)<br>• GGG → <strong>CCC</strong> (Prolina)<br>• CTA → <strong>GAU</strong> (Ácido aspártico)<br>• ACT → <strong>UGA</strong> (Códon de parada / STOP)<br><br><strong>2. Contar os aminoácidos traduzidos:</strong><br>O códon de parada (UGA) apenas sinaliza o término da tradução e não incorpora nenhum aminoácido. Portanto, o peptídeo terá <strong>3 aminoácidos</strong>.<br><br><strong>Gabarito: B</strong>"
        }
      ],
      flashcards: [
        {
          front: "Por que se diz que a replicação (duplicação) do DNA é SEMICONSERVATIVA?",
          highlight: "Porque cada nova molécula de DNA conserva uma fita original (molde) e sintetiza uma fita nova complementar",
          explanation: "Esse mecanismo garante alta fidelidade na transmissão das informações genéticas entre gerações celulares."
        },
        {
          front: "Qual é a diferença entre ÍNTRONS e ÉXONS durante o splicing do RNAm em eucariontes?",
          highlight: "Íntrons são trechos não codificantes removidos; Éxons são trechos codificantes unidos para formar o RNAm maduro",
          explanation: "Graças ao splicing alternativo, um único gene pode originar diferentes proteínas."
        },
        {
          front: "O que significa dizer que o código genético é DEGENERADO (ou redundante) e UNIVERSAL?",
          highlight: "Degenerado = mais de um códon pode especificar o mesmo aminoácido; Universal = é compartilhado por praticamente todos os seres vivos",
          explanation: "A universalidade do código genético é o princípio biológico que permite a produção de insulina humana em bactérias transgênicas."
        },
        {
          front: "Qual é a função do códon AUG e dos códons UAA, UAG e UGA na tradução?",
          highlight: "AUG = códon de iniciação (codifica Metionina); UAA, UAG e UGA = códons de parada (stop, sem aminoácido)",
          explanation: "Ao encontrar um códon de parada no ribossomo, um fator de liberação encerra a síntese da cadeia polipeptídica."
        }
      ],
      fillblanks: [
        {
          type: "Dogma Central (Etapas e Enzimas)",
          template: "Na ___ do DNA atua a enzima DNA polimerase; já na ___, a enzima RNA polimerase sintetiza uma fita de RNA a partir do DNA molde.",
          answers: ["replicação", "transcrição"],
          distractors: ["tradução", "splicing", "mutação"],
          explanation: "Replicação = DNA → DNA (DNA polimerase); Transcrição = DNA → RNA (RNA polimerase)."
        },
        {
          type: "Processamento do RNA (Eucariontes)",
          template: "Durante o splicing em células eucarióticas, os trechos não codificantes chamados ___ são removidos, enquanto os ___ são unidos para formar o RNAm maduro.",
          answers: ["íntrons", "éxons"],
          distractors: ["códons", "anticódons", "ribossomos"],
          explanation: "Íntrons ficam no núcleo e são degradados; éxons são expressos e seguem para tradução no citoplasma."
        },
        {
          type: "Tradução e Código Genético",
          template: "Durante a tradução nos ribossomos, cada trinca de bases do RNAm, chamada ___, pareia com a trinca complementar do RNAt, chamada ___.",
          answers: ["códon", "anticódon"],
          distractors: ["éxon", "íntron", "nucleotídeo"],
          explanation: "O RNAt funciona como adaptador molecular, reconhecendo o códon do RNAm por meio do seu anticódon e entregando o aminoácido correspondente."
        }
      ],
      vestibular: [
        {
          statement: "A replicação do DNA é dita semiconservativa porque, ao final do processo, cada nova molécula dupla-fita formada contém:",
          options: [
            "duas fitas inteiramente recém-sintetizadas.",
            "uma fita molde antiga e uma fita recém-sintetizada.",
            "apenas ribonucleotídeos pareados com desoxirribonucleotídeos.",
            "fragmentos de proteína intercalados na cadeia.",
            "duas fitas antigas sem pareamento complementar."
          ],
          correctIndex: 1,
          explanation: "Na <span class='term-hl'>replicação semiconservativa</span>, cada fita parental serve de molde para uma nova fita complementar."
        },
        {
          statement: "Durante a transcrição em eucariotos, uma sequência molde de DNA 3'-TAC-GCA-ATT-5' origina qual fita de RNA mensageiro?",
          options: [
            "5'-ATG-CGT-TAA-3'",
            "5'-AUG-CGU-UAA-3'",
            "3'-AUG-CGU-UAA-5'",
            "5'-UAC-GCA-AUU-3'",
            "5'-UAG-CGA-ATT-3'"
          ],
          correctIndex: 1,
          explanation: "Na <span class='term-hl'>transcrição</span>, o pareamento é antiparalelo e substitui T por <span class='term-hl'>U</span> no RNAm: 5'-AUG-CGU-UAA-3'."
        },
        {
          statement: "Na síntese proteica, a correspondência entre trincas de bases do RNA mensageiro (códons) e aminoácidos ocorre no ribossomo com participação direta de:",
          options: [
            "RNA transportador (RNAt), que porta o anticódon complementar.",
            "DNA polimerase, que hidrolisa ligações peptídicas.",
            "lipase, que ativa os códons de parada.",
            "histonas, que traduzem íntrons em éxons.",
            "celulose, que ancora o códon de iniciação."
          ],
          correctIndex: 0,
          explanation: "Na <span class='term-hl'>tradução</span>, o <span class='term-hl'>RNAt</span> reconhece o <span class='term-hl'>códon</span> do RNAm por meio do <span class='term-hl'>anticódon</span> e entrega o aminoácido correspondente."
        },
        {
          id: "bio-transcricao-rna-regulacao",
          title: "Transcrição, Splicing, Operons, Tipos de RNA e Retrovírus",
          mindmap: {
            rootTitle: "Ácidos Nucleicos II: Transcrição e RNA",
            rootSub: "Conceito de gene, DNA não codificante, splicing alternativo, operons, RNAs e transcrição reversa",
            nodes: [
              {
                title: "1. Gene, Promotor e DNA Não Codificante",
                tone: "tone-lilac",
                items: [
                  "<strong>Evolução do conceito:</strong> De Mendel e Morgan (cromossomos) a Griffith (DNA transformante) e Beadle e Tatum ('1 gene, 1 enzima' → '1 gene, 1 peptídio'), hoje revisto por regulação e edição.",
                  "<strong>Unidade de transcrição:</strong> Segmento de DNA delimitado por <span class='term-hl'>região promotora</span> (onde a RNA polimerase se liga) e sequência de término; apenas uma fita serve de molde.",
                  "<strong>DNA não codificante (~98,5% no humano):</strong> Inclui <span class='term-hl'>íntrons</span> e regiões intergênicas/hipervariáveis (pseudogenes e vestígios virais), usadas em testes de identificação genética."
                ]
              },
              {
                title: "2. Splicing, Splicing Alternativo e Silenciamento",
                tone: "tone-emerald",
                items: [
                  "<strong>Splicing:</strong> O <span class='term-hl'>espliciossomo</span> (proteínas + snRNA) remove íntrons do pré-RNAm e emenda éxons antes da tradução (ex.: gene da distrofina).",
                  "<strong>Splicing alternativo:</strong> Combinações distintas de éxons de um mesmo pré-RNAm geram múltiplas proteínas, explicando a alta complexidade com cerca de 25 mil genes.",
                  "<strong>MicroRNA:</strong> Pareia com trechos de RNAm formando fita dupla e promove <span class='term-hl'>silenciamento gênico</span>."
                ]
              },
              {
                title: "3. Procariontes (Operon) vs. Eucariontes",
                tone: "tone-indigo",
                fullWidth: true,
                table: [
                  ["Critério", "Procariontes", "Eucariontes"],
                  ["<strong>Organização</strong>", "Genes justapostos em <span class='term-hl'>operon</span> (ex.: operon lac), sem íntrons e com colinearidade.", "Genes interrompidos por <span class='term-hl'>íntrons</span>, separados por regiões não codificantes."],
                  ["<strong>RNAm</strong>", "<span class='term-hl'>Policistrônico</span> (vários peptídios a partir de um transcrito).", "<span class='term-hl'>Monocistrônico</span> (em geral um peptídio após splicing)."],
                  ["<strong>Regulação (lac)</strong>", "Gene regulador, promotor, operador e indutor (lactose inativa o repressor).", "Controle em múltiplas etapas, cromatina, splicing e hormônios."]
                ]
              },
              {
                title: "4. RNAs, Vírus e Transcrição Reversa",
                tone: "tone-amber",
                fullWidth: true,
                items: [
                  "<strong>Tipos de RNA:</strong> <span class='term-hl'>RNAr</span> (~80%, ribossomos e atividade de ribozima), <span class='term-hl'>RNAm</span> (códons, polirribossomos) e <span class='term-hl'>RNAt</span> ('folha de trevo', anticódon e extremidade CCA ligada por aminoacil-RNAt sintetase).",
                  "<strong>Exceções virais a Chargaff:</strong> Em fita simples, A ≠ T/U e G ≠ C não são obrigatórios; em RNA fita dupla, A = U e G = C.",
                  "<strong>Transcrição reversa:</strong> Retrovírus (como o HIV) usam <span class='term-hl'>transcriptase reversa</span> para gerar DNA a partir de RNA; antirretrovirais (como AZT) inibem essa enzima."
                ]
              }
            ]
          },
          practice: [
            {
              question: "(Estilo ENEM) Em células eucarióticas, o gene da distrofina possui cerca de 2 milhões de nucleotídeos, mas o RNAm maduro tem cerca de 14 mil. Além disso, o genoma humano reúne aproximadamente 25 mil genes e mais de 100 mil proteínas. O processo que explica a retirada de trechos não codificantes e a ampliação do repertório proteico é:",
              answer: "o splicing e o splicing alternativo.",
              steps: "O pré-RNAm transcreve íntrons e éxons; o espliciossomo remove íntrons (splicing) e diferentes combinações de éxons (splicing alternativo) produzem proteínas variadas."
            }
          ],
          flashcards: [
            {
              front: "Qual é a diferença entre RNAm policistrônico e monocistrônico?",
              highlight: "Policistrônico = vários genes/peptídios (procariontes); Monocistrônico = em geral um peptídio (eucariontes)",
              explanation: "Em bactérias, operons como o da lactose são transcritos em um único RNAm com múltiplos sítios de tradução."
            },
            {
              front: "Como atuam os inibidores da transcriptase reversa no tratamento do HIV?",
              highlight: "Bloqueiam a síntese de DNA a partir do RNA viral",
              explanation: "Não eliminam o vírus já integrado, mas reduzem a replicação e retardam a imunodepressão."
            }
          ],
          fillblanks: [
            {
              type: "Regulação Gênica",
              template: "No <span class='term-hl'>operon da lactose</span>, a ligação da lactose ao repressor o inativa, liberando a ___ para transcrever os genes estruturais.",
              answers: ["RNA polimerase"],
              distractors: ["transcriptase reversa", "DNA ligase", "espliciossomo"],
              explanation: "Sem repressor bloqueando o operador, a RNA polimerase avança pelo operon."
            }
          ],
          vestibular: [
            {
              statement: "Em uma análise laboratorial do genoma de um vírus, verificou-se que os percentuais de bases nitrogenadas não obedeciam às igualdades A = T e C = G, enquanto outro vírus de RNA apresentava fita dupla com pareamento complementar. Considerando as exceções virais ao fluxo gênico e às regras de pareamento, é correto afirmar que:",
              options: [
                "todo vírus de fita simples segue obrigatoriamente a paridade de Chargaff.",
                "a ausência de paridade em fita simples é compatível com genoma viral monocatenário, e retrovírus como o HIV utilizam transcriptase reversa para sintetizar DNA a partir de RNA.",
                "a enzima transcriptase reversa atua exclusivamente na remoção de íntrons em bactérias.",
                "o RNAm policistrônico é a regra em células somáticas humanas.",
                "o microRNA aumenta a tradução ao impedir o pareamento com o RNAm."
              ],
              correctIndex: 1,
              explanation: "Vírus monocatenários podem não seguir <span class='term-hl'>Chargaff</span>, e retrovírus dependem da <span class='term-hl'>transcriptase reversa</span> para converter RNA em DNA."
            },
            {
              statement: "No modelo do operon da lactose em Escherichia coli, na ausência de lactose no meio, a expressão das enzimas associadas ao metabolismo desse açúcar permanece bloqueada porque:",
              options: [
                "o splicing alternativo remove todos os éxons estruturais.",
                "a proteína repressora liga-se ao operador, impedindo o avanço da RNA polimerase.",
                "a ribozima do RNAr degrada o promotor bacteriano.",
                "o RNAm policistrônico perde a extremidade CCA.",
                "a transcrição reversa converte o operon em RNA de fita simples."
              ],
              correctIndex: 1,
              explanation: "Sem o indutor (lactose), o repressor ativo bloqueia o <span class='term-hl'>operador</span>; com lactose, ele é inativado e a transcrição ocorre."
            },
            {
              statement: "Durante a síntese proteica, o RNA transportador atua como adaptador molecular ao parear seu anticódon ao códon do RNAm e carregar o aminoácido correspondente na extremidade CCA. O erro na ação da aminoacil-RNAt sintetase comprometeria diretamente:",
              options: [
                "a abertura da dupla hélice pela helicase na fase S.",
                "a correspondência correta entre códon e aminoácido, alterando a estrutura primária da proteína.",
                "a formação da membrana nuclear após a mitose.",
                "a conversão de glicose em amido no cloroplasto.",
                "a regra de Chargaff no DNA mitocondrial."
              ],
              correctIndex: 1,
              explanation: "A <span class='term-hl'>aminoacil-RNAt sintetase</span> garante que o <span class='term-hl'>RNAt</span> carregue o aminoácido certo para a cadeia polipeptídica."
            },
            {
              id: "bio-eng-genetica-diagnostico",
              title: "Engenharia Genética - parte 1",
              mindmap: {
                rootTitle: "Biotecnologia, Diagnóstico e Células-Tronco",
                rootSub: "Foco ENEM: teste de paternidade, eletroforese em gel e células-tronco",
                nodes: [
                  {
                    title: "1. Teste de Paternidade e Eletroforese (Alta Relevância ENEM)",
                    tone: "tone-lilac",
                    fullWidth: true,
                    items: [
                      "<strong>Base genética:</strong> Regiões de <span class='term-hl'>DNA hipervariável</span> (impressão digital de DNA / DNA fingerprint) são herdadas 50% do pai e 50% da mãe; testes de DNA não distinguem clones (como gêmeos univitelinos).",
                      "<strong>Etapas do teste:</strong> 1) corte por <span class='term-hl'>enzimas de restrição</span>; 2) separação por <span class='term-hl'>eletroforese em gel</span>; 3) hibridização com sondas; 4) comparação de bandas.",
                      "<strong>Leitura do gel:</strong> Toda banda da criança que não aparece na mãe precisa ter origem no pai biológico."
                    ]
                  },
                  {
                    title: "2. Células-Tronco (Alta Relevância ENEM)",
                    tone: "tone-emerald",
                    items: [
                      "<strong>Definição:</strong> Células indiferenciadas capazes de se autorrenovar e diferenciar-se em outros tipos celulares, com alto potencial terapêutico e regenerativo."
                    ]
                  },
                  {
                    title: "3. Biotecnologia Geral e Clonagem",
                    tone: "tone-indigo",
                    items: [
                      "<strong>Biotecnologia:</strong> Uso de organismos para obter produtos (fermentações, biofármacos e <span class='term-hl'>DNA recombinante</span>).",
                      "<strong>Clonagem:</strong> Produção de cópias geneticamente idênticas, exigindo atenção a limites éticos e biológicos."
                    ]
                  }
                ]
              },
              practice: [
                {
                  question: "(Estilo ENEM) Em um exame de paternidade por eletroforese em gel, comparam-se as bandas da criança, da mãe e de dois supostos pais. Qual regra orienta a confirmação do pai biológico?",
                  answer: "As bandas da criança ausentes no perfil materno devem corresponder às bandas do pai biológico.",
                  steps: "Como o filho herda metade do genoma de cada genitor, as marcas não maternas identificam o genitor paterno no gel."
                }
              ],
              flashcards: [
                {
                  front: "Por que um teste de DNA não diferencia gêmeos univitelinos?",
                  highlight: "Genoma 100% idêntico",
                  explanation: "Clones compartilham a mesma sequência de bases, inclusive nas regiões hipervariáveis."
                },
                {
                  front: "O que separa os fragmentos de DNA após o corte por enzimas de restrição no teste de paternidade?",
                  highlight: "Eletroforese em gel",
                  explanation: "A técnica organiza os fragmentos em bandas comparáveis entre mãe, criança e supostos pais."
                }
              ],
              fillblanks: [
                {
                  type: "Diagnóstico Molecular",
                  template: "No exame de paternidade, as bandas da criança que não ocorrem na mãe devem estar presentes no ___, analisadas após o corte por ___ e a separação por eletroforese.",
                  answers: ["pai biológico", "enzimas de restrição"],
                  distractors: ["ribossomo", "plasmídeo", "spliciossomo"],
                  explanation: "A comparação de bandas após digestão e eletroforese permite atribuir a contribuição paterna."
                }
              ],
              vestibular: [
                {
                  statement: "Em uma investigação forense e de paternidade, o perfil de bandas obtido por eletroforese em gel mostra que a criança apresenta seis faixas de DNA: três coincidem com o perfil materno e três não aparecem na mãe. Para confirmar a paternidade entre dois candidatos, é necessário que o suposto pai apresente:",
                  options: [
                    "apenas as três faixas já presentes na mãe.",
                    "todas as três faixas da criança que não ocorrem na mãe.",
                    "nenhuma faixa em comum com a criança, por mutação somática.",
                    "exatamente o dobro de faixas do perfil materno.",
                    "apenas DNA mitocondrial idêntico ao do zigoto."
                  ],
                  correctIndex: 1,
                  explanation: "A herança biparental exige que as faixas da criança não atribuídas à mãe correspondam ao <span class='term-hl'>pai biológico</span>."
                },
                {
                  statement: "Sobre o uso de células-tronco e testes de DNA na biomedicina, o destaque de relevância em provas de vestibular reside no fato de que:",
                  options: [
                    "células-tronco já são totalmente diferenciadas e incapazes de divisão.",
                    "a eletroforese em gel diferencia gêmeos univitelinos com base no DNA hipervariável.",
                    "as células-tronco combinam autorrenovação e potencial de diferenciação, enquanto o DNA hipervariável distingue indivíduos não clonais.",
                    "o teste de paternidade dispensa enzimas de restrição e comparação de bandas.",
                    "clones apresentam perfis eletroforéticos distintos em todas as células somáticas."
                  ],
                  correctIndex: 2,
                  explanation: "<span class='term-hl'>Células-tronco</span> têm potencial de diferenciação, e o <span class='term-hl'>DNA hipervariável</span> identifica indivíduos, exceto clones."
                },
                {
                  statement: "Em um laboratório de genética forense, o DNA de uma criança, da mãe e de três supostos pais (P1, P2 e P3) foi digerido por enzimas de restrição e submetido à eletroforese em gel. Observou-se que a criança possui cinco bandas: duas coincidem com as da mãe, e três não estão presentes no perfil materno. Entre os candidatos, P1 compartilha apenas uma dessas três bandas, P2 compartilha todas as três e P3 não compartilha nenhuma. Com base na herança do DNA hipervariável, é correto concluir que:",
                  options: [
                    "P1 é o pai biológico, pois possui menos bandas em comum com a criança.",
                    "P2 é o pai biológico, pois todas as bandas paternas da criança estão presentes em seu perfil.",
                    "P3 é o pai biológico, pois a ausência de bandas comuns indica mutação compensatória.",
                    "nenhum dos três pode ser o pai, pois o exame de paternidade exige apenas DNA mitocondrial.",
                    "a comparação de bandas é inválida porque enzimas de restrição alteram a sequência do zigoto."
                  ],
                  correctIndex: 1,
                  explanation: "As bandas da criança que não vêm da mãe precisam estar no <span class=\"term-hl\">pai biológico</span> após a <span class=\"term-hl\">eletroforese em gel</span>."
                },
                {
                  statement: "Pesquisadores avaliam o uso de células-tronco embrionárias e adultas em protocolos de regeneração tecidual. Sobre as características que justificam a relevância dessas células na medicina, afirma-se corretamente que:",
                  options: [
                    "elas já perderam a capacidade de divisão mitótica após a fecundação.",
                    "elas mantêm indiferenciação relativa, podendo autorrenovar-se e diferenciar-se em células especializadas.",
                    "elas possuem genoma diferente do restante do organismo por sofrerem transcrição reversa contínua.",
                    "elas substituem a necessidade de compatibilidade imunológica em qualquer transplante.",
                    "elas atuam apenas em organismos procariontes com plasmídeos."
                  ],
                  correctIndex: 1,
                  explanation: "<span class=\"term-hl\">Células-tronco</span> reúnem autorrenovação e potencial de diferenciação, o que explica seu destaque em provas."
                }
              ]
            },
            {
              id: "bio-eng-genetica-aplicacoes",
              title: "Engenharia Genética 2: Terapia Gênica, Transgênicos e Edição",
              mindmap: {
                rootTitle: "DNA Recombinante, Terapia Gênica e Transgênicos",
                rootSub: "Foco ENEM: terapia gênica, transgênicos e aplicações/riscos moleculares",
                nodes: [
                  {
                    title: "1. Terapia Gênica (Alta Relevância ENEM)",
                    tone: "tone-lilac",
                    fullWidth: true,
                    items: [
                      "<strong>Conceito:</strong> Correção de defeitos genéticos pela inserção de genes funcionais, frequentemente mediada por vetores virais."
                    ]
                  },
                  {
                    title: "2. Transgênicos e OGM (Alta Relevância ENEM)",
                    tone: "tone-emerald",
                    fullWidth: true,
                    items: [
                      "<strong>OGM vs. Transgênico:</strong> Todo <span class='term-hl'>transgênico</span> é um OGM, mas carrega gene de outra espécie; na técnica do <span class='term-hl'>DNA recombinante</span>, enzimas de restrição cortam, DNA ligase une e vetores (como plasmídeos) transferem por transfecção.",
                      "<strong>Usos e riscos:</strong> Produção de biofármacos (como insulina) e culturas resistentes; riscos incluem alergias, perda de biodiversidade e fluxo gênico para plantas silvestres."
                    ]
                  },
                  {
                    title: "3. CRISPR-Cas9, Vacinas de RNA e Bioética",
                    tone: "tone-amber",
                    items: [
                      "<strong>CRISPR-Cas9 e vacinas de RNA:</strong> Edição direcionada do genoma e imunização baseada em instruções genéticas (e doping gênico como desvio ético).",
                      "<strong>Bioética e PGH:</strong> Mapeamento genômico exige cautela contra discriminação genética e eugenia."
                    ]
                  }
                ]
              },
              practice: [
                {
                  question: "(Estilo ENEM) Qual diferença conceitual separa um organismo geneticamente modificado (OGM) qualquer de um transgênico?",
                  answer: "O transgênico incorpora material genético proveniente de outra espécie.",
                  steps: "Enquanto OGM abrange qualquer alteração por engenharia genética, o transgênico envolve transferência interespecífica."
                }
              ],
              flashcards: [
                {
                  front: "Qual é o objetivo central da terapia gênica?",
                  highlight: "Corrigir defeitos genéticos por inserção de genes",
                  explanation: "Costuma empregar vetores para entregar a cópia funcional do gene às células-alvo."
                },
                {
                  front: "Cite dois riscos ambientais associados a lavouras transgênicas.",
                  highlight: "Redução da biodiversidade e transferência de transgenes a plantas selvagens",
                  explanation: "Além de possíveis reações alérgicas e necessidade de rotulagem/monitoramento."
                }
              ],
              fillblanks: [
                {
                  type: "Engenharia Genética",
                  template: "Na técnica do <span class='term-hl'>DNA recombinante</span>, as ___ cortam o DNA e a ___ liga o gene de interesse ao vetor.",
                  answers: ["enzimas de restrição", "DNA ligase"],
                  distractors: ["transcriptase reversa", "amilase", "helicase"],
                  explanation: "Corte e colagem permitem montar vetores recombinantes para transfecção."
                }
              ],
              vestibular: [
                {
                  statement: "A produção de insulina humana em bactérias e o cultivo de variedades agrícolas resistentes a pragas ilustram aplicações da engenharia genética. Em relação aos riscos associados aos transgênicos, destaca-se:",
                  options: [
                    "a impossibilidade total de cruzar plantas cultivadas com parentes silvestres.",
                    "a ocorrência potencial de reações alérgicas, redução da biodiversidade e fluxo de transgenes para populações selvagens.",
                    "a eliminação automática de qualquer necessidade de regulação ou rotulagem.",
                    "a transformação de todo OGM em clone sem alteração de sequência.",
                    "a substituição definitiva da imunidade adaptativa por anticorpos sintéticos."
                  ],
                  correctIndex: 1,
                  explanation: "Entre os riscos listados na engenharia genética estão alergias, perda de biodiversidade e transferência de <span class='term-hl'>transgenes</span>."
                },
                {
                  statement: "Em estratégias de terapia gênica voltadas a doenças hereditárias monogênicas, a intervenção busca:",
                  options: [
                    "remover todas as mitocôndrias do tecido muscular.",
                    "inserir um gene funcional para compensar ou corrigir um defeito genético.",
                    "converter o RNA ribossômico em plasmídeo bacteriano.",
                    "bloquear a síntese de proteínas em células saudáveis.",
                    "anular a transcrição em todos os cromossomos."
                  ],
                  correctIndex: 1,
                  explanation: "A <span class='term-hl'>terapia gênica</span> visa restaurar função por meio da introdução de material genético adequado."
                },
                {
                  statement: "Uma empresa de biotecnologia inseriu o gene humano da insulina em plasmídeos bacterianos utilizando enzimas de restrição e DNA ligase, criando biofábricas capazes de produzir o hormônio em larga escala. Em paralelo, cultivares transgênicos receberam genes de resistência a herbicidas. Uma consequência ambiental associada ao cultivo extensivo desses transgênicos é:",
                  options: [
                    "a eliminação completa de qualquer fluxo gênico entre plantas cultivadas e silvestres.",
                    "a possibilidade de transferência de transgenes para espécies aparentadas e redução da biodiversidade.",
                    "a conversão de bactérias em organismos multicelulares eucarióticos.",
                    "a perda da universalidade do código genético nas células receptoras.",
                    "a impossibilidade de identificar o produto por testes moleculares."
                  ],
                  correctIndex: 1,
                  explanation: "A técnica do <span class=\"term-hl\">DNA recombinante</span> usa enzimas de restrição e <span class=\"term-hl\">DNA ligase</span>, mas o uso de <span class=\"term-hl\">transgênicos</span> envolve riscos como redução da biodiversidade e fluxo gênico[cite: 62, 63]."
                },
                {
                  statement: "Em debates contemporâneos sobre bioética e manipulação do genoma, o uso de vetores virais para entregar cópias funcionais de um gene em pacientes com doenças hereditárias corresponde à terapia gênica. Já a introdução de genes com o objetivo de ampliar artificialmente o desempenho atlético caracteriza:",
                  options: [
                    "o splicing alternativo em células somáticas.",
                    "o doping gênico, prática condenada do ponto de vista ético e esportivo.",
                    "a transcrição reversa natural em linfócitos saudáveis.",
                    "a formação de híbridos de Chargaff sem nucleotídeos.",
                    "a clonagem reprodutiva por meiose."
                  ],
                  correctIndex: 1,
                  explanation: "Enquanto a <span class=\"term-hl\">terapia gênica</span> busca corrigir defeitos, o <span class=\"term-hl\">doping gênico</span> visa elevar desempenho de forma artificial[cite: 63]."
                }
              ]
            }
          ]
        }
      ]
    }
  ]
});