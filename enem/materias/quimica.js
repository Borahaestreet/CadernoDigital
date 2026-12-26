/* ============================================================================
   MATÉRIA: Química
   Para adicionar novos tópicos, basta inserir blocos { ... } em topics: [ ]
   ============================================================================ */
STUDY_DATA.push({
  id: "quimica",
  name: "Química",
  icon: "🧪",
  accent: "#3B7A9E",
  accentBg: "#DCEBF2",
  topics: [
    {
      id: "qui-lembrando-formulas",
      title: "Lembrando: Fórmulas e Nomes Químicos",
      mindmap: {
        rootTitle: "Lembrando: Fórmulas e Nomes Químicos",
        rootSub: "Como identificar elementos pelas letras maiúsculas, interpretar coeficientes e índices numéricos e reconhecer famílias químicas nos nomes por extenso",
        nodes: [
          {
            title: "1. Letras Maiúsculas e Minúsculas na Fórmula",
            tone: "tone-lilac",
            items: [
              "<strong>Início de cada símbolo:</strong> Cada <span class=\"term-hl\">letra maiúscula</span> marca o começo de um novo <span class=\"term-hl\">elemento químico</span> na fórmula.",
              "<strong>Letra minúscula colada:</strong> Quando uma <span class=\"term-hl\">letra minúscula</span> aparece logo após uma maiúscula, ambas pertencem ao <span class=\"term-hl\">mesmo símbolo</span>.",
              "<strong>Comparação direta:</strong> Em <span class=\"term-hl\">Co</span> há apenas um elemento (<span class=\"term-hl\">cobalto</span>), pois o <em>o</em> é minúsculo; já em <span class=\"term-hl\">CO</span> existem dois elementos distintos (<span class=\"term-hl\">carbono</span> e <span class=\"term-hl\">oxigênio</span>), pois há duas maiúsculas."
            ]
          },
          {
            title: "2. Coeficiente (Frente) vs. Índice (Subscrito)",
            tone: "tone-emerald",
            items: [
              "<strong><span class=\"term-hl\">Coeficiente estequiométrico</span>:</strong> Número grande colocado antes da fórmula inteira, indicando quantas <span class=\"term-hl\">unidades/moléculas</span> participam. Em <span class=\"term-hl\">2NH₃</span>, o <span class=\"term-hl\">2</span> indica duas moléculas de <span class=\"term-hl\">amônia</span>.",
              "<strong><span class=\"term-hl\">Índice</span>:</strong> Número pequeno logo após o símbolo de um elemento, indicando quantos <span class=\"term-hl\">átomos</span> daquele elemento há em cada unidade. Em <span class=\"term-hl\">NH₃</span>, o <span class=\"term-hl\">3</span> indica três átomos de <span class=\"term-hl\">hidrogênio</span>.",
              "<strong>Ausência de número:</strong> Quando não há número subscrito ao lado do símbolo, a quantidade vale <span class=\"term-hl\">1</span> átomo (como o <span class=\"term-hl\">N</span> em <span class=\"term-hl\">NH₃</span>)."
            ],
            formula: "Total de átomos de um elemento na expressão = <span class=\"term-hl\">Coeficiente × Índice</span>"
          },
          {
            title: "3. Como Decifrar Nomes Químicos por Extenso",
            tone: "tone-amber",
            fullWidth: true,
            items: [
              "<strong>Divisão da nomenclatura:</strong> Separe mentalmente a <span class=\"term-hl\">função/família química</span> (parte inicial) do elemento ou grupo que vem após a preposição <span class=\"term-hl\">de</span>.",
              "<strong>Família <span class=\"term-hl\">óxido</span>:</strong> Indica a presença de <span class=\"term-hl\">oxigênio (O)</span> combinado a outro elemento. Exemplo: <span class=\"term-hl\">óxido de cálcio (CaO)</span> reúne <span class=\"term-hl\">cálcio</span> e <span class=\"term-hl\">oxigênio</span>.",
              "<strong>Família <span class=\"term-hl\">carbonato</span>:</strong> Indica o agrupamento <span class=\"term-hl\">carbono + oxigênio (CO₃)</span> ligado ao elemento seguinte. Exemplos: <span class=\"term-hl\">carbonato de cálcio (CaCO₃)</span> tem <span class=\"term-hl\">Ca</span>, <span class=\"term-hl\">C</span> e <span class=\"term-hl\">O</span>; <span class=\"term-hl\">carbonato de sódio (Na₂CO₃)</span> tem <span class=\"term-hl\">Na</span>, <span class=\"term-hl\">C</span> e <span class=\"term-hl\">O</span>."
            ]
          },
          {
            title: "4. Esquema Visual: Anatomia da Fórmula e Leitura do Nome",
            tone: "tone-indigo",
            fullWidth: true,
            items: [
              "<div style='text-align:center; padding:6px 0;'><svg viewBox='0 0 680 185' style='width:100%; max-width:660px; height:auto; font-family:Nunito, sans-serif;'><rect x='4' y='4' width='672' height='177' rx='12' fill='#F8F6FC' stroke='#DCD2EB' stroke-width='1.5'/><rect x='16' y='12' width='648' height='22' rx='7' fill='#ECE3F5'/><text x='340' y='27' text-anchor='middle' font-size='11' font-weight='800' fill='#5E4387'>Leitura Rápida de Fórmulas e Nomenclatura Química</text><rect x='20' y='46' width='310' height='122' rx='9' fill='#FFFFFF' stroke='#7B5EA7' stroke-width='1.4'/><text x='175' y='65' text-anchor='middle' font-size='10.5' font-weight='800' fill='#5E4387'>Na Fórmula: 2 NH₃</text><text x='64' y='105' text-anchor='middle' font-size='22' font-weight='800' fill='#AD2163'>2</text><text x='64' y='126' text-anchor='middle' font-size='8.5' font-weight='800' fill='#AD2163'>Coeficiente</text><text x='64' y='139' text-anchor='middle' font-size='8' font-weight='700' fill='#35234A'>(2 moléculas)</text><text x='136' y='105' text-anchor='middle' font-size='22' font-weight='800' fill='#3D47A8'>N</text><text x='136' y='126' text-anchor='middle' font-size='8.5' font-weight='800' fill='#3D47A8'>1 Nitrogênio</text><text x='136' y='139' text-anchor='middle' font-size='8' font-weight='700' fill='#35234A'>(sem índice = 1)</text><text x='216' y='105' text-anchor='middle' font-size='22' font-weight='800' fill='#047857'>H</text><text x='240' y='112' text-anchor='middle' font-size='14' font-weight='800' fill='#8A5A0A'>3</text><text x='244' y='128' text-anchor='middle' font-size='8.5' font-weight='800' fill='#8A5A0A'>Índice (3 H)</text><text x='244' y='141' text-anchor='middle' font-size='8' font-weight='700' fill='#35234A'>Total: 6 H e 2 N</text><rect x='350' y='46' width='310' height='122' rx='9' fill='#FFFFFF' stroke='#059669' stroke-width='1.4'/><text x='505' y='65' text-anchor='middle' font-size='10.5' font-weight='800' fill='#047857'>No Nome por Extenso</text><rect x='366' y='78' width='278' height='36' rx='7' fill='#FAEECD' stroke='#D97706' stroke-width='1.1'/><text x='505' y='94' text-anchor='middle' font-size='9.5' font-weight='800' fill='#8A5A0A'>Óxido de X → X + Oxigênio (O)</text><text x='505' y='107' text-anchor='middle' font-size='8.5' font-weight='700' fill='#35234A'>Ex.: óxido de cálcio (CaO) = Ca + O</text><rect x='366' y='122' width='278' height='36' rx='7' fill='#E3F7EF' stroke='#059669' stroke-width='1.1'/><text x='505' y='138' text-anchor='middle' font-size='9.5' font-weight='800' fill='#047857'>Carbonato de X → X + Carbono (C) + Oxigênio (O)</text><text x='505' y='151' text-anchor='middle' font-size='8.5' font-weight='700' fill='#35234A'>Ex.: carbonato de sódio (Na₂CO₃) = Na, C e O</text></svg></div>"
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo ENEM) Ao analisar a fórmula química do carbonato de cálcio (CaCO₃) e do cobalto metálico (Co) em um rótulo de laboratório, um estudante precisa identificar corretamente os elementos químicos presentes em cada representação. Com base na leitura de símbolos e fórmulas químicas, conclui-se que:<br>a) Co representa dois elementos diferentes (carbono e oxigênio), enquanto CaCO₃ possui apenas dois elementos.<br>b) Co representa um único elemento químico (cobalto), enquanto CaCO₃ reúne três elementos químicos (cálcio, carbono e oxigênio).<br>c) em CaCO₃ existem quatro elementos químicos distintos, pois há três átomos de oxigênio.<br>d) em Co existem dois átomos de carbono ligados ao oxigênio.<br>e) a letra minúscula em Co indica a presença de três átomos diferentes.",
          answer: "b) Co representa um único elemento químico (cobalto), enquanto CaCO₃ reúne três elementos químicos (cálcio, carbono e oxigênio).",
          steps: "<strong>1. Contar os elementos pelo início das letras maiúsculas:</strong><br>• Em <span class=\"term-hl\">Co</span>, há uma maiúscula seguida de minúscula, formando o símbolo de um único elemento: <span class=\"term-hl\">cobalto</span>.<br>• Em <span class=\"term-hl\">CaCO₃</span>, há três letras maiúsculas (<span class=\"term-hl\">C</span> de Ca, <span class=\"term-hl\">C</span> e <span class=\"term-hl\">O</span>), correspondendo a três elementos: cálcio, carbono e oxigênio.<br><br><strong>Gabarito: B</strong>"
        },
        {
          question: "(Estilo Vestibular) Em uma reação química aparece a expressão 2 NH₃. Considerando o significado do número na frente da fórmula e do número pequeno após o símbolo do hidrogênio, quantas moléculas de amônia e quantos átomos de hidrogênio estão representados, respectivamente?<br>a) 2 moléculas e 3 átomos de hidrogênio.<br>b) 3 moléculas e 2 átomos de hidrogênio.<br>c) 2 moléculas e 6 átomos de hidrogênio.<br>d) 1 molécula e 6 átomos de hidrogênio.<br>e) 6 moléculas e 3 átomos de hidrogênio.",
          answer: "c) 2 moléculas e 6 átomos de hidrogênio.",
          steps: "<strong>1. Identificar o coeficiente e o índice:</strong><br>• O <span class=\"term-hl\">2</span> na frente indica <span class=\"term-hl\">2 moléculas</span> de NH₃.<br>• Cada molécula de NH₃ contém <span class=\"term-hl\">3 átomos</span> de hidrogênio.<br><br><strong>2. Multiplicar para achar o total:</strong><br>• 2 × 3 = <span class=\"term-hl\">6 átomos de hidrogênio</span> (e 2 × 1 = 2 átomos de nitrogênio).<br><br><strong>Gabarito: C</strong>"
        }
      ],
      flashcards: [
        {
          front: "Qual é a diferença entre escrever Co e CO na Química?",
          highlight: "Co é um único elemento (cobalto); CO são dois elementos (carbono + oxigênio)",
          explanation: "A letra minúscula acompanha a maiúscula anterior no mesmo símbolo; duas maiúsculas iniciam elementos separados."
        },
        {
          front: "O que indica o número grande na frente de uma fórmula (coeficiente) e o número pequeno após um símbolo (índice)?",
          highlight: "Coeficiente = quantidade de moléculas/unidades; Índice = quantidade de átomos do elemento",
          explanation: "Quando não há índice explícito ao lado do símbolo, considera-se 1 átomo."
        },
        {
          front: "Quais elementos fazem parte de um óxido e de um carbonato?",
          highlight: "Óxido = elemento + oxigênio; Carbonato = elemento + carbono + oxigênio",
          explanation: "Exemplos: óxido de cálcio (CaO) tem Ca e O; carbonato de sódio (Na₂CO₃) tem Na, C e O."
        }
      ],
      fillblanks: [
        {
          type: "Símbolos e Fórmulas",
          template: "Cada letra ___ inicia um novo elemento químico, e na fórmula 2 NH₃ existem ___ moléculas de amônia e ___ átomos de hidrogênio no total.",
          answers: ["maiúscula", "2", "6"],
          distractors: ["minúscula", "3", "5"],
          explanation: "Cada maiúscula marca um elemento; com 2 moléculas de NH₃, há 2 × 3 = 6 átomos de hidrogênio."
        },
        {
          type: "Nomenclatura Química",
          template: "Na fórmula do carbonato de cálcio (CaCO₃), estão reunidos os elementos ___, ___ e ___.",
          answers: ["cálcio", "carbono", "oxigênio"],
          distractors: ["cobalto", "sódio", "hidrogênio"],
          explanation: "O termo carbonato indica carbono e oxigênio, combinados ao cálcio (Ca) citado após a palavra 'de'."
        }
      ]
    },
    {
      id: "qui-basica",
      title: "Química Básica",
      mindmap: {
        rootTitle: "Química Básica",
        rootSub: "Matéria, mudanças de estado, substâncias, alotropia e separação de misturas: os conceitos fundamentais mais cobrados nas questões ambientais e cotidianas do ENEM",
        nodes: [
          {
            title: "1. Matéria, Propriedades e Fases de Agregação",
            tone: "tone-lilac",
            fullWidth: true,
            items: [
              "<strong>Hierarquia:</strong> <span class=\"term-hl\">Matéria</span> (tem massa e ocupa lugar no espaço) → <span class=\"term-hl\">Corpo</span> (porção limitada da matéria, ex.: tora de madeira) → <span class=\"term-hl\">Objeto</span> (corpo moldado para uso, ex.: cadeira).",
              "<strong>Propriedades Específicas (Identificam a substância):</strong> <span class=\"term-hl\">Densidade (d = m / V)</span>, <span class=\"term-hl\">Ponto de Fusão (PF)</span>, <span class=\"term-hl\">Ponto de Ebulição (PE)</span>, <span class=\"term-hl\">solubilidade</span>, <span class=\"term-hl\">viscosidade</span> e <span class=\"term-hl\">tensão superficial</span>."
            ],
            table: [
              ["Estado Físico", "Forma e Volume", "Organização das Partículas", "Energia Cinética"],
              ["<strong>Sólido</strong>", "Forma e volume constantes", "Muito próximas e organizadas (<span class=\"term-hl\">retículo cristalino</span>)", "Baixa (apenas vibração)"],
              ["<strong>Líquido</strong>", "Forma variável e volume constante", "Próximas, mas deslizando entre si", "Intermediária"],
              ["<strong>Gasoso</strong>", "Forma e volume variáveis", "Muito afastadas e caóticas (alta <span class=\"term-hl\">compressibilidade</span>)", "Alta"]
            ],
            formula: "<strong>Fórmula de Ouro (Densidade Absoluta):</strong><br><span class=\"term-hl\">d = m / V</span> (Unidades comuns: <span class=\"term-hl\">g/cm³</span> ou <span class=\"term-hl\">g/mL</span> | <span class=\"term-hl\">1 g/cm³ = 1.000 kg/m³</span>)<br>Se d_corpo &lt; d_líquido ⇒ <span class=\"term-hl\">flutua</span> (ex.: óleo na água) | Se d_corpo &gt; d_líquido ⇒ <span class=\"term-hl\">afunda</span>"
          },
          {
            title: "2. Mudanças de Estado Físico & Gráficos de Aquecimento",
            tone: "tone-amber",
            items: [
              "<strong>Transformações:</strong><br>• <em><span class=\"term-hl\">Endotérmicas</span> (Absorvem calor):</em> <span class=\"term-hl\">Fusão</span> (S → L), <span class=\"term-hl\">Vaporização</span> (L → G) e <span class=\"term-hl\">Sublimação</span> (S → G).<br>• <em><span class=\"term-hl\">Exotérmicas</span> (Liberam calor):</em> <span class=\"term-hl\">Solidificação</span> (L → S), <span class=\"term-hl\">Condensação/Liquefação</span> (G → L) e <span class=\"term-hl\">Ressublimação</span> (G → S).",
              "<strong>Tipos de Vaporização:</strong><br>• <em><span class=\"term-hl\">Evaporação</span>:</em> Lenta e natural, ocorre na superfície a qualquer temperatura (ex.: roupa secando, suor resfriando a pele ao retirar calor do corpo).<br>• <em><span class=\"term-hl\">Ebulição</span>:</em> Rápida e turbulenta, com formação de bolhas em temperatura fixa (<span class=\"term-hl\">PE</span>).<br>• <em><span class=\"term-hl\">Calefação</span>:</em> Instantânea, por choque térmico (ex.: gota d'água na chapa quente).",
              "<strong>Leitura dos Gráficos (Temperatura × Tempo):</strong><br>• <em><span class=\"term-hl\">Substância Pura</span>:</em> Dois patamares constantes (<span class=\"term-hl\">PF</span> fixo e <span class=\"term-hl\">PE</span> fixo).<br>• <em><span class=\"term-hl\">Mistura Comum</span>:</em> Sem patamar fixo (temperatura varia na fusão e na ebulição).<br>• <em><span class=\"term-hl\">Mistura Eutética</span>:</em> <span class=\"term-hl\">PF constante</span> (ex.: solda) e PE variável.<br>• <em><span class=\"term-hl\">Mistura Azeotrópica</span>:</em> <span class=\"term-hl\">PE constante</span> (ex.: álcool 96° GL) e PF variável."
            ],
            formula: "<strong>Regra Prática (Estado Físico à Temperatura T):</strong><br><span class=\"term-hl\">T &lt; PF</span> ⇒ <span class=\"term-hl\">SÓLIDO</span> | <span class=\"term-hl\">PF &lt; T &lt; PE</span> ⇒ <span class=\"term-hl\">LÍQUIDO</span> | <span class=\"term-hl\">T &gt; PE</span> ⇒ <span class=\"term-hl\">GASOSO</span>"
          },
          {
            title: "3. Substâncias, Sistemas & Alotropia",
            tone: "tone-indigo",
            items: [
              "<strong><span class=\"term-hl\">Substância Pura</span>:</strong> Único tipo de unidade estrutural (PF e PE fixos).<br>• <em><span class=\"term-hl\">Simples</span>:</em> Apenas um elemento químico (ex.: <span class=\"term-hl\">O₂</span>, <span class=\"term-hl\">N₂</span>, <span class=\"term-hl\">Fe</span>, <span class=\"term-hl\">Au</span>).<br>• <em><span class=\"term-hl\">Composta</span>:</em> Dois ou mais elementos químicos diferentes (ex.: <span class=\"term-hl\">H₂O</span>, <span class=\"term-hl\">CO₂</span>, <span class=\"term-hl\">NaCl</span>).",
              "<strong>Misturas &amp; Sistemas:</strong><br>• <em><span class=\"term-hl\">Homogênea (Solução)</span>:</em> 1 única fase visual (ex.: água + sal dissolvido, ar filtrado, ligas metálicas).<br>• <em><span class=\"term-hl\">Heterogênea</span>:</em> 2 ou mais fases visuais (ex.: água + óleo, granito, água gaseificada com bolhas).",
              "<strong><span class=\"term-hl\">Alotropia</span>:</strong> Mesmo elemento formando substâncias simples diferentes (atomicidade ou arranjo cristalino):<br>• <em>Carbono (C):</em> <span class=\"term-hl\">Diamante</span> (rede 3D isolante), <span class=\"term-hl\">Grafite</span> (camadas condutoras), <span class=\"term-hl\">Fulereno (C₆₀)</span> e <span class=\"term-hl\">Grafeno</span>.<br>• <em>Oxigênio (O):</em> <span class=\"term-hl\">Gás oxigênio (O₂)</span> e <span class=\"term-hl\">Gás ozônio (O₃)</span>.<br>• <em>Fósforo (P):</em> <span class=\"term-hl\">Fósforo branco (P₄)</span> (tóxico e inflamável) e <span class=\"term-hl\">Fósforo vermelho (Pₙ)</span> (caixa de fósforo).<br>• <em>Enxofre (S):</em> <span class=\"term-hl\">Enxofre rômbico (S₈)</span> e <span class=\"term-hl\">monoclínico (S₈)</span>."
            ]
          },
          {
            title: "4. Esquema Visual: Mudanças de Estado Físico (Fluxo de Calor)",
            tone: "tone-pink",
            fullWidth: true,
            items: [
              "<div style='text-align:center; padding:6px 0;'><svg viewBox='0 0 680 185' style='width:100%; max-width:660px; height:auto; font-family:Nunito, sans-serif;'><rect x='4' y='4' width='672' height='177' rx='12' fill='#FFFDF9' stroke='#EED6E4' stroke-width='1.5'/><rect x='16' y='12' width='648' height='22' rx='7' fill='#FCEBF3'/><text x='340' y='27' text-anchor='middle' font-size='11' font-weight='800' fill='#AD2163'>Transformações de Estado Físico (Absorção vs. Liberação de Calor)</text><rect x='36' y='64' width='136' height='58' rx='10' fill='#E9ECFD' stroke='#3D47A8' stroke-width='1.8'/><text x='104' y='89' text-anchor='middle' font-size='13' font-weight='800' fill='#3D47A8'>SÓLIDO</text><text x='104' y='107' text-anchor='middle' font-size='9' font-weight='700' fill='#35234A'>Partículas fixas</text><rect x='272' y='64' width='136' height='58' rx='10' fill='#E3F7EF' stroke='#059669' stroke-width='1.8'/><text x='340' y='89' text-anchor='middle' font-size='13' font-weight='800' fill='#047857'>LÍQUIDO</text><text x='340' y='107' text-anchor='middle' font-size='9' font-weight='700' fill='#35234A'>Volume constante</text><rect x='508' y='64' width='136' height='58' rx='10' fill='#FAEECD' stroke='#D97706' stroke-width='1.8'/><text x='576' y='89' text-anchor='middle' font-size='13' font-weight='800' fill='#8A5A0A'>GASOSO</text><text x='576' y='107' text-anchor='middle' font-size='9' font-weight='700' fill='#35234A'>Alta agitação</text><path d='M 176 81 L 264 81' stroke='#AD2163' stroke-width='2.2'/><polygon points='268,81 260,77 260,85' fill='#AD2163'/><text x='222' y='74' text-anchor='middle' font-size='9.5' font-weight='800' fill='#AD2163'>Fusão (+calor)</text><path d='M 412 81 L 500 81' stroke='#AD2163' stroke-width='2.2'/><polygon points='504,81 496,77 496,85' fill='#AD2163'/><text x='458' y='74' text-anchor='middle' font-size='9.5' font-weight='800' fill='#AD2163'>Vaporização (+calor)</text><path d='M 268 106 L 180 106' stroke='#3B7A9E' stroke-width='2.2'/><polygon points='176,106 184,102 184,110' fill='#3B7A9E'/><text x='222' y='121' text-anchor='middle' font-size='9' font-weight='800' fill='#3B7A9E'>Solidificação (-calor)</text><path d='M 504 106 L 416 106' stroke='#3B7A9E' stroke-width='2.2'/><polygon points='412,106 420,102 420,110' fill='#3B7A9E'/><text x='458' y='121' text-anchor='middle' font-size='9' font-weight='800' fill='#3B7A9E'>Condensação (-calor)</text><path d='M 104 60 Q 340 24 576 60' fill='none' stroke='#AD2163' stroke-width='1.8' stroke-dasharray='5,3'/><text x='340' y='52' text-anchor='middle' font-size='9.5' font-weight='800' fill='#AD2163'>Sublimação (Endotérmica: absorve calor)</text><path d='M 576 126 Q 340 162 104 126' fill='none' stroke='#3B7A9E' stroke-width='1.8' stroke-dasharray='5,3'/><text x='340' y='156' text-anchor='middle' font-size='9.5' font-weight='800' fill='#3B7A9E'>Ressublimação (Exotérmica: libera calor)</text><rect x='24' y='162' width='632' height='15' rx='5' fill='#F8F6FC'/><text x='340' y='173' text-anchor='middle' font-size='8.8' font-weight='700' fill='#5E4387'>Substância Pura: PF e PE constantes | Eutética: PF constante | Azeotrópica: PE constante</text></svg></div>"
            ]
          },
          {
            title: "5. Separação de Misturas (Análise Imediata)",
            tone: "tone-emerald",
            fullWidth: true,
            table: [
              ["Tipo de Mistura", "Método de Separação", "Propriedade Física Explorada", "Exemplo Cotidiano / ENEM"],
              ["Sólido + Sólido", "<span class=\"term-hl\">Catação</span> / <span class=\"term-hl\">Peneiração</span>", "Tamanho das partículas", "Escolher feijão / peneirar areia"],
              ["Sólido + Sólido", "<span class=\"term-hl\">Ventilação</span> / <span class=\"term-hl\">Levigação</span>", "Densidade (corrente de ar ou água)", "Separar casca de arroz / garimpo de ouro"],
              ["Sólido + Sólido", "<span class=\"term-hl\">Separação Magnética</span>", "Magnetismo (atração por ímã)", "Limalha de ferro + areia"],
              ["Sólido + Sólido", "<span class=\"term-hl\">Dissolução Fracionada</span>", "Solubilidade em um solvente", "Sal + areia (adiciona água e filtra)"],
              ["Sólido + Líquido (Het.)", "<span class=\"term-hl\">Filtração</span> (Comum / Vácuo)", "Tamanho de partícula (barreira porosa)", "Coar café / aspirador de pó"],
              ["Sólido + Líquido (Het.)", "<span class=\"term-hl\">Decantação</span> / <span class=\"term-hl\">Centrifugação</span>", "Densidade (gravidade / rotação)", "Estação de Tratamento de Água (ETA) / exames de sangue"],
              ["Líquido + Líquido (Het.)", "<span class=\"term-hl\">Funil de Decantação</span> (Bromo)", "Imiscibilidade e densidade", "Água + óleo"],
              ["Sólido + Líquido (Hom.)", "<span class=\"term-hl\">Evaporação</span> / <span class=\"term-hl\">Destilação Simples</span>", "Ponto de ebulição (volatilidade)", "Salinas (sal marinho) / dessalinização da água"],
              ["Líquido + Líquido (Hom.)", "<span class=\"term-hl\">Destilação Fracionada</span>", "Diferença nos <span class=\"term-hl\">Pontos de Ebulição</span>", "Refino do petróleo / produção de álcool"]
            ]
          }
        ]
      },
      practice: [
        {
          question: "Alguns fenômenos observados no cotidiano estão relacionados com as mudanças ocorridas no estado físico da matéria. Por exemplo, no sistema constituído por água em um recipiente de barro (moringa), a água mantém-se fresca mesmo em dias quentes. A explicação para o fenômeno descrito é que, nas proximidades da superfície do recipiente, a:<br>a) condensação do líquido libera energia para o meio.<br>b) solidificação do líquido libera energia para o meio.<br>c) evaporação do líquido retira energia do sistema.<br>d) sublimação do sólido retira energia do sistema.<br>e) fusão do sólido retira energia do sistema.",
          answer: "c) evaporação do líquido retira energia do sistema.",
          steps: "<strong>1. Analisar a estrutura do recipiente:</strong><br>O barro é um material poroso que permite que pequenas quantidades de água atravessem a parede e cheguem à superfície externa.<br><br><strong>2. Identificar a mudança de fase:</strong><br>Em contato com o ar, essa película externa de água sofre <span class=\"term-hl\">EVAPORAÇÃO</span> (passagem do estado líquido para o gasoso).<br><br><strong>3. Relacionar o fluxo de energia (calor):</strong><br>A evaporação é um processo <span class=\"term-hl\">ENDOTÉRMICO</span>, ou seja, absorve calor. Para evaporar, a água retira energia térmica da própria moringa e da água interna, provocando o resfriamento do líquido.<br><br><strong>Gabarito: C</strong>"
        },
        {
          question: "A farinha de linhaça dourada é rica em óleo (substâncias lipossolúveis), fibras proteicas insolúveis em água, celulose e sais minerais hidrossolúveis. No processo de extração:<br>1. Adiciona-se éter etílico (solvente orgânico) à farinha, agita-se e faz-se uma filtração, separando o Resíduo 1 (sólido) do Extrato etéreo (líquido orgânico).<br>2. O Extrato etéreo passa por uma destilação, gerando o Destilado 1 e o Resíduo 4.<br>Em qual fração o óleo de linhaça será obtido?<br>a) Destilado 1 | b) Destilado 2 | c) Resíduo 2 | d) Resíduo 3 | e) Resíduo 4",
          answer: "e) Resíduo 4",
          steps: "<strong>1. Etapa 1 (<span class=\"term-hl\">Dissolução Fracionada</span> + <span class=\"term-hl\">Filtração</span>):</strong><br>• O éter etílico é apolar/orgânico, portanto dissolve o óleo de linhaça (substância lipossolúvel).<br>• Na filtração, as fibras e sais ficam retidos no papel (Resíduo 1), enquanto a mistura homogênea [éter + óleo] passa para o Extrato etéreo.<br><br><strong>2. Etapa 2 (<span class=\"term-hl\">Destilação Simples</span> do Extrato etéreo):</strong><br>• O éter etílico é muito volátil (baixo ponto de ebulição ≈ 35 °C), enquanto o óleo tem massa molecular elevada e alto ponto de ebulição.<br>• Ao aquecer, o éter evapora primeiro, condensa e sai como <span class=\"term-hl\">DESTILADO 1</span>.<br>• O óleo de linhaça permanece no balão de destilação como <span class=\"term-hl\">RESÍDUO 4</span>.<br><br><strong>Gabarito: E</strong>"
        },
        {
          question: "Considere os seguintes combustíveis e suas temperaturas de fusão (PF) e ebulição (PE) a 1 atm:<br>• Butano: PF = -135 °C | PE = -0,5 °C<br>• Etanol: PF = -112 °C | PE = 78 °C<br>• Metano: PF = -183 °C | PE = -162 °C<br>• Metanol: PF = -98 °C | PE = 65 °C<br>• Octano: PF = -57 °C | PE = 126 °C<br>Quais desses combustíveis encontram-se no estado líquido à temperatura ambiente de 25 °C?<br>a) Butano, etanol e metano | b) Etanol, metanol e octano | c) Metano, metanol e octano | d) Metanol e metano | e) Octano e butano",
          answer: "b) Etanol, metanol e octano",
          steps: "<strong>1. Aplicar a regra de estado físico para T = 25 °C:</strong><br>Condição para ser LÍQUIDO: <span class=\"term-hl\">PF &lt; 25 °C &lt; PE</span>.<br><br><strong>2. Testar cada combustível:</strong><br>• Butano: 25 °C &gt; -0,5 °C (já passou do PE) ⇒ GASOSO<br>• Etanol: -112 °C &lt; 25 °C &lt; 78 °C ⇒ <span class=\"term-hl\">LÍQUIDO</span><br>• Metano: 25 °C &gt; -162 °C (já passou do PE) ⇒ GASOSO<br>• Metanol: -98 °C &lt; 25 °C &lt; 65 °C ⇒ <span class=\"term-hl\">LÍQUIDO</span><br>• Octano: -57 °C &lt; 25 °C &lt; 126 °C ⇒ <span class=\"term-hl\">LÍQUIDO</span><br><br><strong>Gabarito: B</strong>"
        }
      ],
      flashcards: [
        {
          front: "Qual propriedade específica explica por que o óleo de cozinha flutua e forma uma película na superfície da água?",
          highlight: "Menor densidade (d_óleo < d_água) e imiscibilidade",
          explanation: "Por ser menos denso e apolar, o óleo não se mistura com a água e fica na superfície, bloqueando trocas gasosas."
        },
        {
          front: "Como diferenciar visualmente o gráfico de aquecimento de uma mistura eutética e de uma mistura azeotrópica?",
          highlight: "Eutética = PF constante (1º patamar reto); Azeotrópica = PE constante (2º patamar reto)",
          explanation: "Dica: Eutética lembra Esquenta primeiro (fusão reta); Azeotrópica lembra Acaba reto (ebulição reta)."
        },
        {
          front: "O que é alotropia e quais são os dois alótropos mais cobrados do elemento Oxigênio?",
          highlight: "Capacidade de um elemento formar substâncias simples diferentes",
          explanation: "No oxigênio, são o gás oxigênio (O₂) e o gás ozônio (O₃), que diferem na atomicidade."
        },
        {
          front: "A água mineral gaseificada (com bolhas visíveis) é uma substância pura ou uma mistura? Quantas fases possui?",
          highlight: "Mistura heterogênea bifásica (2 fases)",
          explanation: "Possui fase líquida (água + sais + gás dissolvido) e fase gasosa (bolhas de CO₂ escapando)."
        },
        {
          front: "Na Estação de Tratamento de Água (ETA), qual método separa os flocos de sujeira mais densos no fundo do tanque?",
          highlight: "Decantação (sedimentação)",
          explanation: "Após a floculação, a água fica em repouso e a gravidade deposita os flocos sólidos no fundo por diferença de densidade."
        },
        {
          front: "Qual é a diferença de aplicação entre destilação simples e destilação fracionada?",
          highlight: "Simples separa sólido + líquido; Fracionada separa líquido + líquido",
          explanation: "Exemplos: água + sal (simples) e petróleo ou água + etanol (fracionada). Ambas se baseiam na diferença de Ponto de Ebulição (PE)."
        },
        {
          front: "Qual fenômeno permite que o etanol suba por uma tira de papel de filtro vencendo a gravidade?",
          highlight: "Capilaridade",
          explanation: "Resulta das forças de adesão entre as moléculas do líquido e as fibras porosas do papel aliadas à tensão superficial."
        },
        {
          front: "Como calcular a densidade (d) de um material e qual unidade equivale diretamente a 1 g/cm³?",
          highlight: "d = m / V (massa dividida pelo volume)",
          explanation: "Lembre-se: 1 g/cm³ = 1 g/mL = 1.000 kg/m³ (densidade da água pura a 4 °C)."
        }
      ],
      fillblanks: [
        {
          type: "Mudanças de Fase (Termoquímica Cotidiana)",
          template: "Quando saímos da piscina e sentimos frio ao vento, ocorre a ___ da água na pele, que é um processo ___, pois retira calor do nosso corpo.",
          answers: ["evaporação", "endotérmico"],
          distractors: ["condensação", "exotérmico", "sublimação"],
          explanation: "A evaporação da água é um processo endotérmico: ela absorve calor da nossa pele para passar do estado líquido para o gasoso."
        },
        {
          type: "Gráficos de Fase (Misturas Especiais)",
          template: "O álcool hidratado (96% etanol e 4% água) entra em ebulição a uma temperatura constante de 78,2 °C, comportando-se como uma mistura ___, que apresenta ponto de ___ fixo e ponto de fusão variável.",
          answers: ["azeotrópica", "ebulição"],
          distractors: ["eutética", "fusão", "sublimação"],
          explanation: "Misturas azeotrópicas possuem ponto de ebulição (PE) constante, comportando-se como substância pura na ebulição."
        },
        {
          type: "Alotropia (Substâncias Simples)",
          template: "O diamante e o grafite são variedades alotrópicas do elemento ___ que apresentam propriedades físicas distintas porque possuem diferentes ___.",
          answers: ["carbono", "estruturas cristalinas"],
          distractors: ["oxigênio", "números atômicos", "massas molares"],
          explanation: "Ambos são formados apenas por átomos de carbono (C), mas com arranjos cristalinos distintos (rede 3D no diamante vs. camadas no grafite)."
        },
        {
          type: "Análise Imediata (Separação de Misturas)",
          template: "Para separar uma mistura homogênea de água e sal de cozinha recuperando tanto a água doce quanto o sal sólido, utiliza-se a ___, processo que explora a diferença nos ___ dos componentes.",
          answers: ["destilação simples", "pontos de ebulição"],
          distractors: ["filtração comum", "tamanhos de partícula", "magnetismos"],
          explanation: "Na destilação simples, a água vaporiza primeiro (menor PE) e é condensada em outro recipiente, deixando o sal sólido no balão."
        },
        {
          type: "Extração & Polaridade (Teste da Gasolina)",
          template: "No teste para verificar o teor de etanol na gasolina, adiciona-se água salgada à amostra: o álcool migra para a fase aquosa, formando um sistema ___ que pode ser separado em laboratório usando um ___.",
          answers: ["heterogêneo", "funil de decantação"],
          distractors: ["homogêneo", "papel de filtro", "ímã"],
          explanation: "Água + etanol formam uma fase polar e a gasolina forma outra fase apolar (sistema heterogêneo líquido-líquido), separável por funil de decantação."
        },
        {
          type: "Cálculo de Densidade (Propriedade Específica)",
          template: "Uma peça metálica maciça tem massa de 540 g e ocupa um volume de 200 cm³. Sua densidade vale ___ e, se for colocada em um tanque com mercúrio líquido (d = 13,6 g/cm³), ela irá ___.",
          answers: ["2,7 g/cm³", "flutuar"],
          distractors: ["0,37 g/cm³", "afundar", "dissolver"],
          explanation: "d = 540 g / 200 cm³ = 2,7 g/cm³. Como 2,7 g/cm³ é menor que 13,6 g/cm³, a peça flutua no mercúrio."
        }
      ]
    },
    {
      id: "qui-separacao-misturas",
      title: "Separação de Misturas (Análise Imediata I, II e III)",
      mindmap: {
        rootTitle: "Análise Imediata",
        rootSub: "Métodos físicos para separar componentes de misturas heterogêneas e homogêneas: tema campeão nas questões ambientais e industriais do ENEM",
        nodes: [
          {
            title: "1. Misturas Heterogêneas: Sólido + Sólido (Parte I)",
            tone: "tone-lilac",
            fullWidth: true,
            table: [
              ["Método", "Propriedade Explorada", "Como Funciona e Exemplo"],
              ["<strong><span class=\"term-hl\">Catação</span></strong>", "Tamanho / aspecto visual", "Separação manual com pinça ou mãos (escolher feijão, triagem de lixo reciclável)."],
              ["<strong><span class=\"term-hl\">Peneiração (Tamisação)</span></strong>", "Tamanho das partículas", "Uso de malha/peneira para reter grãos maiores (areia e pedregulho, farinha)."],
              ["<strong><span class=\"term-hl\">Ventilação</span></strong>", "Densidade (corrente de ar)", "Ar arrasta o sólido menos denso (separar casca de arroz ou amendoim)."],
              ["<strong><span class=\"term-hl\">Levigação</span></strong>", "Densidade (corrente de água)", "Água arrasta o sólido menos denso (garimpo de ouro na bateia)."],
              ["<strong><span class=\"term-hl\">Flotação</span></strong>", "Densidade em líquido intermediário", "Adiciona-se um líquido que não dissolve os sólidos: o menos denso boia e o mais denso afunda (areia + serragem em água)."],
              ["<strong><span class=\"term-hl\">Separação Magnética</span></strong>", "Magnetismo", "Um ímã atrai materiais ferromagnéticos (limalha de ferro + areia; sucata)."],
              ["<strong><span class=\"term-hl\">Dissolução Fracionada</span></strong>", "Solubilidade", "Adiciona-se um solvente que dissolve apenas um dos sólidos; depois filtra-se (sal + areia com água)."],
              ["<strong><span class=\"term-hl\">Fusão Fracionada / Sublimação</span></strong>", "Ponto de fusão / passagem direta S→G", "Aquece-se até um sólido derreter ou sublimar primeiro (iodo + areia; ligas metálicas)."]
            ]
          },
          {
            title: "2. Misturas Heterogêneas: Sólido + Líquido e Líquido + Líquido (Parte II)",
            tone: "tone-emerald",
            fullWidth: true,
            table: [
              ["Método", "Tipo de Mistura", "Propriedade e Aplicação no ENEM"],
              ["<strong><span class=\"term-hl\">Filtração Comum / a Vácuo</span></strong>", "Sólido + Líquido (ou Sólido + Gás)", "Tamanho de partícula (barreira porosa). Ex.: coar café, aspirador de pó; a vácuo usa funil de Büchner para acelerar."],
              ["<strong><span class=\"term-hl\">Decantação (Sedimentação)</span></strong>", "Sólido + Líquido", "Densidade (gravidade deposita o sólido no fundo). Ex.: tanques de decantação na ETA."],
              ["<strong><span class=\"term-hl\">Sifonação</span></strong>", "Sólido + Líquido", "Complementa a decantação: usa um tubo (sifão) para sugar o líquido sobrenadante sem agitar o fundo."],
              ["<strong><span class=\"term-hl\">Centrifugação</span></strong>", "Sólido + Líquido (coloides)", "Densidade acelerada por rotação. Ex.: separar plasma e hemácias do sangue; máquina de lavar."],
              ["<strong><span class=\"term-hl\">Funil de Decantação (Bromo)</span></strong>", "Líquido + Líquido (imiscíveis)", "Imiscibilidade e densidade: abre-se a torneira e o líquido mais denso escoa primeiro (água + óleo)."]
            ]
          },
          {
            title: "3. Misturas Homogêneas: Soluções e Gases (Parte III)",
            tone: "tone-indigo",
            fullWidth: true,
            table: [
              ["Método", "Tipo de Mistura", "Propriedade e Aplicação no ENEM"],
              ["<strong><span class=\"term-hl\">Evaporação</span></strong>", "Sólido + Líquido", "Volatilidade: o líquido evapora lentamente e perde-se para o ar, restando o sólido (salinas)."],
              ["<strong><span class=\"term-hl\">Destilação Simples</span></strong>", "Sólido + Líquido", "Grande diferença de Ponto de Ebulição (PE): vaporiza e condensa o líquido, recuperando ambos (dessalinização)."],
              ["<strong><span class=\"term-hl\">Destilação Fracionada</span></strong>", "Líquido + Líquido", "PEs próximos: usa coluna de fracionamento para separar frações por temperatura (refino do petróleo; álcool + água)."],
              ["<strong><span class=\"term-hl\">Cristalização Fracionada</span></strong>", "Sólidos dissolvidos em líquido", "Diferença de solubilidade: ao evaporar o solvente, o sal menos solúvel cristaliza primeiro."],
              ["<strong><span class=\"term-hl\">Liquefação Fracionada</span></strong>", "Gás + Gás", "Resfria e comprime os gases até virarem líquidos, separando-os depois por destilação fracionada (N₂ e O₂ do ar)."],
              ["<strong><span class=\"term-hl\">Cromatografia / Extração</span></strong>", "Solutos em mistura complexa", "Afinidade (polaridade) por fase estacionária/móvel ou por solvente (separação de pigmentos vegetais; café; óleos)."]
            ]
          },
          {
            title: "4. Estação de Tratamento de Água (ETA)",
            tone: "tone-amber",
            items: [
              "<strong>1. <span class=\"term-hl\">Floculação (Coagulação)</span>:</strong> Adição de <span class=\"term-hl\">sulfato de alumínio</span>, <span class=\"term-hl\">Al₂(SO₄)₃</span>, e <span class=\"term-hl\">cal (CaO)</span> para formar flocos gelatinosos que agregam a sujeira fina.",
              "<strong>2. <span class=\"term-hl\">Decantação</span>:</strong> A água fica em repouso e os flocos mais densos afundam pela gravidade.",
              "<strong>3. <span class=\"term-hl\">Filtração</span>:</strong> A água atravessa camadas de cascalho, areia e <span class=\"term-hl\">carvão ativado</span> (que adsorve odores e cor).",
              "<strong>4. <span class=\"term-hl\">Cloração e Fluoretação</span>:</strong> Adição de cloro (elimina microrganismos) e flúor (prevenção de cáries)."
            ],
            formula: "Ordem na ETA: <span class=\"term-hl\">Floculação → Decantação → Filtração → Cloração/Fluoretação</span>"
          },
          {
            title: "5. Refino do Petróleo & Dicas de Prova",
            tone: "tone-pink",
            items: [
              "<strong><span class=\"term-hl\">Torre de Destilação Fracionada</span>:</strong> O petróleo aquecido entra na base da torre. Frações com <strong>cadeias menores e menor <span class=\"term-hl\">PE</span></strong> (gás GLP, gasolina) sobem até o topo; frações com <strong>cadeias maiores e maior <span class=\"term-hl\">PE</span></strong> (óleo diesel, lubrificantes, asfalto) condensam na base.",
              "<strong>Atenção à Pegadinha (Sistemas Mistos):</strong> Questões do ENEM costumam combinar vários métodos em sequência (ex.: <em><span class=\"term-hl\">dissolução fracionada → filtração → destilação simples</span></em> para separar areia + sal + água)."
            ]
          },
          {
            title: "6. Esquema Visual: Etapas da ETA e Torre de Destilação do Petróleo",
            tone: "tone-lilac",
            fullWidth: true,
            items: [
              "<div style='text-align:center; padding:6px 0;'><svg viewBox='0 0 680 185' style='width:100%; max-width:660px; height:auto; font-family:Nunito, sans-serif;'><rect x='4' y='4' width='672' height='177' rx='12' fill='#F8F6FC' stroke='#DCD2EB' stroke-width='1.5'/><rect x='16' y='12' width='648' height='22' rx='7' fill='#ECE3F5'/><text x='340' y='27' text-anchor='middle' font-size='11' font-weight='800' fill='#5E4387'>Aplicações Industriais: ETA (Sólido + Líquido) &amp; Torre de Petróleo (Líquido + Líquido)</text><rect x='18' y='46' width='356' height='122' rx='9' fill='#FFFFFF' stroke='#059669' stroke-width='1.4'/><text x='196' y='64' text-anchor='middle' font-size='10.5' font-weight='800' fill='#047857'>Estação de Tratamento de Água (ETA)</text><rect x='30' y='78' width='72' height='46' rx='7' fill='#E3F7EF' stroke='#059669' stroke-width='1.2'/><text x='66' y='98' text-anchor='middle' font-size='8.8' font-weight='800' fill='#047857'>1. Floculação</text><text x='66' y='112' text-anchor='middle' font-size='7.8' font-weight='700' fill='#35234A'>Al₂(SO₄)₃ + cal</text><line x1='104' y1='101' x2='114' y2='101' stroke='#059669' stroke-width='1.8'/><rect x='116' y='78' width='72' height='46' rx='7' fill='#E3F7EF' stroke='#059669' stroke-width='1.2'/><text x='152' y='98' text-anchor='middle' font-size='8.8' font-weight='800' fill='#047857'>2. Decantação</text><text x='152' y='112' text-anchor='middle' font-size='7.8' font-weight='700' fill='#35234A'>Flocos afundam</text><line x1='190' y1='101' x2='200' y2='101' stroke='#059669' stroke-width='1.8'/><rect x='202' y='78' width='72' height='46' rx='7' fill='#E3F7EF' stroke='#059669' stroke-width='1.2'/><text x='238' y='98' text-anchor='middle' font-size='8.8' font-weight='800' fill='#047857'>3. Filtração</text><text x='238' y='112' text-anchor='middle' font-size='7.8' font-weight='700' fill='#35234A'>Areia e carvão</text><line x1='276' y1='101' x2='286' y2='101' stroke='#059669' stroke-width='1.8'/><rect x='288' y='78' width='74' height='46' rx='7' fill='#E3F7EF' stroke='#059669' stroke-width='1.2'/><text x='325' y='98' text-anchor='middle' font-size='8.5' font-weight='800' fill='#047857'>4. Cloração</text><text x='325' y='112' text-anchor='middle' font-size='7.8' font-weight='700' fill='#35234A'>+ Fluoretação</text><text x='196' y='149' text-anchor='middle' font-size='8.5' font-weight='700' fill='#35234A'>Carvão ativado adsorve odor, sabor e cor</text><rect x='390' y='46' width='272' height='122' rx='9' fill='#FFFFFF' stroke='#AD2163' stroke-width='1.4'/><text x='526' y='64' text-anchor='middle' font-size='10.5' font-weight='800' fill='#AD2163'>Torre de Petróleo (Fracionamento)</text><rect x='424' y='74' width='204' height='24' rx='5' fill='#FCEBF3' stroke='#AD2163' stroke-width='1'/><text x='526' y='90' text-anchor='middle' font-size='8.8' font-weight='800' fill='#AD2163'>Topo (Menor PE): GLP e Gasolina</text><rect x='424' y='103' width='204' height='24' rx='5' fill='#FAEECD' stroke='#D97706' stroke-width='1'/><text x='526' y='119' text-anchor='middle' font-size='8.8' font-weight='800' fill='#8A5A0A'>Meio (PE interm.): Querosene e Diesel</text><rect x='424' y='132' width='204' height='24' rx='5' fill='#E9ECFD' stroke='#3D47A8' stroke-width='1'/><text x='526' y='148' text-anchor='middle' font-size='8.8' font-weight='800' fill='#3D47A8'>Base (Maior PE): Graxas e Asfalto</text></svg></div>"
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo ENEM) Em uma Estação de Tratamento de Água (ETA), a água captada de rios contém partículas de argila muito finas em suspensão que não afundam facilmente. Para removê-las com eficiência antes da filtração, realiza-se a adição de sulfato de alumínio e hidróxido de cálcio, seguida de repouso em grandes tanques. Essas duas etapas correspondem, respectivamente, a:<br>a) destilação simples e evaporação.<br>b) floculação e decantação.<br>c) levigação e ventilação.<br>d) centrifugação e catação.<br>e) sublimação e flotação.",
          answer: "b) floculação e decantação.",
          steps: "<strong>1. Identificar a função dos reagentes:</strong><br>O <span class=\"term-hl\">sulfato de alumínio</span> com cal forma hidróxido de alumínio gelatinoso, que aglutina as partículas finas em flocos maiores (<span class=\"term-hl\">floculação</span>).<br><br><strong>2. Identificar o repouso nos tanques:</strong><br>Com os flocos mais densos, a gravidade faz com que se depositem no fundo do tanque (<span class=\"term-hl\">decantação</span>).<br><br><strong>Gabarito: B</strong>"
        },
        {
          question: "(Estilo ENEM) Para separar uma mistura sólida formada por limalha de ferro, sal de cozinha (NaCl) e areia fina, recuperando os três componentes isoladamente, a sequência correta de procedimentos laboratoriais é:<br>a) filtração, destilação fracionada e ventilação.<br>b) separação magnética, adição de água (dissolução fracionada), filtração e destilação simples.<br>c) peneiração, funil de decantação e centrifugação.<br>d) catação, liquefação fracionada e evaporação.<br>e) levigação, sublimação e cromatografia.",
          answer: "b) separação magnética, adição de água (dissolução fracionada), filtração e destilação simples.",
          steps: "<strong>1. Retirar o ferro:</strong><br>Passa-se um ímã (<span class=\"term-hl\">separação magnética</span>) para isolar a limalha de ferro.<br><br><strong>2. Separar sal e areia:</strong><br>Adiciona-se água (<span class=\"term-hl\">dissolução fracionada</span>): o sal dissolve e a areia não. Em seguida, faz-se uma <span class=\"term-hl\">filtração</span> (a areia fica retida no filtro).<br><br><strong>3. Recuperar o sal:</strong><br>Submete-se a água salgada à <span class=\"term-hl\">destilação simples</span> (ou evaporação), isolando o sal sólido.<br><br><strong>Gabarito: B</strong>"
        },
        {
          question: "(Estilo ENEM) O petróleo bruto é uma mistura homogênea complexa de hidrocarbonetos que, nas refinarias, é separado em frações como gás de cozinha (GLP), gasolina, querosene, óleo diesel e asfalto. O processo utilizado e a propriedade física que permite essa separação são, respectivamente:<br>a) filtração a vácuo e diferença de tamanho de partícula.<br>b) decantação e diferença de densidade.<br>c) destilação fracionada e diferença nos pontos de ebulição.<br>d) cristalização fracionada e diferença de solubilidade.<br>e) extração por solvente e diferença de magnetismo.",
          answer: "c) destilação fracionada e diferença nos pontos de ebulição.",
          steps: "<strong>1. Classificar a mistura:</strong><br>O petróleo é uma mistura homogênea de vários líquidos miscíveis (hidrocarbonetos).<br><br><strong>2. Relacionar ao método:</strong><br>Misturas homogêneas líquido-líquido são separadas por <span class=\"term-hl\">destilação fracionada</span>, explorando os diferentes <span class=\"term-hl\">pontos de ebulição</span> de cada fração ao longo da torre.<br><br><strong>Gabarito: C</strong>"
        }
      ],
      flashcards: [
        {
          front: "Qual é a diferença entre ventilação e levigação?",
          highlight: "Ventilação usa corrente de ar; levigação usa corrente de água",
          explanation: "Ambas separam sólidos de densidades diferentes (ex.: casca de arroz na ventilação; garimpo de ouro na levigação)."
        },
        {
          front: "Como funciona a flotação para separar dois sólidos (ex.: areia e serragem)?",
          highlight: "Usa-se um líquido de densidade intermediária que não dissolve nenhum dos sólidos",
          explanation: "Ao adicionar água, a serragem (menos densa) flutua e a areia (mais densa) afunda."
        },
        {
          front: "Para que serve o funil de decantação (ou funil de bromo)?",
          highlight: "Separar misturas heterogêneas de líquidos imiscíveis",
          explanation: "Baseia-se na diferença de densidade: o líquido mais denso fica embaixo e é escoado primeiro pela torneira (ex.: água e óleo)."
        },
        {
          front: "Quando usar centrifugação em vez de decantação comum?",
          highlight: "Quando as partículas sólidas são muito finas e demoram demais para sedimentar",
          explanation: "A rotação rápida multiplica a ação da gravidade, separando rapidamente misturas como os componentes do sangue."
        },
        {
          front: "Qual é a diferença entre evaporação e destilação simples?",
          highlight: "Na evaporação o líquido se perde no ar; na destilação simples ele é condensado e recuperado",
          explanation: "Ambas separam misturas homogêneas sólido + líquido (como água e sal), mas só a destilação recupera a água pura."
        },
        {
          front: "Como separar os gases nitrogênio (N₂) e oxigênio (O₂) presentes no ar atmosférico?",
          highlight: "Liquefação fracionada (seguida de destilação fracionada)",
          explanation: "Resfria-se e comprime-se o ar até ficar líquido; depois aquece-se gradualmente para recolher cada gás em seu ponto de ebulição."
        },
        {
          front: "Na torre de destilação do petróleo, onde saem as frações mais leves (como GLP e gasolina)?",
          highlight: "No topo da torre (menor ponto de ebulição e cadeias menores)",
          explanation: "As frações mais pesadas (óleo diesel, graxas e asfalto) têm maior ponto de ebulição e saem na parte inferior."
        },
        {
          front: "Para que serve o carvão ativado nos filtros de uma Estação de Tratamento de Água (ETA)?",
          highlight: "Adsorver substâncias que causam odor, sabor e cor indesejados",
          explanation: "Ele atua na etapa de filtração junto com camadas de areia e cascalho."
        }
      ],
      fillblanks: [
        {
          type: "Misturas Sólido-Sólido (Densidade)",
          template: "No garimpo artesanal, a corrente de água arrasta a areia mais leve e deixa o ouro mais denso no fundo da bateia, processo chamado de ___; já para separar cascas leves de grãos usando corrente de ar, utiliza-se a ___.",
          answers: ["levigação", "ventilação"],
          distractors: ["catação", "sublimação", "filtração"],
          explanation: "Ambas exploram diferença de densidade: levigação usa água e ventilação usa ar."
        },
        {
          type: "Misturas Líquido-Líquido (Heterogêneas)",
          template: "Uma mistura heterogênea de água e óleo é separada em laboratório usando um ___, explorando a imiscibilidade e a diferença de ___ entre os dois líquidos.",
          answers: ["funil de decantação", "densidade"],
          distractors: ["papel de filtro", "ponto de fusão", "magnetismo"],
          explanation: "No funil de decantação (de bromo), a água (mais densa) fica na parte inferior e escoa primeiro ao abrir a torneira."
        },
        {
          type: "Misturas Homogêneas (Destilação)",
          template: "Enquanto a ___ é indicada para separar sal dissolvido em água recuperando o solvente, a ___ é usada no refino do petróleo para separar líquidos miscíveis com pontos de ebulição próximos.",
          answers: ["destilação simples", "destilação fracionada"],
          distractors: ["filtração a vácuo", "centrifugação", "flotação"],
          explanation: "Destilação simples separa sólido + líquido; destilação fracionada usa coluna de fracionamento para separar líquido + líquido."
        },
        {
          type: "Tratamento de Água (ETA)",
          template: "Na ETA, a adição de sulfato de alumínio promove a ___ das impurezas finas, que em seguida afundam no tanque durante a etapa de ___.",
          answers: ["floculação", "decantação"],
          distractors: ["cloração", "destilação", "levigação"],
          explanation: "Primeiro formam-se flocos maiores (floculação); depois eles sedimentam no fundo pela gravidade (decantação)."
        },
        {
          type: "Separação de Gases (Ar Atmosférico)",
          template: "Para obter gás oxigênio e gás nitrogênio puros a partir do ar atmosférico (mistura homogênea gasosa), realiza-se a ___, que transforma a mistura em líquido antes de separá-la por ___.",
          answers: ["liquefação fracionada", "ponto de ebulição"],
          distractors: ["sublimação", "densidade", "solubilidade"],
          explanation: "O ar é liquefeito por resfriamento e compressão e depois destilado fracionadamente conforme o ponto de ebulição de cada gás."
        },
        {
          type: "Análise Imediata (Sólidos)",
          template: "Para separar areia e sal de cozinha misturados, adiciona-se água para dissolver apenas o sal, etapa chamada de ___, e, em seguida, retém-se a areia no papel por meio de ___.",
          answers: ["dissolução fracionada", "filtração"],
          distractors: ["fusão fracionada", "centrifugação", "separação magnética"],
          explanation: "A dissolução fracionada dissolve apenas o componente solúvel (sal), permitindo reter o insolúvel (areia) na filtração."
        }
      ],
      vestibular: [
        {
          statement: "Em um laboratório, três frascos sem rótulo contêm: (I) água destilada recém-fervida; (II) soro fisiológico comercial; (III) mistura de gelo fundente e água líquida em equilíbrio térmico a 0 °C, sob pressão de 1 atm. Considerando a classificação química dos sistemas, é correto afirmar que:",
          options: [
            "I e III são substâncias puras; II é mistura homogênea.",
            "I é substância simples; II e III são misturas heterogêneas.",
            "I, II e III são sistemas bifásicos de composição constante.",
            "Apenas I é substância composta; II e III são substâncias puras.",
            "I e II são misturas azeotrópicas; III é solução aquosa."
          ],
          correctIndex: 0,
          explanation: "A água destilada (I) é <span class='term-hl'>substância composta</span> pura; o soro fisiológico (II) é <span class='term-hl'>mistura homogênea</span> (solução); e gelo com água a 0 °C (III) é sistema bifásico formado por uma única <span class='term-hl'>substância pura</span>."
        },
        {
          statement: "Considere os sistemas representados por esferas: X contém apenas moléculas diatômicas formadas por átomos idênticos; Y contém moléculas formadas por dois elementos diferentes; Z contém uma mistura homogênea de dois gases nobres. Assinale a alternativa correta.",
          options: [
            "X e Y são substâncias simples; Z é mistura heterogênea.",
            "X é substância simples; Y é substância composta; Z é mistura homogênea.",
            "X é mistura gasosa; Y e Z são substâncias puras.",
            "Apenas Z é sistema homogêneo; X e Y são coloides.",
            "X e Z são substâncias puras; Y é mistura eutética."
          ],
          correctIndex: 1,
          explanation: "Sistemas com um único tipo de molécula homonuclear correspondem a <span class='term-hl'>substância simples</span> (X); moléculas com elementos distintos formam <span class='term-hl'>substância composta</span> (Y); e gases nobres combinados constituem <span class='term-hl'>mistura homogênea</span> (Z)."
        },
        {
          statement: "Uma amostra líquida incolor foi aquecida continuamente ao nível do mar. Durante a ebulição, a temperatura permaneceu constante em 78,4 °C, mas o líquido inicial havia sido obtido pela mistura de dois componentes voláteis em proporção específica que impede a separação por destilação simples. Esse comportamento caracteriza:",
          options: [
            "uma substância simples com ponto de fusão variável.",
            "uma mistura eutética de comportamento térmico constante.",
            "uma mistura azeotrópica de ponto de ebulição constante.",
            "um coloide estabilizado por emulsificante.",
            "uma suspensão aquosa decantável."
          ],
          correctIndex: 2,
          explanation: "A <span class='term-hl'>mistura azeotrópica</span> apresenta temperatura constante durante a ebulição, simulando <span class='term-hl'>substância pura</span> nesse patamar, embora continue sendo mistura."
        },
        {
          statement: "Durante o controle de qualidade de um biocombustível, um técnico analisa três amostras: etanol anidro, gasolina comum (com aditivos e frações de hidrocarbonetos) e água deionizada. Sob o ponto de vista da composição química, a diferença fundamental entre a água deionizada e a gasolina comum é que a primeira:",
          options: [
            "apresenta densidade menor que a de qualquer hidrocarboneto.",
            "é formada por um único componente químico definido, enquanto a gasolina é mistura.",
            "não sofre mudanças de estado físico sob variação de pressão.",
            "é uma mistura heterogênea de sais minerais dissolvidos.",
            "possui faixa de ebulição mais ampla que o petróleo bruto."
          ],
          correctIndex: 1,
          explanation: "A água deionizada comporta-se como <span class='term-hl'>substância pura</span> (composição fixa), ao passo que a gasolina é <span class='term-hl'>mistura homogênea</span> de vários compostos com faixas de destilação."
        },
        {
          statement: "Em comunidades ribeirinhas, o tratamento doméstico da água costuma incluir repouso para sedimentação de partículas de barro, filtração em areia e adição de cloro. No contexto de classificação da matéria, a água turva coletada no rio caracteriza-se inicialmente como:",
          options: [
            "substância composta em fase única.",
            "mistura homogênea saturada.",
            "mistura heterogênea com fases visíveis ou dispersas.",
            "liga metálica em meio aquoso.",
            "substância simples allotrópica."
          ],
          correctIndex: 2,
          explanation: "A presença de particulados insolúveis torna o sistema uma <span class='term-hl'>mistura heterogênea</span>, passível de separação mecânica por <span class='term-hl'>decantação</span> e <span class='term-hl'>filtração</span>."
        },
        {
          statement: "Um estudante observa que o leite integral, ao microscópio óptico, não parece uniforme como o soro fisiológico, mas também não separa espontaneamente em camadas nítidas em poucos minutos como óleo e água. Na química de materiais, o leite é classificado como:",
          options: [
            "substância pura de ponto de fusão tabelado.",
            "mistura heterogênea do tipo dispersão coloidal.",
            "solução verdadeira insaturada de um único soluto.",
            "mistura gasosa dissolvida em solvente apolar.",
            "composto iônico de retículo cristalino."
          ],
          correctIndex: 1,
          explanation: "Sistemas com partículas dispersas de tamanho intermediário, como o leite, formam <span class='term-hl'>coloide</span> (um tipo de <span class='term-hl'>mistura heterogênea</span>), evidenciado pelo <span class='term-hl'>efeito Tyndall</span>."
        },
        {
          statement: "Assinale a opção que relaciona corretamente o sistema ao critério de pureza ou homogeneidade: (1) ar atmosférico filtrado e seco; (2) ozônio (O3); (3) granito.",
          options: [
            "1: substância composta; 2: mistura homogênea; 3: substância simples.",
            "1: mistura homogênea; 2: substância simples; 3: mistura heterogênea.",
            "1: mistura heterogênea; 2: mistura eutética; 3: substância composta.",
            "1: substância pura; 2: solução; 3: mistura homogênea.",
            "1: coloide; 2: mistura azeotrópica; 3: substância pura."
          ],
          correctIndex: 1,
          explanation: "O ar filtrado e seco é <span class='term-hl'>mistura homogênea</span>; o <span class='term-hl'>O3</span> é <span class='term-hl'>substância simples</span>; e o granito, por apresentar minerais distintos a olho nu, é <span class='term-hl'>mistura heterogênea</span>."
        },
        {
          statement: "Em relação às curvas de aquecimento à pressão constante, é correto afirmar que uma mistura eutética se distingue de uma substância pura comum porque:",
          options: [
            "mantém constante a temperatura de fusão, mas varia a temperatura de ebulição.",
            "não apresenta patamar de mudança de fase em nenhuma temperatura.",
            "apresenta ponto de fusão constante, mas não possui alotropia.",
            "é formada exclusivamente por elementos metálicos em estado sólido.",
            "possui densidade inferior à da fase gasosa correspondente."
          ],
          correctIndex: 0,
          explanation: "A <span class='term-hl'>mistura eutética</span> tem <span class='term-hl'>fusão constante</span> (patamar horizontal), porém exibe variação de temperatura durante a ebulição, diferindo da <span class='term-hl'>substância pura</span>."
        },
        {
          statement: "Considere as afirmações sobre substâncias e misturas: I. Todo sistema monofásico é necessariamente uma substância pura. II. A água mineral engarrafada é uma mistura. III. O oxigênio molecular (O2) e o gás ozônio (O3) são formas alotrópicas de um mesmo elemento. Está correto o que se afirma em:",
          options: [
            "I, apenas.",
            "II, apenas.",
            "I e III, apenas.",
            "II e III, apenas.",
            "I, II e III."
          ],
          correctIndex: 3,
          explanation: "Sistemas monofásicos podem ser soluções (como água com açúcar), logo I é falsa. II é verdadeira pela presença de íons dissolvidos, e III caracteriza <span class='term-hl'>alotropia</span> em <span class='term-hl'>substâncias simples</span>."
        }
      ]
    },
    {
      id: "qui-atomo-parte-1",
      title: "Átomo: Parte 1",
      mindmap: {
        rootTitle: "Átomo: Parte 1",
        rootSub: "Leis ponderais de Lavoisier e Proust, evolução dos modelos atômicos, fenômenos luminosos de Bohr, semelhanças atômicas e distribuição eletrônica",
        nodes: [
          {
            title: "1. Leis Ponderais: Lavoisier e Proust",
            tone: "tone-lilac",
            items: [
              "<strong>Antecedentes históricos:</strong> Gregos e Empédocles propuseram os quatro elementos (terra, fogo, ar e água), enquanto Demócrito idealizou a matéria formada por partículas indivisíveis. Na Idade Média e no início da Química moderna, surgiu a <span class=\"term-hl\">teoria do flogisto</span>, que imaginava um princípio inflamável chamado flogisto.",
              "<strong><span class=\"term-hl\">Lei de Lavoisier</span> (Conservação das massas):</strong> Antoine Lavoisier revolucionou o estudo da matéria com balanças de precisão. Em um sistema fechado, a soma das massas dos reagentes é igual à soma das massas dos produtos (<span class=\"term-hl\">m_reagentes = m_produtos</span>). Ex.: na oxidação da palha de aço, a massa aumenta em relação ao ferro inicial porque o <span class=\"term-hl\">oxigênio (O₂)</span> se combina ao metal.",
              "<strong><span class=\"term-hl\">Lei de Proust</span> (Proporções definidas):</strong> Uma substância pura composta é formada por elementos combinados em <span class=\"term-hl\">proporções de massa fixas e constantes</span>. Se você dobra ou quadruplica a massa de um reagente, os demais participam na mesma proporção; qualquer quantidade acima dessa proporção vira <span class=\"term-hl\">excesso</span>."
            ],
            formula: "Conservação de massas: <span class=\"term-hl\">∑ m(reagentes) = ∑ m(produtos)</span> | Proporção constante de <span class=\"term-hl\">Proust</span>"
          },
          {
            title: "2. Modelos Atômicos: Dalton, Thomson e Rutherford",
            tone: "tone-emerald",
            items: [
              "<strong><span class=\"term-hl\">Modelo de Dalton</span> (1808, esfera maciça / bola de bilhar):</strong> O átomo seria uma esfera indivisível e indestrutível. Átomos de um mesmo elemento teriam massas e propriedades iguais, e as reações químicas seriam rearranjos desses átomos.",
              "<strong><span class=\"term-hl\">Modelo de Thomson</span> (1897, pudim de passas):</strong> Com os experimentos dos <span class=\"term-hl\">raios catódicos</span> em tubos de gás rarefeito, Thomson identificou partículas leves e negativas, os <span class=\"term-hl\">elétrons</span>, desviadas em direção ao polo positivo. Mostrou que o átomo é divisível e neutro, com elétrons incrustados em uma massa positiva.",
              "<strong><span class=\"term-hl\">Modelo de Rutherford</span> (1911, núcleo e eletrosfera):</strong> Ao bombardear uma fina lâmina de ouro com <span class=\"term-hl\">partículas alfa</span> (emitidas por polônio) diante de anteparo de <span class=\"term-hl\">ZnS</span>, a maioria atravessou direto, mas poucas desviaram ou rebateram. Concluiu que a carga positiva e quase toda a massa ficam concentradas em um <span class=\"term-hl\">núcleo</span> pequeno e denso, rodeado por uma <span class=\"term-hl\">eletrosfera</span> onde giram os elétrons."
            ]
          },
          {
            title: "3. Modelo de Bohr e Fenômenos Luminosos (Detalhado)",
            tone: "tone-amber",
            fullWidth: true,
            items: [
              "<strong><span class=\"term-hl\">Órbitas estacionárias</span> (1913):</strong> Niels Bohr propôs que os elétrons giram ao redor do núcleo em camadas ou níveis eletrônicos de energia permitida (<span class=\"term-hl\">K, L, M, N, O, P, Q</span>), sem irradiar energia enquanto permanecem em sua órbita.",
              "<strong><span class=\"term-hl\">Salto eletrônico</span> e <span class=\"term-hl\">fóton</span>:</strong> Ao absorver uma quantidade exata de energia, o elétron salta para uma camada mais externa (<span class=\"term-hl\">estado excitado</span>). Ao retornar ao nível mais interno (<span class=\"term-hl\">estado fundamental</span>), libera a diferença de energia na forma de onda eletromagnética (<span class=\"term-hl\">fóton</span> / luz), dada por <span class=\"term-hl\">E = h · f</span>.",
              "<strong><span class=\"term-hl\">Incandescência</span>:</strong> Emissão de luz visível provocada pelo <span class=\"term-hl\">aquecimento intenso</span> de um corpo (como o filamento de tungstênio aquecido pela corrente elétrica em lâmpadas incandescentes ou o ferro em brasa). Parte da energia elétrica vira calor e parte vira luz.",
              "<strong><span class=\"term-hl\">Fluorescência</span> e <span class=\"term-hl\">Fosforescência</span>:</strong> Ambos envolvem absorção de radiação (geralmente luz ultravioleta ou visível) que excita elétrons e emissão de luz ao retornarem. Na <span class=\"term-hl\">fluorescência</span>, a emissão de luz ocorre de forma quase imediata e cessa logo que a fonte de excitação é desligada (ex.: tintas marca-texto e lâmpadas fluorescentes). Na <span class=\"term-hl\">fosforescência</span>, o retorno eletrônico fica temporariamente retido em estados metaestáveis, fazendo o material continuar brilhando por algum tempo após o apagamento da luz (ex.: adesivos que brilham no escuro).",
              "<strong><span class=\"term-hl\">Quimiluminescência</span>, <span class=\"term-hl\">Bioluminescência</span> e <span class=\"term-hl\">Triboluminescência</span>:</strong> Na <span class=\"term-hl\">quimiluminescência</span>, a energia para excitar os elétrons vem de uma <span class=\"term-hl\">reação química</span>, gerando luz sem necessidade de alta temperatura (ex.: bastões luminosos). A <span class=\"term-hl\">bioluminescência</span> é um caso particular ocorrido em <span class=\"term-hl\">seres vivos</span> por reações enzimáticas (ex.: vaga-lumes, águas-vivas e algas marinhas). Já a <span class=\"term-hl\">triboluminescência</span> é a emissão de luz gerada por <span class=\"term-hl\">atrito, impacto, esmagamento ou fratura mecânica</span> de cristais (ex.: quebrar cristais de açúcar no escuro)."
            ],
            formula: "Energia do fóton: <span class=\"term-hl\">E = h · f</span> (onde <span class=\"term-hl\">h</span> é a constante de Planck e <span class=\"term-hl\">f</span> é a frequência)"
          },
          {
            title: "6. Esquema Visual: Salto Eletrônico de Bohr e Semelhanças Atômicas",
            tone: "tone-lilac",
            fullWidth: true,
            items: [
              "<div style='text-align:center; padding:6px 0;'><svg viewBox='0 0 680 185' style='width:100%; max-width:660px; height:auto; font-family:Nunito, sans-serif;'><rect x='4' y='4' width='672' height='177' rx='12' fill='#F8F6FC' stroke='#DCD2EB' stroke-width='1.5'/><rect x='16' y='12' width='648' height='22' rx='7' fill='#ECE3F5'/><text x='340' y='27' text-anchor='middle' font-size='11' font-weight='800' fill='#5E4387'>Salto Eletrônico (Bohr) e Semelhanças entre Átomos ou Íons</text><circle cx='115' cy='102' r='16' fill='#FCEBF3' stroke='#AD2163' stroke-width='1.6'/><text x='115' y='106' text-anchor='middle' font-size='9.5' font-weight='800' fill='#AD2163'>Núcleo</text><circle cx='115' cy='102' r='34' fill='none' stroke='#3D47A8' stroke-width='1.4' stroke-dasharray='4,2'/><circle cx='115' cy='102' r='54' fill='none' stroke='#059669' stroke-width='1.4' stroke-dasharray='4,2'/><circle cx='149' cy='102' r='5' fill='#3D47A8'/><circle cx='169' cy='102' r='5.5' fill='#D97706'/><path d='M 152 97 Q 162 76 167 96' fill='none' stroke='#AD2163' stroke-width='1.6'/><text x='115' y='168' text-anchor='middle' font-size='8.5' font-weight='800' fill='#35234A'>Absorve energia → salta; volta → emite fóton</text><rect x='240' y='46' width='420' height='122' rx='9' fill='#FFFFFF' stroke='#7B5EA7' stroke-width='1.4'/><text x='450' y='64' text-anchor='middle' font-size='10' font-weight='800' fill='#5E4387'>Resumo de Semelhanças e Camadas</text><rect x='254' y='74' width='192' height='36' rx='6' fill='#E3F7EF' stroke='#059669' stroke-width='1.1'/><text x='350' y='89' text-anchor='middle' font-size='8.8' font-weight='800' fill='#047857'>Isótopos: mesmo Z | Isóbaros: mesmo A</text><text x='350' y='102' text-anchor='middle' font-size='8.2' font-weight='700' fill='#35234A'>Isótonos: mesmos nêutrons</text><rect x='454' y='74' width='192' height='36' rx='6' fill='#FAEECD' stroke='#D97706' stroke-width='1.1'/><text x='550' y='89' text-anchor='middle' font-size='8.8' font-weight='800' fill='#8A5A0A'>Isoeletrônicos: mesmos elétrons</text><text x='550' y='102' text-anchor='middle' font-size='8.2' font-weight='700' fill='#35234A'>Mg²⁺, Na⁺ e O²⁻ têm 10 e⁻</text><rect x='254' y='118' width='392' height='40' rx='6' fill='#F8F6FC' stroke='#DCD2EB' stroke-width='1.1'/><text x='450' y='134' text-anchor='middle' font-size='8.8' font-weight='800' fill='#5E4387'>Subníveis: s (2) | p (6) | d (10) | f (14)</text><text x='450' y='149' text-anchor='middle' font-size='8.2' font-weight='700' fill='#35234A'>Ordem de Pauling: 1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d¹⁰ 4p⁶ 5s² 4d¹⁰ 5p⁶ 6s²...</text></svg></div>"
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo ENEM) Em uma reação de síntese de amônia, N₂ + 3 H₂ → 2 NH₃, parte-se de 28 g de gás nitrogênio e 6 g de gás hidrogênio, formando 34 g de amônia sem sobras. Caso se utilize o dobro das massas iniciais (56 g de N₂ e 12 g de H₂), e em um terceiro ensaio se coloquem 57 g de N₂ e 12 g de H₂, o que ocorre no terceiro ensaio segundo as leis ponderais?<br>a) Formam-se 69 g de NH₃ sem excesso de reagentes.<br>b) Formam-se 68 g de NH₃ e sobram 1 g de N₂ em excesso.<br>c) Formam-se 57 g de NH₃ e sobram 11 g de H₂ em excesso.<br>d) Formam-se 68 g de NH₃ e sobram 12 g de H₂ em excesso.<br>e) Não ocorre reação por falta de hidrogênio.",
          answer: "b) Formam-se 68 g de NH₃ e sobram 1 g de N₂ em excesso.",
          steps: "<strong>1. Aplicar a proporção fixa de Proust:</strong><br>Na proporção padrão, <span class=\"term-hl\">28 g</span> de N₂ reagem com <span class=\"term-hl\">6 g</span> de H₂ formando <span class=\"term-hl\">34 g</span> de NH₃. Multiplicando por 2, <span class=\"term-hl\">56 g</span> de N₂ reagem com <span class=\"term-hl\">12 g</span> de H₂ gerando <span class=\"term-hl\">68 g</span> de NH₃.<br><br><strong>2. Verificar o excesso e a conservação de Lavoisier:</strong><br>No terceiro ensaio, há <span class=\"term-hl\">57 g</span> de N₂ e <span class=\"term-hl\">12 g</span> de H₂. Como todo o H₂ (12 g) reage com <span class=\"term-hl\">56 g</span> de N₂, formam-se <span class=\"term-hl\">68 g</span> de NH₃ e sobra <span class=\"term-hl\">1 g</span> de N₂ em excesso (57 + 12 = 68 + 1).<br><br><strong>Gabarito: B</strong>"
        },
        {
          question: "(Estilo ENEM) Uma lâmpada de brinquedo que brilha no escuro após ser iluminada por uma lanterna e um bastão luminoso ativado ao ser dobrado ilustram mecanismos distintos ligados ao modelo atômico de Bohr. A emissão de luz provocada por uma reação química e a emissão prolongada após cessar a fonte luminosa correspondem, respectivamente, a:<br>a) incandescência e triboluminescência.<br>b) quimiluminescência e fosforescência.<br>c) fluorescência e bioluminescência.<br>d) bioluminescência e incandescência.<br>e) triboluminescência e fluorescência.",
          answer: "b) quimiluminescência e fosforescência.",
          steps: "<strong>1. Identificar a origem da luz por reação química:</strong><br>Quando a excitação eletrônica decorre de uma reação química, ocorre <span class=\"term-hl\">quimiluminescência</span> (quando ocorre em seres vivos, como vaga-lumes, chama-se <span class=\"term-hl\">bioluminescência</span>).<br><br><strong>2. Identificar o brilho persistente após desligar a luz:</strong><br>A liberação gradual de luz após a retirada da fonte excitadora caracteriza a <span class=\"term-hl\">fosforescência</span>, ao passo que a <span class=\"term-hl\">fluorescência</span> cessa praticamente de imediato.<br><br><strong>Gabarito: B</strong>"
        },
        {
          question: "(Estilo Vestibular) Considere o átomo de oxigênio com número atômico Z = 8 (em estado neutro) e os íons Mg²⁺ (Z = 12), Na⁺ (Z = 11) e O²⁻ (Z = 8). A distribuição eletrônica do átomo neutro de oxigênio no diagrama de Linus Pauling e a relação entre os três íons citados são, respectivamente:<br>a) 1s² 2s² 2p⁶; são isótopos.<br>b) 1s² 2s² 2p⁴; são isoeletrônicos (todos com 10 elétrons).<br>c) 1s² 2s² 2p⁴; são isóbaros.<br>d) 1s² 2s² 2p²; são isótonos.<br>e) 1s² 2s⁶; são isoeletrônicos (todos com 8 elétrons).",
          answer: "b) 1s² 2s² 2p⁴; são isoeletrônicos (todos com 10 elétrons).",
          steps: "<strong>1. Montar a distribuição do oxigênio (8 elétrons):</strong><br>Preenche-se <span class=\"term-hl\">1s²</span> (restam 6), depois <span class=\"term-hl\">2s²</span> (restam 4) e, no subnível <span class=\"term-hl\">2p</span>, colocam-se os <span class=\"term-hl\">4</span> elétrons restantes: <span class=\"term-hl\">1s² 2s² 2p⁴</span>.<br><br><strong>2. Contar os elétrons dos íons:</strong><br>• <span class=\"term-hl\">Mg²⁺</span>: 12 prótons menos 2 elétrons perdidos = <span class=\"term-hl\">10 elétrons</span>.<br>• <span class=\"term-hl\">Na⁺</span>: 11 prótons menos 1 elétron perdido = <span class=\"term-hl\">10 elétrons</span>.<br>• <span class=\"term-hl\">O²⁻</span>: 8 prótons mais 2 elétrons ganhos = <span class=\"term-hl\">10 elétrons</span>.<br>Por possuírem o mesmo número de elétrons, são <span class=\"term-hl\">isoeletrônicos</span>.<br><br><strong>Gabarito: B</strong>"
        }
      ],
      flashcards: [
        {
          front: "Qual é a diferença entre incandescência, fluorescência e fosforescência no modelo de Bohr?",
          highlight: "Incandescência = aquecimento térmico; Fluorescência = luz imediata que cessa logo; Fosforescência = brilho que persiste após apagar a luz",
          explanation: "Em todos os casos, elétrons absorvem energia e emitem fótons ao retornar a níveis de menor energia, variando a forma de excitação e o tempo de emissão."
        },
        {
          front: "Qual é a diferença entre quimiluminescência, bioluminescência e triboluminescência?",
          highlight: "Quimiluminescência = reação química; Bioluminescência = reação química em seres vivos; Triboluminescência = atrito ou impacto mecânico",
          explanation: "São formas de emissão de luz associadas a processos químicos ou mecânicos, distintas do aquecimento térmico da incandescência."
        },
        {
          front: "Como diferenciar isótopos, isóbaros, isótonos e isoeletrônicos?",
          highlight: "Isótopos = mesmo Z; Isóbaros = mesmo A; Isótonos = mesmos nêutrons; Isoeletrônicos = mesmos elétrons",
          explanation: "O número atômico (Z) identifica o elemento químico; o número de massa é a soma de prótons e nêutrons (A = p + n)."
        },
        {
          front: "Como se faz a distribuição eletrônica do oxigênio (Z = 8) no diagrama de Linus Pauling?",
          highlight: "1s² 2s² 2p⁴",
          explanation: "O subnível 1s recebe 2 elétrons, o 2s recebe 2 elétrons e o 2p recebe os 4 elétrons restantes (dentro do limite máximo de 6 para o subnível p)."
        }
      ],
      fillblanks: [
        {
          type: "Modelos Atômicos e Fenômenos Luminosos",
          template: "No modelo de Bohr, o elétron absorve energia para saltar para uma camada mais externa e, ao voltar, libera um ___; quando a luz surge por ação de seres vivos, chama-se ___, e quando continua brilhando após apagar a fonte luminosa, chama-se ___.",
          answers: ["fóton", "bioluminescência", "fosforescência"],
          distractors: ["nêutron", "incandescência", "fluorescência"],
          explanation: "A emissão de luz pelo retorno eletrônico gera fótons; nos seres vivos é bioluminescência e, com persistência após cessar o estímulo, fosforescência."
        },
        {
          type: "Leis Ponderais e Semelhanças Atômicas",
          template: "Pela lei de ___, a massa total se conserva nas reações, enquanto pela lei de ___, as massas que reagem mantêm proporção fixa; já átomos com mesmo número de massa são chamados de ___.",
          answers: ["Lavoisier", "Proust", "isóbaros"],
          distractors: ["Thomson", "Dalton", "isótopos"],
          explanation: "Lavoisier trata da conservação das massas, Proust das proporções definidas e isóbaros têm mesmo número de massa (A)."
        }
      ],
      vestibular: []
    },
    {
      id: "qui-atomo-parte-2",
      title: "Átomo - parte 2",
      mindmap: {
        rootTitle: "Átomo - Parte 2",
        rootSub: "Semelhanças atômicas, modelo atômico atual, números quânticos, distribuição eletrônica e magnetismo",
        nodes: [
          {
            title: "1. Semelhanças Atômicas",
            tone: "tone-lilac",
            fullWidth: true,
            items: [
              "O átomo é neutro, podendo ganhar e⁻ e se tornar um <span class='term-hl'>íon ânion (-)</span> ou perder, se tornando um <span class='term-hl'>íon cátion (+)</span>.",
              "<strong>• <span class='term-hl'>Isótopos</span>:</strong> possuem msm nº de prótons e massa ≠;",
              "<strong>• <span class='term-hl'>Isótonos</span>:</strong> possuem msm nº de nêutrons e massa ≠;",
              "<strong>• <span class='term-hl'>Isóbaros</span>:</strong> possuem msm nº de massa e nº atômico ≠;",
              "<strong>• <span class='term-hl'>Isoeletrônico</span>:</strong> possuem msm nº de e⁻.",
              "<div style='text-align:center; padding:6px 0;'><svg viewBox='0 0 680 155' style='width:100%; max-width:660px; height:auto; font-family:Nunito, sans-serif;'><rect x='4' y='4' width='672' height='147' rx='12' fill='#F8F6FC' stroke='#DCD2EB' stroke-width='1.5'/><text x='100' y='48' text-anchor='middle' font-size='26' font-weight='800' fill='#1E122B'>X</text><text x='118' y='34' font-size='10' font-weight='800' fill='#5E4387'>A → Massa</text><text x='80' y='64' text-anchor='end' font-size='10' font-weight='800' fill='#5E4387'>Z</text><text x='50' y='80' text-anchor='middle' font-size='9.5' font-weight='700' fill='#35234A'>nº atômico</text><text x='50' y='92' text-anchor='middle' font-size='9' font-weight='700' fill='#35234A'>(prótons)</text><rect x='145' y='66' width='125' height='26' rx='6' fill='#FAEECD' stroke='#D97706'/><text x='207' y='83' text-anchor='middle' font-size='11' font-weight='800' fill='#8A5A0A'>A = Z + Nêutrons</text><text x='360' y='52' text-anchor='middle' font-size='18' font-weight='800' fill='#1E122B'>X<tspan baseline-shift='super' font-size='10'>+2</tspan></text><text x='336' y='58' font-size='10' font-weight='700' fill='#35234A'>20</text><text x='385' y='44' font-size='9.5' font-weight='800' fill='#AD2163'>→ -2e⁻</text><text x='360' y='74' text-anchor='middle' font-size='10' font-weight='800' fill='#AD2163'>Cátion</text><text x='515' y='52' text-anchor='middle' font-size='18' font-weight='800' fill='#1E122B'>X<tspan baseline-shift='super' font-size='10'>-2</tspan></text><text x='491' y='58' font-size='10' font-weight='700' fill='#35234A'>20</text><text x='542' y='44' font-size='9.5' font-weight='800' fill='#047857'>→ +2e⁻</text><text x='515' y='74' text-anchor='middle' font-size='10' font-weight='800' fill='#047857'>Ânion</text><rect x='305' y='96' width='265' height='36' rx='8' fill='#FFFFFF' stroke='#C3B3D4'/><text x='437' y='118' text-anchor='middle' font-size='12' font-weight='800' fill='#1E122B'>₁₂Mg<tspan baseline-shift='super' font-size='9'>2+</tspan> → 12 - 2 = 10 elétrons</text></svg></div>"
            ]
          },
          {
            title: "2. Modelo Atômico Atual",
            tone: "tone-indigo",
            fullWidth: true,
            items: [
              "• <span class='term-hl'>Sommerfeld</span> alegou que as órbitas são elípticas e ñ circuais; Apresentou os <span class='term-hl'>subníveis</span>;",
              "• <span class='term-hl'>De Broglie</span> apresentou a dualidade - \"partícula-onda\": quando corpos são mto pequenos, podem alterar seu comportamento de partícula p/ onda - fis. quântica;",
              "• <span class='term-hl'>Heisenberg</span> apresentou o <span class='term-hl'>princípio da incerteza</span>, alegando que velocidade e local do e⁻ ñ podem ser definidos ao msm tempo. + perto = + velocidade do e⁻;",
              "• <span class='term-hl'>Schrodinger</span> apresentou a idéia de <span class='term-hl'>orbital</span> p/ se adequar ao princípio da incerteza. Em Bohr, a órbita era onde estava o e⁻, orbital é onde provavelmente ele está. Apresentou os <span class='term-hl'>números quânticos</span>."
            ]
          },
          {
            title: "3. Nº Quânticos (Camadas, Subníveis, Magnético, Spin e Hund)",
            tone: "tone-emerald",
            fullWidth: true,
            items: [
              "São nº que indicam onde está o e⁻. → Existem específicas, mas podemos teorizar outras. Na prática, o maior deles é 7.",
              "<strong>• Camadas (n):</strong> → p/ descobrir qnts e⁻ cabem em cada: <span class='term-hl'>2n²</span>.",
              "<strong>• Secundários / Azimutal (l):</strong> são os <span class='term-hl'>subníveis</span> (s, p, d, f).",
              "<strong>• Magnético (mʟ):</strong> indica o orbital do e⁻.",
              "<strong>• Spin:</strong> indica a direção do giro, sendo horário e antihorário. Valores: <span class='term-hl'>-1/2 e +1/2</span> (a prova tolera de, mas o padrão é esse).",
              "<strong>• <span class='term-hl'>Exclusão de Pauli</span>:</strong> 2 e⁻ ñ podem ter, no msm átomo, o msm conjunto de nº quânticos, ou seja, sempre terá spins contrários.",
              "<strong>• <span class='term-hl'>Regra de Hund</span>:</strong> tem q colocar e⁻ dentro de cada subnível antes de completar ele.",
              "<div style='text-align:center; padding:6px 0;'><svg viewBox='0 0 680 285' style='width:100%; max-width:660px; height:auto; font-family:Nunito, sans-serif;'><rect x='4' y='4' width='672' height='277' rx='12' fill='#F7FCF9' stroke='#B5E3CF' stroke-width='1.5'/><text x='170' y='24' text-anchor='middle' font-size='11' font-weight='800' fill='#047857'>Camadas (K–Q) &amp; Máx. de e⁻ (2n²)</text><text x='40' y='46' font-size='10.5' font-weight='800' fill='#1E122B'>Camadas:</text><text x='110' y='46' font-size='10.5' font-weight='800' fill='#5E4387'>K  L  M  N  O  P  Q</text><text x='40' y='66' font-size='10.5' font-weight='800' fill='#1E122B'>n:</text><text x='110' y='66' font-size='10.5' font-weight='700' fill='#35234A'>1  2   3   4   5   6   7</text><text x='40' y='86' font-size='10.5' font-weight='800' fill='#1E122B'>máx e⁻:</text><text x='110' y='86' font-size='10.5' font-weight='800' fill='#047857'>2  8  18 32 50 72 98</text><text x='40' y='118' font-size='10.5' font-weight='800' fill='#047857'>Subníveis (l):</text><text x='135' y='118' font-size='10.5' font-weight='800' fill='#5E4387'>s   p   d   f</text><text x='40' y='138' font-size='10' font-weight='700' fill='#35234A'>l:</text><text x='135' y='138' font-size='10' font-weight='700' fill='#35234A'>0   1   2   3</text><text x='40' y='158' font-size='10' font-weight='700' fill='#35234A'>máx de e⁻:</text><text x='135' y='158' font-size='10' font-weight='800' fill='#047857'>2   6  10  14</text><text x='40' y='178' font-size='10' font-weight='700' fill='#35234A'>nº de orbitais:</text><text x='135' y='178' font-size='10' font-weight='800' fill='#AD2163'>1   3   5   7</text><line x1='340' y1='14' x2='340' y2='270' stroke='#B5E3CF' stroke-width='1.5'/><text x='510' y='24' text-anchor='middle' font-size='11' font-weight='800' fill='#5E4387'>Magnético (mʟ) • Spin • Regra de Hund</text><text x='362' y='48' font-size='9.5' font-weight='800' fill='#1E122B'>s:</text><rect x='385' y='36' width='22' height='20' fill='#FFFFFF' stroke='#1E122B'/><text x='396' y='50' text-anchor='middle' font-size='11'>↑</text><text x='416' y='50' font-size='9' font-weight='700' fill='#5E4387'>mʟ=0</text><text x='362' y='78' font-size='9.5' font-weight='800' fill='#1E122B'>p:</text><rect x='385' y='66' width='22' height='20' fill='#FFFFFF' stroke='#1E122B'/><rect x='407' y='66' width='22' height='20' fill='#FFFFFF' stroke='#1E122B'/><rect x='429' y='66' width='22' height='20' fill='#FFFFFF' stroke='#1E122B'/><text x='396' y='80' text-anchor='middle' font-size='11'>↑</text><text x='459' y='80' font-size='9' font-weight='700' fill='#5E4387'>mʟ=-1</text><text x='396' y='63' text-anchor='middle' font-size='7.5'>-1</text><text x='418' y='63' text-anchor='middle' font-size='7.5'>0</text><text x='440' y='63' text-anchor='middle' font-size='7.5'>+1</text><text x='362' y='110' font-size='9.5' font-weight='800' fill='#1E122B'>d:</text><rect x='385' y='98' width='22' height='20' fill='#FFFFFF' stroke='#1E122B'/><rect x='407' y='98' width='22' height='20' fill='#FFFFFF' stroke='#1E122B'/><rect x='429' y='98' width='22' height='20' fill='#FFFFFF' stroke='#1E122B'/><rect x='451' y='98' width='22' height='20' fill='#FFFFFF' stroke='#1E122B'/><rect x='473' y='98' width='22' height='20' fill='#FFFFFF' stroke='#1E122B'/><text x='462' y='112' text-anchor='middle' font-size='11'>↑</text><text x='503' y='112' font-size='9' font-weight='700' fill='#5E4387'>mʟ=+1</text><text x='362' y='142' font-size='9.5' font-weight='800' fill='#1E122B'>f:</text><rect x='385' y='130' width='22' height='20' fill='#FFFFFF' stroke='#1E122B'/><rect x='407' y='130' width='22' height='20' fill='#FFFFFF' stroke='#1E122B'/><rect x='429' y='130' width='22' height='20' fill='#FFFFFF' stroke='#1E122B'/><rect x='451' y='130' width='22' height='20' fill='#FFFFFF' stroke='#1E122B'/><rect x='473' y='130' width='22' height='20' fill='#FFFFFF' stroke='#1E122B'/><rect x='495' y='130' width='22' height='20' fill='#FFFFFF' stroke='#1E122B'/><rect x='517' y='130' width='22' height='20' fill='#FFFFFF' stroke='#1E122B'/><text x='528' y='144' text-anchor='middle' font-size='11'>↑</text><text x='547' y='144' font-size='9' font-weight='700' fill='#5E4387'>mʟ=+3</text><text x='362' y='182' font-size='9.5' font-weight='800' fill='#AD2163'>Spin:</text><rect x='405' y='168' width='26' height='22' fill='#FAEECD' stroke='#D97706'/><text x='418' y='183' text-anchor='middle' font-size='11'>↑↓</text><text x='418' y='202' text-anchor='middle' font-size='8'>-1/2 +1/2</text><text x='362' y='230' font-size='9.5' font-weight='800' fill='#047857'>Hund (3p⁴):</text><rect x='432' y='216' width='24' height='22' fill='#FFFFFF' stroke='#059669'/><rect x='456' y='216' width='24' height='22' fill='#FFFFFF' stroke='#059669'/><rect x='480' y='216' width='24' height='22' fill='#FFFFFF' stroke='#059669'/><text x='444' y='231' text-anchor='middle' font-size='11'>↑↓</text><text x='468' y='231' text-anchor='middle' font-size='11'>↑</text><text x='492' y='231' text-anchor='middle' font-size='11'>↑</text><text x='362' y='262' font-size='9.5' font-weight='800' fill='#047857'>Hund (4d⁵):</text><rect x='432' y='248' width='24' height='22' fill='#FFFFFF' stroke='#059669'/><rect x='456' y='248' width='24' height='22' fill='#FFFFFF' stroke='#059669'/><rect x='480' y='248' width='24' height='22' fill='#FFFFFF' stroke='#059669'/><rect x='504' y='248' width='24' height='22' fill='#FFFFFF' stroke='#059669'/><rect x='528' y='248' width='24' height='22' fill='#FFFFFF' stroke='#059669'/><text x='444' y='263' text-anchor='middle' font-size='11'>↑</text><text x='468' y='263' text-anchor='middle' font-size='11'>↑</text><text x='492' y='263' text-anchor='middle' font-size='11'>↑</text><text x='516' y='263' text-anchor='middle' font-size='11'>↑</text><text x='540' y='263' text-anchor='middle' font-size='11'>↑</text></svg></div>"
            ]
          },
          {
            title: "4. Distribuição Eletrônica — Diagrama de Linus Pauling",
            tone: "tone-amber",
            fullWidth: true,
            items: [
              "Ao somar n (principais K, L...) com os l (secundários s, p...), tem-se a <span class='term-hl'>energia do e⁻</span>. Quando ela é igual, aquele com + nº principal será o + energético. Ex.: 4s (4 + 0 = 4) &gt; 3p (3 + 1 = 4) → por isso a distribuição é na diagonal, terminando no s.",
              "<strong>• Em cátions e ânions:</strong> tem q tirar / botar e⁻ na <span class='term-hl'>camada mais externa</span> (camada de valência) e ñ necessariamente a mais energética.",
              "Ex.: ₂₆Fe³⁺ (-3e⁻): 1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d⁶ → tira 2e⁻ do 4s e 1e⁻ do 3d → fica 1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁵.",
              "Ex.: ₈O²⁻ (+2e⁻): 1s² 2s² 2p⁴ → +2e⁻ → 1s² 2s² 2p⁶.",
              "<strong>• Distribuição Anômala:</strong> quando um subnível está semi ou totalmente preenchido, ele é + estável, ent buscamos a estabilidade. É o caso do <span class='term-hl'>Cromo</span> e o <span class='term-hl'>Cobre</span>.",
              "₂₄Cr: 1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹ 3d⁵ &nbsp;|&nbsp; ₂₉Cu: 1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹ 3d¹⁰.",
              "<strong>• <span class='term-hl'>Diamagnetismo</span>:</strong> tds os e⁻ emparelhados. &nbsp;<strong>• <span class='term-hl'>Paramagnetismo</span>:</strong> ao menos 1 e⁻ desemparelhado. &nbsp;<strong>• <span class='term-hl'>Ferromagnetismo</span>:</strong> atraído pelo ímã, Fe, Co, Ni: ñ dá p/ matar por distribuição eletrônica.",
              "<div style='text-align:center; padding:6px 0;'><svg viewBox='0 0 680 230' style='width:100%; max-width:660px; height:auto; font-family:Nunito, sans-serif;'><rect x='4' y='4' width='672' height='222' rx='12' fill='#FFFDF7' stroke='#EED69A' stroke-width='1.5'/><text x='155' y='24' text-anchor='middle' font-size='11' font-weight='800' fill='#8A5A0A'>Diagrama de Linus Pauling (diagonal)</text><text x='45' y='50' font-size='10' font-weight='800' fill='#5E4387'>K</text><text x='85' y='50' font-size='10.5' font-weight='700'>1s²</text><text x='45' y='74' font-size='10' font-weight='800' fill='#5E4387'>L</text><text x='85' y='74' font-size='10.5' font-weight='700'>2s²  2p⁶</text><text x='45' y='98' font-size='10' font-weight='800' fill='#5E4387'>M</text><text x='85' y='98' font-size='10.5' font-weight='700'>3s²  3p⁶  3d¹⁰</text><text x='45' y='122' font-size='10' font-weight='800' fill='#5E4387'>N</text><text x='85' y='122' font-size='10.5' font-weight='700'>4s²  4p⁶  4d¹⁰  4f¹⁴</text><text x='45' y='146' font-size='10' font-weight='800' fill='#5E4387'>O</text><text x='85' y='146' font-size='10.5' font-weight='700'>5s²  5p⁶  5d¹⁰  5f¹⁴</text><text x='45' y='170' font-size='10' font-weight='800' fill='#5E4387'>P</text><text x='85' y='170' font-size='10.5' font-weight='700'>6s²  6p⁶  6d¹⁰</text><text x='45' y='194' font-size='10' font-weight='800' fill='#5E4387'>Q</text><text x='85' y='194' font-size='10.5' font-weight='700'>7s²  7p⁶</text><line x1='102' y1='40' x2='78' y2='60' stroke='#AD2163' stroke-width='1.5' stroke-dasharray='3,2'/><line x1='102' y1='64' x2='78' y2='84' stroke='#AD2163' stroke-width='1.5' stroke-dasharray='3,2'/><line x1='132' y1='64' x2='78' y2='108' stroke='#AD2163' stroke-width='1.5' stroke-dasharray='3,2'/><line x1='132' y1='88' x2='78' y2='132' stroke='#AD2163' stroke-width='1.5' stroke-dasharray='3,2'/><line x1='340' y1='14' x2='340' y2='214' stroke='#EED69A' stroke-width='1.5'/><text x='510' y='24' text-anchor='middle' font-size='11' font-weight='800' fill='#8A5A0A'>Magnetismo (orbitais)</text><text x='362' y='66' font-size='10' font-weight='800' fill='#047857'>Diamagnetismo:</text><rect x='460' y='52' width='24' height='22' fill='#FFFFFF' stroke='#059669'/><rect x='484' y='52' width='24' height='22' fill='#FFFFFF' stroke='#059669'/><rect x='508' y='52' width='24' height='22' fill='#FFFFFF' stroke='#059669'/><text x='472' y='67' text-anchor='middle' font-size='11'>↑↓</text><text x='496' y='67' text-anchor='middle' font-size='11'>↑↓</text><text x='520' y='67' text-anchor='middle' font-size='11'>↑↓</text><text x='362' y='112' font-size='10' font-weight='800' fill='#AD2163'>Paramagnetismo:</text><rect x='460' y='98' width='24' height='22' fill='#FFFFFF' stroke='#AD2163'/><rect x='484' y='98' width='24' height='22' fill='#FFFFFF' stroke='#AD2163'/><rect x='508' y='98' width='24' height='22' fill='#FFFFFF' stroke='#AD2163'/><text x='472' y='113' text-anchor='middle' font-size='11'>↑↓</text><text x='496' y='113' text-anchor='middle' font-size='11'>↑↓</text><text x='520' y='113' text-anchor='middle' font-size='11'>↑</text><rect x='362' y='142' width='285' height='56' rx='8' fill='#FCEBF3' stroke='#AD2163'/><text x='504' y='164' text-anchor='middle' font-size='10' font-weight='800' fill='#AD2163'>Ferromagnetismo: Fe, Co, Ni</text><text x='504' y='182' text-anchor='middle' font-size='9' font-weight='700' fill='#35234A'>atraído pelo ímã • ñ dá p/ matar só pela distribuição</text></svg></div>"
            ]
          }
        ]
      },
      practice: [
        {
          question: "Faça a distribuição eletrônica do cátion ₂₆Fe³⁺ e identifique de quais subníveis saem os elétrons.",
          answer: "1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁵.",
          steps: "Átomo neutro: 1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d⁶. Como é cátion, retiramos 2e⁻ da camada mais externa (4s²) e 1e⁻ do 3d⁶."
        }
      ],
      flashcards: [
        {
          front: "Qual a diferença entre órbita (Bohr) e orbital (Schrodinger)?",
          highlight: "Órbita = onde o e⁻ estava; orbital = onde provavelmente ele está",
          explanation: "O conceito de orbital adequa o modelo ao princípio da incerteza de Heisenberg."
        },
        {
          front: "O que diz a Regra de Hund e a Exclusão de Pauli?",
          highlight: "Hund = preencher cada orbital antes de completar; Pauli = 2 e⁻ no mesmo átomo sempre têm spins contrários",
          explanation: "Evita que dois elétrons tenham exatamente os mesmos 4 números quânticos."
        }
      ],
      fillblanks: [
        {
          type: "Semelhanças Atômicas",
          template: "___ possuem mesmo número de prótons; ___ possuem mesmo número de nêutrons; ___ possuem mesmo número de massa.",
          answers: ["Isótopos", "Isótonos", "Isóbaros"],
          distractors: ["Isoeletrônicos", "Cátions", "Ânions"],
          explanation: "Comparação direta entre número atômico (Z), nêutrons e massa (A)."
        }
      ],
      vestibular: [
        {
          statement: "No caso do cátion ₂₆Fe³⁺, os três elétrons perdidos saem inicialmente de qual subnível?",
          options: [
            "3d⁶, pois é o mais energético.",
            "4s², por pertencer à camada mais externa (valência), e depois 1 elétron do 3d⁶.",
            "1s², por ser o mais próximo do núcleo.",
            "2p⁶, por estar completo.",
            "3p⁶, por ter menor energia."
          ],
          correctIndex: 1,
          explanation: "Em cátions, retira-se elétrons da <span class='term-hl'>camada mais externa</span> (4s²), e não necessariamente do subnível mais energético."
        },
        {
          statement: "A distribuição eletrônica anômala do cromo (₂₄Cr) e do cobre (₂₉Cu) ocorre para:",
          options: [
            "deixar a camada K vazia.",
            "alcançar maior estabilidade com subnível d semipreenchido (3d⁵) ou totalmente preenchido (3d¹⁰).",
            "anular a carga nuclear.",
            "transformar o átomo em ânion.",
            "contrariar o princípio da incerteza."
          ],
          correctIndex: 1,
          explanation: "Cr termina em <span class='term-hl'>4s¹ 3d⁵</span> e Cu em <span class='term-hl'>4s¹ 3d¹⁰</span>."
        }
      ]
    }
  ]
});