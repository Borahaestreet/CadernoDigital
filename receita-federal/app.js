/* ============================================================================
   CADERNO DIGITAL - RECEITA FEDERAL DO BRASIL (RFB • BANCA FGV)
   Arquivo: app.js (Lógica, Renderização, Busca, Progresso, Áudio e Material)
   ============================================================================ */

const STUDY_TOPICS = [
  // =========================================================================
  // MÓDULO I: CONHECIMENTOS BÁSICOS (5 MÓDULOS)
  // =========================================================================
  {
    id: 'bas1-port-ingles',
    group: 'basicos',
    stepNumber: 'B1',
    moduleTitle: 'Módulo I • Básico 01',
    shortTitle: 'Português & Inglês',
    subtitle: 'Semântica, Reescrita FGV, Coesão Textual e Leitura Técnica em Inglês',
    discipline: 'Língua Portuguesa e Inglesa',
    level: 'Núcleo Comum Obrigatório',
    estimatedTime: '60 min de leitura ativa',
    fgvWeight: 'Altíssima incidência (Maior filtro de eliminação nas provas da FGV)',
    intro: `
      <p class="leading-relaxed text-[#432f2e]/90">
        Diferentemente do ENEM, em que a leitura global e sociocultural predomina, a banca <span class="term-hl">FGV</span> trata a <span class="term-hl">Língua Portuguesa</span> como uma prova de precisão lógico-semântica. O examinador avalia sua capacidade de perceber alterações sutis de sentido na <span class="term-hl">reescrita de frases</span>, o valor argumentativo dos <span class="term-hl">conectivos (conjunções e preposições)</span>, a <span class="term-hl">referenciação pronominal</span> e a distinção rigorosa entre <span class="term-hl">tipologias textuais</span> (narração, descrição, dissertação expositiva, dissertação argumentativa e injunção).
      </p>
      <p class="leading-relaxed text-[#432f2e]/90 mt-3">
        Em <span class="term-hl">Língua Inglesa</span>, a FGV apresenta textos autênticos extraídos de publicações internacionais sobre economia, tributação global, comércio exterior, tecnologia e inteligência artificial (como <em>The Economist</em>, <em>Financial Times</em> e relatórios da OCDE), exigindo <span class="term-hl">compreensão inferencial</span>, domínio de <span class="term-hl">falsos cognatos</span> e valor semântico de <em>linking words</em>.
      </p>
    `,
    sections: [
      {
        id: 'b1-sec1',
        heading: '1. Língua Portuguesa na FGV: Semântica, Reescrita e Valor dos Conectivos',
        body: `
          <p class="text-[#432f2e]/90 leading-relaxed">
            Para gabaritar Português na FGV, abandone a memorização mecânica de nomenclaturas isoladas e concentre-se no efeito de sentido produzido pelas estruturas gramaticais:
          </p>
          <ul class="mt-2.5 space-y-2 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">Reescrita de Frases (Correção + Sentido Original):</span> Uma reescrita só é válida na FGV se mantiver simultaneamente a <span class="term-hl">correção gramatical</span> (concordância, regência, crase e pontuação) e o <span class="term-hl">sentido lógico original</span>. Trocar uma oração causal por consecutiva, ou alterar o modo verbal do indicativo (certeza) para o subjuntivo (hipótese), invalida a alternativa mesmo que a frase fique gramaticalmente perfeita.</li>
            <li><span class="term-hl">Conjunções Coordenativas e Subordinativas:</span> Domine as substituições equivalentes: <span class="term-hl">Concessivas</span> (<em>embora, conquanto, malgrado, posto que, ainda que</em> + subjuntivo) expressam contraste sem anular a ideia principal; <span class="term-hl">Causais</span> (<em>visto que, já que, porquanto, uma vez que</em>) indicam a origem do fato; <span class="term-hl">Consecutivas</span> (<em>de modo que, tanto que, de sorte que</em>) indicam o resultado; <span class="term-hl">Finais</span> (<em>a fim de que, para que</em>) indicam propósito; e <span class="term-hl">Condicionais</span> (<em>caso, desde que, contanto que, a menos que</em>).</li>
            <li><span class="term-hl">Tipologia Textual versus Gênero Textual:</span> <span class="term-hl">Texto Descritivo</span> retrata características estáticas, predomínio de substantivos, adjetivos e verbos de estado (pretérito imperfeito ou presente atemporal); <span class="term-hl">Texto Narrativo</span> apresenta progressão temporal de ações, personagens, espaço e verbos no pretérito perfeito; <span class="term-hl">Texto Dissertativo-Expositivo</span> informa e explica conceitos com neutralidade; <span class="term-hl">Texto Dissertativo-Argumentativo</span> defende uma tese com juízo de valor e argumentos; e <span class="term-hl">Texto Injuntivo</span> orienta ou ordena ações (verbos no imperativo, infinitivo ou futuro do presente com valor de dever, como leis e manuais).</li>
            <li><span class="term-hl">Coesão Referencial e Sequencial:</span> Observe a retomada por <span class="term-hl">anáfora</span> (retoma termo já citado) e <span class="term-hl">catáfora</span> (antecipa termo que ainda virá), além da distinção entre <span class="term-hl">este/isto</span> (aponta para o que será dito ou para o elemento mais próximo) e <span class="term-hl">esse/isso</span> (retoma o que já foi mencionado no texto).</li>
          </ul>
        `
      },
      {
        id: 'b1-sec2',
        heading: '2. Língua Inglesa: Estratégia de Leitura Técnica e Conectivos de Contraste',
        body: `
          <p class="text-[#432f2e]/90 leading-relaxed">
            Nas provas da Receita Federal, os textos em inglês costumam abordar <span class="term-hl">tributação internacional (BEPS/OCDE)</span>, <span class="term-hl">cadeias globais de suprimentos</span>, <span class="term-hl">evasão fiscal</span> e <span class="term-hl">governança digital</span>. Aplique estas três regras de resolução:
          </p>
          <ul class="mt-2 space-y-2 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">Linking Words Críticas:</span> Atenção máxima aos conectivos de contraste e concessão que invertem a direção argumentativa do parágrafo: <em>However, Nevertheless, Nonetheless</em> (entretanto/contudo), <em>Although, Even though, Though</em> (embora), <em>Whereas, While</em> (enquanto/ao passo que) e <em>Despite, In spite of</em> (apesar de, seguidos de substantivo ou verbo com <em>-ing</em>).</li>
            <li><span class="term-hl">Falsos Cognatos Frequentes em Textos Fiscais:</span> <em>Tax evasion</em> (sonegação fiscal ilegal) versus <em>Tax avoidance</em> (elisão fiscal lícita); <em>Customs</em> (alfândega/aduana); <em>Tariff</em> (tarifa aduaneira); <em>Revenue</em> (receita/arrecadação); <em>Enforcement</em> (aplicação/fiscalização da lei); <em>Compliance</em> (conformidade); <em>Actually</em> (na verdade, e não atualmente); <em>Eventually</em> (finalmente/por fim, e não eventualmente); e <em>Comprehensive</em> (abrangente/completo, e não compreensivo).</li>
            <li><span class="term-hl">Modal Verbs e Grau de Certeza:</span> Distinga obrigação estrita (<em>must, shall, have to</em>), recomendação (<em>should, ought to</em>) e possibilidade/especulação (<em>may, might, could</em>). A FGV costuma transformar uma possibilidade do texto (<em>might reduce</em>) em afirmação categórica nas alternativas erradas.</li>
          </ul>
        `
      }
    ],
    svgDiagramTitle: 'Mapa Semântico FGV: Conectivos Lógicos em Português e Inglês',
    svgDiagram: `
      <svg viewBox="0 0 840 220" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e] p-2">
        <text x="420" y="24" text-anchor="middle" fill="#feefb8" font-size="13" font-weight="800">EQUIVALÊNCIA DE CONECTIVOS (PORTUGUÊS &amp; INGLÊS • PADRÃO FGV)</text>
        <rect x="20" y="42" width="255" height="162" rx="10" fill="#2f201f" stroke="#feefb8" stroke-width="1.6" />
        <text x="147" y="64" text-anchor="middle" fill="#feefb8" font-size="11.5" font-weight="800">CONCESSÃO &amp; CONTRASTE</text>
        <line x1="34" y1="74" x2="260" y2="74" stroke="#feefb8" stroke-opacity="0.25" />
        <text x="36" y="95" fill="#c4dae8" font-size="10.5" font-weight="800">PT:</text>
        <text x="58" y="95" fill="#fffdf7" font-size="10" font-weight="600">Embora, conquanto, posto que,</text>
        <text x="36" y="109" fill="#fffdf7" font-size="10" font-weight="600">malgrado, não obstante, todavia.</text>
        <text x="36" y="135" fill="#feefb8" font-size="10.5" font-weight="800">EN:</text>
        <text x="58" y="135" fill="#fffdf7" font-size="10" font-weight="600">Although, though, despite, in spite</text>
        <text x="36" y="149" fill="#fffdf7" font-size="10" font-weight="600">of, however, nevertheless, whereas.</text>
        <text x="36" y="182" fill="#feefb8" font-size="9.5" font-weight="700">Prevalece a ideia da oração principal!</text>
        <rect x="292" y="42" width="255" height="162" rx="10" fill="#2f201f" stroke="#c4dae8" stroke-width="1.6" />
        <text x="419" y="64" text-anchor="middle" fill="#c4dae8" font-size="11.5" font-weight="800">CAUSA &amp; EXPLICAÇÃO</text>
        <line x1="306" y1="74" x2="532" y2="74" stroke="#c4dae8" stroke-opacity="0.25" />
        <text x="308" y="95" fill="#c4dae8" font-size="10.5" font-weight="800">PT:</text>
        <text x="330" y="95" fill="#fffdf7" font-size="10" font-weight="600">Visto que, já que, porquanto,</text>
        <text x="308" y="109" fill="#fffdf7" font-size="10" font-weight="600">uma vez que, haja vista que.</text>
        <text x="308" y="135" fill="#feefb8" font-size="10.5" font-weight="800">EN:</text>
        <text x="330" y="135" fill="#fffdf7" font-size="10" font-weight="600">Because, since, as, due to, owing</text>
        <text x="308" y="149" fill="#fffdf7" font-size="10" font-weight="600">to, on account of, inasmuch as.</text>
        <text x="308" y="182" fill="#c4dae8" font-size="9.5" font-weight="700">A causa ocorre antes da consequência.</text>
        <rect x="564" y="42" width="255" height="162" rx="10" fill="#2f201f" stroke="#feefb8" stroke-width="1.6" />
        <text x="691" y="64" text-anchor="middle" fill="#feefb8" font-size="11.5" font-weight="800">CONCLUSÃO &amp; FINALIDADE</text>
        <line x1="578" y1="74" x2="804" y2="74" stroke="#feefb8" stroke-opacity="0.25" />
        <text x="580" y="95" fill="#c4dae8" font-size="10.5" font-weight="800">PT:</text>
        <text x="602" y="95" fill="#fffdf7" font-size="10" font-weight="600">Portanto, logo, destarte, por isso</text>
        <text x="580" y="109" fill="#fffdf7" font-size="10" font-weight="600">(conclusão) / A fim de que (finalidade).</text>
        <text x="580" y="135" fill="#feefb8" font-size="10.5" font-weight="800">EN:</text>
        <text x="602" y="135" fill="#fffdf7" font-size="10" font-weight="600">Therefore, thus, hence, thereby</text>
        <text x="580" y="149" fill="#fffdf7" font-size="10" font-weight="600">(conclusão) / In order to, so as to (fim).</text>
        <text x="580" y="182" fill="#feefb8" font-size="9.5" font-weight="700">Fechamento lógico do raciocínio.</text>
      </svg>
    `,
    fgvTraps: [
      'Atenção à locução "posto que": na norma culta e nas provas da FGV, "posto que" tem valor CONCESSIVO (equivale a "embora"), e NÃO valor causal! Nunca substitua "posto que" por "porque".',
      'Em preposições + pronome relativo, o erro favorito da FGV é omitir a preposição exigida pelo verbo da oração adjetiva: "O cargo a que aspiro" (quem aspira no sentido de desejar, aspira A algo) e "A lei de que discordo" (quem discorda, discorda DE algo).',
      'Na voz passiva sintética ("Analisam-se os processos fiscais"), "os processos fiscais" é o Sujeito Paciente, portanto o verbo concorda obrigatoriamente no plural. Já com verbos transitivos indiretos ("Precisa-se de auditores"), o "se" é Índice de Indeterminação do Sujeito e o verbo fica invariavelmente na 3ª pessoa do singular.'
    ],
    quiz: [
      {
        question: '(Estilo FGV) Considere o período: "Posto que a arrecadação federal tenha crescido no primeiro trimestre, o déficit primário exigiu contingenciamento de despesas." Assinale a opção em que a reescrita mantém a correção gramatical e o sentido lógico original do período.',
        options: [
          'Visto que a arrecadação federal cresceu no primeiro trimestre, o déficit primário exigiu contingenciamento de despesas.',
          'Conquanto a arrecadação federal tenha crescido no primeiro trimestre, o déficit primário exigiu contingenciamento de despesas.',
          'Porquanto a arrecadação federal cresceu no primeiro trimestre, o déficit primário exigiu contingenciamento de despesas.',
          'À medida que a arrecadação federal cresceu no primeiro trimestre, o déficit primário exigiu contingenciamento de despesas.'
        ],
        correctIndex: 1,
        explanation: 'Correta: B. A conjunção "posto que" possui valor concessivo (equivale a "embora"), mantendo o verbo no subjuntivo ("tenha crescido"). A conjunção "conquanto" também é concessiva e preserva integralmente o sentido de contraste e a estrutura verbal. "Visto que" e "porquanto" são causais, e "à medida que" é proporcional.'
      },
      {
        question: '(Estilo FGV - English) In international tax reports, the sentence "Tax avoidance differs from tax evasion in that the former relies on legal loopholes, whereas the latter involves illegal concealment of income" means that:',
        options: [
          'Both tax avoidance and tax evasion are criminal offenses punished with imprisonment.',
          'Tax evasion uses legal means to reduce taxes, while tax avoidance is an illegal practice.',
          'Tax avoidance uses legal gaps to reduce tax liability, while tax evasion consists of unlawfully hiding income.',
          'Tax avoidance and tax evasion are synonymous terms in international customs law.'
        ],
        correctIndex: 2,
        explanation: 'Correta: C. "Tax avoidance" (elisão fiscal) utiliza brechas legais ("legal loopholes") para reduzir tributos licitamente, ao passo que ("whereas") "tax evasion" (evasão/sonegação fiscal) envolve a ocultação ilegal de renda ("illegal concealment of income").'
      }
    ]
  },
  {
    id: 'bas2-rlm-estatistica',
    group: 'basicos',
    stepNumber: 'B2',
    moduleTitle: 'Módulo I • Básico 02',
    shortTitle: 'RLM & Estatística',
    subtitle: 'Lógica Proposicional, Combinatória, Probabilidade e Inferência Estatística',
    discipline: 'Raciocínio Lógico e Estatística',
    level: 'Núcleo Comum Obrigatório',
    estimatedTime: '65 min de leitura ativa',
    fgvWeight: 'Alta incidência (Equivalências lógicas, Probabilidade e Distribuição Normal)',
    intro: `
      <p class="leading-relaxed text-[#432f2e]/90">
        A disciplina de <span class="term-hl">Raciocínio Lógico-Matemático e Estatística</span> divide-se em dois blocos complementares na Receita Federal: a <span class="term-hl">Lógica Formal e Matemática Discreta</span> (proposições, tabelas-verdade, negações, equivalências, conjuntos, análise combinatória e probabilidade) e a <span class="term-hl">Estatística Descritiva e Inferencial</span> (média, mediana, moda, variância, desvio-padrão, correlação, distribuições Binomial e Normal, amostragem e testes de hipóteses).
      </p>
    `,
    sections: [
      {
        id: 'b2-sec1',
        heading: '1. Lógica Proposicional: Tabelas-Verdade, Negações e Equivalências (Leis de De Morgan)',
        body: `
          <p class="text-[#432f2e]/90 leading-relaxed">
            Uma <span class="term-hl">proposição lógica</span> é toda sentença declarativa que pode ser classificada como <span class="term-hl">Verdadeira (V)</span> ou <span class="term-hl">Falsa (F)</span> (excluem-se perguntas, exclamações, ordens e sentenças abertas sem valor definido). O número de linhas de uma tabela-verdade com <em>n</em> proposições simples é <span class="term-hl">2ⁿ</span>.
          </p>
          <div class="mt-3 overflow-x-auto rounded-xl border border-[#432f2e]/20">
            <table class="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr class="bg-[#432f2e] text-[#feefb8]">
                  <th class="p-3 font-extrabold">Conectivo Lógico</th>
                  <th class="p-3 font-extrabold">Quando é Verdadeiro / Falso</th>
                  <th class="p-3 font-extrabold">Negação Lógica (~)</th>
                  <th class="p-3 font-extrabold">Equivalência Principal</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-[#432f2e]/15 text-[#432f2e]">
                <tr class="bg-[#fffdf7]">
                  <td class="p-3 font-extrabold">Conjunção (p ∧ q: "p e q")</td>
                  <td class="p-3 font-medium">Só é <span class="term-hl">V</span> se ambas forem V.</td>
                  <td class="p-3 font-medium"><span class="term-hl">~p ∨ ~q</span> (Nega tudo e troca E por OU)</td>
                  <td class="p-3 font-medium">Comutativa: p ∧ q ⇔ q ∧ p</td>
                </tr>
                <tr class="bg-[#f7f2e4]">
                  <td class="p-3 font-extrabold">Disjunção Inclusiva (p ∨ q: "p ou q")</td>
                  <td class="p-3 font-medium">Só é <span class="term-hl">F</span> se ambas forem F.</td>
                  <td class="p-3 font-medium"><span class="term-hl">~p ∧ ~q</span> (Nega tudo e troca OU por E)</td>
                  <td class="p-3 font-medium">Comutativa: p ∨ q ⇔ q ∨ p</td>
                </tr>
                <tr class="bg-[#fffdf7]">
                  <td class="p-3 font-extrabold">Condicional (p → q: "Se p, então q")</td>
                  <td class="p-3 font-medium">Só é <span class="term-hl">F</span> quando V → F (regra Vera Fischer).</td>
                  <td class="p-3 font-medium"><span class="term-hl">p ∧ ~q</span> (Mantém a 1ª E nega a 2ª)</td>
                  <td class="p-3 font-medium"><span class="term-hl">~q → ~p</span> (Contrapositiva) ou <span class="term-hl">~p ∨ q</span></td>
                </tr>
                <tr class="bg-[#f7f2e4]">
                  <td class="p-3 font-extrabold">Bicondicional (p ↔ q: "p se e somente se q")</td>
                  <td class="p-3 font-medium">É <span class="term-hl">V</span> quando valores são iguais (VV ou FF).</td>
                  <td class="p-3 font-medium"><span class="term-hl">p ⊻ q</span> (Disjunção exclusiva: "Ou p, ou q")</td>
                  <td class="p-3 font-medium">(p → q) ∧ (q → p)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p class="text-[#432f2e]/90 leading-relaxed mt-3">
            Na <span class="term-hl">Análise Combinatória</span>, verifique se a ordem dos elementos altera o agrupamento: se a ordem <span class="term-hl">importa</span> (ex: senhas, pódios, filas), use <span class="term-hl">Arranjo</span> (<span class="term-hl">Aₙ,ₚ = n! / (n - p)!</span>) ou <span class="term-hl">Permutação</span> (<span class="term-hl">Pₙ = n!</span>). Se a ordem <span class="term-hl">não importa</span> (ex: comissões de auditores, escolha de lotes para fiscalização), use <span class="term-hl">Combinação</span> (<span class="term-hl">Cₙ,ₚ = n! / [p! · (n - p)!]</span>).
          </p>
        `
      },
      {
        id: 'b2-sec2',
        heading: '2. Estatística Descritiva, Probabilidade e Distribuição Normal',
        body: `
          <ul class="space-y-2 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">Medidas de Tendência Central:</span> <span class="term-hl">Média Aritmética</span> (soma dos valores dividida pela quantidade; sensível a valores extremos/outliers); <span class="term-hl">Mediana</span> (valor central após ordenar os dados em rol crescente; se houver quantidade par de termos, é a média dos dois centrais; robusta contra outliers); e <span class="term-hl">Moda</span> (valor que ocorre com maior frequência). Em uma distribuição simétrica unimodal, <span class="term-hl">Média = Mediana = Moda</span>.</li>
            <li><span class="term-hl">Medidas de Dispersão:</span> <span class="term-hl">Variância (σ² ou s²)</span> é a média dos quadrados dos desvios em relação à média (na variância amostral, divide-se por <span class="term-hl">n - 1</span>). O <span class="term-hl">Desvio-Padrão (σ ou s)</span> é a raiz quadrada positiva da variância. O <span class="term-hl">Coeficiente de Variação (CV = s / x̄)</span> é uma medida adimensional (em %) usada para comparar a dispersão relativa de conjuntos com unidades ou médias diferentes.</li>
            <li><span class="term-hl">Propriedades de Transformação Linear:</span> Ao somar ou subtrair uma constante <em>k</em> a todos os dados, a Média, a Mediana e a Moda ficam somadas/subtraídas de <em>k</em>, mas a <span class="term-hl">Variância e o Desvio-Padrão NÃO se alteram</span>. Ao multiplicar todos os dados por <em>k</em>, a Média e o Desvio-Padrão multiplicam-se por |<em>k</em>|, enquanto a <span class="term-hl">Variância multiplica-se por k²</span>.</li>
            <li><span class="term-hl">Distribuição Normal Padrão (Curva de Gauss):</span> Simétrica em torno da média μ, em formato de sino. A padronização transforma qualquer variável normal X em Z ~ N(0,1) pela fórmula <span class="term-hl">Z = (X - μ) / σ</span>. Memorize a regra empírica: aproximadamente <span class="term-hl">68%</span> dos dados estão no intervalo [μ - 1σ, μ + 1σ], <span class="term-hl">95%</span> estão em [μ - 2σ, μ + 2σ] (mais precisamente ±1,96σ) e <span class="term-hl">99,7%</span> estão em [μ - 3σ, μ + 3σ].</li>
          </ul>
        `
      }
    ],
    svgDiagramTitle: 'Curva Normal Padrão (Distribuição Gaussiana) & Regras de Equivalência Lógica',
    svgDiagram: `
      <svg viewBox="0 0 840 220" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e] p-2">
        <text x="235" y="24" text-anchor="middle" fill="#c4dae8" font-size="12.5" font-weight="800">DISTRIBUIÇÃO NORMAL: REGRA EMPÍRICA (68 - 95 - 99,7)</text>
        <rect x="18" y="36" width="435" height="170" rx="10" fill="#2f201f" stroke="#c4dae8" stroke-width="1.5" />
        <line x1="45" y1="168" x2="425" y2="168" stroke="#c4dae8" stroke-opacity="0.5" stroke-width="1.5" />
        <path d="M 55 166 C 115 166, 145 142, 175 102 C 195 75, 215 55, 235 55 C 255 55, 275 75, 295 102 C 325 142, 355 166, 415 166" fill="rgba(196, 218, 232, 0.25)" stroke="#c4dae8" stroke-width="2.5" />
        <line x1="235" y1="55" x2="235" y2="168" stroke="#feefb8" stroke-width="1.8" stroke-dasharray="4 3" />
        <line x1="175" y1="102" x2="175" y2="168" stroke="#e5dcc5" stroke-width="1" stroke-dasharray="3 3" />
        <line x1="295" y1="102" x2="295" y2="168" stroke="#e5dcc5" stroke-width="1" stroke-dasharray="3 3" />
        <text x="235" y="183" text-anchor="middle" fill="#feefb8" font-size="10.5" font-weight="800">μ (Z=0)</text>
        <text x="175" y="183" text-anchor="middle" fill="#fffdf7" font-size="10" font-weight="600">-1σ</text>
        <text x="295" y="183" text-anchor="middle" fill="#fffdf7" font-size="10" font-weight="600">+1σ</text>
        <text x="115" y="183" text-anchor="middle" fill="#c4dae8" font-size="10">-2σ</text>
        <text x="355" y="183" text-anchor="middle" fill="#c4dae8" font-size="10">+2σ</text>
        <text x="235" y="132" text-anchor="middle" fill="#feefb8" font-size="11.5" font-weight="800">68,26%</text>
        <text x="235" y="199" text-anchor="middle" fill="#c4dae8" font-size="9.5" font-weight="600">±2σ ≈ 95,44% • ±3σ ≈ 99,73% • Z = (X - μ) / σ</text>
        <text x="645" y="24" text-anchor="middle" fill="#feefb8" font-size="12.5" font-weight="800">NEGAÇÃO DE QUANTIFICADORES (FGV)</text>
        <rect x="470" y="36" width="352" height="170" rx="10" fill="#2f201f" stroke="#feefb8" stroke-width="1.5" />
        <text x="486" y="62" fill="#feefb8" font-size="11" font-weight="800">1. Negação de "TODO A é B":</text>
        <text x="486" y="79" fill="#fffdf7" font-size="10.5" font-weight="600">→ <tspan font-weight="800" fill="#c4dae8">ALGUM A não é B</tspan> (ou Existe A que não é B).</text>
        <text x="486" y="94" fill="#e5dcc5" font-size="9.5">(Nunca negue "Todo" usando "Nenhum"!)</text>
        <line x1="486" y1="106" x2="806" y2="106" stroke="#feefb8" stroke-opacity="0.2" />
        <text x="486" y="126" fill="#feefb8" font-size="11" font-weight="800">2. Negação de "NENHUM A é B":</text>
        <text x="486" y="143" fill="#fffdf7" font-size="10.5" font-weight="600">→ <tspan font-weight="800" fill="#c4dae8">ALGUM A é B</tspan> (Pelo menos um A é B).</text>
        <line x1="486" y1="155" x2="806" y2="155" stroke="#feefb8" stroke-opacity="0.2" />
        <text x="486" y="175" fill="#feefb8" font-size="11" font-weight="800">3. Negação de "Se P, então Q":</text>
        <text x="486" y="192" fill="#fffdf7" font-size="10.5" font-weight="600">→ <tspan font-weight="800" fill="#c4dae8">P e NÃO Q</tspan> (Mantém antecedente e nega conseq.)</text>
      </svg>
    `,
    fgvTraps: [
      'A negação de "Se o contribuinte declarar no prazo, então não pagará multa" NÃO é "Se não declarar no prazo, pagará multa"! A negação de uma condicional (p → q) é uma conjunção (p ∧ ~q): "O contribuinte declarou no prazo E pagou multa".',
      'Em Probabilidade Condicional P(A|B) = P(A ∩ B) / P(B), o espaço amostral fica restrito exclusivamente ao evento B que já ocorreu. Leia o enunciado até o fim para identificar expressões como "sabendo-se que..." ou "dado que...".',
      'Na Estatística, o p-valor (nível descritivo) em um teste de hipóteses representa a probabilidade de se obter uma estatística de teste tão ou mais extrema que a observada, supondo verdadeira a Hipótese Nula (H₀). Rejeita-se H₀ sempre que o p-valor for menor que o nível de significância α (ex: p-valor < 0,05).'
    ],
    quiz: [
      {
        question: '(Estilo FGV) Considere a afirmação: "Se a mercadoria for importada sem licença, então será aplicada a pena de perdimento." Uma afirmação logicamente equivalente à afirmação dada é:',
        options: [
          'Se a mercadoria não for importada sem licença, então não será aplicada a pena de perdimento.',
          'Se não for aplicada a pena de perdimento, então a mercadoria não foi importada sem licença.',
          'A mercadoria foi importada sem licença e não foi aplicada a pena de perdimento.',
          'Se for aplicada a pena de perdimento, então a mercadoria foi importada sem licença.'
        ],
        correctIndex: 1,
        explanation: 'Correta: B. A equivalência contrapositiva de "Se P, então Q" (p → q) é "Se não Q, então não P" (~q → ~p), invertendo as duas proposições e negando ambas. A letra C corresponde à negação da frase, e não à sua equivalência.'
      },
      {
        question: '(Estilo FGV) Em uma auditoria fiscal, analisou-se uma amostra de 5 notas fiscais cujos valores, em milhares de reais, foram: 10, 12, 12, 16 e 50. Caso todos os valores dessa amostra sejam acrescidos de 5 mil reais devido a uma atualização de frete, assinale a afirmativa correta sobre as novas medidas estatísticas.',
        options: [
          'A média aumentará em 5 mil reais e o desvio-padrão aumentará em 5 mil reais.',
          'A mediana passará de 12 para 17 mil reais e o desvio-padrão permanecerá inalterado.',
          'A variância aumentará em 25 unidades quadradas e a moda permanecerá em 12 mil reais.',
          'A média permanecerá em 20 mil reais e a mediana aumentará em 5 mil reais.'
        ],
        correctIndex: 1,
        explanation: 'Correta: B. No rol original ordenado {10, 12, 12, 16, 50}, a mediana (termo central) é 12. Somando uma constante (+5) a todos os elementos do conjunto, as medidas de posição (média, mediana e moda) aumentam em 5 unidades (a mediana passa para 17), enquanto as medidas de dispersão (variância e desvio-padrão) não sofrem qualquer alteração.'
      }
    ]
  },
  {
    id: 'bas3-const-adm',
    group: 'basicos',
    stepNumber: 'B3',
    moduleTitle: 'Módulo I • Básico 03',
    shortTitle: 'Constitucional & Adm.',
    subtitle: 'Direitos Fundamentais, Organização do Estado, Atos, Licitações e Improbidade',
    discipline: 'Direito Constitucional e Administrativo',
    level: 'Núcleo Comum Obrigatório',
    estimatedTime: '65 min de leitura ativa',
    fgvWeight: 'Altíssima incidência (Remédios constitucionais, Atos, Lei 14.133/2021 e LIA)',
    intro: `
      <p class="leading-relaxed text-[#432f2e]/90">
        Nas provas da Receita Federal, <span class="term-hl">Direito Constitucional</span> e <span class="term-hl">Direito Administrativo</span> formam a espinha dorsal jurídica da atuação do Auditor-Fiscal e do Analista-Tributário como agentes públicos federais. A FGV exige tanto o domínio da literalidade constitucional (arts. 5º, 37 a 41 e organização dos Poderes) quanto a aplicação prática do regime jurídico-administrativo, da <span class="term-hl">Nova Lei de Licitações (Lei nº 14.133/2021)</span> e da <span class="term-hl">Lei de Improbidade Administrativa atualizada (Lei nº 8.429/1992 com a reforma da Lei nº 14.230/2021)</span>.
      </p>
    `,
    sections: [
      {
        id: 'b3-sec1',
        heading: '1. Direito Constitucional: Direitos Fundamentais, Remédios e Organização Político-Administrativa',
        body: `
          <ul class="space-y-2 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">Direitos e Garantias Individuais (Art. 5º, CF):</span> A casa é asilo inviolável do indivíduo, ninguém nela podendo penetrar sem consentimento do morador, salvo em caso de <span class="term-hl">flagrante delito ou desastre</span>, ou para <span class="term-hl">prestar socorro</span> (a qualquer hora do dia ou da noite), ou, <span class="term-hl">durante o dia, por determinação judicial</span> (Atenção: o STF entende que escritórios profissionais e consultórios também são protegidos pelo conceito de domicílio, exigindo mandado judicial para busca e apreensão fora de flagrante!).</li>
            <li><span class="term-hl">Remédios Constitucionais:</span> <span class="term-hl">Habeas Corpus</span> (protege liberdade de locomoção, gratuito, dispensa advogado); <span class="term-hl">Habeas Data</span> (assegura acesso ou retificação de informações pessoais do próprio impetrante em bancos de dados públicos ou de caráter público, exigindo prévia recusa administrativa conforme Súmula 2 do STJ, gratuito); <span class="term-hl">Mandado de Segurança</span> (protege direito líquido e certo não amparado por HC ou HD, comprovado de plano por prova pré-constituída, no prazo decadencial de <span class="term-hl">120 dias</span>); <span class="term-hl">Mandado de Injunção</span> (combate a falta de norma regulamentadora que inviabilize o exercício de direitos constitucionais); e <span class="term-hl">Ação Popular</span> (proposta por qualquer <span class="term-hl">cidadão</span> no gozo dos direitos políticos para anular ato lesivo ao patrimônio público, moralidade, meio ambiente ou patrimônio histórico/cultural, isento de custas salvo comprovada má-fé).</li>
            <li><span class="term-hl">Organização do Estado e Competências:</span> A República Federativa do Brasil é formada pela união indissolúvel dos Estados, Municípios e do Distrito Federal (todos autônomos, mas apenas a RFB detém soberania). Na <span class="term-hl">Competência Legislativa Concorrente</span> (art. 24, CF, que inclui <span class="term-hl">Direito Tributário, Financeiro, Penitenciário, Econômico e Urbanístico</span>), cabe à União editar <span class="term-hl">normas gerais</span> e aos Estados/DF exercer a competência suplementar (inexistindo lei federal sobre normas gerais, os Estados exercem competência legislativa plena, mas a superveniência de lei federal suspende a eficácia da lei estadual no que lhe for contrário).</li>
          </ul>
        `
      },
      {
        id: 'b3-sec2',
        heading: '2. Direito Administrativo: Princípios LIMPE, Atos, Lei 14.133/2021 e Improbidade',
        body: `
          <ul class="space-y-2 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">Princípios Expressos (Art. 37, CF):</span> <span class="term-hl">Legalidade</span> (o administrador só pode fazer o que a lei autoriza ou determina), <span class="term-hl">Impessoalidade</span> (finalidade pública, vedação à promoção pessoal e teoria do órgão), <span class="term-hl">Moralidade</span> (ética e probidade, base da Súmula Vinculante 13 que veda o nepotismo até o 3º grau, inclusive cruzado), <span class="term-hl">Publicidade</span> (transparência como regra, sigilo apenas para segurança da sociedade/Estado ou intimidade) e <span class="term-hl">Eficiência</span> (produtividade e economicidade).</li>
            <li><span class="term-hl">Atos Administrativos (Requisitos e Extinção):</span> Os 5 elementos/requisitos do ato são <span class="term-hl">Competência, Finalidade, Forma, Motivo e Objeto</span> (mnemônico <span class="term-hl">CO-FI-FO-MO-OB</span>). Os três primeiros são sempre vinculados; Motivo e Objeto admitem discricionariedade. Seus atributos são <span class="term-hl">Presunção de Legitimidade/Veracidade, Imperatividade, Autoexecutoriedade e Tipicidade</span> (mnemônico <span class="term-hl">PATI</span>). Quanto à extinção: a <span class="term-hl">Anulação</span> ocorre por vício de <span class="term-hl">ilegalidade</span> (feita pela Administração ou pelo Judiciário, com efeitos retroativos <span class="term-hl">ex tunc</span>, respeitado o prazo decadencial de 5 anos da Lei nº 9.784/1999 salvo má-fé); a <span class="term-hl">Revogação</span> ocorre por conveniência e oportunidade (<span class="term-hl">mérito administrativo</span>) sobre ato válido (feita exclusivamente pela própria Administração, nunca pelo Judiciário no exercício da função jurisdicional, com efeitos prospectivos <span class="term-hl">ex nunc</span>).</li>
            <li><span class="term-hl">Lei nº 14.133/2021 (Licitações e Contratos):</span> Possui 5 modalidades: <span class="term-hl">Pregão</span> (bens e serviços comuns, critério menor preço ou maior desconto), <span class="term-hl">Concorrência</span> (bens e serviços especiais e obras/serviços especiais de engenharia), <span class="term-hl">Concurso</span> (trabalho técnico, científico ou artístico), <span class="term-hl">Leilão</span> (alienação de bens móveis inservíveis ou legalmente apreendidos, como mercadorias objeto de pena de perdimento pela RFB, e bens imóveis) e <span class="term-hl">Diálogo Competitivo</span> (inovações tecnológicas ou soluções complexas).</li>
            <li><span class="term-hl">Improbidade Administrativa (Lei nº 8.429/1992 reformada):</span> Exige <span class="term-hl">DOLO específico</span> em todas as modalidades (não existe mais improbidade culposa!), dividindo-se em: atos que importam <span class="term-hl">enriquecimento ilícito</span> (art. 9º), atos que causam <span class="term-hl">prejuízo ao erário</span> (art. 10) e atos que atentam contra os <span class="term-hl">princípios da Administração Pública</span> (art. 11, rol taxativo). O prazo prescricional único é de <span class="term-hl">8 anos</span> contados a partir da ocorrência do fato ou, no caso de infrações permanentes, do dia em que cessou a permanência.</li>
          </ul>
        `
      }
    ],
    svgDiagramTitle: 'Quadro Comparativo: Anulação vs. Revogação e Responsabilidade Civil do Estado',
    svgDiagram: `
      <svg viewBox="0 0 840 215" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e] p-2">
        <text x="420" y="24" text-anchor="middle" fill="#feefb8" font-size="13" font-weight="800">CONTROLE DOS ATOS ADMINISTRATIVOS &amp; RESPONSABILIDADE CIVIL (ART. 37, § 6º, CF)</text>
        <rect x="20" y="42" width="255" height="156" rx="10" fill="#2f201f" stroke="#feefb8" stroke-width="1.6" />
        <text x="147" y="64" text-anchor="middle" fill="#feefb8" font-size="11.5" font-weight="800">ANULAÇÃO (INVALIDAÇÃO)</text>
        <line x1="34" y1="74" x2="260" y2="74" stroke="#feefb8" stroke-opacity="0.25" />
        <text x="36" y="95" fill="#fffdf7" font-size="10.5" font-weight="600"><tspan font-weight="800" fill="#c4dae8">Motivo:</tspan> Vício de ilegalidade.</text>
        <text x="36" y="117" fill="#fffdf7" font-size="10.5" font-weight="600"><tspan font-weight="800" fill="#c4dae8">Quem faz:</tspan> Administração (autotutela)</text>
        <text x="36" y="131" fill="#fffdf7" font-size="10.5" font-weight="600">ou Poder Judiciário (provocado).</text>
        <text x="36" y="155" fill="#feefb8" font-size="10.5" font-weight="800">Efeitos: EX TUNC (Retroativos).</text>
        <text x="36" y="177" fill="#e5dcc5" font-size="9.5">Atos sanáveis admitem Convalidação.</text>
        <rect x="292" y="42" width="255" height="156" rx="10" fill="#2f201f" stroke="#c4dae8" stroke-width="1.6" />
        <text x="419" y="64" text-anchor="middle" fill="#c4dae8" font-size="11.5" font-weight="800">REVOGAÇÃO (MÉRITO)</text>
        <line x1="306" y1="74" x2="532" y2="74" stroke="#c4dae8" stroke-opacity="0.25" />
        <text x="308" y="95" fill="#fffdf7" font-size="10.5" font-weight="600"><tspan font-weight="800" fill="#feefb8">Motivo:</tspan> Conveniência e oportunidade.</text>
        <text x="308" y="117" fill="#fffdf7" font-size="10.5" font-weight="600"><tspan font-weight="800" fill="#feefb8">Quem faz:</tspan> Exclusivamente a</text>
        <text x="308" y="131" fill="#fffdf7" font-size="10.5" font-weight="600">própria Administração Pública.</text>
        <text x="308" y="155" fill="#c4dae8" font-size="10.5" font-weight="800">Efeitos: EX NUNC (Não retroage).</text>
        <text x="308" y="177" fill="#e5dcc5" font-size="9.5">Vedada para atos vinculados ou consumados.</text>
        <rect x="564" y="42" width="255" height="156" rx="10" fill="#2f201f" stroke="#feefb8" stroke-width="1.6" />
        <text x="691" y="64" text-anchor="middle" fill="#feefb8" font-size="11.5" font-weight="800">RESPONSABILIDADE DO ESTADO</text>
        <line x1="578" y1="74" x2="804" y2="74" stroke="#feefb8" stroke-opacity="0.25" />
        <text x="580" y="95" fill="#fffdf7" font-size="10.5" font-weight="600"><tspan font-weight="800" fill="#c4dae8">Estado (Ação):</tspan> Objetiva (Risco</text>
        <text x="580" y="109" fill="#fffdf7" font-size="10.5" font-weight="600">Administrativo - dispensa dolo/culpa).</text>
        <text x="580" y="135" fill="#fffdf7" font-size="10.5" font-weight="600"><tspan font-weight="800" fill="#c4dae8">Agente (Regresso):</tspan> Subjetiva</text>
        <text x="580" y="149" fill="#fffdf7" font-size="10.5" font-weight="600">(exige comprovação de dolo ou culpa).</text>
        <text x="580" y="177" fill="#feefb8" font-size="9.5" font-weight="700">Vítima aciona o Estado (Tema 940 STF).</text>
      </svg>
    `,
    fgvTraps: [
      'Pelo Tema 940 de Repercussão Geral do STF, a vítima de dano causado por agente público no exercício da função DEVE ajuizar a ação indenizatória diretamente contra o Estado (ou pessoa jurídica prestadora de serviço público), sendo ilegítima a propositura direta contra o servidor público (dupla garantia). O Estado, após indenizar, aciona o agente regressivamente se houver dolo ou culpa.',
      'Em Licitações (Lei nº 14.133/2021), a venda de bens apreendidos pela Receita Federal (pena de perdimento) realiza-se na modalidade LEILÃO, sem limite de valor, adotando-se o critério de julgamento de MAIOR LANCE.',
      'Na improbidade administrativa, a mera perda patrimonial decorrente de erro administrativo honesto ou divergência interpretativa da lei não configura improbidade se não houver comprovação de vontade livre e consciente (dolo) de alcançar o resultado ilícito.'
    ],
    quiz: [
      {
        question: '(Estilo FGV) Durante operação de fiscalização aduaneira, um Auditor-Fiscal da Receita Federal, agindo nessa qualidade, danificou culposamente equipamento eletrônico de um importador regular. De acordo com a Constituição Federal e a jurisprudência vinculante do STF, o importador prejudicado deve ajuizar ação de indenização:',
        options: [
          'Diretamente contra o Auditor-Fiscal, comprovando sua culpa.',
          'Contra a União, com base na responsabilidade civil objetiva, cabendo à União eventual ação de regresso contra o Auditor-Fiscal caso comprovado dolo ou culpa.',
          'Contra a União e o Auditor-Fiscal em litisconsórcio passivo obrigatório.',
          'Contra a União, mas somente após comprovar que o Auditor-Fiscal agiu com dolo.'
        ],
        correctIndex: 1,
        explanation: 'Correta: B. Conforme o art. 37, § 6º, da CF e o Tema 940 do STF, as pessoas jurídicas de direito público respondem objetivamente pelos danos que seus agentes, nessa qualidade, causarem a terceiros, devendo a ação ser proposta exclusivamente contra o Estado (União), assegurado o direito de regresso contra o responsável nos casos de dolo ou culpa.'
      },
      {
        question: '(Estilo FGV) A Receita Federal pretende alienar lotes de mercadorias estrangeiras regularmente apreendidas e declaradas perdidas em favor da União. De acordo com a Lei nº 14.133/2021 (Nova Lei de Licitações e Contratos Administrativos), a modalidade licitatória adequada para essa alienação é:',
        options: [
          'Pregão eletrônico, pelo critério de menor preço.',
          'Concorrência, pelo critério de técnica e preço.',
          'Leilão, pelo critério de maior lance.',
          'Diálogo competitivo.'
        ],
        correctIndex: 2,
        explanation: 'Correta: C. Nos termos do art. 6º, XL, e art. 31 da Lei nº 14.133/2021, o Leilão é a modalidade de licitação obrigatória para alienação de bens imóveis ou de bens móveis inservíveis ou legalmente apreendidos a quem oferecer o maior lance.'
      }
    ]
  },
  {
    id: 'bas4-adm-econ-fin',
    group: 'basicos',
    stepNumber: 'B4',
    moduleTitle: 'Módulo I • Básico 04',
    shortTitle: 'Adm, Econ & Finanças',
    subtitle: 'Gestão Estratégica, Orçamento Público (PPA/LDO/LOA), LRF e Economia',
    discipline: 'Administração, Economia e Finanças',
    level: 'Núcleo Comum + Auditor',
    estimatedTime: '65 min de leitura ativa',
    fgvWeight: 'Alta incidência (Ciclo Orçamentário, LRF, Elasticidade e Política Fiscal/Monetária)',
    intro: `
      <p class="leading-relaxed text-[#432f2e]/90">
        Este módulo integra três áreas estratégicas do edital: <span class="term-hl">Administração Geral e Pública</span> (planejamento, gestão por resultados, governança e modelos de administração pública), <span class="term-hl">Finanças Públicas e Direito Financeiro</span> (ciclo orçamentário PPA, LDO e LOA, princípios orçamentários, estágios da receita e da despesa e Lei de Responsabilidade Fiscal) e <span class="term-hl">Economia</span> (oferta e demanda, elasticidades, estruturas de mercado, PIB, inflação e políticas fiscal e monetária, cobrada com maior profundidade para Auditor-Fiscal).
      </p>
    `,
    sections: [
      {
        id: 'b4-sec1',
        heading: '1. Administração Geral e Pública: Evolução, Planejamento Estratégico e PDCA',
        body: `
          <ul class="space-y-2 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">Modelos de Administração Pública no Brasil:</span> (1) <span class="term-hl">Patrimonialista</span> (confusão entre patrimônio público e privado do soberano, nepotismo e prebendas); (2) <span class="term-hl">Burocrática</span> (implantada a partir de 1936 com o DASP para combater o patrimonialismo, baseada em formalismo, impessoalidade, hierarquia e controle rígido <em>a priori</em> dos meios/processos); e (3) <span class="term-hl">Gerencial</span> (consolidada com o Plano Diretor da Reforma do Aparelho do Estado de 1995, orientada para o <span class="term-hl">cidadão-usuário</span>, flexibilidade administrativa, descentralização e <span class="term-hl">controle a posteriori dos resultados</span> por meio de indicadores de desempenho).</li>
            <li><span class="term-hl">Níveis de Planejamento e Ferramentas de Gestão:</span> O <span class="term-hl">Planejamento Estratégico</span> é institucional, de longo prazo, abrangendo toda a organização e o ambiente externo (usa a <span class="term-hl">Matriz SWOT</span>: Forças e Fraquezas são fatores <span class="term-hl">internos</span>; Oportunidades e Ameaças são fatores <span class="term-hl">externos</span>). O <span class="term-hl">Planejamento Tático</span> é departamental e de médio prazo. O <span class="term-hl">Planejamento Operacional</span> foca nas tarefas rotineiras e de curto prazo.</li>
            <li><span class="term-hl">Balanced Scorecard (BSC) e Ciclo PDCA:</span> O <span class="term-hl">BSC</span> traduz a estratégia em indicadores equilibrados sob 4 perspectivas: <span class="term-hl">Financeira, Clientes, Processos Internos e Aprendizado e Crescimento</span>. Já o <span class="term-hl">Ciclo PDCA</span> promove a melhoria contínua em 4 etapas: <em>Plan</em> (planejar metas e métodos), <em>Do</em> (executar e treinar), <em>Check</em> (verificar resultados comparando com o planejado) e <em>Act</em> (agir corretivamente nos desvios ou padronizar o sucesso).</li>
          </ul>
        `
      },
      {
        id: 'b4-sec2',
        heading: '2. Finanças Públicas: Ciclo Orçamentário (PPA, LDO, LOA) e Estágios da Despesa',
        body: `
          <p class="text-[#432f2e]/90 leading-relaxed">
            O orçamento público brasileiro (art. 165 da CF) possui natureza <span class="term-hl">autorizativa</span> (como regra, autoriza o gasto sem obrigar sua execução, ressalvadas as emendas impositivas) e apoia-se em três leis ordinárias de iniciativa privativa do Chefe do Poder Executivo:
          </p>
          <ul class="mt-2 space-y-2 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">PPA (Plano Plurianual):</span> Vigência de <span class="term-hl">4 anos</span> (inicia-se no 2º ano do mandato do Chefe do Executivo e vai até o final do 1º ano do mandato seguinte, garantindo continuidade administrativa). Estabelece <span class="term-hl">Diretrizes, Objetivos e Metas (DOM)</span> para despesas de capital e programas de duração continuada.</li>
            <li><span class="term-hl">LDO (Lei de Diretrizes Orçamentárias):</span> Orienta a elaboração da LOA, define metas e prioridades da administração, dispõe sobre alterações na legislação tributária e estabelece a política de aplicação das agências financeiras oficiais de fomento (BNDES, BNB, BASA).</li>
            <li><span class="term-hl">LOA (Lei Orçamentária Anual):</span> Estima a receita e fixa a despesa para o exercício financeiro (1º de janeiro a 31 de dezembro), compreendendo o <span class="term-hl">Orçamento Fiscal</span>, o <span class="term-hl">Orçamento da Seguridade Social</span> e o <span class="term-hl">Orçamento de Investimento das Estatais</span>.</li>
            <li><span class="term-hl">Estágios da Despesa Pública (Lei nº 4.320/1964):</span> (1) <span class="term-hl">Empenho</span> (ato emanado de autoridade competente que cria para o Estado obrigação de pagamento pendente ou não de implemento de condição; <span class="term-hl">é vedada a realização de despesa sem prévio empenho</span>); (2) <span class="term-hl">Liquidação</span> (verificação do direito adquirido pelo credor mediante conferência da entrega do bem ou prestação do serviço); e (3) <span class="term-hl">Pagamento</span> (entrega do numerário ao credor após regular liquidação).</li>
          </ul>
        `
      },
      {
        id: 'b4-sec3',
        heading: '3. Economia: Elasticidade, Estruturas de Mercado e Políticas Macroeconômicas',
        body: `
          <ul class="space-y-2 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">Elasticidade-Preço da Demanda (Epd):</span> Mede a variação percentual da quantidade demandada diante da variação percentual no preço. Se <span class="term-hl">|Epd| &gt; 1</span>, a demanda é <span class="term-hl">Elástica</span> (bens com muitos substitutos: aumentar o preço reduz a receita total do vendedor). Se <span class="term-hl">|Epd| &lt; 1</span>, a demanda é <span class="term-hl">Inelástica</span> (bens essenciais como medicamentos e combustíveis: aumentar o preço aumenta a receita total, e o ônus de um imposto recai majoritariamente sobre o consumidor).</li>
            <li><span class="term-hl">Estruturas de Mercado:</span> <span class="term-hl">Concorrência Perfeita</span> (muitos vendedores e compradores, produto homogêneo, livre entrada e saída, empresas são tomadoras de preço onde <span class="term-hl">Preço = Receita Marginal = Custo Marginal</span>); <span class="term-hl">Monopólio</span> (único ofertante sem substitutos próximos, barreiras à entrada, maximiza lucro onde <span class="term-hl">Receita Marginal = Custo Marginal</span> com Preço maior que o Custo Marginal); e <span class="term-hl">Oligopólio</span> (poucas grandes empresas dominam o mercado com interdependência estratégica, podendo formar cartel).</li>
            <li><span class="term-hl">Política Fiscal e Política Monetária:</span> Para conter a <span class="term-hl">inflação de demanda</span>, o governo adota políticas <span class="term-hl">contracionistas</span>: <span class="term-hl">Política Fiscal Contracionista</span> (corte de gastos públicos e/ou aumento de tributos) e <span class="term-hl">Política Monetária Contracionista</span> conduzida pelo Banco Central (aumento da taxa básica de juros <span class="term-hl">SELIC</span>, aumento do depósito compulsório dos bancos e venda de títulos públicos no mercado aberto / <em>open market</em> para enxugar liquidez).</li>
          </ul>
        `
      }
    ],
    svgDiagramTitle: 'Ciclo Orçamentário (PPA, LDO, LOA) & Estágios da Receita e Despesa Pública',
    svgDiagram: `
      <svg viewBox="0 0 840 215" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e] p-2">
        <text x="420" y="24" text-anchor="middle" fill="#c4dae8" font-size="13" font-weight="800">INTEGRAÇÃO ORÇAMENTÁRIA &amp; EXECUÇÃO FINANCEIRA (LEI 4.320/64 E LRF)</text>
        <rect x="20" y="42" width="265" height="156" rx="10" fill="#2f201f" stroke="#feefb8" stroke-width="1.6" />
        <text x="152" y="64" text-anchor="middle" fill="#feefb8" font-size="11.5" font-weight="800">LEIS ORÇAMENTÁRIAS (ART. 165 CF)</text>
        <line x1="34" y1="74" x2="270" y2="74" stroke="#feefb8" stroke-opacity="0.25" />
        <text x="36" y="96" fill="#c4dae8" font-size="10.5" font-weight="800">• PPA (4 anos):</text>
        <text x="115" y="96" fill="#fffdf7" font-size="10" font-weight="600">Diretrizes, Objetivos e Metas.</text>
        <text x="36" y="121" fill="#c4dae8" font-size="10.5" font-weight="800">• LDO (Anual):</text>
        <text x="115" y="121" fill="#fffdf7" font-size="10" font-weight="600">Metas, prioridades e elo PPA-LOA.</text>
        <text x="36" y="146" fill="#c4dae8" font-size="10.5" font-weight="800">• LOA (Anual):</text>
        <text x="115" y="146" fill="#fffdf7" font-size="10" font-weight="600">Fiscal + Seguridade + Estatais.</text>
        <text x="36" y="178" fill="#feefb8" font-size="9.5" font-weight="700">Regra de Ouro (Art. 167, III): Op. Crédito ≤ Desp. Capital</text>
        <rect x="300" y="42" width="255" height="156" rx="10" fill="#2f201f" stroke="#c4dae8" stroke-width="1.6" />
        <text x="427" y="64" text-anchor="middle" fill="#c4dae8" font-size="11.5" font-weight="800">ESTÁGIOS DA RECEITA (PLAR)</text>
        <line x1="314" y1="74" x2="540" y2="74" stroke="#c4dae8" stroke-opacity="0.25" />
        <text x="316" y="96" fill="#fffdf7" font-size="10.5" font-weight="600"><tspan font-weight="800" fill="#feefb8">1. Previsão:</tspan> Estimativa na LOA.</text>
        <text x="316" y="118" fill="#fffdf7" font-size="10.5" font-weight="600"><tspan font-weight="800" fill="#feefb8">2. Lançamento:</tspan> Verifica fato gerador.</text>
        <text x="316" y="140" fill="#fffdf7" font-size="10.5" font-weight="600"><tspan font-weight="800" fill="#feefb8">3. Arrecadação:</tspan> Entrega ao agente.</text>
        <text x="316" y="162" fill="#fffdf7" font-size="10.5" font-weight="600"><tspan font-weight="800" fill="#feefb8">4. Recolhimento:</tspan> Conta Única Tesouro.</text>
        <text x="316" y="183" fill="#e5dcc5" font-size="9.5">Regime de CAIXA para a Receita (Art. 35).</text>
        <rect x="570" y="42" width="250" height="156" rx="10" fill="#2f201f" stroke="#feefb8" stroke-width="1.6" />
        <text x="695" y="64" text-anchor="middle" fill="#feefb8" font-size="11.5" font-weight="800">ESTÁGIOS DA DESPESA (ELP)</text>
        <line x1="584" y1="74" x2="806" y2="74" stroke="#feefb8" stroke-opacity="0.25" />
        <text x="586" y="98" fill="#fffdf7" font-size="10.5" font-weight="600"><tspan font-weight="800" fill="#c4dae8">1. Empenho:</tspan> Reserva dotação e cria</text>
        <text x="598" y="112" fill="#fffdf7" font-size="10" font-weight="600">obrigação (Ordinário, Estimativa, Global).</text>
        <text x="586" y="136" fill="#fffdf7" font-size="10.5" font-weight="600"><tspan font-weight="800" fill="#c4dae8">2. Liquidação:</tspan> Confere entrega/serviço.</text>
        <text x="586" y="158" fill="#fffdf7" font-size="10.5" font-weight="600"><tspan font-weight="800" fill="#c4dae8">3. Pagamento:</tspan> Ordem bancária.</text>
        <text x="586" y="183" fill="#e5dcc5" font-size="9.5">Regime de COMPETÊNCIA para Despesa.</text>
      </svg>
    `,
    fgvTraps: [
      'Pelo art. 35 da Lei nº 4.320/1964, o orçamento público brasileiro adota o REGIME MISTO: pertencem ao exercício financeiro as receitas nele arrecadadas (Regime de Caixa) e as despesas nele legalmente empenhadas (Regime de Competência). Não confunda com a Contabilidade Patrimonial (NBC TSP), que adota a competência integral!',
      'Na Lei de Responsabilidade Fiscal (LC nº 101/2000), os limites máximos de despesa total com pessoal em relação à Receita Corrente Líquida (RCL) são: 50% para a União, 60% para os Estados e 60% para os Municípios.',
      'Em Economia, quando a demanda por determinado bem é perfeitamente inelástica (curva de demanda vertical), a instituição de um imposto específico sobre esse bem é integralmente repassada ao preço final pago pelo consumidor.'
    ],
    quiz: [
      {
        question: '(Estilo FGV) De acordo com a Lei nº 4.320/1964 e as normas de Finanças Públicas vigentes no Brasil, o estágio da execução da despesa pública em que a Administração verifica o direito adquirido pelo credor, tendo por base os títulos e documentos comprobatórios do respectivo crédito (como a nota fiscal e o termo de recebimento do serviço), denomina-se:',
        options: [
          'Empenho por estimativa.',
          'Fixação orçamentária.',
          'Liquidação.',
          'Inscrição em restos a pagar não processados.'
        ],
        correctIndex: 2,
        explanation: 'Correta: C. Conforme o art. 63 da Lei nº 4.320/1964, a Liquidação da despesa consiste na verificação do direito adquirido pelo credor tendo por base os títulos e documentos comprobatórios do respectivo crédito, apurando-se a origem, o objeto, a importância exata a pagar e a quem se deve pagar.'
      },
      {
        question: '(Estilo FGV) Diante de um cenário de aceleração inflacionária causada por excesso de demanda agregada, o Banco Central do Brasil decide implementar uma política monetária contracionista. Constituem instrumentos típicos dessa política:',
        options: [
          'Redução da taxa básica de juros (SELIC) e compra de títulos públicos no mercado aberto.',
          'Elevação da taxa básica de juros (SELIC), aumento da alíquota de recolhimento compulsório dos bancos e venda de títulos públicos no mercado aberto.',
          'Aumento dos gastos públicos correntes e redução das alíquotas do Imposto sobre Produtos Industrializados (IPI).',
          'Redução do depósito compulsório e expansão do crédito subsidiado.'
        ],
        correctIndex: 1,
        explanation: 'Correta: B. Para reduzir a quantidade de moeda em circulação e frear a demanda (política monetária contracionista), o Banco Central eleva a taxa SELIC, aumenta o recolhimento compulsório (reduzindo o multiplicador bancário) e vende títulos públicos no open market (retirando moeda da economia).'
      }
    ]
  },
  {
    id: 'bas5-fluencia-dados-ia',
    group: 'basicos',
    stepNumber: 'B5',
    moduleTitle: 'Módulo I • Básico 05',
    shortTitle: 'Dados & IA (RFB 2026)',
    subtitle: 'Bancos Relacionais, SQL, Python/R, LLMs, Prompts e Portaria RFB nº 647/2026',
    discipline: 'Fluência em Dados e IA',
    level: 'Núcleo Comum • Atualização 2026',
    estimatedTime: '65 min de leitura ativa',
    fgvWeight: 'Grande novidade do edital 2026 (SQL, Python/Pandas, IA Generativa e Governança RFB)',
    intro: `
      <p class="leading-relaxed text-[#432f2e]/90">
        A disciplina de <span class="term-hl">Fluência em Dados</span> consolidou-se como ferramenta central da fiscalização moderna da Receita Federal (malha fina, cruzamento de notas fiscais eletrônicas, e-Financeira e seleção aduaneira). No conteúdo programático de 2026, além de <span class="term-hl">Bancos de Dados Relacionais, SQL, Python, R e Aprendizado de Máquina</span>, a RFB incluiu explicitamente <span class="term-hl">Inteligência Artificial Generativa</span>, <span class="term-hl">Modelos de Linguagem de Grande Escala (LLMs)</span>, <span class="term-hl">Engenharia de Prompts</span> e a <span class="term-hl">Política de Inteligência Artificial da RFB (Portaria RFB nº 647/2026)</span>.
      </p>
    `,
    sections: [
      {
        id: 'b5-sec1',
        heading: '1. Bancos de Dados Relacionais, Normalização e Consultas SQL',
        body: `
          <p class="text-[#432f2e]/90 leading-relaxed">
            Em um <span class="term-hl">Banco de Dados Relacional</span>, os dados organizam-se em tabelas (relações) compostas por linhas (tuplas/registros) e colunas (atributos). A <span class="term-hl">Chave Primária (Primary Key - PK)</span> identifica unicamente cada registro sem admitir valores nulos (NULL) ou duplicados. A <span class="term-hl">Chave Estrangeira (Foreign Key - FK)</span> estabelece o vínculo com a chave primária de outra tabela, garantindo a <span class="term-hl">integridade referencial</span>.
          </p>
          <ul class="mt-2.5 space-y-2 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">Ordem Lógica de Execução de uma Consulta SQL:</span> Embora escrevamos <code class="px-1.5 py-0.5 rounded bg-[#432f2e] text-[#feefb8] font-mono text-xs font-bold">SELECT ... FROM ... WHERE ... GROUP BY ... HAVING ... ORDER BY</code>, o banco executa internamente na seguinte ordem: (1) <span class="term-hl">FROM / JOIN</span> (identifica e cruza as tabelas); (2) <span class="term-hl">WHERE</span> (filtra linhas individuais antes do agrupamento; não aceita funções de agregação como SUM ou COUNT); (3) <span class="term-hl">GROUP BY</span> (agrupa os registros por colunas); (4) <span class="term-hl">HAVING</span> (filtra os grupos já agregados; aceita SUM, AVG, COUNT); (5) <span class="term-hl">SELECT</span> (projeta as colunas e aliases); e (6) <span class="term-hl">ORDER BY</span> (ordena o resultado final).</li>
            <li><span class="term-hl">Tipos de JOIN:</span> <span class="term-hl">INNER JOIN</span> retorna apenas registros com correspondência em ambas as tabelas; <span class="term-hl">LEFT JOIN</span> retorna todos os registros da tabela da esquerda e os correspondentes da direita (preenchendo com NULL quando não houver par); e <span class="term-hl">FULL OUTER JOIN</span> retorna todos os registros de ambos os lados.</li>
          </ul>
        `
      },
      {
        id: 'b5-sec2',
        heading: '2. Python e R para Ciência de Dados e Aprendizado de Máquina (Machine Learning)',
        body: `
          <ul class="space-y-2 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">Ecossistema Python & R:</span> Em Python, <span class="term-hl">Pandas</span> manipula estruturas tabulares (<span class="term-hl">DataFrames</span> e <span class="term-hl">Series</span>) com métodos como <code class="px-1.5 py-0.5 rounded bg-[#432f2e] text-[#c4dae8] font-mono text-xs font-bold">groupby()</code>, <code class="px-1.5 py-0.5 rounded bg-[#432f2e] text-[#c4dae8] font-mono text-xs font-bold">merge()</code> e <code class="px-1.5 py-0.5 rounded bg-[#432f2e] text-[#c4dae8] font-mono text-xs font-bold">fillna()</code>; <span class="term-hl">NumPy</span> realiza computação vetorial e matricial; e <span class="term-hl">Scikit-learn</span> implementa algoritmos de Machine Learning. Em R, destacam-se os pacotes do <span class="term-hl">Tidyverse</span> (<span class="term-hl">dplyr</span> para manipulação com <code class="px-1.5 py-0.5 rounded bg-[#432f2e] text-[#c4dae8] font-mono text-xs font-bold">filter()</code>, <code class="px-1.5 py-0.5 rounded bg-[#432f2e] text-[#c4dae8] font-mono text-xs font-bold">select()</code>, <code class="px-1.5 py-0.5 rounded bg-[#432f2e] text-[#c4dae8] font-mono text-xs font-bold">mutate()</code> e <span class="term-hl">ggplot2</span> para visualização).</li>
            <li><span class="term-hl">Paradigmas de Machine Learning:</span> (1) <span class="term-hl">Aprendizado Supervisionado</span> (dados rotulados com resposta conhecida: <span class="term-hl">Classificação</span> prevê categorias discretas, como "declaração com fraude" vs. "regular", usando Regressão Logística, Árvores de Decisão, Random Forest ou XGBoost; <span class="term-hl">Regressão</span> prevê valores numéricos contínuos, como estimar o valor aduaneiro); (2) <span class="term-hl">Aprendizado Não Supervisionado</span> (dados sem rótulos: <span class="term-hl">Clusterização/Agrupamento</span> com K-Means para segmentar perfis de contribuintes e detecção de anomalias); e (3) <span class="term-hl">Overfitting (Sobreajuste)</span>, que ocorre quando o modelo decora o ruído dos dados de treino (acurácia altíssima no treino, mas desempenho ruim em dados novos de teste), combatido com validação cruzada (<em>k-fold cross-validation</em>) e regularização.</li>
          </ul>
        `
      },
      {
        id: 'b5-sec3',
        heading: '3. IA Generativa, LLMs, RAG e Política de IA da RFB (Portaria RFB nº 647/2026)',
        body: `
          <p class="text-[#432f2e]/90 leading-relaxed">
            Os <span class="term-hl">Modelos de Linguagem de Grande Escala (LLMs)</span> baseiam-se na arquitetura <span class="term-hl">Transformer</span> (mecanismo de autoatenção / <em>self-attention</em>) e geram texto prevendo probabilisticamente o próximo <span class="term-hl">token</span>. O hiperparâmetro <span class="term-hl">Temperatura</span> controla a aleatoriedade da resposta: valores próximos de <span class="term-hl">0</span> tornam o modelo determinístico e conservador (ideal para extração de dados fiscais), enquanto valores altos aumentam a criatividade (e o risco de <span class="term-hl">alucinação</span>, quando o modelo gera informações plausíveis, porém factualmente falsas).
          </p>
          <p class="text-[#432f2e]/90 leading-relaxed mt-2">
            Para reduzir alucinações e fundamentar respostas em normas atualizadas sem retreinar o modelo, utiliza-se o <span class="term-hl">RAG (Retrieval-Augmented Generation / Geração Aumentada por Recuperação)</span>, que busca trechos relevantes em uma base documental indexada por <span class="term-hl">embeddings</span> (vetores numéricos semânticos) e os insere no contexto do prompt. Na <span class="term-hl">Engenharia de Prompts</span>, destacam-se as técnicas <span class="term-hl">Zero-shot</span> (instrução direta sem exemplos), <span class="term-hl">Few-shot</span> (fornecimento de poucos exemplos de entrada/saída no prompt) e <span class="term-hl">Chain-of-Thought (CoT)</span> (induzir o modelo a explicitar o raciocínio passo a passo antes da conclusão).
          </p>
          <p class="text-[#432f2e]/90 leading-relaxed mt-2">
            Por fim, a <span class="term-hl">Portaria RFB nº 647/2026</span> (Política de Inteligência Artificial da Receita Federal) estabelece diretrizes rígidas de <span class="term-hl">governança, ética e supervisão humana</span>: sistemas de IA na administração tributária e aduaneira devem observar a <span class="term-hl">transparência e explicabilidade</span> (auditabilidade das decisões), a <span class="term-hl">não discriminação algorítmica</span>, o <span class="term-hl">sigilo fiscal e proteção de dados (LGPD)</span> e o princípio da <span class="term-hl">decisão humana final (human-in-the-loop)</span>, vedando a aplicação automática de sanções fiscais ou lançamentos tributários sem validação de autoridade competente.
          </p>
        `
      }
    ],
    svgDiagramTitle: 'Arquitetura RAG (LLMs), Ordem SQL e Governança de IA na RFB (Portaria 647/2026)',
    svgDiagram: `
      <svg viewBox="0 0 840 220" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e] p-2">
        <text x="420" y="24" text-anchor="middle" fill="#feefb8" font-size="13" font-weight="800">PIPELINE DE IA GENERATIVA (RAG) &amp; DIRETRIZES DA PORTARIA RFB Nº 647/2026</text>
        <rect x="20" y="44" width="185" height="115" rx="10" fill="#2f201f" stroke="#c4dae8" stroke-width="1.6" />
        <text x="112" y="66" text-anchor="middle" fill="#c4dae8" font-size="11" font-weight="800">1. BASE DOCUMENTAL</text>
        <text x="112" y="88" text-anchor="middle" fill="#fffdf7" font-size="10" font-weight="600">Leis, INs e Regulamento</text>
        <text x="112" y="103" text-anchor="middle" fill="#fffdf7" font-size="10" font-weight="600">convertidos em vetores</text>
        <text x="112" y="122" text-anchor="middle" fill="#feefb8" font-size="10.5" font-weight="800">(Embeddings / Banco Vetorial)</text>
        <path d="M 208 101 L 238 101" stroke="#feefb8" stroke-width="2" />
        <polygon points="238,96 246,101 238,106" fill="#feefb8" />
        <rect x="248" y="44" width="215" height="115" rx="10" fill="#2f201f" stroke="#feefb8" stroke-width="1.6" />
        <text x="355" y="66" text-anchor="middle" fill="#feefb8" font-size="11" font-weight="800">2. RECUPERAÇÃO (RAG)</text>
        <text x="355" y="88" text-anchor="middle" fill="#fffdf7" font-size="10" font-weight="600">Busca semântica recupera</text>
        <text x="355" y="103" text-anchor="middle" fill="#fffdf7" font-size="10" font-weight="600">artigos exatos e injeta no</text>
        <text x="355" y="122" text-anchor="middle" fill="#c4dae8" font-size="10.5" font-weight="800">Contexto do Prompt + LLM</text>
        <text x="355" y="142" text-anchor="middle" fill="#e5dcc5" font-size="9.5">(Mitiga alucinações)</text>
        <path d="M 466 101 L 496 101" stroke="#feefb8" stroke-width="2" />
        <polygon points="496,96 504,101 496,106" fill="#feefb8" />
        <rect x="506" y="44" width="314" height="115" rx="10" fill="#2f201f" stroke="#c4dae8" stroke-width="1.6" />
        <text x="663" y="66" text-anchor="middle" fill="#c4dae8" font-size="11" font-weight="800">3. PORTARIA RFB Nº 647/2026</text>
        <text x="522" y="88" fill="#fffdf7" font-size="10" font-weight="600">• <tspan font-weight="800" fill="#feefb8">Human-in-the-loop:</tspan> Supervisão humana obrigatória.</text>
        <text x="522" y="106" fill="#fffdf7" font-size="10" font-weight="600">• <tspan font-weight="800" fill="#feefb8">Sigilo Fiscal:</tspan> Proibido enviar dados sigilosos</text>
        <text x="530" y="120" fill="#fffdf7" font-size="10" font-weight="600">a modelos públicos externos sem proteção.</text>
        <text x="522" y="138" fill="#fffdf7" font-size="10" font-weight="600">• <tspan font-weight="800" fill="#feefb8">Auditabilidade:</tspan> Rastreabilidade e explicabilidade.</text>
        <rect x="20" y="172" width="800" height="32" rx="6" fill="#feefb8" />
        <text x="420" y="192" text-anchor="middle" fill="#432f2e" font-size="10.5" font-weight="800">Ordem de Execução SQL: FROM/JOIN → WHERE (linhas) → GROUP BY → HAVING (grupos) → SELECT → ORDER BY</text>
      </svg>
    `,
    fgvTraps: [
      'Em SQL, usar função de agregação (como SUM(valor) > 10000) dentro da cláusula WHERE gera erro de sintaxe! A cláusula WHERE filtra registros individuais ANTES do agrupamento; filtros sobre resultados agregados devem ser escritos obrigatoriamente na cláusula HAVING.',
      'Em Ciência de Dados, ao lidar com classes extremamente desbalanceadas (exemplo: 99,5% de declarações regulares e apenas 0,5% de declarações fraudulentas), a métrica Acurácia (Accuracy) é enganosa (um modelo que diz que "ninguém frauda" teria 99,5% de acurácia e zero utilidade). Deve-se avaliar Precisão (Precision), Revocação (Recall) e F1-Score.',
      'Segundo a Portaria RFB nº 647/2026, a IA atua como instrumento de apoio à decisão e análise de risco, jamais substituindo o juízo legal do Auditor-Fiscal ou Analista-Tributário na constituição do crédito tributário ou aplicação de penalidades.'
    ],
    quiz: [
      {
        question: '(Estilo FGV) Um Analista-Tributário deseja consultar a tabela DECLARACOES (colunas: cpf, ano, imposto_devido) para listar apenas os CPFs cuja soma total de imposto devido nos últimos anos seja superior a R$ 50.000,00. Assinale a consulta SQL sintaticamente correta para atingir esse objetivo.',
        options: [
          'SELECT cpf, SUM(imposto_devido) FROM DECLARACOES WHERE SUM(imposto_devido) > 50000 GROUP BY cpf;',
          'SELECT cpf, SUM(imposto_devido) FROM DECLARACOES GROUP BY cpf HAVING SUM(imposto_devido) > 50000;',
          'SELECT cpf, SUM(imposto_devido) FROM DECLARACOES HAVING SUM(imposto_devido) > 50000 ORDER BY cpf;',
          'SELECT cpf, imposto_devido FROM DECLARACOES GROUP BY cpf WHERE imposto_devido > 50000;'
        ],
        correctIndex: 1,
        explanation: 'Correta: B. Como o filtro incide sobre uma função de agregação (SUM) após o agrupamento por CPF (GROUP BY cpf), a SQL exige o uso da cláusula HAVING. A cláusula WHERE não admite funções de agregação.'
      },
      {
        question: '(Estilo FGV) No contexto da utilização de Modelos de Linguagem de Grande Escala (LLMs) na Administração Tributária e à luz da Política de Inteligência Artificial da RFB (Portaria RFB nº 647/2026), assinale a afirmativa correta.',
        options: [
          'A técnica RAG (Retrieval-Augmented Generation) consiste em retreinar integralmente os pesos da rede neural a cada nova instrução normativa publicada.',
          'Os sistemas de IA da Receita Federal possuem autonomia decisória para efetuar lançamentos tributários de ofício sem revisão humana.',
          'A arquitetura RAG combina busca semântica em bases documentais confiáveis com a geração de texto do LLM, reduzindo alucinações e preservando a supervisão humana obrigatória nas decisões fiscais.',
          'Dados protegidos por sigilo fiscal podem ser inseridos livremente em plataformas públicas comerciais de IA generativa para agilizar pareceres.'
        ],
        correctIndex: 2,
        explanation: 'Correta: C. O RAG recupera documentos relevantes de uma base controlada e os fornece como contexto ao LLM sem necessidade de retreinamento dos pesos do modelo, reduzindo alucinações. Além disso, a Portaria RFB nº 647/2026 impõe sigilo fiscal rigoroso e supervisão humana obrigatória nas decisões administrativas.'
      }
    ]
  },

  // =========================================================================
  // MÓDULO II: CONHECIMENTOS ESPECÍFICOS (6 MÓDULOS)
  // =========================================================================
  {
    id: 'mod1-contab-estrutura',
    group: 'especificos',
    stepNumber: 'E1',
    moduleTitle: 'Módulo II • Específico 01',
    shortTitle: 'Contabilidade Base',
    subtitle: 'Estrutura Patrimonial, Partidas Dobradas e Regime de Competência',
    discipline: 'Contabilidade Geral',
    level: 'Fundamentos Essenciais',
    estimatedTime: '60 min de leitura ativa',
    fgvWeight: 'Altíssima incidência (Alicerce obrigatório para todos os lançamentos)',
    intro: `
      <p class="leading-relaxed text-[#432f2e]/90">
        A Contabilidade tem como objeto o <span class="term-hl">Patrimônio</span> das entidades, definido como o conjunto de <span class="term-hl">Bens, Direitos e Obrigações</span> avaliado em moeda. Seu objetivo principal é fornecer informações úteis sobre a posição patrimonial e financeira, o desempenho e os fluxos de caixa da entidade para a tomada de decisões econômicas por usuários internos (administradores) e externos (Fisco, investidores e credores).
      </p>
      <p class="leading-relaxed text-[#432f2e]/90 mt-3">
        Toda a mecânica contábil apoia-se na <span class="term-hl">Equação Fundamental do Patrimônio</span>: <span class="term-hl">Ativo = Passivo + Patrimônio Líquido</span>. O <span class="term-hl">Ativo</span> representa as aplicações de recursos (bens e direitos controlados pela entidade dos quais se esperam benefícios econômicos futuros). O <span class="term-hl">Passivo</span> (Passivo Exigível) representa as obrigações presentes derivadas de eventos passados cuja liquidação exige a saída de recursos. O <span class="term-hl">Patrimônio Líquido (PL)</span> é o interesse residual nos ativos após deduzidos todos os passivos (<span class="term-hl">PL = Ativo - Passivo</span>), representando o capital próprio dos sócios.
      </p>
    `,
    sections: [
      {
        id: 'm1-sec1',
        heading: '1. Natureza das Contas, Razonetes e Balancete de Verificação',
        body: `
          <p class="text-[#432f2e]/90 leading-relaxed">
            Cada elemento patrimonial ou de resultado é controlado por uma conta específica. Para dominar a escrituração sem decorar lançamentos, memorize a natureza de cada grupo:
          </p>
          <ul class="mt-3 space-y-2 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">Contas Patrimoniais de Natureza Devedora (Ativo):</span> Aumentam quando são debitadas (lançamento no lado esquerdo do razonete) e diminuem quando são creditadas (lado direito). Exemplos: Caixa, Bancos Conta Movimento, Clientes, Estoques, Imobilizado.</li>
            <li><span class="term-hl">Contas Patrimoniais de Natureza Credora (Passivo e PL):</span> Aumentam quando são creditadas e diminuem quando são debitadas. Exemplos: Fornecedores, Salários a Pagar, Empréstimos Bancários, Capital Social, Reservas de Lucros.</li>
            <li><span class="term-hl">Contas de Resultado (Receitas e Despesas):</span> São contas transitórias encerradas ao final de cada exercício para apurar o lucro ou prejuízo. As <span class="term-hl">Despesas</span> têm <span class="term-hl">natureza devedora</span> (reduzem o PL) e as <span class="term-hl">Receitas</span> têm <span class="term-hl">natureza credora</span> (aumentam o PL).</li>
            <li><span class="term-hl">Contas Retificadoras:</span> Aparecem no mesmo grupo da conta principal, mas possuem <span class="term-hl">natureza inversa</span> para ajustar seu saldo. Exemplos: <span class="term-hl">Depreciação Acumulada</span> e <span class="term-hl">Perdas Estimadas com Créditos de Liquidação Duvidosa (PECLD)</span> ficam no Ativo, mas têm natureza credora; <span class="term-hl">Capital a Integralizar</span> e <span class="term-hl">Ações em Tesouraria</span> ficam no PL, mas têm natureza devedora.</li>
          </ul>
          <p class="text-[#432f2e]/90 leading-relaxed mt-3">
            Pelo <span class="term-hl">Método das Partidas Dobradas</span>, para cada débito existe um ou mais créditos de igual valor (<span class="term-hl">Total de Débitos = Total de Créditos</span>). Periodicamente, a empresa elabora o <span class="term-hl">Balancete de Verificação</span>, demonstrativo auxiliar que lista todas as contas com seus saldos devedores e credores. A igualdade entre a soma dos saldos devedores e credores no balancete comprova a exatidão aritmética dos lançamentos, mas <span class="term-hl">não detecta</span> erros de inversão de contas de mesma natureza (exemplo: debitar Veículos em vez de Máquinas) ou omissão completa de um lançamento.
          </p>
        `
      },
      {
        id: 'm1-sec2',
        heading: '2. Regime de Competência versus Regime de Caixa (Apropriação)',
        body: `
          <p class="text-[#432f2e]/90 leading-relaxed">
            A Lei das Sociedades por Ações (Lei nº 6.404/1976) e os Pronunciamentos Contábeis (CPC 00) determinam que a Contabilidade adote obrigatoriamente o <span class="term-hl">Regime de Competência</span> (exceto na Demonstração dos Fluxos de Caixa). Pelo Regime de Competência, as receitas e despesas são reconhecidas nos períodos a que se referem, <span class="term-hl">independentemente do recebimento ou pagamento em dinheiro</span>.
          </p>
          <div class="mt-3 overflow-x-auto rounded-xl border border-[#432f2e]/20">
            <table class="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr class="bg-[#432f2e] text-[#feefb8]">
                  <th class="p-3 font-extrabold">Situação Prática</th>
                  <th class="p-3 font-extrabold">Classificação Contábil</th>
                  <th class="p-3 font-extrabold">Efeito no Patrimônio e Resultado</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-[#432f2e]/15 text-[#432f2e]">
                <tr class="bg-[#fffdf7]">
                  <td class="p-3 font-extrabold">Despesa Antecipada (ex: seguro pago à vista por 12 meses)</td>
                  <td class="p-3 font-medium"><span class="term-hl">Ativo Circulante</span> (Direito de usufruir do serviço)</td>
                  <td class="p-3 font-medium">No pagamento, apenas permuta Ativo (Caixa) por Ativo (Seguros a Apropriar). A despesa é reconhecida mês a mês (1/12 por mês) conforme o tempo passa.</td>
                </tr>
                <tr class="bg-[#f7f2e4]">
                  <td class="p-3 font-extrabold">Despesa Incorrida e Não Paga (ex: salário de dezembro pago em janeiro)</td>
                  <td class="p-3 font-medium"><span class="term-hl">Passivo Circulante</span> (Salários a Pagar)</td>
                  <td class="p-3 font-medium">A despesa já reduz o resultado em dezembro (fato modificativo diminutivo), criando uma obrigação no Passivo. Em janeiro, o pagamento apenas quita o Passivo.</td>
                </tr>
                <tr class="bg-[#fffdf7]">
                  <td class="p-3 font-extrabold">Receita Recebida Antecipadamente (ex: adiantamento de cliente)</td>
                  <td class="p-3 font-medium"><span class="term-hl">Passivo Circulante</span> (Adiantamento de Clientes)</td>
                  <td class="p-3 font-medium">Enquanto o produto não for entregue ou o serviço prestado, o dinheiro recebido representa uma obrigação no Passivo, sem afetar a receita do período.</td>
                </tr>
                <tr class="bg-[#f7f2e4]">
                  <td class="p-3 font-extrabold">Receita Ganha e Não Recebida (ex: venda a prazo para receber em 60 dias)</td>
                  <td class="p-3 font-medium"><span class="term-hl">Ativo Circulante</span> (Duplicatas a Receber)</td>
                  <td class="p-3 font-medium">No momento da entrega do bem, reconhece-se imediatamente a Receita de Vendas (aumentando o PL) e o direito a receber no Ativo.</td>
                </tr>
              </tbody>
            </table>
          </div>
        `
      }
    ],
    svgDiagramTitle: 'Fluxo Contábil: Do Fato Gerador ao Balancete de Verificação',
    svgDiagram: `
      <svg viewBox="0 0 840 235" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#7e5aa6]">
        <rect x="24" y="58" width="170" height="118" rx="12" fill="#efe3f5" stroke="#c7b2de" stroke-width="2" />
        <text x="109" y="102" text-anchor="middle" fill="#432f2e" font-size="14" font-weight="bold">1. Fato Gerador</text>
        <text x="109" y="126" text-anchor="middle" fill="#432f2e" font-size="12">Competência</text>
        <line x1="194" y1="117" x2="236" y2="117" stroke="#feefb8" stroke-width="3" />
        <rect x="236" y="58" width="170" height="118" rx="12" fill="#fffdf7" stroke="#c7b2de" stroke-width="2" />
        <text x="321" y="102" text-anchor="middle" fill="#432f2e" font-size="14" font-weight="bold">2. Lançamento</text>
        <text x="321" y="126" text-anchor="middle" fill="#432f2e" font-size="12">Débito = Crédito</text>
        <line x1="406" y1="117" x2="448" y2="117" stroke="#feefb8" stroke-width="3" />
        <rect x="448" y="58" width="170" height="118" rx="12" fill="#efe3f5" stroke="#c7b2de" stroke-width="2" />
        <text x="533" y="102" text-anchor="middle" fill="#432f2e" font-size="14" font-weight="bold">3. Razonetes</text>
        <text x="533" y="126" text-anchor="middle" fill="#432f2e" font-size="12">Saldos D / C</text>
        <line x1="618" y1="117" x2="660" y2="117" stroke="#feefb8" stroke-width="3" />
        <rect x="660" y="58" width="156" height="118" rx="12" fill="#feefb8" stroke="#c7b2de" stroke-width="2" />
        <text x="738" y="102" text-anchor="middle" fill="#432f2e" font-size="14" font-weight="bold">4. Balancete</text>
        <text x="738" y="126" text-anchor="middle" fill="#432f2e" font-size="12">Conferência</text>
      </svg>
    `,
    
  }
]
function setActiveTab(activeId) {
  const tabs = {
    guia: document.getElementById('tab-guia'),
    basicos: document.getElementById('tab-basicos'),
    especificos: document.getElementById('tab-especificos'),
    material: document.getElementById('tab-material'),
  };

  Object.entries(tabs).forEach(([key, el]) => {
    if (!el) return;
    const isActive = key === activeId;
    el.classList.toggle('bg-[#feefb8]', isActive);
    el.classList.toggle('text-[#432f2e]', isActive);
    el.classList.toggle('font-extrabold', isActive);
    el.classList.toggle('text-[#feefb8]/85', !isActive);
    el.classList.toggle('font-bold', !isActive);
  });
}

window.openHomePage = function openHomePage() {
  document.getElementById('panel-material')?.classList.add('hidden');
  document.getElementById('timeline-section')?.classList.add('hidden');
  document.getElementById('study-container')?.classList.add('hidden');
  document.getElementById('home-page-container')?.classList.remove('hidden');
  setActiveTab('guia');
};

window.switchModuleGroup = function switchModuleGroup(group) {
  const panelMaterial = document.getElementById('panel-material');
  const homeContainer = document.getElementById('home-page-container');
  const studyContainer = document.getElementById('study-container');
  const timelineSection = document.getElementById('timeline-section');

  if (group === 'material') {
    homeContainer?.classList.add('hidden');
    studyContainer?.classList.add('hidden');
    timelineSection?.classList.add('hidden');
    panelMaterial?.classList.remove('hidden');
    setActiveTab('material');
    return;
  }

  panelMaterial?.classList.add('hidden');
  homeContainer?.classList.add('hidden');
  timelineSection?.classList.remove('hidden');
  studyContainer?.classList.remove('hidden');
  setActiveTab(group);

  const heading = document.getElementById('timeline-heading');
  if (heading) {
    heading.textContent =
      group === 'especificos'
        ? 'Módulo II: Conhecimentos Específicos (6 Módulos Integrados • Banca FGV)'
        : 'Módulo I: Conhecimentos Básicos (5 Módulos Integrados • Banca FGV)';
  }

  const filtered = STUDY_TOPICS.filter((item) => item.group === group);
  if (studyContainer && filtered.length) {
    const first = filtered[0];
    studyContainer.innerHTML = `
      <article class="bg-[#fffdf7] border-2 border-[#c4dae8] rounded-2xl p-6 shadow-sm space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="px-3 py-1 rounded-lg bg-[#432f2e] text-[#feefb8] text-xs font-extrabold">${first.moduleTitle}</span>
          <span class="text-xs font-mono font-bold text-[#432f2e]/75">${first.discipline}</span>
        </div>
        <h2 class="text-2xl font-extrabold text-[#432f2e]">${first.shortTitle} — ${first.subtitle}</h2>
        ${first.intro}
        ${first.svgDiagram || ''}
      </article>
    `;
  }
};

window.toggleAllAccordions = function toggleAllAccordions(open) {
  document.querySelectorAll('#edital-accordion-container details').forEach((el) => {
    el.open = Boolean(open);
  });
};