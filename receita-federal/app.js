/* ============================================================================
   CADERNO DIGITAL - RECEITA FEDERAL DO BRASIL (RFB • BANCA FGV)
   Arquivo: app.js (Lógica, Renderização, Busca, Progresso, Áudio e Material)
   ============================================================================ */

const STUDY_TOPICS = [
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
            <li><span class="term-hl">Reescrita de Frases (Correção + Sentido Original):</span> Uma reescrita só é válida na FGV se mantiver simultaneamente a <span class="term-hl">correção gramatical</span> (concordância, regência, crase e pontuação) e o <span class="term-hl">sentido lógico original</span>.</li>
            <li><span class="term-hl">Conjunções Coordenativas e Subordinativas:</span> Domine as substituições equivalentes: <span class="term-hl">Concessivas</span> (<em>embora, conquanto, malgrado, posto que, ainda que</em> + subjuntivo); <span class="term-hl">Causais</span> (<em>visto que, já que, porquanto, uma vez que</em>); <span class="term-hl">Consecutivas</span> (<em>de modo que, tanto que, de sorte que</em>); <span class="term-hl">Finais</span> (<em>a fim de que, para que</em>); e <span class="term-hl">Condicionais</span> (<em>caso, desde que, contanto que, a menos que</em>).</li>
            <li><span class="term-hl">Tipologia Textual versus Gênero Textual:</span> Distinga descrição, narração, dissertação expositiva, dissertação argumentativa e injunção.</li>
            <li><span class="term-hl">Coesão Referencial e Sequencial:</span> Observe a retomada por <span class="term-hl">anáfora</span> e <span class="term-hl">catáfora</span>, além do uso de <span class="term-hl">este/isto</span> e <span class="term-hl">esse/isso</span>.</li>
          </ul>
        `
      },
      {
        id: 'b1-sec2',
        heading: '2. Língua Inglesa: Estratégia de Leitura Técnica e Conectivos de Contraste',
        body: `
          <ul class="mt-2 space-y-2 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">Linking Words Críticas:</span> <em>However, Nevertheless, Nonetheless, Although, Even though, Whereas, While, Despite, In spite of</em>.</li>
            <li><span class="term-hl">Falsos Cognatos Frequentes:</span> <em>Tax evasion</em> (sonegação) vs. <em>Tax avoidance</em> (elisão); <em>Customs</em> (aduana); <em>Tariff</em> (tarifa); <em>Revenue</em> (receita); <em>Actually</em> (na verdade); <em>Eventually</em> (finalmente).</li>
            <li><span class="term-hl">Modal Verbs:</span> Distinga obrigação (<em>must</em>), recomendação (<em>should</em>) e possibilidade (<em>may, might, could</em>).</li>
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
        <text x="36" y="182" fill="#feefb8" font-size="9.5" font-weight="700">Prevalece a ideia da oração principal.</text>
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
      'A locução "posto que" tem valor CONCESSIVO (equivale a "embora"), e não causal.',
      'Em preposições + pronome relativo, não omita a preposição exigida pelo verbo ("O cargo a que aspiro").',
      'Na voz passiva sintética ("Analisam-se os processos fiscais"), o verbo concorda com o sujeito paciente no plural.'
    ],
    quiz: [
      {
        question: '(Estilo FGV) "Posto que a arrecadação federal tenha crescido, o déficit exigiu contingenciamento." Reescrita equivalente:',
        options: [
          'Visto que a arrecadação cresceu, o déficit exigiu contingenciamento.',
          'Conquanto a arrecadação federal tenha crescido, o déficit exigiu contingenciamento.',
          'Porquanto a arrecadação cresceu, o déficit exigiu contingenciamento.',
          'À medida que a arrecadação cresceu, o déficit exigiu contingenciamento.'
        ],
        correctIndex: 1,
        explanation: 'Correta: B. "Posto que" e "conquanto" são concessivas.'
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
    intro: `<p class="leading-relaxed text-[#432f2e]/90">Lógica formal, combinatória, probabilidade e estatística descritiva/inferencial aplicadas à fiscalização.</p>`,
    sections: [
      {
        id: 'b2-sec1',
        heading: '1. Lógica Proposicional e Equivalências',
        body: `<p class="text-[#432f2e]/90 leading-relaxed">A negação de <span class="term-hl">p → q</span> é <span class="term-hl">p ∧ ~q</span>. A contrapositiva equivalente é <span class="term-hl">~q → ~p</span>.</p>`
      }
    ],
    svgDiagramTitle: 'Curva Normal Padrão & Negação de Quantificadores',
    svgDiagram: `
      <svg viewBox="0 0 840 120" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e]">
        <text x="420" y="65" text-anchor="middle" fill="#feefb8" font-size="16" font-weight="800">Z = (X - μ) / σ • Negação de "Se P, então Q" = P e não Q</text>
      </svg>
    `,
    fgvTraps: ['Negar "Todo" com "Nenhum" está errado; use "Algum... não".'],
    quiz: [
      {
        question: '(Estilo FGV) Equivalente a "Se importar sem licença, haverá perdimento":',
        options: ['Se não importar, não haverá.', 'Se não houver perdimento, não importou sem licença.', 'Importou e não houve.', 'Se houver perdimento, importou.'],
        correctIndex: 1,
        explanation: 'Correta: B. Contrapositiva (~q → ~p).'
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
    fgvWeight: 'Altíssima incidência',
    intro: `<p class="leading-relaxed text-[#432f2e]/90">Direitos fundamentais, remédios constitucionais, atos administrativos, Lei nº 14.133/2021 e improbidade.</p>`,
    sections: [
      {
        id: 'b3-sec1',
        heading: '1. Anulação, Revogação e Responsabilidade Civil',
        body: `<p class="text-[#432f2e]/90 leading-relaxed">Anulação tem efeitos <span class="term-hl">ex tunc</span>; revogação tem efeitos <span class="term-hl">ex nunc</span>.</p>`
      }
    ],
    svgDiagramTitle: 'Controle dos Atos Administrativos',
    svgDiagram: `
      <svg viewBox="0 0 840 120" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e]">
        <text x="420" y="65" text-anchor="middle" fill="#c4dae8" font-size="16" font-weight="800">Anulação (ilegalidade) • Revogação (mérito) • Art. 37, § 6º CF</text>
      </svg>
    `,
    fgvTraps: ['Pelo Tema 940 do STF, a ação indenizatória é proposta contra o Estado.'],
    quiz: [
      {
        question: '(Estilo FGV) Modalidade para alienar bens apreendidos pela RFB:',
        options: ['Pregão', 'Concorrência', 'Leilão', 'Diálogo competitivo'],
        correctIndex: 2,
        explanation: 'Correta: C. Leilão (maior lance).'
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
    fgvWeight: 'Alta incidência',
    intro: `<p class="leading-relaxed text-[#432f2e]/90">Ciclo orçamentário, estágios da despesa (empenho, liquidação, pagamento) e políticas fiscal/monetária.</p>`,
    sections: [
      {
        id: 'b4-sec1',
        heading: '1. Orçamento e Estágios da Despesa',
        body: `<p class="text-[#432f2e]/90 leading-relaxed">Lei nº 4.320/1964: <span class="term-hl">Empenho</span>, <span class="term-hl">Liquidação</span> e <span class="term-hl">Pagamento</span>.</p>`
      }
    ],
    svgDiagramTitle: 'Ciclo Orçamentário (PPA, LDO, LOA)',
    svgDiagram: `
      <svg viewBox="0 0 840 120" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e]">
        <text x="420" y="65" text-anchor="middle" fill="#feefb8" font-size="16" font-weight="800">PPA (4 anos) → LDO (anual) → LOA (anual)</text>
      </svg>
    `,
    fgvTraps: ['Orçamento público adota regime misto (art. 35, Lei nº 4.320/1964).'],
    quiz: [
      {
        question: '(Estilo FGV) Estágio que confere o direito adquirido do credor:',
        options: ['Empenho', 'Fixação', 'Liquidação', 'Restos a pagar'],
        correctIndex: 2,
        explanation: 'Correta: C. Liquidação.'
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
    fgvWeight: 'Grande novidade do edital 2026',
    intro: `<p class="leading-relaxed text-[#432f2e]/90">SQL, Python/Pandas, RAG em LLMs e governança ética pela Portaria RFB nº 647/2026.</p>`,
    sections: [
      {
        id: 'b5-sec1',
        heading: '1. Ordem SQL e Supervisão Humana',
        body: `<p class="text-[#432f2e]/90 leading-relaxed"><span class="term-hl">WHERE</span> filtra linhas; <span class="term-hl">HAVING</span> filtra grupos agregados.</p>`
      }
    ],
    svgDiagramTitle: 'Pipeline RAG & Portaria RFB nº 647/2026',
    svgDiagram: `
      <svg viewBox="0 0 840 120" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e]">
        <text x="420" y="65" text-anchor="middle" fill="#c4dae8" font-size="16" font-weight="800">FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY</text>
      </svg>
    `,
    fgvTraps: ['A IA não substitui a supervisão humana na constituição do crédito tributário.'],
    quiz: [
      {
        question: '(Estilo FGV) Cláusula correta para filtrar SUM(imposto_devido) > 50000:',
        options: ['WHERE', 'HAVING', 'ORDER BY', 'DISTINCT'],
        correctIndex: 1,
        explanation: 'Correta: B. HAVING.'
      }
    ]
  },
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
    fgvWeight: 'Altíssima incidência',
    intro: `
      <p class="leading-relaxed text-[#432f2e]/90">
        A Contabilidade tem como objeto o <span class="term-hl">Patrimônio</span> das entidades (Bens, Direitos e Obrigações) e apoia-se na equação <span class="term-hl">Ativo = Passivo + Patrimônio Líquido</span>.
      </p>
      <p class="leading-relaxed text-[#432f2e]/90 mt-3">
        Toda a mecânica contábil apoia-se no método das partidas dobradas e no <span class="term-hl">Regime de Competência</span>.
      </p>
    `,
    sections: [
      {
        id: 'm1-sec1',
        heading: '1. Natureza das Contas e Balancete de Verificação',
        body: `<p class="text-[#432f2e]/90 leading-relaxed">Ativo tem natureza devedora; Passivo e PL têm natureza credora.</p>`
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
    fgvTraps: ['Igualdade de débitos e créditos não impede inversão de contas de mesma natureza.'],
    quiz: [
      {
        question: '(Estilo FGV) Contas retificadoras do Ativo possuem natureza:',
        options: ['Devedora', 'Credora', 'De resultado', 'Extrapatrimonial'],
        correctIndex: 1,
        explanation: 'Correta: B. Ex.: Depreciação Acumulada.'
      }
    ]
  }
];

/* Conteúdo das apostilas em PDF + notas */
const PDF_SECTIONS = {
 "bas1-port-ingles": [
  {
   "id": "pdf-pt-0",
   "heading": "Português • Introdução",
   "body": "<ul><li><strong>APOSTILA 01 • CONHECIMENTOS BÁSICOS</strong></li></ul><p><strong>Língua Portuguesa — FGV</strong></p><p><strong>Cargo: </strong>Analista-Tributário da Receita Federal do Brasil | <strong>Banca: </strong>Fundação Getulio Vargas (FGV)</p><ul><li><strong>Como estudar esta apostila: </strong>A prova de Língua Portuguesa da FGV exige mais do que decorar nomenclaturas. O foco da banca está na <strong>semântica </strong>(sentido das palavras e conectores no contexto), na <strong>reescrita de frases </strong>e na <strong>inferência lógica</strong>. Leia primeiro a teoria completa e, ao final, revise utilizando a Folha-Resumo Visual (Mapa da Aprovação).</li></ul>"
  },
  {
   "id": "pdf-pt-1",
   "heading": "Português • 1. Interpretação, Compreensão e Tipologia Textual",
   "body": "<p>A FGV costuma cobrar mais <strong>compreensão </strong>(o que está escrito literalmente ou facilmente deduzível) e <strong>inferência </strong>(o que se conclui logicamente a partir das pistas do texto) do que suposições subjetivas. Saber diferenciar o comando da questão evita o erro por extrapolação.</p><div class=\"tabela\"><table><tr><td><strong>Conceito / Tipo</strong></td><td><strong>Característica Principal</strong></td><td><strong>Marcas na Prova</strong></td></tr><tr><td><strong>Compreensão</strong></td><td>Localização de informação explícita ou parafraseada diretamente no texto.</td><td>\"Segundo o texto...\", \"O autor afirma que...\"</td></tr><tr><td><strong>Interpretação</strong></td><td>Conclusão lógica que vai além da superfície textual, apoiada em pistas reais.</td><td>\"Infere-se do texto...\", \"Conclui-se que...\"</td></tr><tr><td><strong>Texto Narrativo</strong></td><td>Conta uma história com personagens, tempo, espaço, enredo e evolução dos fatos.</td><td>Verbos de ação no pretérito; sequência temporal.</td></tr><tr><td><strong>Texto Descritivo</strong></td><td>Faz um \"retrato\" em palavras, caracterizando seres, objetos, lugares ou cenas.</td><td>Substantivos, adjetivos e verbos de estado.</td></tr><tr><td><strong>Dissertativo-Expositivo</strong></td><td>Apenas informa, define ou explica um assunto de modo neutro, sem defender tese.</td><td>Linguagem objetiva; verbetes, notícias, relatórios.</td></tr><tr><td><strong>Dissertativo-</strong><strong>Argumentativo</strong></td><td>Defende um ponto de vista (tese) usando argumentos para convencer o leitor.</td><td>Conectores argumentativos, juízos de valor.</td></tr><tr><td><strong>Texto Injuntivo</strong></td><td>Orienta, instrui ou determina procedimentos para o leitor executar.</td><td>Verbos no imperativo ou infinitivo (editais, manuais).</td></tr></table></div>"
  },
  {
   "id": "pdf-pt-2",
   "heading": "Português • 2. Coesão, Coerência e Conectores",
   "body": "<p>A <strong>coerência </strong>diz respeito à lógica interna das ideias (o texto fazer sentido). Já a <strong>coesão </strong>é a ligação entre palavras, orações e parágrafos, realizada principalmente por pronomes, elipses e conectores (conjunções e preposições).</p><p><strong>Coesão Referencial (Pronomes)</strong></p><ul><li><strong>Anáfora: </strong>retoma um termo ou ideia que já foi dito anteriormente no texto (ex.: isso, esse, aquele, ele).</li><li><strong>Catáfora: </strong>antecipa um termo ou ideia que ainda vai ser apresentado no texto (ex.: isto, este, a seguinte afirmação).</li></ul><p><strong>Relações Semânticas dos Conectores</strong></p><div class=\"tabela\"><table><tr><td><strong>Valor Semântico</strong></td><td><strong>Principais Conectores</strong></td><td><strong>Efeito de Sentido</strong></td></tr><tr><td><strong>Adversidade / Oposição</strong></td><td>mas, porém, contudo, todavia, entretanto, no entanto</td><td>Contrapõem ideias; a força argumentativa recai sobre a 2ª oração.</td></tr><tr><td><strong>Concessão</strong></td><td>embora, ainda que, mesmo que, apesar de, conquanto, posto que</td><td>Apresentam um obstáculo que não impede a ocorrência do fato principal.</td></tr><tr><td><strong>Causa</strong></td><td>porque, já que, visto que, uma vez que, porquanto</td><td>Explicam o motivo ou a origem da ação principal.</td></tr><tr><td><strong>Consequência</strong></td><td>portanto, logo, por conseguinte, de modo que, tão... que</td><td>Indicam o resultado ou a conclusão lógica de uma premissa.</td></tr><tr><td><strong>Condição</strong></td><td>se, caso, desde que, contanto que, a menos que</td><td>Estabelecem uma hipótese ou requisito para que algo aconteça.</td></tr><tr><td><strong>Finalidade</strong></td><td>para que, a fim de que, com o intuito de</td><td>Expressam o objetivo ou propósito de determinada ação.</td></tr></table></div><div class=\"nota\"><b>➕ Complemento (não está no PDF):</b> “Portanto” e “logo” são conjunções <b>conclusivas</b>; “de modo que” e “tão... que” são consecutivas.</div>"
  },
  {
   "id": "pdf-pt-3",
   "heading": "Português • 3. Semântica, Significação e Vocabulário",
   "body": "<p>A banca FGV raramente pergunta o significado de uma palavra isolada; ela exige a análise do <strong>vocábulo dentro da frase</strong>.</p><ul><li><strong>Denotação x Conotação: </strong>a denotação é o sentido literal, próprio do dicionário (ex.: \"A pedra caiu na rua\"). A conotação é o sentido figurado ou simbólico (ex.: \"Aquele prazo virou uma pedra no sapato\").</li><li><strong>Polissemia: </strong>ocorre quando uma mesma palavra assume vários significados conforme o contexto (ex.: ponto de ônibus, ponto de vista, ponto eletrônico).</li><li><strong>Ambiguidade: </strong>é o duplo sentido (em geral defeito de redação) causado por má colocação de pronomes ou adjuntos (ex.: \"O analista conversou com o contribuinte em sua sala\" — não fica claro de quem é a sala).</li></ul><p><strong>Parônimos e Homônimos Frequentes</strong></p><div class=\"tabela\"><table><tr><td><strong>Termo A</strong></td><td><strong>Significado A</strong></td><td><strong>Termo B</strong></td><td><strong>Significado B</strong></td></tr><tr><td><strong>Retificar</strong></td><td>Corrigir, emendar, tornar exato.</td><td><strong>Ratificar</strong></td><td>Confirmar, validar, aprovar.</td></tr><tr><td><strong>Iminente</strong></td><td>Prestes a acontecer, próximo.</td><td><strong>Eminente</strong></td><td>Ilustre, elevado, notável.</td></tr><tr><td><strong>Discriminar</strong></td><td>Distinguir, separar, diferenciar.</td><td><strong>Descriminar</strong></td><td>Inocentar, deixar de considerar crime.</td></tr><tr><td><strong>Trafegar</strong></td><td>Transitar, circular por vias.</td><td><strong>Traficar</strong></td><td>Fazer comércio ilegal.</td></tr></table></div>"
  },
  {
   "id": "pdf-pt-4",
   "heading": "Português • 4. Morfossintaxe: Classes de Palavras e Reescrita",
   "body": "<p>Na prova de Analista-Tributário, é muito comum a FGV solicitar a transformação de uma oração inteira em um termo nominal (substantivação ou nominalização) e vice-versa, exigindo que o candidato avalie se o sentido original foi preservado.</p><ul><li><strong>Valor Adjetivo x Valor Adverbial: </strong>o adjetivo (ou locução adjetiva) caracteriza um substantivo (ex.: \"decisão legal\" = \"decisão da lei\"). O advérbio modifica um verbo, adjetivo ou outro advérbio.</li><li><strong>Pretérito Perfeito: </strong>indica ação pontual e concluída no passado (ex.: \"Ele entregou a declaração\").</li><li><strong>Pretérito Imperfeito: </strong>indica ação habitual, contínua ou repetida no passado (ex.: \"Ele entregava todo ano\").</li><li><strong>Pretérito Mais-que-Perfeito: </strong>expressa um passado anterior a outro fato passado (ex.: \"Quando cheguei, ele já saíra\" / \"tinha saído\").</li><li><strong>Modo Subjuntivo: </strong>traduz dúvida, hipótese, desejo ou condição (ex.: \"Se ele pagar...\", \"Talvez venha...\").</li></ul>"
  },
  {
   "id": "pdf-pt-5",
   "heading": "Português • 5. Concordância, Regência e Crase",
   "body": "<p>Os erros de concordância verbal e de emprego do acento indicativo de crase estão entre os tópicos mais cobrados em questões de reescrita e correção gramatical.</p><ul><li><strong>Verbo Haver (sentido de existir/ocorrer): </strong>é impessoal e permanece sempre na 3ª pessoa do singular (ex.: \"Havia muitos erros\"; nunca \"Haviam\").</li><li><strong>Verbo Fazer (tempo decorrido): </strong>também é impessoal e fica no singular (ex.: \"Faz dois anos\").</li><li><strong>Partícula \"SE\" com VTD (voz passiva sintética): </strong>o verbo concorda com o sujeito paciente (ex.: \"Analisam-se os processos\").</li><li><strong>Partícula \"SE\" com VTI ou VI (indeterminação do sujeito): </strong>o verbo fica obrigatoriamente na 3ª pessoa do singular (ex.: \"Precisa-se de analistas\").</li><li><strong>Crase obrigatória (a + a = à): </strong>antes de palavras femininas determinadas quando o termo anterior exige preposição \"a\" (ex.: \"Obedecer à norma\") e em locuções adverbiais, prepositivas e conjuntivas femininas (ex.: \"à noite\", \"à medida que\", \"às vezes\").</li><li><strong>Crase proibida: </strong>antes de palavras masculinas (\"a prazo\"), antes de verbos (\"a partir\"), antes de pronomes pessoais, indefinidos ou de tratamento em geral (\"a ela\", \"a qualquer pessoa\", \"a Vossa Excelência\"), e quando o \"a\" estiver no singular antes de palavra no plural (\"a normas\").</li></ul><div class=\"nota\"><b>➕ Complemento (não está no PDF):</b> Crase <b>facultativa</b>: antes de pronome possessivo feminino no singular, de nome próprio feminino e depois de “até”. A apostila cita regência no título, mas quase não a desenvolve.</div>"
  },
  {
   "id": "pdf-pt-6",
   "heading": "Português • 6. Pontuação (Uso da Vírgula)",
   "body": "<p>A vírgula não marca apenas uma pausa na respiração; ela organiza a estrutura sintática da frase e pode alterar completamente o sentido de uma oração.</p><ul><li><strong>Proibição absoluta: </strong>jamais se separa sujeito de verbo, nem verbo de seu complemento direto ou indireto, por meio de apenas uma vírgula.</li><li><strong>Usos obrigatórios: </strong>isolar aposto explicativo (\"O Analista-Tributário, servidor essencial, atua na aduana\"), isolar vocativo (\"Candidato, leia com atenção\"), destacar adjuntos adverbiais deslocados de longa extensão (\"Na manhã de ontem, o sistema caiu\") e anteceder conjunções adversativas, conclusivas e explicativas (mas, porém, logo, portanto, pois).</li></ul>"
  },
  {
   "id": "pdf-pt-7",
   "heading": "Português • Mapa da Aprovação",
   "body": "<p><strong>MAPA DA APROVAÇÃO • RECEITA FEDERAL (ANALISTA-TRIBUTÁRIO)</strong></p><p><strong>MAPA 01 • LÍNGUA PORTUGUESA (BANCA FGV)</strong></p><p><strong>Interpretação, Conectores e Gramática Aplicada</strong></p><p><strong>Da leitura literal à reescrita sem perda de sentido</strong></p><div class=\"mapa-grid\"><div><p><strong>CONCEITO-CHAVE</strong></p><p>A prova da FGV prioriza <strong>semântica, lógica textual e reescrita</strong>. Mais do que decorar nomes técnicos, identifique a <strong>intenção do autor</strong>, o <strong>efeito de sentido </strong>de cada conector e o respeito à <strong>norma culta</strong>.</p></div><div><p><strong>IDEIA CENTRAL</strong></p><p><strong>Não confie no \"achismo\". </strong>Se a alternativa exagerar ou acrescentar ideia sem pista no texto (extrapolação), está errada. Na gramática, sempre teste a <strong>troca de termos</strong> preservando sentido e correção.</p></div></div><div class=\"mapa-grid\"><div><p><strong>CONECTORES CAMPEÕES</strong></p><p><strong>Oposição: </strong>mas, porém, contudo, todavia, entretanto.<br><strong>Concessão: </strong>embora, ainda que, mesmo que, conquanto, posto que.<br><strong>Causa: </strong>já que, visto que, uma vez que, porque.<br><strong>Conclusão: </strong>portanto, logo, por conseguinte.</p></div><div><p><strong>CRASE E CONCORDÂNCIA</strong></p><p><strong>Haver (existir) </strong>e <strong>Fazer (tempo)</strong>:<br>sempre no singular.<br><strong>VTD + SE: </strong>verbo no plural (\"Analisam-se dados\").<br><strong>Crase proibida: </strong>antes de verbo (\"a partir\"), palavra masculina (\"a pé\"), pronome indefinido e \"a\" singular + plural.</p></div><div><p><strong>TIPOLOGIA E REESCRITA</strong></p><p><strong>Narrativo: </strong>sequência de ações no passado.<br><strong>Descritivo: </strong>retrato, adjetivos, estado.<br><strong>Dissertativo-arg.: </strong>defende tese.<br><strong>Injuntivo: </strong>instrução ou ordem.<br><strong>Reescrita: </strong>trocar oração por substantivo mantém o sentido se preservar a ideia central.</p></div></div><p><strong>COMPREENSÃO = NO TEXTO | INTERPRETAÇÃO = CONCLUI DO TEXTO | OPOSIÇÃO ≠ CONCESSÃO</strong></p><div class=\"mapa-grid\"><div><p><strong>EXEMPLO</strong></p><p>\"Embora o sistema estivesse lento, os analistas concluíram a análise.\" Trocar <strong>embora </strong>por <strong>mas </strong>exige ajustar a estrutura: \"O sistema estava lento, <strong>mas </strong>concluíram a análise.\"</p></div><div><p><strong>CUIDADO COM A PEGADINHA</strong></p><p>\"Houveram erros na declaração.\" <strong>Errado: </strong>haver (existir) é impessoal (<strong>Houve </strong>erros).<br>\"O prazo vence à partir de amanhã.\" <strong>Errado: </strong>sem crase antes de verbo (<strong>a partir</strong>).</p></div><div><p><strong>NA PRÁTICA (FGV)</strong></p><p>Atenção aos <strong>parônimos</strong>:<br>• <strong>Retificar </strong>= corrigir.<br>• <strong>Ratificar </strong>= confirmar.<br>• <strong>Discriminar </strong>= separar.<br>• <strong>Descriminar </strong>= inocentar.</p></div></div><div class=\"mapa-grid\"><div><p><strong>PASSO MENTAL</strong></p><p><strong>1. </strong>A questão pede o que está <strong>escrito </strong>ou o que se <strong>deduz</strong>? <strong>2. </strong>Qual é o <strong>valor semântico </strong>do conector no contexto? <strong>3. </strong>Há <strong>extrapolação</strong>, <strong>contradição </strong>ou <strong>redução</strong>? <strong>4. </strong>Na reescrita, sentido e correção se mantiveram? <strong>5. </strong>Teste a crase trocando o feminino por masculino (ao).</p></div><div><p><strong>LEMBRETE RÁPIDO</strong></p><p><strong>ANÁFORA: </strong>retoma o que já foi dito (isso).<br><strong>CATÁFORA: </strong>anuncia o que virá (isto).<br><strong>DENOTAÇÃO: </strong>sentido literal (dicionário).<br><strong>CONOTAÇÃO: </strong>sentido figurado.<br><strong>VTD + SE: </strong>sujeito plural, verbo plural.<br><strong>VTI + SE: </strong>sempre 3ª pessoa do singular.<br><strong>VÍRGULA: </strong>nunca entre sujeito e verbo.</p></div></div><p><strong>PARA FIXAR: </strong>☐ Diferenciar compreensão de inferência ☐ Conjunções adversativas x concessivas ☐ Crase proibida e concordância do haver</p>"
  },
  {
   "id": "pdf-en-0",
   "heading": "Inglês • Introdução",
   "body": "<ul><li><strong>APOSTILA 02 • CONHECIMENTOS BÁSICOS (8 QUESTÕES)</strong></li></ul><p><strong>Língua Inglesa — FGV</strong></p><p><strong>Cargo: </strong>Analista-Tributário da Receita Federal do Brasil | <strong>Banca: </strong>Fundação Getulio Vargas (FGV)</p><ul><li><strong>Como a FGV cobra Inglês: </strong>A prova é focada em <strong>compreensão e interpretação de textos autênticos</strong> (artigos econômicos, comércio exterior, tecnologia, fiscalização e notícias internacionais). Não é necessário traduzir cada palavra: o segredo está em dominar <strong>estratégias de leitura</strong>, <strong>conectores (linking words)</strong>, <strong>falsos cognatos </strong>e <strong>referentes pronominais</strong>.</li></ul>"
  },
  {
   "id": "pdf-en-1",
   "heading": "Inglês • 1. Estratégias de Leitura e Vocabulário",
   "body": "<p>Em provas extensas como a da Receita Federal, ler todo o texto em inglês palavra por palavra consome tempo precioso. As técnicas de leitura instrumental permitem extrair a ideia central e localizar dados específicos com rapidez.</p><div class=\"tabela\"><table><tr><td><strong>Técnica</strong></td><td><strong>Como Aplicar</strong></td><td><strong>Quando Usar na Prova</strong></td></tr><tr><td><strong>Skimming</strong></td><td>Leitura rápida do título, subtítulos, primeiro e último parágrafo e primeiras frases de cada parágrafo.</td><td>Questões sobre o tema principal (main idea) ou propósito do autor.</td></tr><tr><td><strong>Scanning</strong></td><td>Varredura visual à procura de palavras-chave, nomes próprios, siglas, datas ou valores numéricos.</td><td>Questões de informação específica e literal no texto.</td></tr><tr><td><strong>Context Clues</strong></td><td>Deduzir o sentido de uma palavra desconhecida observando o que vem antes e depois na frase.</td><td>Questões de sinônimos ou substituição lexical.</td></tr></table></div><p><strong>Falsos Cognatos (False Friends) Frequentes</strong></p><p>Cognatos são palavras parecidas com o português e com o mesmo sentido (economy, tax, customs). Já os <strong>falsos cognatos </strong>têm aparência semelhante, mas significado diferente — e são pegadinhas clássicas da FGV.</p><div class=\"tabela\"><table><tr><td><strong>Palavra</strong></td><td><strong>Significado Real</strong></td><td><strong>Palavra</strong></td><td><strong>Significado Real</strong></td></tr><tr><td><strong>Actually</strong></td><td>Na verdade, de fato (e não atualmente).</td><td><strong>Pretend</strong></td><td>Fingir (e não pretender).</td></tr><tr><td><strong>Currently</strong></td><td>Atualmente, no momento.</td><td><strong>Intend</strong></td><td>Pretender, ter a intenção.</td></tr><tr><td><strong>Eventually</strong></td><td>Por fim, finalmente (e não eventualmente).</td><td><strong>Policy</strong></td><td>Política/diretriz (e não polícia).</td></tr></table></div><div class=\"tabela\"><table><tr><td><strong>Palavra</strong></td><td><strong>Significado Real</strong></td><td><strong>Palavra</strong></td><td><strong>Significado Real</strong></td></tr><tr><td><strong>Comprehensive</strong></td><td>Abrangente, completo (e não compreensivo).</td><td><strong>Realize</strong></td><td>Perceber, dar-se conta (e não realizar).</td></tr><tr><td><strong>Push / Pull</strong></td><td>Empurrar / Puxar.</td><td><strong>Support</strong></td><td>Apoiar, sustentar (e não suportar).</td></tr></table></div><div class=\"nota\"><b>➕ Complemento (não está no PDF):</b> <i>Tax</i> é tributo (taxa costuma ser <i>fee</i>); <i>customs</i> é alfândega.</div>"
  },
  {
   "id": "pdf-en-2",
   "heading": "Inglês • 2. Conectores (Linking Words)",
   "body": "<p>Assim como em Língua Portuguesa, a FGV cobra com muita frequência a relação lógica estabelecida pelos conectores e a possibilidade de substituição de um conector por outro sem alteração de sentido.</p><div class=\"tabela\"><table><tr><td><strong>Relação Lógica</strong></td><td><strong>Principais Conectores em Inglês</strong></td><td><strong>Equivalente em Português</strong></td></tr><tr><td><strong>Contraste / Oposição</strong></td><td>but, however, nevertheless, nonetheless, yet, whereas, while</td><td>mas, porém, contudo, entretanto, ao passo que</td></tr><tr><td><strong>Concessão</strong></td><td>although, though, even though, despite (+ subst./-ing), in spite of</td><td>embora, ainda que, apesar de</td></tr><tr><td><strong>Causa / Motivo</strong></td><td>because, since, as, due to (+ subst.), owing to, because of</td><td>porque, já que, visto que, devido a</td></tr><tr><td><strong>Consequência / Conclusão</strong></td><td>therefore, thus, hence, consequently, as a result, so</td><td>portanto, logo, assim, consequentemente</td></tr><tr><td><strong>Adição</strong></td><td>and, also, moreover, furthermore, besides, in addition</td><td>e, também, além disso, ademais</td></tr><tr><td><strong>Condição</strong></td><td>if, unless (a menos que), provided that, as long as</td><td>se, a menos que, desde que, contanto que</td></tr></table></div>"
  },
  {
   "id": "pdf-en-3",
   "heading": "Inglês • 3. Coesão Referencial (Pronomes)",
   "body": "<p>Questões do tipo \"The word 'it' / 'their' / 'which' in paragraph 2 refers to...\" aparecem quase sempre nas provas da FGV. Para acertar, leia sempre a frase anterior ao pronome e verifique a concordância de <strong>número </strong>(singular/plural) e <strong>natureza </strong>(pessoa/coisa).</p><ul><li><strong>It / Its: </strong>retomam um substantivo singular que não é pessoa (objeto, ideia, órgão, empresa) ou uma oração inteira.</li><li><strong>They / Them / Their: </strong>retomam substantivos no plural (tanto pessoas quanto coisas).</li><li><strong>Who / Whom: </strong>pronomes relativos usados exclusivamente para pessoas.</li><li><strong>Which: </strong>pronome relativo usado para coisas, conceitos ou ideias.</li><li><strong>That: </strong>pode retomar tanto pessoas quanto coisas em orações restritivas.</li><li><strong>Whose: </strong>indica posse (cujo, cuja, cujos, cujas).</li></ul>"
  },
  {
   "id": "pdf-en-4",
   "heading": "Inglês • 4. Verbos Modais (Modal Verbs)",
   "body": "<p>Os verbos modais alteram o sentido do verbo principal, indicando obrigação, proibição, conselho, possibilidade ou capacidade. Na prova, eles costumam ser cobrados em questões de paráfrase.</p><div class=\"tabela\"><table><tr><td><strong>Modal Verb</strong></td><td><strong>Valor Semântico Principal</strong></td><td><strong>Exemplo de Aplicação</strong></td></tr><tr><td><strong>Can / Could</strong></td><td>Capacidade, permissão, possibilidade.</td><td>Customs officers <strong>can </strong>inspect goods.</td></tr><tr><td><strong>May / Might</strong></td><td>Possibilidade (might = mais remota) ou permissão formal.</td><td>The new rule <strong>might </strong>reduce fraud.</td></tr><tr><td><strong>Must / Have to</strong></td><td>Obrigação, dever ou forte dedução lógica.</td><td>Taxpayers <strong>must </strong>file returns on time.</td></tr><tr><td><strong>Must not (Mustn't)</strong></td><td><strong>Proibição </strong>(não pode, é vedado).</td><td>Importers <strong>mustn't </strong>omit values.</td></tr><tr><td><strong>Should / Ought to</strong></td><td>Conselho, recomendação, sugestão.</td><td>The agency <strong>should </strong>update the system.</td></tr></table></div>"
  },
  {
   "id": "pdf-en-5",
   "heading": "Inglês • 5. Voz Passiva e Tempos Verbais Essenciais",
   "body": "<p>Em textos técnicos e jornalísticos da Receita Federal, a <strong>voz passiva </strong>é muito comum para destacar a ação e não quem a praticou. Sua estrutura básica é <strong>verbo TO BE + particípio passado </strong>(ex.: \"Taxes are collected\" = os impostos são arrecadados; \"The policy was approved\" = a política foi aprovada).</p><ul><li><strong>Present Simple: </strong>fatos gerais, rotinas, leis e verdades permanentes (ex.: \"Brazil exports commodities\").</li><li><strong>Past Simple: </strong>ação concluída em tempo definido no passado (ex.: \"The treaty started in 2020\").</li><li><strong>Present Perfect (have/has + particípio): </strong>ação que começou no passado e continua no presente, ou que ocorreu em tempo indefinido com reflexo agora (ex.: \"Trade has grown significantly\" = o comércio tem crescido).</li><li><strong>If-Clauses (Condicionais): </strong>Type 1 (real/provável: If + present, will + verb); Type 2 (hipotético: If + past, would + verb); Type 3 (passado irreal: If + had + V3, would have + V3).</li></ul>"
  },
  {
   "id": "pdf-en-6",
   "heading": "Inglês • Mapa da Aprovação",
   "body": "<p><strong>MAPA DA APROVAÇÃO • RECEITA FEDERAL (ANALISTA-TRIBUTÁRIO)</strong></p><p><strong>MAPA 02 • LÍNGUA INGLESA (BANCA FGV — 8 QUESTÕES)</strong></p><p><strong>Leitura Instrumental, Conectores e Referência</strong></p><p><strong>Do skimming à interpretação precisa sem traduzir tudo</strong></p><div class=\"mapa-grid\"><div><p><strong>CONCEITO-CHAVE</strong></p><p>A prova da FGV avalia <strong>compreensão de leitura </strong>em textos atuais (economia, comércio, tributos e tecnologia).<br>O foco recai em <strong>ideia principal</strong>, <strong>inferência</strong>, <strong>conectores</strong> e <strong>referentes</strong>.</p></div><div><p><strong>IDEIA CENTRAL</strong></p><p><strong>Não trave em palavras desconhecidas. </strong>Use o contexto (context clues), reconheça cognatos verdadeiros e fique atento aos <strong>falsos cognatos </strong>que mudam o sentido da alternativa.</p></div></div><div class=\"mapa-grid\"><div><p><strong>LINKING WORDS</strong></p><p><strong>Contraste: </strong>however, nevertheless, whereas, yet.<br><strong>Concessão: </strong>although, even though, despite (+ subst./-ing).<br><strong>Causa: </strong>because, since, as, due to.<br><strong>Conclusão: </strong>therefore, thus, hence.</p></div><div><p><strong>FALSOS COGNATOS</strong></p><p><strong>Actually: </strong>na verdade.<br><strong>Eventually: </strong>por fim, finalmente.<br><strong>Comprehensive: </strong>abrangente.<br><strong>Pretend: </strong>fingir.<br><strong>Realize: </strong>perceber.<br><strong>Policy: </strong>política / diretriz.<br><strong>Support: </strong>apoiar / sustentar.</p></div><div><p><strong>MODAIS E REFERÊNCIA</strong></p><p><strong>Must: </strong>obrigação / dedução.<br><strong>Mustn't: </strong>proibição.<br><strong>Should: </strong>conselho / recomendação.<br><strong>May / Might: </strong>possibilidade.<br><strong>It / Its: </strong>singular (coisa/ideia).<br><strong>Who: </strong>pessoa. <strong>Which: </strong>coisa.<br><strong>Whose: </strong>posse (cujo).</p></div></div><p><strong>SKIMMING = IDEIA GERAL | SCANNING = DADO ESPECÍFICO | ALTHOUGH + ORAÇÃO ≠ DESPITE + SUBSTANTIVO</strong></p><div class=\"mapa-grid\"><div><p><strong>EXEMPLO</strong></p><p>\"<strong>Although </strong>tariffs rose, imports increased.\" Equivale a: \"<strong>Despite </strong>the rise in tariffs, imports increased.\"</p></div><div><p><strong>CUIDADO COM A PEGADINHA</strong></p><p>\"Actually, customs control is strict.\" <strong>Errado </strong>traduzir como atualmente. O sentido real é <strong>na verdade / de fato</strong>.<br><strong>Unless </strong>= a menos que (= if not), sempre com valor condicional negativo.</p></div><div><p><strong>NA PRÁTICA (FGV)</strong></p><p>Na <strong>voz passiva </strong>(be + V3), o foco está no objeto da ação: \"Data <strong>was analyzed</strong>\" = os dados foram analisados.<br>Verifique sempre se a alternativa mantém o <strong>tempo verbal</strong>.</p></div></div><div class=\"mapa-grid\"><div><p><strong>PASSO MENTAL</strong></p><p><strong>1. </strong>Leia primeiro o <strong>enunciado </strong>da questão.<br><strong>2. </strong>Use skimming (tema) ou scanning (dado).<br><strong>3. </strong>Circule os <strong>linking words </strong>(eles mostram a lógica).<br><strong>4. </strong>Em pronomes, confira <strong>número </strong>e <strong>frase anterior</strong>.<br><strong>5. </strong>Desconfie de palavras extremas (only, never, always).</p></div><div><p><strong>LEMBRETE RÁPIDO</strong></p><p><strong>PRESENT PERFECT: </strong>have/has + V3 (passado ligado ao agora).<br><strong>UNLESS: </strong>a menos que (condição negativa).<br><strong>WHEREAS / WHILE: </strong>ao passo que (contraste).<br><strong>DUE TO: </strong>devido a (+ substantivo).<br><strong>MOREOVER / FURTHERMORE: </strong>além disso.<br><strong>THEREFORE / THUS: </strong>portanto.</p></div></div><p><strong>PARA FIXAR: </strong>☐ Skimming x Scanning ☐ Linking words e falsos cognatos ☐ Modais, voz passiva e referentes</p>"
  }
 ],
 "bas2-rlm-estatistica": [
  {
   "id": "pdf-rlm-0",
   "heading": "RLM • Introdução",
   "body": "<ul><li><strong>APOSTILA 03 • CONHECIMENTOS BÁSICOS (8 QUESTÕES)</strong></li></ul><p><strong>Raciocínio Lógico-Matemático e Estatística</strong></p><p><strong>Cargo: </strong>Analista-Tributário da Receita Federal do Brasil | <strong>Banca: </strong>Fundação Getulio Vargas (FGV)</p><ul><li><strong>Como a FGV cobra esta disciplina: </strong>A banca valoriza a <strong>interpretação lógica de problemas práticos</strong>, evitando contas excessivamente longas. Os pontos com maior incidência são <strong>negações e equivalências lógicas</strong>, <strong>porcentagem e regra de três</strong>, <strong>análise combinatória e probabilidade </strong>e <strong>estatística descritiva</strong> (média, mediana, moda e desvio padrão).</li></ul>"
  },
  {
   "id": "pdf-rlm-1",
   "heading": "RLM • 1. Lógica Proposicional: Conectivos, Negação e Equivalência",
   "body": "<p>Uma <strong>proposição </strong>é uma frase declarativa que pode ser julgada como verdadeira (V) ou falsa (F). Frases interrogativas, exclamativas e imperativas não são proposições.</p><div class=\"tabela\"><table><tr><td><strong>Conectivo</strong></td><td><strong>Símbolo</strong></td><td><strong>Quando é Verdadeiro (V)</strong></td><td><strong>Quando é Falso (F)</strong></td></tr><tr><td><strong>Conjunção (E)</strong></td><td>p ∧ q</td><td>Apenas quando ambas forem V.</td><td>Se pelo menos uma for F.</td></tr><tr><td><strong>Disjunção (OU)</strong></td><td>p ∨ q</td><td>Se pelo menos uma for V.</td><td>Apenas quando ambas forem F.</td></tr><tr><td><strong>Disj. Exclusiva (OU... OU)</strong></td><td>p ⊻ q</td><td>Quando os valores forem diferentes.</td><td>Quando ambas forem V ou ambas F.</td></tr><tr><td><strong>Condicional (SE... ENTÃO)</strong></td><td>p → q</td><td>Em todos os casos, exceto V → F.</td><td>Apenas na combinação <strong>V → F</strong>.</td></tr><tr><td><strong>Bicondicional (SE E SOMENTE SE)</strong></td><td>p ↔ q</td><td>Quando ambas tiverem mesmo valor.</td><td>Quando tiverem valores diferentes.</td></tr></table></div><p><strong>Negações e Equivalências Mais Cobradas</strong></p><ul><li><strong>Negação do E (Lei de De Morgan): </strong>¬(p ∧ q) ≡ ¬p ∨ ¬q (nega as duas e troca E por OU).</li><li><strong>Negação do OU (Lei de De Morgan): </strong>¬(p ∨ q) ≡ ¬p ∧ ¬q (nega as duas e troca OU por E).</li><li><strong>Negação do SE... ENTÃO (Regra do MANÉ): </strong>¬(p → q) ≡ p ∧ ¬q (<strong>Ma</strong>ntém a primeira, troca por E e <strong>Ne</strong>ga a segunda).</li><li><strong>Equivalência do SE... ENTÃO (Contrapositiva): </strong>p → q ≡ ¬q → ¬p (inverte as duas e nega as duas).</li><li><strong>Equivalência do SE... ENTÃO (Regra do NEYMAR): </strong>p → q ≡ ¬p ∨ q (<strong>Ne</strong>ga a primeira, troca por OU e <strong>Ma</strong>ntém a segunda).</li><li><strong>Negação dos Quantificadores: </strong>nega-se Todo com Algum... não (ou Pelo menos um... não); nega-se Nenhum com Algum.</li></ul><div class=\"nota\"><b>➕ Complemento (não está no PDF):</b> A negação de “Algum A é B” é “Nenhum A é B”.</div>"
  },
  {
   "id": "pdf-rlm-2",
   "heading": "RLM • 2. Matemática Básica, Proporção e Porcentagem",
   "body": "<p>Questões contextualizadas de arrecadação, tributos e metas costumam exigir agilidade em razões, proporções e variações percentuais sucessivas.</p><ul><li><strong>Fator de Multiplicação: </strong>para um aumento de i%, multiplique por (1 + i/100). Para um desconto de i%, multiplique por (1 − i/100).</li><li><strong>Aumentos e Descontos Sucessivos: </strong>não se somam diretamente. Ex.: um aumento de 10% seguido de desconto de 10% gera 1,10 × 0,90 = 0,99, ou seja, uma queda real de 1%.</li><li><strong>Regra de Três: </strong>verifique se as grandezas são diretamente proporcionais (aumenta uma, aumenta a outra) ou inversamente proporcionais (aumenta uma, diminui a outra).</li><li><strong>Conjuntos (Diagrama de Venn): </strong>n(A ∪ B) = n(A) + n(B) − n(A ∩ B). Sempre comece preenchendo pela interseção central.</li></ul>"
  },
  {
   "id": "pdf-rlm-3",
   "heading": "RLM • 3. Análise Combinatória e Probabilidade",
   "body": "<p>O segredo da combinatória na FGV é saber diferenciar se a <strong>ordem dos elementos importa </strong>ou não.</p><div class=\"tabela\"><table><tr><td><strong>Técnica</strong></td><td><strong>A Ordem Importa?</strong></td><td><strong>Fórmula / Aplicação</strong></td></tr><tr><td><strong>Princípio Multiplicativo</strong></td><td>Depende do caso</td><td>Multiplica-se o número de possibilidades de cada etapa independente.</td></tr><tr><td><strong>Permutação Simples</strong></td><td>Sim (usa todos)</td><td>P<sub>n</sub> = n! (ex.: anagramas de palavras sem letras repetidas).</td></tr><tr><td><strong>Arranjo Simples</strong></td><td><strong>Sim</strong></td><td>A<sub>n,p</sub> = n! / (n − p)! (ex.: cargos distintos, senhas, pódios).</td></tr><tr><td><strong>Combinação Simples</strong></td><td><strong>Não</strong></td><td>C<sub>n,p</sub> = n! / [p! (n − p)!] (ex.: equipes, comissões, grupos).</td></tr></table></div><p><strong>Probabilidade: </strong>P(A) = (nº de casos favoráveis) / (nº de casos possíveis), sempre entre 0 e 1 (0% a 100%). Na probabilidade complementar, P(não A) = 1 − P(A). Em eventos independentes, a probabilidade de ambos ocorrerem é P(A ∩ B) = P(A) × P(B).</p><div class=\"nota\"><b>➕ Complemento (não está no PDF):</b> União: P(A∪B) = P(A) + P(B) − P(A∩B). Condicional: P(A|B) = P(A∩B) / P(B). Permutação com repetição: n! / (a! b! ...).</div>"
  },
  {
   "id": "pdf-rlm-4",
   "heading": "RLM • 4. Estatística Descritiva: Tendência Central e Dispersão",
   "body": "<p>A estatística aplicada analisa conjuntos de dados (como valores de declarações ou tempos de atendimento) por meio de medidas que resumem o centro e a variabilidade da amostra.</p><div class=\"tabela\"><table><tr><td><strong>Medida</strong></td><td><strong>Definição e Cálculo</strong></td><td><strong>Dica de Prova (FGV)</strong></td></tr><tr><td><strong>Média Aritmética</strong></td><td>Soma de todos os valores dividida pela quantidade de elementos (x̄ = ∑ x<sub>i</sub> / n).</td><td>É fortemente afetada por valores extremos (outliers).</td></tr><tr><td><strong>Mediana</strong></td><td>Valor central após ordenar os dados em rol (crescente ou decrescente).</td><td>Com n par, é a média dos dois termos centrais. Resiste a extremos.</td></tr><tr><td><strong>Moda</strong></td><td>Valor que aparece com maior frequência no conjunto de dados.</td><td>Pode ser amodal, unimodal ou multimodal.</td></tr><tr><td><strong>Variância (s²) e Desvio Padrão (s)</strong></td><td>Medem o grau de afastamento dos dados em relação à média. O desvio padrão é a raiz quadrada da variância: s = √(s²).</td><td>Quanto menor o desvio padrão, mais homogêneo é o conjunto de dados.</td></tr></table></div><p><strong>Coeficiente de Variação (CV): </strong>expressa a dispersão em termos relativos, permitindo comparar conjuntos com unidades ou médias diferentes. Fórmula: <strong>CV = (s / x̄) × 100%</strong>. Além disso, lembre-se das propriedades lineares: somar uma constante k a todos os dados soma k na média e na mediana, mas <strong>não altera </strong>a variância nem o desvio padrão; multiplicar todos os dados por k multiplica a média e o desvio padrão por |k|, e a variância por k².</p><div class=\"nota\"><b>⚠️ Correção:</b> Ao multiplicar os dados por k, a <b>média</b> é multiplicada por <b>k</b>; o |k| vale para o desvio padrão.</div><div class=\"nota\"><b>➕ Complemento (não está no PDF):</b> Variância populacional: σ² = ∑(x<sub>i</sub> − média)² / n; amostral: divide por n − 1.</div>"
  },
  {
   "id": "pdf-rlm-5",
   "heading": "RLM • Mapa da Aprovação",
   "body": "<p><strong>MAPA DA APROVAÇÃO • RECEITA FEDERAL (ANALISTA-TRIBUTÁRIO)</strong></p><p><strong>MAPA 03 • RLM E ESTATÍSTICA (BANCA FGV — 8 QUESTÕES)</strong></p><p><strong>Lógica, Combinatória e Estatística Descritiva</strong></p><p><strong>Fórmulas essenciais e atalhos para resolver sem perder tempo</strong></p><div class=\"mapa-grid\"><div><p><strong>CONCEITO-CHAVE</strong></p><p>A FGV cobra <strong>raciocínio direto</strong>: negar proposições compostas, montar equivalências do condicional, calcular probabilidades simples e interpretar <strong>média, mediana e dispersão</strong>.</p></div><div><p><strong>IDEIA CENTRAL</strong></p><p><strong>Antes de calcular, identifique o modelo. </strong>Na combinatória, pergunte se a ordem importa. Na estatística, lembre que a mediana exige ordenar os dados (rol) primeiro.</p></div></div><div class=\"mapa-grid\"><div><p><strong>LÓGICA PROPOSICIONAL</strong></p><p><strong>Negar p </strong>∧ <strong>q: </strong>¬p ∨ ¬q <strong>Negar p </strong>∨ <strong>q: </strong>¬p ∧ ¬q <strong>Negar p → q (MANÉ): </strong>p ∧ ¬q <strong>Equiv. p → q: </strong>¬q → ¬p ou ¬p ∨ q <strong>Negar TODO: </strong>Algum... não <strong>Negar NENHUM: </strong>Algum</p></div><div><p><strong>COMBINATÓRIA E PROB.</strong></p><p><strong>Ordem importa: </strong>Arranjo.<br><strong>Ordem NÃO importa: </strong>Combinação.<br><strong>Permutação: </strong>P = n! n <strong>Probabilidade: </strong>favoráveis / possíveis.<br><strong>Complementar: </strong>P(¬A) = 1 − P(A).</p></div><div><p><strong>ESTATÍSTICA DESCRITIVA</strong></p><p><strong>Média: </strong>∑ x / n (sensível a i extremos).<br><strong>Mediana: </strong>termo central do rol.<br><strong>Moda: </strong>valor mais frequente.<br><strong>Desvio Padrão: </strong>s = √(variância).<br><strong>CV: </strong>(s / média) × 100%.</p></div></div><p><strong>NEGAÇÃO DE (p → q) = p </strong>∧ <strong>¬q (MANÉ) | ORDEM IMPORTA = ARRANJO | NÃO IMPORTA = COMBINAÇÃO</strong></p><div class=\"mapa-grid\"><div><p><strong>EXEMPLO</strong></p><p>\"Se o auditor fiscalizar, há autuação.\" Negação: \"O auditor fiscalizou <strong>E não</strong> houve autuação.\"</p></div><div><p><strong>CUIDADO COM A PEGADINHA</strong></p><p>Aumento de 20% seguido de desconto de 20% <strong>não </strong>volta ao zero! 1,20 × 0,80 = 0,96 → <strong>queda real de 4%</strong>.</p></div><div><p><strong>NA PRÁTICA (FGV)</strong></p><p>Somar uma constante k a todos os valores da amostra <strong>não muda </strong>a variância nem o desvio padrão.<br>Multiplicar por k multiplica o desvio padrão por |k|.</p></div></div><div class=\"mapa-grid\"><div><p><strong>PASSO MENTAL</strong></p><p><strong>1. </strong>Em lógica, traduza a frase para símbolos (p, q, →, ∧, ∨).<br><strong>2. </strong>Em conjuntos, preencha sempre pela <strong>interseção</strong>.<br><strong>3. </strong>Em combinatória, teste se trocar a ordem gera caso novo.<br><strong>4. </strong>Na mediana, coloque os números em <strong>ordem crescente</strong>.<br><strong>5. </strong>Em porcentagem, use fatores multiplicativos (1,10; 0,90).</p></div><div><p><strong>LEMBRETE RÁPIDO</strong></p><p><strong>V → F: </strong>único caso em que o condicional é FALSO.<br><strong>UNIÃO DE CONJUNTOS: </strong>n(A) + n(B) − n(A ∩ B).<br><strong>PELO MENOS UM: </strong>calcule 1 − P(nenhum).<br><strong>ROL PAR: </strong>mediana = média dos 2 centrais.<br><strong>MENOR CV: </strong>conjunto mais homogêneo.</p></div></div><p><strong>PARA FIXAR: </strong>☐ Negações e equivalências do SE...ENTÃO ☐ Arranjo x Combinação ☐ Média, mediana, desvio padrão e CV</p>"
  }
 ],
 "bas3-const-adm": [
  {
   "id": "pdf-con-0",
   "heading": "Constitucional • Introdução",
   "body": "<ul><li><strong>APOSTILA 04 • CONHECIMENTOS BÁSICOS</strong></li></ul><p><strong>Direito Constitucional — FGV</strong></p><p><strong>Cargo: </strong>Analista-Tributário da Receita Federal do Brasil | <strong>Banca: </strong>Fundação Getulio Vargas (FGV)</p><ul><li><strong>Como a FGV cobra Direito Constitucional: </strong>A banca exige a aplicação prática do texto constitucional (CF/88) por meio de <strong>casos hipotéticos </strong>envolvendo agentes públicos, direitos fundamentais, repartição de competências e limites do poder estatal. O domínio da <strong>literalidade dos artigos </strong>somado à <strong>jurisprudência pacificada do STF </strong>garante a maior parte dos pontos.</li></ul>"
  },
  {
   "id": "pdf-con-1",
   "heading": "Constitucional • 1. Princípios Fundamentais e Direitos Individuais (Arts. 1º a 5º)",
   "body": "<p>O Título I da Constituição estabelece a base do Estado Democrático de Direito brasileiro. Os candidatos devem memorizar com precisão a diferença entre <strong>fundamentos </strong>(art. 1º), <strong>objetivos fundamentais </strong>(art. 3º) e <strong>princípios nas relações internacionais </strong>(art. 4º).</p><ul><li><strong>Fundamentos da República (SO-CI-DI-VA-PLU — Art. 1º): </strong>Soberania, Cidadania, Dignidade da pessoa humana, Valores sociais do trabalho e da livre iniciativa, e Pluralismo político.</li><li><strong>Objetivos Fundamentais (CON-GA-ER-PRO — Art. 3º, verbos no infinitivo): </strong>Construir uma sociedade livre, justa e solidária; Garantir o desenvolvimento nacional; Erradicar a pobreza e a marginalização e reduzir as desigualdades sociais e regionais; Promover o bem de todos, sem preconceitos.</li><li><strong>Direitos e Garantias Fundamentais (Art. 5º): </strong>não são absolutos (podem ser relativizados diante de outros direitos constitucionais), possuem aplicação imediata (art. 5º, § 1º) e abrangem brasileiros e estrangeiros residentes no país (e, segundo o STF, também estrangeiros em trânsito).</li></ul><p><strong>Remédios Constitucionais Essenciais</strong></p><div class=\"tabela\"><table><tr><td><strong>Remédio</strong></td><td><strong>Finalidade / Direito Protegido</strong></td><td><strong>Requisito / Custo</strong></td></tr><tr><td><strong>Habeas Corpus (HC)</strong></td><td>Protege a liberdade de locomoção contra ilegalidade ou abuso de poder.</td><td>Gratuito; não exige advogado.</td></tr><tr><td><strong>Habeas Data (HD)</strong></td><td>Assegura o conhecimento ou retificação de dados pessoais em bancos governamentais ou de caráter público.</td><td>Gratuito; exige recusa prévia da via administrativa.</td></tr><tr><td><strong>Mandado de Segurança</strong></td><td>Protege direito líquido e certo, não amparado por HC ou HD, com prova pré-constituída.</td><td>Prazo decadencial de 120 dias; exige advogado.</td></tr><tr><td><strong>Mandado de Injunção</strong></td><td>Supre a falta de norma regulamentadora que inviabilize o exercício de direitos constitucionais.</td><td>Exige advogado; tutela omissão legislativa.</td></tr></table></div><div class=\"tabela\"><table><tr><td><strong>Remédio</strong></td><td><strong>Finalidade / Direito Protegido</strong></td><td><strong>Requisito / Custo</strong></td></tr><tr><td><strong>Ação Popular</strong></td><td>Anula ato lesivo ao patrimônio público, moralidade administrativa, meio ambiente ou patrimônio histórico.</td><td>Apenas <strong>cidadão </strong>(título de eleitor); isenta de custas salvo má-fé.</td></tr></table></div>"
  },
  {
   "id": "pdf-con-2",
   "heading": "Constitucional • 2. Nacionalidade e Direitos Políticos (Arts. 12 a 16)",
   "body": "<p>A diferença entre <strong>brasileiros natos e naturalizados </strong>é tema clássico da FGV, especialmente quanto aos cargos privativos de brasileiro nato (art. 12, § 3º):</p><ul><li><strong>Cargos privativos de nato (MP3.COM): M</strong>inistro do STF; <strong>P</strong>residente e Vice-Presidente da República; <strong>P</strong>residente da Câmara dos Deputados; <strong>P</strong>residente do Senado Federal; <strong>C</strong>arreira diplomática; <strong>O</strong>ficial das Forças Armadas; <strong>M</strong>inistro de Estado da Defesa.</li><li><strong>Perda e Suspensão de Direitos Políticos (Art. 15): </strong>é vedada a cassação de direitos políticos. A perda ou suspensão ocorre nos casos de cancelamento da naturalização por sentença transitada em julgado, incapacidade civil absoluta, condenação criminal transitada em julgado (enquanto durarem seus efeitos), recusa de cumprir obrigação a todos imposta e improbidade administrativa.</li></ul>"
  },
  {
   "id": "pdf-con-3",
   "heading": "Constitucional • 3. Organização do Estado e Competências (Arts. 18 a 36)",
   "body": "<p>A República Federativa do Brasil adota a <strong>forma federativa de Estado</strong>, formada pela união indissolúvel dos Estados, Municípios e do Distrito Federal, todos dotados de <strong>autonomia </strong>(auto-organização, autogoverno e autoadministração), mas apenas a República detém <strong>soberania</strong>.</p><ul><li><strong>Competência Privativa da União (Art. 22): </strong>pode ser delegada aos Estados e ao DF por meio de <strong>lei complementar </strong>para tratar de questões específicas (ex.: direito civil, penal, comercial, trabalho, trânsito e comércio exterior).</li><li><strong>Competência Concorrente (Art. 24 — União, Estados e DF): </strong>não inclui os Municípios. Cabe à União editar <strong>normas gerais </strong>e aos Estados/DF a competência suplementar. Ex.: direito tributário, financeiro, penitenciário, econômico e urbanístico.</li><li><strong>Intervenção Federal (Art. 34): </strong>medida excepcional que restringe temporariamente a autonomia do ente federado para manter a integridade nacional, garantir o livre exercício dos Poderes ou assegurar a observância dos princípios constitucionais sensíveis.</li></ul>"
  },
  {
   "id": "pdf-con-4",
   "heading": "Constitucional • 4. Administração Pública e Servidores (Arts. 37 a 41)",
   "body": "<p>O art. 37 estabelece os princípios expressos da Administração Pública (<strong>LIMPE</strong>): Legalidade, Impessoalidade, Moralidade, Publicidade e Eficiência.</p><ul><li><strong>Concurso Público e Acumulação de Cargos: </strong>a investidura depende de aprovação prévia em concurso (validade de até 2 anos, prorrogável uma vez por igual período). É vedada a acumulação remunerada, exceto, havendo compatibilidade de horários e respeito ao teto: dois cargos de professor; um de professor com outro técnico ou científico; dois cargos privativos de profissionais de saúde com profissões regulamentadas.</li><li><strong>Estabilidade (Art. 41): </strong>adquirida após <strong>3 anos </strong>de efetivo exercício para servidores nomeados em virtude de concurso público, condicionada à avaliação especial de desempenho. A perda do cargo estável ocorre por sentença judicial transitada em julgado, processo administrativo com ampla defesa ou avaliação periódica de desempenho.</li></ul><div class=\"nota\"><b>⚠️ Atualização:</b> Desde a <b>EC 138/2025</b>, é permitido acumular um cargo de professor com outro <b>de qualquer natureza</b> (não precisa ser técnico ou científico), respeitados o teto e a compatibilidade de horários.</div><div class=\"nota\"><b>➕ Complemento (não está no PDF):</b> O servidor estável também pode perder o cargo por excesso de despesa com pessoal (art. 169, § 4º).</div>"
  },
  {
   "id": "pdf-con-5",
   "heading": "Constitucional • 5. Poderes da União e Processo Legislativo (Arts. 44 a 135)",
   "body": "<p>Os Poderes Legislativo, Executivo e Judiciário são independentes e harmônicos entre si (art. 2º).</p><div class=\"tabela\"><table><tr><td><strong>Espécie Normativa</strong></td><td><strong>Quórum de Aprovação</strong></td><td><strong>Observação / Limite</strong></td></tr><tr><td><strong>Emenda Constitucional (EC)</strong></td><td>3/5 dos membros, em 2 turnos, em cada Casa.</td><td>Não pode abolir <strong>cláusulas pétreas</strong> (art. 60, § 4º).</td></tr><tr><td><strong>Lei Complementar (LC)</strong></td><td>Maioria absoluta dos membros.</td><td>Reservada às matérias expressas na CF/88.</td></tr><tr><td><strong>Lei Ordinária (LO)</strong></td><td>Maioria simples (presentes), presente a maioria absoluta.</td><td>Regra geral do processo legislativo.</td></tr><tr><td><strong>Medida Provisória (MP)</strong></td><td>Editada pelo Presidente; convertida pelo Congresso em 60 + 60 dias.</td><td>Vedada em direito penal, processual, eleitoral e matéria de LC.</td></tr></table></div><div class=\"nota\"><b>➕ Complemento (não está no PDF):</b> Medida provisória também é vedada, entre outros, em nacionalidade, cidadania, direitos políticos, partidos, processo civil, organização do Judiciário e do MP e, em regra, matéria orçamentária (art. 62, § 1º).</div>"
  },
  {
   "id": "pdf-con-6",
   "heading": "Constitucional • Mapa da Aprovação",
   "body": "<p><strong>MAPA DA APROVAÇÃO • RECEITA FEDERAL (ANALISTA-TRIBUTÁRIO)</strong></p><p><strong>MAPA 04 • DIREITO CONSTITUCIONAL (BANCA FGV)</strong></p><p><strong>Direitos Fundamentais, Estado e Administração</strong></p><p><strong>Os artigos e regras de ouro mais cobrados na CF/88</strong></p><div class=\"mapa-grid\"><div><p><strong>CONCEITO-CHAVE</strong></p><p>A FGV cobra a CF/88 em <strong>casos concretos</strong>: identifica se um direito foi violado, qual <strong>remédio constitucional </strong>cabe, de quem é a <strong>competência legislativa </strong>e quais as regras para <strong>servidores públicos</strong>.</p></div><div><p><strong>IDEIA CENTRAL</strong></p><p><strong>Atenção aos detalhes literais. </strong>Muitos erros vêm da troca entre maioria absoluta e relativa, fundamentos e objetivos, ou entre privativo de nato e naturalizado.</p></div></div><div class=\"mapa-grid\"><div><p><strong>ARTS. 1º A 5º E REMÉDIOS</strong></p><p><strong>SO-CI-DI-VA-PLU: </strong>Fundamentos (art.<br>1º).<br><strong>CON-GA-ER-PRO: </strong>Objetivos (art. 3º).<br><strong>HC: </strong>locomoção (gratuito).<br><strong>HD: </strong>dados pessoais (recusa prévia).<br><strong>MS: </strong>direito líquido e certo (120 dias).<br><strong>Ação Popular: </strong>apenas cidadão.</p></div><div><p><strong>COMPETÊNCIAS (ARTS. 22 E 24)</strong></p><p><strong>Privativa (art. 22): </strong>só União legisla; delegável a Estados/DF por <strong>lei complementar</strong>.<br><strong>Concorrente (art. 24): </strong>União (normas gerais), Estados e DF.<br><strong>Municípios NÃO entram! Federação: </strong>entes têm autonomia; República tem soberania.</p></div><div><p><strong>ADM. PÚBLICA E LEIS</strong></p><p><strong>LIMPE (art. 37): </strong>Legalidade, Impessoalidade, Moralidade, Publicidade, Eficiência.<br><strong>Estabilidade: </strong>3 anos de efetivo exercício.<br><strong>LC: </strong>maioria absoluta.<br><strong>EC: </strong>3/5 em 2 turnos nas duas Casas.<br><strong>MP: </strong>60 dias + 60 dias.</p></div></div><p><strong>SOBERANIA = REPÚBLICA | AUTONOMIA = ENTES FEDERADOS | ESTABILIDADE = 3 ANOS (AVALIAÇÃO ESPECIAL)</strong></p><div class=\"mapa-grid\"><div><p><strong>EXEMPLO</strong></p><p>Um servidor público quer acumular o cargo de Analista com um de <strong>professor</strong>.<br><strong>Pode? </strong>Sim, desde que haja <strong>compatibilidade de horários </strong>e respeito ao teto constitucional.</p></div><div><p><strong>CUIDADO COM A PEGADINHA</strong></p><p>\"O brasileiro naturalizado pode presidir a Câmara dos Deputados.\" <strong>Errado: </strong>cargo privativo de <strong>brasileiro nato </strong>(art. 12, § 3º — MP3.COM).<br>\"Cassação de direitos políticos por improbidade.\" <strong>Errado: </strong>é <strong>suspensão</strong>.</p></div><div><p><strong>NA PRÁTICA (FGV)</strong></p><p><strong>Cláusulas pétreas (art. 60, § 4º):</strong><br>• Forma federativa de Estado; • Voto direto, secreto, universal e periódico; • Separação dos Poderes; • Direitos e garantias individuais.</p></div></div><div class=\"mapa-grid\"><div><p><strong>PASSO MENTAL</strong></p><p><strong>1. </strong>No caso prático, identifique qual <strong>direito </strong>está em jogo.<br><strong>2. </strong>Em remédios: tem prova pré-constituída? → MS.<br><strong>3. </strong>Em competência: é tributário? → Concorrente (art. 24).<br><strong>4. </strong>Em cargos: é da linha sucessória? → Privativo de <strong>nato</strong>.<br><strong>5. </strong>Em processo legislativo: confira se exige <strong>LC </strong>ou <strong>LO</strong>.</p></div><div><p><strong>LEMBRETE RÁPIDO</strong></p><p><strong>MP3.COM: </strong>cargos privativos de brasileiro nato.<br><strong>CONCURSO: </strong>validade até 2 anos (+2 anos).<br><strong>ESTABILIDADE: </strong>3 anos (art. 41).<br><strong>VEDADA: </strong>cassação de direitos políticos.<br><strong>M.P. VEDADA: </strong>penal, processual, eleitoral, LC.<br><strong>AÇÃO POPULAR: </strong>isenta de custas (salvo má-fé).</p></div></div><p><strong>PARA FIXAR: </strong>☐ Fundamentos x Objetivos e Remédios ☐ Competências Privativa x Concorrente ☐ LIMPE, estabilidade e quóruns</p>"
  },
  {
   "id": "pdf-adm-0",
   "heading": "Administrativo • Introdução",
   "body": "<ul><li><strong>APOSTILA 05 • CONHECIMENTOS BÁSICOS (8 QUESTÕES)</strong></li></ul><p><strong>Direito Administrativo — FGV</strong></p><p><strong>Cargo: </strong>Analista-Tributário da Receita Federal do Brasil | <strong>Banca: </strong>Fundação Getulio Vargas (FGV)</p><ul><li><strong>Como a FGV cobra Direito Administrativo: </strong>A banca é famosa por criar <strong>situações hipotéticas</strong> envolvendo servidores, contratos, licitações (Lei nº 14.133/2021), improbidade (Lei nº 8.429/1992 reformada) e responsabilidade civil do Estado. Dominar os <strong>conceitos doutrinários </strong>e a <strong>letra atualizada das leis </strong>é decisivo para acertar as questões.</li></ul>"
  },
  {
   "id": "pdf-adm-1",
   "heading": "Administrativo • 1. Organização da Administração Pública",
   "body": "<p>A Administração Pública divide-se em <strong>Direta </strong>(órgãos sem personalidade jurídica própria, ligados à União, Estados, DF e Municípios — ex.: Receita Federal, órgão do Ministério da Fazenda) e <strong>Indireta</strong> (entidades com personalidade jurídica própria).</p><ul><li><strong>Desconcentração: </strong>distribuição interna de competências dentro da mesma pessoa jurídica, criando órgãos com relação de <strong>hierarquia e subordinação</strong>.</li><li><strong>Descentralização: </strong>transferência de competências para outra pessoa jurídica (por outorga legal à Adm. Indireta ou por delegação a particulares). Não há subordinação, apenas <strong>tutela (controle finalístico)</strong>.</li></ul><div class=\"tabela\"><table><tr><td><strong>Entidade (Indireta)</strong></td><td><strong>Personalidade</strong></td><td><strong>Forma de Criação</strong></td><td><strong>Regime / Finalidade</strong></td></tr><tr><td><strong>Autarquia</strong></td><td>Direito Público</td><td>Criada diretamente por lei.</td><td>Atividades típicas de Estado (ex.: INSS, BACEN).</td></tr><tr><td><strong>Fundação Pública</strong></td><td>Público ou Privado</td><td>Pública: lei; Privada: autorizada por lei.</td><td>Fins sociais, pesquisa, cultura (ex.: IBGE).</td></tr><tr><td><strong>Empresa Pública (EP)</strong></td><td>Direito Privado</td><td>Autorizada por lei + registro.</td><td>Capital 100% público; qualquer forma societária (ex.: Caixa).</td></tr><tr><td><strong>Sociedade de Economia Mista (SEM)</strong></td><td>Direito Privado</td><td>Autorizada por lei + registro.</td><td>Capital misto (maioria pública); sempre S.A. (ex.: BB, Petrobras).</td></tr></table></div>"
  },
  {
   "id": "pdf-adm-2",
   "heading": "Administrativo • 2. Atos Administrativos: Requisitos, Atributos e Extinção",
   "body": "<p>O ato administrativo é a manifestação unilateral de vontade da Administração Pública sob regime jurídico de direito público. Seus <strong>elementos/requisitos </strong>formam o mnemônico <strong>CO-FI-FO-M-OB</strong>: <strong>Co</strong>mpetência (vinculado), <strong>Fi</strong>nalidade (vinculado), <strong>Fo</strong>rma (em regra vinculado), <strong>M</strong>otivo e <strong>Ob</strong>jeto (que podem ser discricionários).</p><ul><li><strong>Atributos (P-A-T-I): P</strong>resunção de legitimidade/veracidade (relativa, inverte o ônus da prova), <strong>A</strong>utoexecutoriedade (executar sem ir ao Judiciário — não está presente em todos os atos, como cobrança de multas), <strong>T</strong>ipicidade e <strong>I</strong>mperatividade.</li><li><strong>Anulação (invalidação): </strong>incide sobre ato <strong>ilegal</strong>, com efeito retroativo (ex tunc). Pode ser feita pela própria Administração (autotutela) ou pelo Judiciário.</li><li><strong>Revogação: </strong>incide sobre ato <strong>válido, mas inconveniente ou inoportuno</strong>, com efeito prospectivo (ex nunc). Só pode ser feita pela própria Administração (nunca pelo Judiciário na função típica).</li></ul><div class=\"nota\"><b>➕ Complemento (não está no PDF):</b> Convalidação: correção de vícios sanáveis. O prazo para anular atos favoráveis ao destinatário é de 5 anos, salvo má-fé (art. 54 da Lei 9.784/99).</div>"
  },
  {
   "id": "pdf-adm-3",
   "heading": "Administrativo • 3. Poderes Administrativos",
   "body": "<ul><li><strong>Poder Vinculado x Discricionário: </strong>no vinculado, a lei não deixa margem de escolha; no discricionário, há margem de conveniência e oportunidade (mérito administrativo) nos limites da lei.</li><li><strong>Poder Hierárquico: </strong>permite dar ordens, fiscalizar, avocar e delegar competências (lembrete CENORA: não se pode delegar atos normativos, decisão de recursos administrativos e matérias de competência exclusiva).</li><li><strong>Poder Disciplinar: </strong>apura infrações e aplica sanções a servidores e particulares com vínculo específico (ex.: contratados).</li><li><strong>Poder de Polícia: </strong>restringe ou condiciona direitos individuais em prol do interesse coletivo (ex.: fiscalização sanitária e aduaneira). Seus atributos são <strong>D-A-C </strong>(Discricionariedade, Autoexecutoriedade e Coercibilidade).</li></ul>"
  },
  {
   "id": "pdf-adm-4",
   "heading": "Administrativo • 4. Licitações e Contratos (Lei nº 14.133/2021)",
   "body": "<p>A Nova Lei de Licitações trouxe cinco modalidades principais: <strong>Pregão </strong>(bens e serviços comuns), <strong>Concorrência </strong>(bens/serviços especiais e obras/serviços de engenharia), <strong>Concurso </strong>(trabalho técnico, científico ou artístico), <strong>Leilão </strong>(alienação de bens móveis inservíveis ou imóveis) e <strong>Diálogo Competitivo </strong>(inovações tecnológicas e soluções complexas).</p><ul><li><strong>Contratação Direta: </strong>ocorre por <strong>inexigibilidade </strong>(quando a competição é inviável — ex.: fornecedor exclusivo, notória especialização) ou por <strong>dispensa </strong>(quando a competição é viável, mas a lei autoriza não licitar — ex.: pequeno valor, emergência/calamidade pública).</li><li><strong>Cláusulas Exorbitantes: </strong>colocam a Administração em posição de superioridade nos contratos (alteração unilateral, rescisão unilateral, fiscalização, aplicação de sanções e ocupação provisória).</li></ul>"
  },
  {
   "id": "pdf-adm-5",
   "heading": "Administrativo • 5. Responsabilidade Civil do Estado e Improbidade",
   "body": "<p>Nos termos do art. 37, § 6º, da CF/88, o Estado responde <strong>objetivamente </strong>(independe de dolo ou culpa — teoria do risco administrativo) pelos danos que seus agentes, nessa qualidade, causarem a terceiros. O Estado tem direito de <strong>ação de regresso </strong>contra o agente responsável apenas nos casos de <strong>dolo ou culpa </strong>(responsabilidade subjetiva).</p><p><strong>Improbidade Administrativa (Lei nº 8.429/1992 — reformada pela Lei nº 14.230/2021): </strong>exige sempre <strong>dolo </strong>(não existe mais improbidade culposa). Divide-se em três modalidades: <strong>enriquecimento ilícito </strong>(art. 9º), <strong>lesão ao erário </strong>(art. 10) e <strong>violação aos princípios da Administração </strong>(art. 11 — rol taxativo).</p><div class=\"nota\"><b>⚠️ Atualização:</b> O STF concluiu em 1º/7/2026 o julgamento das ADIs 7156 e 7236. A exigência de dolo foi mantida, mas houve mudanças, como na prescrição. Consulte a decisão antes da prova.</div>"
  },
  {
   "id": "pdf-adm-6",
   "heading": "Administrativo • Mapa da Aprovação",
   "body": "<p><strong>MAPA DA APROVAÇÃO • RECEITA FEDERAL (ANALISTA-TRIBUTÁRIO)</strong></p><p><strong>MAPA 05 • DIREITO ADMINISTRATIVO (BANCA FGV — 8 QUESTÕES)</strong></p><p><strong>Organização, Atos, Poderes, Licitações e Estado</strong></p><p><strong>Regras-chave da doutrina e da legislação atualizada</strong></p><div class=\"mapa-grid\"><div><p><strong>CONCEITO-CHAVE</strong></p><p>A FGV cobra casos práticos sobre <strong>atos (anulação x revogação)</strong>, <strong>desconcentração x descentralização</strong>, <strong>poderes administrativos</strong>, <strong>Lei 14.133/2021 </strong>e <strong>improbidade dolosa</strong>.</p></div><div><p><strong>IDEIA CENTRAL</strong></p><p><strong>Atenção à responsabilidade civil e à Lei de Improbidade. </strong>O Estado responde de forma objetiva, mas o agente só responde em regresso se agir com dolo ou culpa. Improbidade exige sempre <strong>dolo</strong>.</p></div></div><div class=\"mapa-grid\"><div><p><strong>ORGANIZAÇÃO E PODERES</strong></p><p><strong>Desconcentração: </strong>mesma PJ → cria órgãos (há hierarquia).<br><strong>Descentralização: </strong>outra PJ → cria entidades (há tutela).<br><strong>NÃO delegável (CE-NO-RA):</strong><br>Competência Exclusiva, atos Normativos e Recursos Administrativos.</p></div><div><p><strong>ATOS ADMINISTRATIVOS</strong></p><p><strong>Requisitos (CO-FI-FO-M-OB):</strong><br>Competência, Finalidade, Forma, Motivo e Objeto.<br><strong>Atributos (P-A-T-I): </strong>Presunção de legitimidade, Autoexecutoriedade, Tipicidade, Imperatividade.<br><strong>Anulação: </strong>ilegal (ex tunc).<br><strong>Revogação: </strong>mérito (ex nunc).</p></div><div><p><strong>LICITAÇÕES E IMPROBIDADE</strong></p><p><strong>Modalidades (14.133/21): </strong>Pregão, Concorrência, Concurso, Leilão e Diálogo Competitivo.<br><strong>Inexigibilidade: </strong>competição inviável.<br><strong>Dispensa: </strong>competição viável (lei autoriza).<br><strong>Improbidade: </strong>apenas <strong>dolosa </strong>(arts.<br>9º, 10 e 11).</p></div></div><p><strong>ANULAÇÃO = ILEGAL (EX TUNC) | REVOGAÇÃO = MÉRITO (EX NUNC) | IMPROBIDADE = SEMPRE DOLO</strong></p><div class=\"mapa-grid\"><div><p><strong>EXEMPLO</strong></p><p>Um servidor causa prejuízo ao erário por <strong>negligência </strong>(culpa grave).<br>Ele responde por improbidade? <strong>Não!</strong> Após a reforma de 2021, não existe improbidade culposa.</p></div><div><p><strong>CUIDADO COM A PEGADINHA</strong></p><p>\"O Judiciário pode revogar um ato administrativo discricionário inconveniente.\" <strong>Errado: </strong>o Judiciário só <strong>anula </strong>atos ilegais; não julga mérito administrativo.<br><strong>Autarquia </strong>é criada por lei; <strong>EP e SEM </strong>são autorizadas por lei.</p></div><div><p><strong>NA PRÁTICA (FGV)</strong></p><p><strong>Responsabilidade do Estado (art.</strong><br><strong>37, § 6º):</strong><br>• Terceiro processa o <strong>Estado</strong> (objetiva).<br>• Estado entra com <strong>regresso </strong>contra o agente (subjetiva — dolo/culpa).</p></div></div><div class=\"mapa-grid\"><div><p><strong>PASSO MENTAL</strong></p><p><strong>1. </strong>Criou órgão ou nova PJ? → Desconcentração vs.<br>Descentralização.<br><strong>2. </strong>Ato tem vício de legalidade? → <strong>Anulação </strong>(Adm. ou Judiciário).<br><strong>3. </strong>Ato válido perdeu conveniência? → <strong>Revogação </strong>(só Adm.).<br><strong>4. </strong>Competição impossível? → <strong>Inexigibilidade</strong>.<br><strong>5. </strong>Conduta sem dolo na prova? → <strong>Não é improbidade</strong>.</p></div><div><p><strong>LEMBRETE RÁPIDO</strong></p><p><strong>PODER DE POLÍCIA: </strong>atributos D-A-C.<br><strong>AUTOEXECUTORIEDADE: </strong>não vale para cobrança de multa.<br><strong>SEM: </strong>sempre sociedade anônima (S.A.).<br><strong>DISPENSA: </strong>rol taxativo na lei.<br><strong>ART. 11 (IMPROBIDADE): </strong>rol taxativo de princípios.<br><strong>PRESUNÇÃO DE LEGITIMIDADE: </strong>relativa (juris tantum).</p></div></div><p><strong>PARA FIXAR: </strong>☐ Desconcentração x Descentralização ☐ Anulação x Revogação e CENORA ☐ Lei 14.133/21, Resp. Civil e Improbidade</p>"
  }
 ],
 "bas4-adm-econ-fin": [
  {
   "id": "pdf-ger-0",
   "heading": "Adm. e Finanças • Introdução",
   "body": "<ul><li><strong>APOSTILA 06 • CONHECIMENTOS BÁSICOS (8 QUESTÕES)</strong></li></ul><p><strong>Administração Geral e Pública e Finanças Públicas</strong></p><p><strong>Cargo: </strong>Analista-Tributário da Receita Federal do Brasil | <strong>Banca: </strong>Fundação Getulio Vargas (FGV)</p><ul><li><strong>Como a FGV cobra esta disciplina: </strong>A prova integra teoria administrativa com casos práticos do setor público e noções de orçamento. Os pontos mais exigidos são as <strong>funções administrativas (PODC)</strong>, a <strong>evolução dos modelos de gestão pública </strong>(Patrimonialista, Burocrática e Gerencial), <strong>PPA/LDO/LOA</strong>, <strong>princípios orçamentários </strong>e <strong>estágios da receita e despesa pública</strong>.</li></ul>"
  },
  {
   "id": "pdf-ger-1",
   "heading": "Adm. e Finanças • 1. Administração Geral: Processo Administrativo e Planejamento",
   "body": "<p>Na teoria neoclássica da Administração, o processo administrativo compõe-se de quatro funções cíclicas e interdependentes (<strong>P-O-D-C</strong>): <strong>P</strong>lanejar (definir objetivos e meios), <strong>O</strong>rganizar (alocar recursos e definir autoridade), <strong>D</strong>irigir (liderar, motivar e comunicar) e <strong>C</strong>ontrolar (medir desempenho e corrigir desvios).</p><ul><li><strong>Planejamento Estratégico: </strong>longo prazo, alta direção, visão ampla da organização e análise de ambiente (Matriz <strong>SWOT/FOFA</strong>: Forças e Fraquezas internas; Oportunidades e Ameaças externas).</li><li><strong>Planejamento Tático: </strong>médio prazo, nível gerencial/departamental, desdobra a estratégia em planos de área.</li><li><strong>Planejamento Operacional: </strong>curto prazo, nível de execução, detalha tarefas, rotinas e procedimentos específicos.</li></ul><p><strong>Desempenho Organizacional: Os 3 \"E\"s</strong></p><div class=\"tabela\"><table><tr><td><strong>Dimensão</strong></td><td><strong>Foco Principal</strong></td><td><strong>Pergunta-Chave</strong></td></tr><tr><td><strong>Eficiência</strong></td><td>Meios, processos, redução de custos e desperdícios.</td><td>Fez certo (com o menor recurso)?</td></tr><tr><td><strong>Eficácia</strong></td><td>Resultados e alcance das metas ou objetivos previstos.</td><td>Atingiu o objetivo esperado?</td></tr><tr><td><strong>Efetividade</strong></td><td>Impacto real e transformação duradoura na sociedade.</td><td>Gerou valor/mudança real?</td></tr></table></div>"
  },
  {
   "id": "pdf-ger-2",
   "heading": "Adm. e Finanças • 2. Administração Pública: Modelos de Gestão",
   "body": "<p>A evolução histórica da Administração Pública brasileira é frequentemente cobrada em questões comparativas pela FGV:</p><div class=\"tabela\"><table><tr><td><strong>Modelo</strong></td><td><strong>Características Principais</strong></td><td><strong>Marco no Brasil</strong></td></tr><tr><td><strong>Patrimonialista</strong></td><td>Confusão entre o bem público e o privado; nepotismo, corrupção e privilégios.</td><td>Período Colonial até meados da década de 1930.</td></tr><tr><td><strong>Burocrático</strong></td><td>Racionalidade legal, impessoalidade, profissionalismo, hierarquia e <strong>controle de processos (a priori)</strong>.</td><td>Reforma de 1936 (DASP) no governo Getúlio Vargas.</td></tr><tr><td><strong>Gerencial (NPM)</strong></td><td>Foco no <strong>cidadão-cliente</strong>, eficiência, descentralização e <strong>controle de resultados (a posteriori)</strong>.</td><td>Reforma de 1995 (PDRAE / Bresser-Pereira) e EC 19/1998.</td></tr></table></div><div class=\"nota\"><b>⚠️ Correção:</b> A reforma começou em 1936, mas o <b>DASP foi criado em 1938</b> (vale também para o Mapa).</div>"
  },
  {
   "id": "pdf-ger-3",
   "heading": "Adm. e Finanças • 3. Orçamento Público no Brasil: PPA, LDO e LOA",
   "body": "<p>A Constituição Federal de 1988 (art. 165) estabelece três leis orçamentárias integradas, todas de iniciativa privativa do Poder Executivo:</p><ul><li><strong>Plano Plurianual (PPA — 4 anos): </strong>estabelece, de forma regionalizada, as <strong>diretrizes, objetivos e metas (DOM) </strong>para as despesas de capital e programas de duração continuada. Vigência: do 2º ano de um mandato até o final do 1º ano do mandato seguinte.</li><li><strong>Lei de Diretrizes Orçamentárias (LDO — anual): </strong>compreende as metas e prioridades da administração federal, orienta a elaboração da LOA, dispõe sobre alterações na legislação tributária e estabelece o <strong>Anexo de Metas Fiscais </strong>e o <strong>Anexo de Riscos Fiscais</strong>.</li><li><strong>Lei Orçamentária Anual (LOA — anual): </strong>estima as receitas e fixa as despesas para o exercício financeiro (1º de janeiro a 31 de dezembro). Divide-se em Orçamento Fiscal, da Seguridade Social e de Investimento das Estatais.</li></ul><div class=\"nota\"><b>➕ Complemento (não está no PDF):</b> O PPA abrange as despesas de capital <b>e outras delas decorrentes</b>.</div>"
  },
  {
   "id": "pdf-ger-4",
   "heading": "Adm. e Finanças • 4. Princípios Orçamentários Essenciais",
   "body": "<ul><li><strong>Unidade (ou Totalidade): </strong>o orçamento deve ser uno, existindo apenas um documento orçamentário por ente federado para evitar orçamentos paralelos.</li><li><strong>Universalidade: </strong>todas as receitas e despesas públicas devem constar na LOA, sem omissões.</li><li><strong>Anualidade: </strong>o orçamento vigora por um exercício financeiro (coincidente com o ano civil).</li><li><strong>Exclusividade: </strong>a LOA não pode conter matéria estranha à previsão da receita e à fixação da despesa (exceções: autorização para abertura de créditos suplementares e contratação de operações de crédito, ainda que por antecipação de receita — ARO).</li><li><strong>Não Afetação (ou Não Vinculação): </strong>é vedada a vinculação de receita de <strong>impostos </strong>a órgão, fundo ou despesa (salvo exceções constitucionais como saúde, educação e transferências constitucionais).</li><li><strong>Orçamento Bruto: </strong>receitas e despesas devem ser registradas pelos seus valores totais (brutos), vedadas deduções.</li></ul><div class=\"nota\"><b>➕ Complemento (não está no PDF):</b> Também são exceções à não afetação a <b>administração tributária</b> e as garantias a operações de ARO (art. 167, IV).</div>"
  },
  {
   "id": "pdf-ger-5",
   "heading": "Adm. e Finanças • 5. Finanças Públicas: Receita, Despesa e LRF",
   "body": "<p>O ciclo de execução da <strong>despesa pública </strong>possui três estágios legais (Lei nº 4.320/1964): <strong>Empenho</strong> (reserva de dotação orçamentária que cria obrigação de pagamento), <strong>Liquidação </strong>(verificação do direito adquirido pelo credor com base nos comprovantes de entrega do bem/serviço) e <strong>Pagamento</strong> (entrega efetiva do numerário ao credor).</p><p>Já os estágios da <strong>receita pública </strong>são: <strong>Previsão </strong>(estimativa na LOA), <strong>Lançamento </strong>(ato administrativo que identifica o contribuinte e o valor devido), <strong>Arrecadação </strong>(entrega dos recursos pelos contribuintes aos agentes arrecadadores) e <strong>Recolhimento </strong>(transferência dos valores para a conta única do Tesouro Nacional).</p><p><strong>Lei de Responsabilidade Fiscal (LRF — LC nº 101/2000): </strong>estabelece limites para a <strong>Despesa Total com Pessoal </strong>em relação à Receita Corrente Líquida (RCL): <strong>50% para a União </strong>e <strong>60% para Estados e Municípios</strong>.</p>"
  },
  {
   "id": "pdf-ger-6",
   "heading": "Adm. e Finanças • Mapa da Aprovação",
   "body": "<p><strong>MAPA DA APROVAÇÃO • RECEITA FEDERAL (ANALISTA-TRIBUTÁRIO)</strong></p><p><strong>MAPA 06 • ADM. GERAL/PÚBLICA E FINANÇAS PÚBLICAS (8 QUESTÕES)</strong></p><p><strong>Gestão Pública, Orçamento e Finanças</strong></p><p><strong>Da matriz SWOT e modelos de gestão ao ciclo orçamentário</strong></p><div class=\"mapa-grid\"><div><p><strong>CONCEITO-CHAVE</strong></p><p>A FGV cobra a distinção entre <strong>eficiência, eficácia e efetividade</strong>, a evolução <strong>patrimonialista → burocrática → gerencial</strong>, os instrumentos <strong>PPA, LDO e LOA </strong>e a execução da <strong>despesa e receita</strong>.</p></div><div><p><strong>IDEIA CENTRAL</strong></p><p><strong>Cuidado com os estágios e prazos. </strong>Na despesa, a ordem é Empenho → Liquidação → Pagamento. Na receita, é Previsão → Lançamento → Arrecadação → Recolhimento.</p></div></div><div class=\"mapa-grid\"><div><p><strong>ADM. GERAL E PÚBLICA</strong></p><p><strong>PODC: </strong>Planejar, Organizar, Dirigir, Controlar.<br><strong>SWOT (FOFA): </strong>Forças/Fraquezas (interno); Oportunidades/Ameaças (externo).<br><strong>Burocrática: </strong>foco no processo (a priori).<br><strong>Gerencial: </strong>foco no resultado (a posteriori).</p></div><div><p><strong>ORÇAMENTO (ART. 165 CF)</strong></p><p><strong>PPA (4 anos): </strong>DOM — Diretrizes, Objetivos e Metas.<br><strong>LDO (anual): </strong>Metas e prioridades; orienta a LOA; Anexos de Metas e Riscos Fiscais.<br><strong>LOA (anual): </strong>estima receitas e fixa despesas (Fiscal, Seguridade, Estatais).</p></div><div><p><strong>RECEITA, DESPESA E LRF</strong></p><p><strong>Exclusividade: </strong>exceções são créditos suplementares e operações de crédito (ARO).<br><strong>Não Afetação: </strong>proíbe vincular <strong>impostos </strong>(salvo saúde, educação e transferências).<br><strong>Limite Pessoal (LRF): </strong>50% União | 60% Estados e Municípios.</p></div></div><p><strong>EFICIÊNCIA = MEIOS | EFICÁCIA = METAS | EFETIVIDADE = IMPACTO SOCIAL REAL</strong></p><div class=\"mapa-grid\"><div><p><strong>EXEMPLO</strong></p><p>Um órgão reduz o custo de emissão de certidões (<strong>eficiência</strong>), cumpre a meta anual de atendimentos (<strong>eficácia</strong>) e melhora a arrecadação municipal (<strong>efetividade</strong>).</p></div><div><p><strong>CUIDADO COM A PEGADINHA</strong></p><p>\"O princípio da não afetação proíbe vincular qualquer tributo.\" <strong>Errado: </strong>veda apenas a vinculação de <strong>impostos </strong>(não de taxas ou contribuições).<br>O <strong>PPA </strong>vai do 2º ano de um mandato ao fim do 1º do próximo.</p></div><div><p><strong>NA PRÁTICA (FGV)</strong></p><p><strong>Despesa Pública (4.320/64):</strong><br>1. <strong>Empenho </strong>(reserva o valor).<br>2. <strong>Liquidação </strong>(confere a entrega).<br>3. <strong>Pagamento </strong>(quita o débito).<br>Créditos adicionais: suplementar, especial e extraordinário.</p></div></div><div class=\"mapa-grid\"><div><p><strong>PASSO MENTAL</strong></p><p><strong>1. </strong>A questão fala em custo/processo ou meta? → Eficiência vs. Eficácia.<br><strong>2. </strong>Fala em controle prévio ou resultados? → Burocrática vs. Gerencial.<br><strong>3. </strong>Define metas de 4 anos? → <strong>PPA</strong>.<br><strong>4. </strong>Traz Anexo de Riscos Fiscais? → <strong>LDO</strong>.<br><strong>5. </strong>Confere se o serviço foi prestado? → <strong>Liquidação</strong>.</p></div><div><p><strong>LEMBRETE RÁPIDO</strong></p><p><strong>SWOT INTERNO: </strong>Forças e Fraquezas.<br><strong>SWOT EXTERNO: </strong>Oportunidades e Ameaças.<br><strong>DASP (1936): </strong>marco da Burocracia.<br><strong>PDRAE (1995): </strong>marco do Gerencialismo.<br><strong>LOA: </strong>estima receita e fixa despesa.<br><strong>RECEITA: </strong>Previsão → Lançamento → Arrecadação → Recolhimento.</p></div></div><p><strong>PARA FIXAR: </strong>☐ Eficiência, eficácia e efetividade ☐ PPA, LDO, LOA e Princípios ☐ Estágios da receita, despesa e LRF</p>"
  }
 ],
 "bas5-fluencia-dados-ia": [
  {
   "id": "pdf-dados-0",
   "heading": "Dados • Introdução",
   "body": "<ul><li><strong>APOSTILA 11 • CONHECIMENTOS BÁSICOS</strong></li></ul><p><strong>Fluência em Dados — FGV</strong></p><p><strong>Cargo: </strong>Analista-Tributário da Receita Federal do Brasil | <strong>Banca: </strong>Fundação Getulio Vargas (FGV)</p><ul><li><strong>Como a FGV cobra Fluência em Dados: </strong>A banca mescla conceitos práticos de <strong>Banco de Dados e SQL</strong>, <strong>Business Intelligence (BI)</strong>, <strong>ETL</strong>, <strong>Big Data</strong>, <strong>Lógica de Programação/Python </strong>e <strong>Governança/LGPD</strong>. O foco não é decorar códigos extensos, mas entender o comportamento de consultas SQL, a arquitetura analítica e a interpretação de gráficos e dados.</li></ul>"
  },
  {
   "id": "pdf-dados-1",
   "heading": "Dados • 1. Fundamentos de Dados, Big Data e Arquitetura BI",
   "body": "<p>Em análise de dados, existe uma hierarquia clássica conhecida como pirâmide DIKW: <strong>Dado </strong>(fato bruto sem contexto, ex.: \"1500\") → <strong>Informação </strong>(dado processado com contexto, ex.: \"arrecadação de R$ 1.500\") → <strong>Conhecimento </strong>(padrão ou compreensão aplicada) → <strong>Sabedoria </strong>(decisão estratégica).</p><ul><li><strong>Dados Estruturados x Semiestruturados x Não Estruturados: </strong>estruturados seguem esquema rígido em tabelas (SQL/Excel); semiestruturados usam marcadores flexíveis (JSON, XML); não estruturados não têm formato tabular fixo (PDFs, imagens, áudios, e-mails).</li><li><strong>Big Data (os 5 Vs): V</strong>olume (escala massiva), <strong>V</strong>elocidade (geração e processamento em tempo real), <strong>V</strong>ariedade (múltiplos formatos), <strong>V</strong>eracidade (confiabilidade/qualidade) e <strong>V</strong>alor (utilidade para o negócio).</li><li><strong>Data Warehouse (DW) x Data Lake: </strong>o DW armazena dados estruturados, tratados e históricos prontos para BI (esquema na escrita — schema-on-write). O Data Lake armazena dados brutos em qualquer formato (esquema na leitura — schema-on-read).</li><li><strong>ETL x ELT: ETL </strong>(Extract, Transform, Load) transforma os dados antes de carregá-los no DW. <strong>ELT</strong> (Extract, Load, Transform) carrega os dados brutos primeiro (comum em Data Lakes) e transforma depois.</li></ul>"
  },
  {
   "id": "pdf-dados-2",
   "heading": "Dados • 2. Banco de Dados Relacionais e Linguagem SQL",
   "body": "<p>Bancos relacionais (SGBDs) organizam dados em tabelas ligadas por chaves: <strong>Chave Primária (PK)</strong> identifica unicamente cada linha (não aceita nulo nem repetição); <strong>Chave Estrangeira (FK)</strong> referencia a PK de outra tabela, garantindo a integridade referencial.</p><div class=\"tabela\"><table><tr><td><strong>Subconjunto SQL</strong></td><td><strong>Principais Comandos</strong></td><td><strong>Finalidade</strong></td></tr><tr><td><strong>DDL </strong>(Definição)</td><td>CREATE, ALTER, DROP, TRUNCATE</td><td>Cria, altera ou remove a estrutura de tabelas e bancos.</td></tr><tr><td><strong>DML </strong>(Manipulação)</td><td>INSERT, UPDATE, DELETE</td><td>Insere, atualiza ou exclui registros (linhas) nas tabelas.</td></tr></table></div><div class=\"tabela\"><table><tr><td><strong>Subconjunto SQL</strong></td><td><strong>Principais Comandos</strong></td><td><strong>Finalidade</strong></td></tr><tr><td><strong>DQL </strong>(Consulta)</td><td>SELECT, FROM, WHERE, GROUP BY</td><td>Consulta e filtra informações armazenadas.</td></tr><tr><td><strong>DCL </strong>(Controle)</td><td>GRANT, REVOKE</td><td>Concede ou revoga permissões de acesso aos usuários.</td></tr></table></div><p><strong>Diferença clássica de prova — WHERE x HAVING: </strong>a cláusula <strong>WHERE </strong>filtra linhas individuais antes do agrupamento (GROUP BY). A cláusula <strong>HAVING </strong>filtra grupos agregados depois do GROUP BY (usada com funções como COUNT, SUM, AVG, MIN e MAX).</p>"
  },
  {
   "id": "pdf-dados-3",
   "heading": "Dados • 3. Python para Dados e Visualização",
   "body": "<p>Na parte de análise prática, a FGV cobra conceitos básicos de <strong>Python </strong>(bibliotecas como <strong>Pandas</strong> para manipulação tabular/DataFrames, <strong>NumPy </strong>para cálculo numérico e <strong>Matplotlib/Seaborn </strong>para gráficos) e leitura de código simples.</p><ul><li><strong>Estruturas em Python: </strong>Lista [] (ordenada e mutável); Tupla () (ordenada e imutável); Dicionário {} (pares chave-valor); Conjunto / Set set() (elementos únicos, sem duplicatas).</li><li><strong>Escolha do Gráfico Correto: </strong>Barras/Colunas (comparar categorias); Linhas (evolução temporal/tendências); Dispersão / Scatter (correlação entre duas variáveis numéricas); Histograma (distribuição de frequência de variável contínua); Boxplot (identificar mediana, quartis e <strong>outliers</strong>).</li></ul>"
  },
  {
   "id": "pdf-dados-4",
   "heading": "Dados • 4. Aprendizado de Máquina (Machine Learning) e LGPD",
   "body": "<p>Em Machine Learning, o <strong>aprendizado supervisionado </strong>utiliza dados rotulados para prever saídas (Classificação para categorias, ex.: fraude/não fraude; Regressão para valores contínuos, ex.: estimativa de arrecadação). O <strong>não supervisionado </strong>busca padrões ocultos em dados sem rótulo (ex.: Clusterização/Agrupamento).</p><ul><li><strong>Overfitting x Underfitting: </strong>overfitting (sobreajuste) ocorre quando o modelo decora o ruído dos dados de treino e vai mal em dados novos; underfitting (subajuste) ocorre quando o modelo é simples demais e não aprende nem o treino.</li><li><strong>LGPD (Lei nº 13.709/2018): </strong>protege dados pessoais (informação relacionada a pessoa natural identificada ou identificável). Dado pessoal sensível refere-se a origem racial/étnica, convicção religiosa, opinião política, saúde, vida sexual ou dado genético/biométrico. Anonimização retira a possibilidade de associação ao titular, deixando de ser dado pessoal.</li></ul>"
  },
  {
   "id": "pdf-dados-5",
   "heading": "Dados • Mapa da Aprovação",
   "body": "<p><strong>MAPA DA APROVAÇÃO • RECEITA FEDERAL (ANALISTA-TRIBUTÁRIO)</strong></p><p><strong>MAPA 11 • FLUÊNCIA EM DADOS (BANCA FGV)</strong></p><p><strong>Big Data, SQL, Python, ML e LGPD</strong></p><p><strong>Da pirâmide de dados às consultas SQL e governança</strong></p><div class=\"mapa-grid\"><div><p><strong>CONCEITO-CHAVE</strong></p><p>Fluência em Dados abrange o ciclo completo: <strong>coleta (ETL/ELT)</strong>, <strong>armazenamento (DW/Data Lake)</strong>, <strong>consulta (SQL)</strong>, <strong>análise/visualização (Python/gráficos) </strong>e <strong>proteção (LGPD)</strong>.</p></div><div><p><strong>IDEIA CENTRAL</strong></p><p><strong>Fique atento às comparações diretas. </strong>A FGV adora cobrar WHERE vs. HAVING, DW vs. Data Lake, Supervisionado vs. Não Supervisionado e Classificação vs. Regressão.</p></div></div><div class=\"mapa-grid\"><div><p><strong>BIG DATA E BI</strong></p><p><strong>5 Vs: </strong>Volume, Velocidade, Variedade, Veracidade, Valor.<br><strong>DW: </strong>dados estruturados, prontos (schema-on-write).<br><strong>Data Lake: </strong>dados brutos, qualquer formato (schema-on-read).</p></div><div><p><strong>SQL E CHAVES</strong></p><p><strong>PK: </strong>única, não aceita nulo.<br><strong>FK: </strong>liga tabelas (integridade).<br><strong>WHERE: </strong>filtra linhas antes do GROUP BY.<br><strong>HAVING: </strong>filtra grupos depois do GROUP BY.</p></div><div><p><strong>PYTHON, ML E LGPD</strong></p><p><strong>Python: </strong>Lista [] (mutável), Tupla () (imutável), Dicionário {} (chave-valor).<br><strong>Supervisionado: </strong>dados rotulados (Classificação e Regressão).<br><strong>Não Sup.: </strong>Clusterização.</p></div></div><p><strong>WHERE = FILTRA LINHAS | HAVING = FILTRA GRUPOS | DW = ESTRUTURADO ≠ DATA LAKE = BRUTO</strong></p><div class=\"mapa-grid\"><div><p><strong>EXEMPLO</strong></p><p>\"Mostrar apenas os estados cuja soma de arrecadação passe de R$ 1 milhão.\" Usa-se GROUP BY estado HAVING SUM(valor) &gt; 1000000.</p></div><div><p><strong>CUIDADO COM A PEGADINHA</strong></p><p>\"O modelo que acerta 99% no treino e 52% no teste sofre de underfitting.\" <strong>Errado: </strong>isso é <strong>overfitting </strong>(decorou o treino e não generaliza).<br><strong>Dado anonimizado </strong>não é considerado dado pessoal pela LGPD.</p></div><div><p><strong>NA PRÁTICA (FGV)</strong></p><p><strong>Gráficos essenciais:</strong><br>• <strong>Linha: </strong>série temporal.<br>• <strong>Dispersão: </strong>correlação.<br>• <strong>Histograma: </strong>frequência.<br>• <strong>Boxplot: </strong>mediana, quartis e outliers.</p></div></div><div class=\"mapa-grid\"><div><p><strong>PASSO MENTAL</strong></p><p><strong>1. </strong>A consulta filtra antes ou depois de agrupar? → WHERE vs. HAVING.<br><strong>2. </strong>O dado é bruto ou já tratado? → Data Lake vs. DW.<br><strong>3. </strong>O alvo do ML é categoria ou número? → Classificação vs. Regressão.<br><strong>4. </strong>O gráfico mostra tempo ou correlação? → Linha vs.<br>Dispersão.<br><strong>5. </strong>Em LGPD, dado de saúde ou biometria? → <strong>Dado sensível</strong>.</p></div><div><p><strong>LEMBRETE RÁPIDO</strong></p><p><strong>DDL: </strong>CREATE, ALTER, DROP, TRUNCATE.<br><strong>DML: </strong>INSERT, UPDATE, DELETE.<br><strong>DCL: </strong>GRANT, REVOKE.<br><strong>ETL: </strong>Transforma antes de carregar.<br><strong>ELT: </strong>Carrega antes de transformar.<br><strong>PANDAS: </strong>principal biblioteca de DataFrames.</p></div></div><p><strong>PARA FIXAR: </strong>☐ 5 Vs, DW x Data Lake e ETL/ELT ☐ SQL (DDL/DML e WHERE x HAVING) ☐ Python, Gráficos, ML e LGPD</p>"
  }
 ],
 "mod1-contab-estrutura": [
  {
   "id": "pdf-cont-0",
   "heading": "Contabilidade • Introdução",
   "body": "<ul><li><strong>APOSTILA 07 • CONHECIMENTOS ESPECÍFICOS (PESO 2)</strong></li></ul><p><strong>Contabilidade Geral — FGV</strong></p><p><strong>Cargo: </strong>Analista-Tributário da Receita Federal do Brasil | <strong>Banca: </strong>Fundação Getulio Vargas (FGV)</p><ul><li><strong>Como a FGV cobra Contabilidade Geral: </strong>A banca é rigorosa nos detalhes da <strong>Lei nº 6.404/1976 </strong>e dos <strong>Pronunciamentos Contábeis (CPCs)</strong>. Os temas de maior incidência são a <strong>Equação Fundamental do Patrimônio</strong>, a classificação das contas no <strong>Balanço Patrimonial </strong>e na <strong>DRE</strong>, os lançamentos pelo <strong>método das partidas dobradas</strong>, <strong>estoques (PEPS, MPM) </strong>e <strong>depreciação</strong>.</li></ul>"
  },
  {
   "id": "pdf-cont-1",
   "heading": "Contabilidade • 1. Conceito, Objeto e Equação Fundamental do Patrimônio",
   "body": "<p>A Contabilidade é a ciência que estuda, registra, controla e interpreta o <strong>patrimônio </strong>das entidades (seu objeto). Seu campo de aplicação são as <strong>aziendas </strong>(patrimônio + gestão). A estrutura patrimonial obedece à equação fundamental:</p><p><strong>Ativo (Bens + Direitos) = Passivo Exigível (Obrigações) + Patrimônio Líquido (PL)</strong></p><ul><li><strong>Ativo: </strong>recurso econômico presente controlado pela entidade como resultado de eventos passados, capaz de gerar benefícios econômicos futuros.</li><li><strong>Passivo Exigível: </strong>obrigação presente da entidade de transferir um recurso econômico como resultado de eventos passados (capital de terceiros).</li><li><strong>Patrimônio Líquido (PL): </strong>interesse residual nos ativos da entidade depois de deduzidos todos os seus passivos (capital próprio: Capital Social, Reservas de Capital, Reservas de Lucros, Ajustes de Avaliação Patrimonial, Ações em Tesouraria e Prejuízos Acumulados).</li></ul>"
  },
  {
   "id": "pdf-cont-2",
   "heading": "Contabilidade • 2. Regimes Contábeis e Fatos Patrimoniais",
   "body": "<p>O registro das operações na Contabilidade segue o <strong>Regime de Competência </strong>(obrigatório pela legislação societária e CPC 00): as receitas e despesas devem ser reconhecidas no momento em que ocorrem os seus fatos geradores, independentemente do recebimento ou pagamento em dinheiro (que caracteriza o Regime de Caixa).</p><div class=\"tabela\"><table><tr><td><strong>Tipo de Fato</strong></td><td><strong>Efeito no Patrimônio Líquido (PL)</strong></td><td><strong>Exemplo Prático</strong></td></tr><tr><td><strong>Permutativo</strong></td><td><strong>Não altera </strong>o valor total do PL; apenas troca elementos entre si.</td><td>Compra de mercadorias à vista; pagamento de dívida.</td></tr><tr><td><strong>Modificativo</strong></td><td><strong>Altera </strong>o PL (para mais = aumentativo; para menos = diminutivo).</td><td>Pagamento de despesa de salário; receita de juros.</td></tr><tr><td><strong>Misto (Composto)</strong></td><td>Combina um fato permutativo com um modificativo, <strong>alterando o PL</strong>.</td><td>Pagamento de duplicata com juros ou desconto obtido.</td></tr></table></div>"
  },
  {
   "id": "pdf-cont-3",
   "heading": "Contabilidade • 3. Método das Partidas Dobradas e Natureza das Contas",
   "body": "<p>No método das partidas dobradas, <strong>não há devedor sem credor correspondente</strong>: para cada lançamento a débito em uma ou mais contas, deve haver um lançamento a crédito de igual valor total.</p><div class=\"tabela\"><table><tr><td><strong>Grupo de Contas</strong></td><td><strong>Natureza do Saldo</strong></td><td><strong>Aumenta com...</strong></td><td><strong>Diminui com...</strong></td></tr><tr><td><strong>Ativo (Bens e Direitos)</strong></td><td>Devedora</td><td>Débito (D)</td><td>Crédito (C)</td></tr><tr><td><strong>Despesas / Custos</strong></td><td>Devedora</td><td>Débito (D)</td><td>Crédito (C)</td></tr><tr><td><strong>Passivo Exigível</strong></td><td>Credora</td><td>Crédito (C)</td><td>Débito (D)</td></tr><tr><td><strong>Patrimônio Líquido (PL)</strong></td><td>Credora</td><td>Crédito (C)</td><td>Débito (D)</td></tr><tr><td><strong>Receitas</strong></td><td>Credora</td><td>Crédito (C)</td><td>Débito (D)</td></tr></table></div><p>Contas Retificadoras: possuem natureza inversa ao grupo em que estão classificadas (ex.: <strong>Depreciação Acumulada </strong>e <strong>PECLD </strong>são retificadoras do Ativo, logo têm natureza <strong>credora</strong>; <strong>Ações em Tesouraria </strong>e <strong>Prejuízos Acumulados </strong>são retificadoras do PL, logo têm natureza <strong>devedora</strong>).</p>"
  },
  {
   "id": "pdf-cont-4",
   "heading": "Contabilidade • 4. Balanço Patrimonial (BP) e DRE (Lei nº 6.404/1976)",
   "body": "<p>O <strong>Balanço Patrimonial </strong>apresenta a posição financeira em determinada data. No <strong>Ativo</strong>, as contas são dispostas em ordem decrescente de grau de <strong>liquidez </strong>(Ativo Circulante e Ativo Não Circulante: Realizável a Longo Prazo, Investimentos, Imobilizado e Intangível). No <strong>Passivo</strong>, seguem a ordem decrescente de <strong>exigibilidade </strong>(Passivo Circulante, Passivo Não Circulante e Patrimônio Líquido).</p><p>A <strong>Demonstração do Resultado do Exercício (DRE) </strong>apura o resultado econômico (lucro ou prejuízo) de forma dedutiva em um período:</p><ul><li><strong>Receita Bruta </strong>(−) Deduções da Receita (devoluções, abatimentos, impostos sobre vendas) = <strong>Receita Líquida</strong>.</li><li><strong>Receita Líquida </strong>(−) Custo das Mercadorias Vendidas (CMV) = <strong>Lucro Bruto</strong>.</li><li><strong>Lucro Bruto </strong>(−) Despesas Operacionais (vendas, administrativas, gerais) (+) Outras Receitas/Despesas = <strong>LAIR </strong>(Lucro Antes do IR/CSLL).</li><li><strong>LAIR </strong>(−) IR e CSLL (−) Participações Estatutárias (DEAP: Debêntures, Empregados, Administradores, Partes Beneficiárias) = <strong>Lucro Líquido do Exercício</strong>.</li></ul>"
  },
  {
   "id": "pdf-cont-5",
   "heading": "Contabilidade • 5. Estoques (CPC 16) e Depreciação (CPC 27)",
   "body": "<p>Na mensuração de <strong>estoques</strong>, o critério admitido pela legislação brasileira inclui <strong>PEPS </strong>(Primeiro que Entra, Primeiro que Sai) e <strong>Média Ponderada Móvel (MPM)</strong>. O critério <strong>UEPS </strong>(Último que Entra, Primeiro que Sai) <strong>não é permitido </strong>pelo CPC 16 nem pela Receita Federal. Em cenários de preços crescentes (inflação), o PEPS gera menor CMV, maior estoque final e maior lucro bruto.</p><p>A <strong>Depreciação </strong>reconhece a perda de valor de bens tangíveis do Ativo Imobilizado pelo uso, ação da natureza ou obsolescência. Pelo <strong>método linear (quotas constantes)</strong>: <strong>Depreciação Anual = (Valor de Custo − Valor Residual) / Vida Útil</strong>. Para bens intangíveis usa-se amortização; para recursos naturais, exaustão.</p><div class=\"nota\"><b>➕ Complemento (não está no PDF):</b> O CPC 16 também prevê o custo específico, e os estoques são medidos pelo menor valor entre custo e valor realizável líquido.</div>"
  },
  {
   "id": "pdf-cont-6",
   "heading": "Contabilidade • Mapa da Aprovação",
   "body": "<p><strong>MAPA DA APROVAÇÃO • RECEITA FEDERAL (ANALISTA-TRIBUTÁRIO) MAPA 07 • CONTABILIDADE GERAL (BANCA FGV — PESO 2)</strong></p><p><strong>Patrimônio, Partidas Dobradas, BP e DRE</strong></p><p><strong>Da equação fundamental à apuração do lucro líquido</strong></p><div class=\"mapa-grid\"><div><p><strong>CONCEITO-CHAVE</strong></p><p>A Contabilidade Geral estuda o <strong>patrimônio </strong>sob o <strong>regime de competência</strong>. Cada evento é registrado pelo método das <strong>partidas dobradas </strong>(total de débitos = total de créditos).</p></div><div><p><strong>IDEIA CENTRAL</strong></p><p><strong>Atenção à natureza das contas e à Lei 6.404/76. </strong>Saber se uma conta é patrimonial ou de resultado, devedora ou credora e se é retificadora resolve grande parte da prova da FGV.</p></div></div><div class=\"mapa-grid\"><div><p><strong>PATRIMÔNIO E FATOS</strong></p><p><strong>Equação: </strong>Ativo = Passivo + PL.<br><strong>Permutativo: </strong>não altera o PL.<br><strong>Modificativo: </strong>altera o PL (receita/despesa).<br><strong>Misto: </strong>permutativo + modificativo.<br><strong>Competência: </strong>reconhece pelo fato gerador.</p></div><div><p><strong>PARTIDAS DOBRADAS</strong></p><p><strong>Devedoras (↑ D, ↓ C): </strong>Ativo, Despesas e Custos.<br><strong>Credoras (↑ C, ↓ D): </strong>Passivo, PL e Receitas.<br><strong>Retificadoras (inversas):</strong><br>• Ativo: Depreciação Acum. (C) • PL: Ações em Tesouraria (D)</p></div><div><p><strong>ESTOQUES E IMOBILIZADO</strong></p><p><strong>Permitidos (CPC 16): </strong>PEPS e Média Ponderada Móvel.<br><strong>PROIBIDO: </strong>UEPS.<br><strong>Depreciação (tangível):</strong><br>(Custo − Valor Residual) / Vida Útil.<br><strong>Amortização: </strong>intangível.<br><strong>Exaustão: </strong>recursos naturais.</p></div></div><p><strong>ATIVO = PASSIVO + PL | ATIVO: ORDEM DE LIQUIDEZ | PASSIVO: ORDEM DE EXIGIBILIDADE</strong></p><div class=\"mapa-grid\"><div><p><strong>EXEMPLO</strong></p><p>Pagamento de duplicata de R$ 1.000 com juros de R$ 50:<br><strong>D </strong>Duplicatas a Pagar: 1.000 <strong>D </strong>Despesa de Juros: 50 <strong>C </strong>Caixa: 1.050 → <strong>Fato Misto Diminutivo</strong>.</p></div><div><p><strong>CUIDADO COM A PEGADINHA</strong></p><p>\"O método UEPS é amplamente aceito pela Receita Federal.\" <strong>Errado: </strong>o UEPS é <strong>vedado </strong>pelo CPC 16 e pela legislação tributária.<br><strong>Capital Social a Integralizar </strong>é retificadora do <strong>PL </strong>(saldo devedor).</p></div><div><p><strong>NA PRÁTICA (FGV)</strong></p><p><strong>Estrutura básica da DRE:</strong><br>Receita Bruta (−) Deduções = <strong>RL</strong> RL (−) CMV = <strong>Lucro Bruto</strong> LB (−) Desp. Oper. = <strong>LAIR</strong> LAIR (−) IR/CSLL (−) Part. = <strong>LL</strong></p></div></div><div class=\"mapa-grid\"><div><p><strong>PASSO MENTAL</strong></p><p><strong>1. </strong>A conta é de bem/direito ou obrigação? → Ativo vs.<br>Passivo.<br><strong>2. </strong>Houve receita ou despesa? → Fato <strong>modificativo </strong>ou <strong>misto</strong>.<br><strong>3. </strong>Confira se o lançamento tem <strong>D = C</strong>.<br><strong>4. </strong>Na depreciação, sempre subtraia o <strong>valor residual</strong> antes de dividir.<br><strong>5. </strong>Em inflação, <strong>PEPS </strong>gera maior lucro bruto.</p></div><div><p><strong>LEMBRETE RÁPIDO</strong></p><p><strong>OBJETO: </strong>o patrimônio da entidade.<br><strong>ANC (Ativo Não Circulante): </strong>RLP, Investimentos, Imobilizado, Intangível.<br><strong>CMV: </strong>Estoque Inicial + Compras − Estoque Final.<br><strong>TERRENOS: </strong>em regra, <strong>não </strong>sofrem depreciação.<br><strong>DEAP: </strong>ordem das participações na DRE.</p></div></div><p><strong>PARA FIXAR: </strong>☐ Equação Patrimonial e Fatos Contábeis ☐ Natureza das contas e Partidas Dobradas ☐ BP, DRE, Estoques e Depreciação</p>"
  }
 ],
 "e3-tributario": [
  {
   "id": "pdf-trib-0",
   "heading": "Tributário e Previdenciário • Introdução",
   "body": "<ul><li><strong>APOSTILA 08 • CONHECIMENTOS ESPECÍFICOS (PESO 2 + DISCURSIVA)</strong></li></ul><p><strong>Direito Tributário e Previdenciário — FGV</strong></p><p><strong>Cargo: </strong>Analista-Tributário da Receita Federal do Brasil | <strong>Banca: </strong>Fundação Getulio Vargas (FGV)</p><ul><li><strong>Importância máxima na prova: </strong>Esta é a disciplina de maior peso estratégico para Analista-Tributário, pois integra o Módulo II (peso 2) e também é o objeto da <strong>prova discursiva (30 pontos)</strong>. A FGV cobra com profundidade o <strong>CTN</strong>, os <strong>princípios e imunidades da CF/88</strong>, a <strong>suspensão/extinção/exclusão do crédito tributário </strong>e o <strong>custeio da Seguridade Social</strong>.</li></ul>"
  },
  {
   "id": "pdf-trib-1",
   "heading": "Tributário e Previdenciário • 1. Tributo, Espécies Tributárias e Princípios (CF/88 e CTN)",
   "body": "<p>Pelo art. 3º do CTN, <strong>tributo </strong>é toda prestação pecuniária compulsória, em moeda ou cujo valor nela se possa exprimir, que não constitua sanção de ato ilícito, instituída em lei e cobrada mediante atividade administrativa plenamente vinculada.</p><p>O STF adota a <strong>teoria pentapartida </strong>das espécies tributárias: <strong>Impostos </strong>(não vinculados a atividade estatal específica), <strong>Taxas </strong>(poder de polícia ou serviço público específico e divisível), <strong>Contribuições de Melhoria </strong>(obra pública com valorização imobiliária), <strong>Empréstimos Compulsórios </strong>(lei complementar, apenas União: guerra/calamidade ou investimento público urgente) e <strong>Contribuições Especiais </strong>(sociais, CIDE, corporativas e COSIP).</p><ul><li><strong>Legalidade (art. 150, I, CF): </strong>exigir ou aumentar tributo depende de lei. Exceções (alíquotas por decreto): II, IE, IPI, IOF, CIDE-Combustíveis (reduzir e restabelecer) e ICMS monofásico sobre combustíveis.</li><li><strong>Anterioridade Anual e Nonagesimal (90 dias): </strong>vedam a cobrança no mesmo exercício financeiro ou antes de 90 dias da publicação da lei que instituiu ou aumentou o tributo. Contribuições sociais da Seguridade Social respeitam apenas a <strong>anterioridade nonagesimal </strong>(art. 195, § 6º, CF).</li><li><strong>Imunidades Recíprocas (art. 150, VI, \"a\"): </strong>vedam que União, Estados, DF e Municípios instituam <strong>impostos </strong>sobre o patrimônio, renda ou serviços uns dos outros (não alcança taxas nem contribuições).</li></ul><div class=\"nota\"><b>➕ Complemento (não está no PDF):</b> Anterioridade anual e noventena têm outras exceções (art. 150, § 1º).</div>"
  }
 ],
 "e4-credito": [
  {
   "id": "pdf-trib-2",
   "heading": "Tributário e Previdenciário • 2. Obrigação Tributária, Fato Gerador e Responsabilidade",
   "body": "<p>A <strong>obrigação principal </strong>surge com a ocorrência do fato gerador, tem por objeto o pagamento de tributo ou penalidade pecuniária e extingue-se juntamente com o crédito dela decorrente. A <strong>obrigação acessória </strong>decorre da legislação tributária e tem por objeto prestações positivas ou negativas (ex.: emitir nota fiscal, entregar declaração) no interesse da arrecadação ou fiscalização.</p><ul><li><strong>Sujeito Passivo: </strong>pode ser o <strong>contribuinte </strong>(relação pessoal e direta com o fato gerador) ou o <strong>responsável </strong>(obrigação decorrente de disposição expressa de lei, sem relação direta).</li><li><strong>Responsabilidade dos Sócios/Administradores (art. 135, CTN): </strong>respondem pessoalmente pelos créditos resultantes de atos praticados com <strong>excesso de poderes </strong>ou infração de lei, contrato social ou estatutos. O mero inadimplemento não gera responsabilidade automática (Súmula 430/STJ).</li></ul>"
  },
  {
   "id": "pdf-trib-3",
   "heading": "Tributário e Previdenciário • 3. Crédito Tributário: Suspensão, Extinção e Exclusão",
   "body": "<p>A FGV cobra com frequência a memorização exata das hipóteses dos arts. 151, 156 e 175 do CTN:</p><div class=\"tabela\"><table><tr><td><strong>Efeito no Crédito</strong></td><td><strong>Hipóteses Previstas no CTN</strong></td><td><strong>Observação de Prova</strong></td></tr><tr><td><strong>Suspensão</strong> (art. 151 — MO-DE-RE-CO-PA)</td><td><strong>Mo</strong>ratória; <strong>De</strong>pósito do montante integral; <strong>Re</strong>clamações e recursos administrativos; <strong>Co</strong>ncessão de liminar em MS ou tutela antecipada; <strong>Pa</strong>rcelamento.</td><td>Não dispensa o cumprimento das obrigações acessórias.</td></tr><tr><td><strong>Extinção</strong> (art. 156 — principais)</td><td>Pagamento, compensação, transação, remissão (perdão), <strong>prescrição e decadência</strong>, conversão de depósito em renda, pagamento antecipado e homologação, decisão administrativa/judicial irreformável.</td><td><strong>Decadência: </strong>5 anos para constituir (lançar). <strong>Prescrição: </strong>5 anos para cobrar (ajuizar execução).</td></tr><tr><td><strong>Exclusão</strong> (art. 175 — IS-AN)</td><td><strong>Is</strong>enção (dispensa legal do tributo) e <strong>An</strong>istia (perdão legal das penalidades/multas antes do lançamento).</td><td>Impedem a constituição definitiva, mas <strong>não dispensam </strong>obrigações acessórias.</td></tr></table></div><div class=\"nota\"><b>➕ Complemento (não está no PDF):</b> Também suspendem: liminar ou tutela antecipada em outras ações. Também extinguem: consignação em pagamento, dação em pagamento de imóveis e decisão judicial transitada em julgado.</div>"
  },
  {
   "id": "pdf-trib-6",
   "heading": "Tributário e Previdenciário • Mapa da Aprovação",
   "body": "<p><strong>MAPA DA APROVAÇÃO • RECEITA FEDERAL (ANALISTA-TRIBUTÁRIO)</strong></p><p><strong>MAPA 08 • DIREITO TRIBUTÁRIO E PREVIDENCIÁRIO (PESO 2 + DISCURSIVA)</strong></p><p><strong>Crédito Tributário, Princípios e Seguridade Social</strong></p><p><strong>Os artigos do CTN e da CF/88 decisivos para objetiva e discursiva</strong></p><div class=\"mapa-grid\"><div><p><strong>CONCEITO-CHAVE</strong></p><p>O núcleo de Tributário é a distinção entre <strong>suspensão, extinção e exclusão do crédito</strong>, mais <strong>princípios e imunidades</strong>. Em Previdenciário, foque em <strong>Saúde/Assistência/Previdência</strong>, <strong>segurados </strong>e <strong>salário de contribuição</strong>.</p></div><div><p><strong>IDEIA CENTRAL</strong></p><p><strong>Lembrete de ouro para a prova discursiva:</strong><br>fundamente sempre com o artigo da CF/88 ou do CTN correspondente e explique o efeito prático sobre a obrigação principal e acessória.</p></div></div><div class=\"mapa-grid\"><div><p><strong>PRINCÍPIOS E IMUNIDADES</strong></p><p><strong>Exceções à Legalidade (alíquota):</strong><br>II, IE, IPI, IOF, CIDE-Comb., ICMS monofásico.<br><strong>Contribuições Sociais (195, § 6º):</strong><br>apenas <strong>noventena </strong>(sem anual).<br><strong>Imunidades: </strong>vedam apenas <strong>impostos </strong>(não taxas ou contribuições).</p></div><div><p><strong>CRÉDITO TRIBUTÁRIO (CTN)</strong></p><p><strong>Suspensão (MO-DE-RE-CO-PA):</strong><br>Moratória, Depósito integral, Recursos adm., Liminar/tutela, Parcelamento.<br><strong>Exclusão (IS-AN): </strong>Isenção e Anistia.<br><strong>Extinção: </strong>Pagamento, decadência, prescrição, compensação, remissão.</p></div><div><p><strong>SEGURIDADE E CUSTEIO</strong></p><p><strong>Tripé: </strong>Saúde (todos), Assistência (quem precisar), Previdência (contributiva).<br><strong>Obrigatórios: </strong>Empregado, Doméstico, Contribuinte Individual, Avulso e Segurado Especial.<br><strong>Noventena: </strong>90 dias para custeio.</p></div></div><p><strong>SUSPENSÃO = MO-DE-RE-CO-PA | EXCLUSÃO = ISENÇÃO E ANISTIA | REMISSÃO = EXTINÇÃO (PERDÃO)</strong></p><div class=\"mapa-grid\"><div><p><strong>EXEMPLO</strong></p><p>Uma lei estadual perdoa multas de infrações tributárias já ocorridas (antes do lançamento): trata-se de <strong>Anistia </strong>(exclusão). Se perdoar o próprio tributo já lançado, é <strong>Remissão </strong>(extinção).</p></div><div><p><strong>CUIDADO COM A PEGADINHA</strong></p><p>\"A isenção dispensa o contribuinte de entregar declarações fiscais.\" <strong>Errado: </strong>nem suspensão nem exclusão dispensam as <strong>obrigações acessórias</strong>.<br><strong>Salário-maternidade </strong>integra o salário de contribuição.</p></div><div><p><strong>NA PRÁTICA (FGV)</strong></p><p><strong>Decadência vs. Prescrição:</strong><br>• <strong>Decadência (5 anos): </strong>prazo para o Fisco lançar o tributo.<br>• <strong>Prescrição (5 anos): </strong>prazo para o Fisco ajuizar a execução fiscal.</p></div></div><div class=\"mapa-grid\"><div><p><strong>PASSO MENTAL</strong></p><p><strong>1. </strong>A imunidade da CF fala de imposto ou taxa? → Só <strong>impostos</strong>.<br><strong>2. </strong>É contribuição para Seguridade? → Só <strong>90 dias</strong>.<br><strong>3. </strong>Houve parcelamento ou recurso? → <strong>Suspensão</strong>.<br><strong>4. </strong>É perdão de multa antes do lançamento? → <strong>Anistia</strong>.<br><strong>5. </strong>É benefício novo na Previdência? → Exige <strong>fonte de custeio</strong>.</p></div><div><p><strong>LEMBRETE RÁPIDO</strong></p><p><strong>TEORIA PENTAPARTIDA: </strong>Impostos, Taxas, Cont.<br>Melhoria, Emp. Compulsório, Cont. Especiais.<br><strong>ART. 135 CTN: </strong>sócio responde por excesso de poder ou infração à lei.<br><strong>SÚMULA 430 STJ: </strong>mero inadimplemento não redireciona ao sócio.<br><strong>EMPRESA (RGPS): </strong>20% + RAT (1%, 2% ou 3%).</p></div></div><p><strong>PARA FIXAR: </strong>☐ Princípios, Imunidades e Exceções ☐ MO-DE-RE-CO-PA, IS-AN e Extinção ☐ Seguridade, Segurados e Custeio</p>"
  }
 ],
 "e5-legislacao": [
  {
   "id": "pdf-leg-0",
   "heading": "Legislação • Introdução",
   "body": "<ul><li><strong>APOSTILA 09 • CONHECIMENTOS ESPECÍFICOS (PESO 2)</strong></li></ul><p><strong>Legislação Tributária Federal — FGV</strong></p><p><strong>Cargo: </strong>Analista-Tributário da Receita Federal do Brasil | <strong>Banca: </strong>Fundação Getulio Vargas (FGV)</p><ul><li><strong>Foco da banca na Legislação Tributária: </strong>Diferente do Direito Tributário (que trata de princípios e normas gerais do CTN), esta disciplina cobra as <strong>regras específicas dos tributos federais </strong>(IR, IPI, PIS/Cofins, IOF, ITR), o <strong>Simples Nacional </strong>e o <strong>Processo Administrativo Fiscal (Decreto nº 70.235/1972)</strong>.</li></ul>"
  },
  {
   "id": "pdf-leg-1",
   "heading": "Legislação • 1. Imposto de Renda: IRPF e IRPJ",
   "body": "<p>O Imposto sobre a Renda e Proventos de Qualquer Natureza (art. 153, III, CF/88) orienta-se pelos critérios da <strong>generalidade </strong>(abrange todos os contribuintes), <strong>universalidade </strong>(atinge todas as rendas e proventos) e <strong>progressividade </strong>(alíquotas maiores para quem tem maior capacidade contributiva).</p><ul><li><strong>IRPF (Pessoa Física): </strong>incidência mensal e ajuste anual. Permite optar pela <strong>declaração simplificada </strong>(desconto padrão de 20%, limitado ao teto legal) ou <strong>completa </strong>(deduções legais como saúde, educação, dependentes e previdência oficial).</li><li><strong>IRPJ (Pessoa Jurídica): </strong>pode ser apurado pelo <strong>Lucro Real </strong>(obrigatório para grandes empresas, instituições financeiras e lucros no exterior; base no lucro líquido ajustado por adições, exclusões e compensações no LALUR), <strong>Lucro Presumido </strong>(base percentual presumida sobre a receita bruta) ou <strong>Lucro Arbitrado</strong>.</li><li><strong>Alíquotas do IRPJ e Adicional: </strong>alíquota básica de <strong>15% </strong>sobre o lucro tributável, mais adicional de <strong>10% </strong>sobre a parcela que exceder R$ 20.000,00 por mês (ou R$ 60.000,00 no trimestre).</li></ul><div class=\"nota\"><b>⚠️ Atualização:</b> A <b>Lei 15.270/2025</b> trouxe, desde 2026, isenção do IRPF até R$ 5.000 mensais (com redução parcial até R$ 7.350) e tributação mínima para altas rendas.</div>"
  },
  {
   "id": "pdf-leg-2",
   "heading": "Legislação • 2. IPI e Contribuições Sociais (PIS/Cofins e CSLL)",
   "body": "<p>Os tributos federais sobre o consumo e o faturamento têm grande peso na arrecadação e na fiscalização exercida pela Receita Federal.</p><div class=\"tabela\"><table><tr><td><strong>Tributo</strong></td><td><strong>Características e Fato Gerador</strong></td><td><strong>Regra de Ouro na Prova</strong></td></tr><tr><td><strong>IPI</strong> (Imposto sobre Produtos Industrializados)</td><td>Imposto <strong>seletivo </strong>(em função da essencialidade) e <strong>não cumulativo</strong>. Incide no desembaraço aduaneiro de produto estrangeiro e na saída do estabelecimento industrial.</td><td>Respeita apenas a <strong>noventena </strong>(90 dias); pode ter alíquota alterada por decreto.</td></tr><tr><td><strong>PIS / Cofins</strong> (Contribuições sobre Receita)</td><td>Regime <strong>cumulativo </strong>(em regra Lucro Presumido): PIS 0,65% e Cofins 3%. Regime <strong>não cumulativo </strong>(em regra Lucro Real): PIS 1,65% e Cofins 7,6%.</td><td>No regime não cumulativo, permite descontar créditos sobre insumos, energia e aluguéis pagos a PJ.</td></tr></table></div><div class=\"tabela\"><table><tr><td><strong>Tributo</strong></td><td><strong>Características e Fato Gerador</strong></td><td><strong>Regra de Ouro na Prova</strong></td></tr><tr><td><strong>CSLL</strong> (Contribuição Social sobre o Lucro Líquido)</td><td>Incidência sobre o lucro das pessoas jurídicas para financiar a Seguridade Social. Segue as mesmas formas de apuração do IRPJ (Real, Presumido ou Arbitrado).</td><td>Alíquota geral de <strong>9% </strong>(instituições financeiras têm alíquotas diferenciadas).</td></tr></table></div><div class=\"nota\"><b>⚠️ Atualização:</b> A <b>CBS</b> substituirá PIS e Cofins. O início foi adiado para <b>1º/3/2027</b> (acordo homologado no STF em 21/12/2026, ainda sujeito a referendo do Plenário), junto com o Imposto Seletivo. Até lá vale o regime atual. Com a reforma, o IPI cai a zero para a maioria dos produtos.</div>"
  },
  {
   "id": "pdf-leg-3",
   "heading": "Legislação • 3. Simples Nacional (LC nº 123/2006)",
   "body": "<p>Regime tributário diferenciado, simplificado e favorecido aplicável às <strong>Microempresas (ME) </strong>e <strong>Empresas de Pequeno Porte (EPP)</strong>, mediante recolhimento unificado em documento único (DAS).</p><ul><li><strong>Limites de Receita Bruta Anual: ME </strong>até R$ 360.000,00; <strong>EPP </strong>acima de R$ 360.000,00 até R$ 4.800.000,00.</li><li><strong>Tributos abrangidos pelo Simples (em regra): </strong>IRPJ, CSLL, PIS/Pasep, Cofins, IPI, CPP (INSS patronal), ICMS e ISS.</li><li><strong>Vedações ao ingresso: </strong>não podem optar empresas com sócio pessoa jurídica, sociedades por ações (S.A.), cooperativas (salvo consumo) ou que possuam débitos exigíveis com o INSS ou Fazendas Públicas.</li></ul>"
  },
  {
   "id": "pdf-leg-4",
   "heading": "Legislação • 4. Processo Administrativo Fiscal (Decreto nº 70.235/1972)",
   "body": "<p>O PAF regula a constituição do crédito tributário por meio de Auto de Infração ou Notificação de Lançamento e o julgamento administrativo das impugnações apresentadas pelo contribuinte.</p><ul><li><strong>Prazos essenciais: </strong>o contribuinte tem <strong>30 dias </strong>contados da ciência do auto de infração para apresentar <strong>Impugnação </strong>(que instaura a fase litigiosa e suspende a exigibilidade do crédito). Da decisão de 1ª instância (DRJ), cabe <strong>Recurso Voluntário </strong>em <strong>30 dias </strong>para o <strong>CARF </strong>(Conselho Administrativo de Recursos Fiscais).</li><li><strong>Contagem de prazos: </strong>em dias corridos, excluindo o dia do começo e incluindo o do vencimento; só se iniciam ou vencem em dia de expediente normal na repartição.</li><li><strong>Efeito das nulidades: </strong>são nulos os atos e termos lavrados por pessoa incompetente e os despachos/decisões proferidos por autoridade incompetente ou com preterição do direito de defesa.</li></ul><div class=\"nota\"><b>⚠️ Atualização:</b> Desde a <b>LC 227/2026</b>, impugnação e recurso voluntário têm <b>20 dias úteis</b> (não mais 30 dias corridos), com suspensão dos prazos de 20/12 a 20/1. Isso vale também para o Mapa abaixo.</div>"
  },
  {
   "id": "pdf-leg-5",
   "heading": "Legislação • Mapa da Aprovação",
   "body": "<p><strong>MAPA DA APROVAÇÃO • RECEITA FEDERAL (ANALISTA-TRIBUTÁRIO)</strong></p><p><strong>MAPA 09 • LEGISLAÇÃO TRIBUTÁRIA FEDERAL (BANCA FGV — PESO 2)</strong></p><p><strong>IR, IPI, PIS/Cofins, Simples Nacional e PAF</strong></p><p><strong>Regras práticas dos tributos federais e do contencioso administrativo</strong></p><div class=\"mapa-grid\"><div><p><strong>CONCEITO-CHAVE</strong></p><p>A Legislação Tributária foca nas <strong>regras operacionais</strong> dos tributos federais: critérios do <strong>IR</strong>, não cumulatividade do <strong>IPI e PIS/Cofins</strong>, limites do <strong>Simples Nacional </strong>e prazos do <strong>PAF</strong>.</p></div><div><p><strong>IDEIA CENTRAL</strong></p><p><strong>Atenção aos números e prazos. </strong>A FGV adora trocar as alíquotas de PIS/Cofins cumulativo vs. não cumulativo, os limites de ME/EPP e os prazos de 30 dias no Decreto nº 70.235/72.</p></div></div><div class=\"mapa-grid\"><div><p><strong>IRPF, IRPJ E CSLL</strong></p><p><strong>IR (critérios): </strong>generalidade, universalidade e progressividade.<br><strong>IRPJ: </strong>15% + adicional de <strong>10% </strong>acima de R$ 20 mil/mês (ou R$ 60 mil/trim.).<br><strong>CSLL: </strong>alíquota geral de <strong>9%</strong>.</p></div><div><p><strong>IPI E PIS/COFINS</strong></p><p><strong>IPI: </strong>seletivo e não cumulativo; alíquota por decreto; só noventena.<br><strong>PIS/Cofins Cumulativo: </strong>0,65% e 3%.<br><strong>PIS/Cofins Não Cumulativo: </strong>1,65% e 7,6%.</p></div><div><p><strong>SIMPLES E PAF</strong></p><p><strong>ME: </strong>até R$ 360 mil/ano.<br><strong>EPP: </strong>R$ 360 mil a R$ 4,8 mi/ano.<br><strong>PAF (Dec. 70.235/72):</strong><br>• Impugnação (DRJ): <strong>30 dias</strong>.<br>• Recurso Voluntário (CARF): <strong>30 dias</strong>.</p></div></div><p><strong>IRPJ = 15% + 10% (EXCEDENTE) | PIS/COFINS NÃO CUMULATIVO = 1,65% / 7,6% | PAF = 30 DIAS</strong></p><div class=\"mapa-grid\"><div><p><strong>EXEMPLO</strong></p><p>Empresa no Lucro Real apura lucro de R$ 80.000 no mês:<br><strong>IRPJ base: </strong>15% × 80 mil = 12 mil.<br><strong>Adicional: </strong>10% × (80 mil − 20 mil) = 6 mil.<br><strong>Total: </strong>R$ 18.000.</p></div><div><p><strong>CUIDADO COM A PEGADINHA</strong></p><p>\"Sociedade por ações (S.A.) de pequeno faturamento pode optar pelo Simples Nacional.\" <strong>Errado: </strong>S.A. é expressamente <strong>vedada </strong>pela LC 123/2006.<br>No PAF, a <strong>impugnação tempestiva</strong> suspende a exigibilidade do crédito.</p></div><div><p><strong>NA PRÁTICA (FGV)</strong></p><p><strong>LALUR (Lucro Real):</strong><br>• Livro de Apuração do Lucro Real.<br>• Ajusta o lucro líquido contábil por <strong>adições, exclusões e compensações</strong>.<br>Compensação de prejuízo fiscal:<br>limite de 30% do lucro líquido ajustado.</p></div></div><div class=\"mapa-grid\"><div><p><strong>PASSO MENTAL</strong></p><p><strong>1. </strong>No IRPJ, calcule primeiro os <strong>15% </strong>e depois o adicional de <strong>10%</strong>.<br><strong>2. </strong>Em PIS/Cofins, veja se o regime é cumulativo ou não cumulativo.<br><strong>3. </strong>No Simples, confira se há <strong>vedação legal </strong>(ex.: S.A. ou sócio PJ).<br><strong>4. </strong>No PAF, cheque se o prazo de <strong>30 dias </strong>respeitou dia útil.<br><strong>5. </strong>Em IPI, lembre que não há anterioridade anual (só <strong>noventena</strong>).</p></div><div><p><strong>LEMBRETE RÁPIDO</strong></p><p><strong>DESCONTO SIMPLIFICADO (IRPF): </strong>20% (com teto).<br><strong>DRJ: </strong>1ª instância administrativa federal.<br><strong>CARF: </strong>2ª instância administrativa federal.<br><strong>ATO NULO (PAF): </strong>autoridade incompetente ou cerceamento de defesa.<br><strong>IPI: </strong>seletivo conforme essencialidade.</p></div></div><p><strong>PARA FIXAR: </strong>☐ IRPF, IRPJ (15% + 10%) e CSLL ☐ IPI e PIS/Cofins (alíquotas) ☐ Simples Nacional (ME/EPP) e prazos do PAF</p>"
  }
 ],
 "e6-previdenciario": [
  {
   "id": "pdf-trib-4",
   "heading": "Tributário e Previdenciário • 4. Direito Previdenciário: Seguridade Social e Princípios",
   "body": "<p>A Seguridade Social compreende um conjunto integrado de ações de iniciativa dos Poderes Públicos e da sociedade destinadas a assegurar os direitos relativos à <strong>Saúde </strong>(para todos, independe de contribuição), <strong>Previdência Social </strong>(caráter contributivo e filiação obrigatória) e <strong>Assistência Social </strong>(a quem dela necessitar, independe de contribuição).</p><ul><li><strong>Princípio da Solidariedade e Pré-existência do Custeio: </strong>nenhum benefício ou serviço da seguridade social poderá ser criado, majorado ou estendido sem a correspondente fonte de custeio total (art. 195, § 5º, CF).</li><li><strong>Segurados Obrigatórios do RGPS (art. 12, Lei nº 8.212/1991): </strong>Empregado, Empregado Doméstico, Contribuinte Individual, Trabalhador Avulso e Segurado Especial (produtor rural em regime de economia familiar). O <strong>segurado facultativo </strong>(ex.: estudante, dona de casa) não exerce atividade remunerada, mas opta por contribuir.</li></ul>"
  },
  {
   "id": "pdf-trib-5",
   "heading": "Tributário e Previdenciário • 5. Custeio Previdenciário e Salário de Contribuição",
   "body": "<p>O financiamento da Seguridade Social é realizado por toda a sociedade, mediante recursos dos orçamentos dos entes federativos e das <strong>contribuições sociais </strong>(art. 195, CF): do empregador/empresa (folha de salários, receita/faturamento e lucro), do trabalhador e segurados, sobre a receita de concursos de prognósticos e do importador de bens ou serviços do exterior.</p><ul><li><strong>Contribuições das Empresas: </strong>regra geral de 20% sobre a folha de salários e remunerações pagas a segurados empregados, avulsos e contribuintes individuais, acrescida do RAT/SAT (1%, 2% ou 3% conforme grau de risco ambiental).</li><li><strong>Parcelas que NÃO integram o salário de contribuição (art. 28, § 9º, Lei 8.212/91): </strong>benefícios previdenciários (salvo salário-maternidade), aviso prévio indenizado, vale-transporte na forma da lei, diárias de viagem, ajuda de custo em parcela única e participação nos lucros ou resultados (PLR) paga conforme a lei específica.</li></ul><div class=\"nota\"><b>⚠️ Atualização:</b> O STF (Tema 72) afastou a contribuição <b>patronal</b> sobre o salário-maternidade.</div><div class=\"nota\"><b>➕ Complemento (não está no PDF):</b> O RAT incide sobre remunerações de empregados e avulsos, não de contribuintes individuais.</div>"
  }
 ],
 "e7-aduaneira": [
  {
   "id": "pdf-adu-0",
   "heading": "Aduaneira • Introdução",
   "body": "<ul><li><strong>APOSTILA 10 • CONHECIMENTOS ESPECÍFICOS (22 QUESTÕES — PESO 2)</strong></li></ul><p><strong>Legislação Aduaneira — FGV</strong></p><p><strong>Cargo: </strong>Analista-Tributário da Receita Federal do Brasil | <strong>Banca: </strong>Fundação Getulio Vargas (FGV)</p><ul><li><strong>Matéria de maior peso individual: </strong>Com <strong>22 questões de peso 2</strong>, Legislação Aduaneira é o grande divisor de águas para Analista-Tributário. O foco da FGV recai sobre o <strong>Regulamento Aduaneiro (Decreto nº 6.759/2009)</strong>: jurisdição aduaneira, tributos no comércio exterior (II/IE), despacho e canais de parametrização, regimes aduaneiros especiais, valoração aduaneira e penalidades (perdimento).</li></ul>"
  },
  {
   "id": "pdf-adu-1",
   "heading": "Aduaneira • 1. Jurisdição Aduaneira (Território e Zonas)",
   "body": "<p>O <strong>território aduaneiro </strong>compreende todo o território nacional e divide-se em duas zonas para fins de controle e fiscalização pela Receita Federal:</p><ul><li><strong>Zona Primária: </strong>a área terrestre ou aquática, contínua ou descontínua, nos <strong>portos alfandegados</strong>; a área terrestre nos <strong>aeroportos alfandegados</strong>; e a área terrestre que compreende os <strong>pontos de fronteira alfandegados</strong>.</li><li><strong>Zona Secundária: </strong>a parte restante do território aduaneiro, nela incluídas as águas territoriais e o espaço aéreo correspondente.</li><li><strong>Portos Secos (EADI): </strong>recintos alfandegados de uso público situados na <strong>zona secundária</strong>, onde são executadas operações de movimentação, armazenagem e despacho aduaneiro.</li></ul>"
  },
  {
   "id": "pdf-adu-2",
   "heading": "Aduaneira • 2. Imposto de Importação (II) e Imposto de Exportação (IE)",
   "body": "<p>O II e o IE possuem forte função <strong>extrafiscal </strong>(regulatória do comércio exterior), podendo ter suas alíquotas alteradas pelo Poder Executivo (não se sujeitam à legalidade estrita nem às anterioridades anual e nonagesimal).</p><div class=\"tabela\"><table><tr><td><strong>Aspecto</strong></td><td><strong>Imposto de Importação (II)</strong></td><td><strong>Imposto de Exportação (IE)</strong></td></tr><tr><td><strong>Fato Gerador</strong></td><td>Entrada de mercadoria estrangeira no território aduaneiro.</td><td>Saída de mercadoria nacional ou nacionalizada do território aduaneiro.</td></tr><tr><td><strong>Momento do Fato Gerador</strong></td><td>Regra geral: <strong>data do registro da DI</strong> (Declaração de Importação).</td><td>Data da expedição da guia ou <strong>registro da DU-E </strong>(Declaração Única de Exportação).</td></tr><tr><td><strong>Base de Cálculo</strong></td><td>Alíquota ad valorem: <strong>valor aduaneiro</strong> (art. VII do GATT — em regra, valor CIF).</td><td>Preço normal que o produto alcançaria em venda em condições de livre concorrência.</td></tr><tr><td><strong>Alíquota Específica</strong></td><td>Quantidade de mercadoria expressa na unidade de medida indicada na tarifa.</td><td>Quantidade de mercadoria exportada expressa na unidade legal.</td></tr></table></div>"
  },
  {
   "id": "pdf-adu-3",
   "heading": "Aduaneira • 3. Despacho Aduaneiro e Canais de Parametrização",
   "body": "<p>O <strong>despacho de importação </strong>é o procedimento mediante o qual é verificada a exatidão dos dados declarados pelo importador em relação à mercadoria importada, aos documentos apresentados e à legislação específica, com vistas ao seu <strong>desembaraço aduaneiro </strong>(ato que conclui a conferência e autoriza a entrega da mercadoria).</p><ul><li><strong>Canal Verde: </strong>o sistema registra o desembaraço automático da mercadoria, dispensados o exame documental e a verificação física.</li><li><strong>Canal Amarelo: </strong>exige o <strong>exame documental</strong>; não sendo constatada irregularidade, efetua-se o desembaraço, dispensada a verificação física.</li><li><strong>Canal Vermelho: </strong>exige o <strong>exame documental </strong>e a <strong>verificação física </strong>da mercadoria antes do desembaraço.</li><li><strong>Canal Cinza: </strong>exige exame documental, verificação física e aplicação de <strong>procedimento especial de controle aduaneiro</strong>, para verificar elementos indiciários de fraude (especialmente subfaturamento ou interposição fraudulenta).</li></ul><div class=\"nota\"><b>⚠️ Atualização:</b> A <b>Duimp</b> vem substituindo a DI. Pelo cronograma da Receita e da Secex, o desligamento final da DI foi marcado para 10/12/2026, com exceções. A regra “fato gerador = registro da DI” deve ser lida considerando a declaração de importação hoje usada (Duimp). Vale também para o Mapa.</div>"
  },
  {
   "id": "pdf-adu-4",
   "heading": "Aduaneira • 4. Regimes Aduaneiros Especiais",
   "body": "<p>Os regimes aduaneiros especiais permitem a entrada ou saída de mercadorias com <strong>suspensão ou isenção de tributos</strong>, por prazo determinado, visando incentivar exportações, logística ou eventos específicos.</p><div class=\"tabela\"><table><tr><td><strong>Regime Especial</strong></td><td><strong>Finalidade Principal</strong></td><td><strong>Característica-Chave</strong></td></tr><tr><td><strong>Trânsito Aduaneiro</strong></td><td>Transporte de mercadoria sob controle aduaneiro, de um ponto a outro do território aduaneiro, com suspensão de tributos.</td><td>Permite levar a carga da zona primária para um Porto Seco.</td></tr><tr><td><strong>Admissão Temporária</strong></td><td>Importação de bens que devem permanecer no país por prazo fixado (ex.: feiras, shows, testes).</td><td>Suspensão total ou pagamento proporcional ao tempo.</td></tr><tr><td><strong>Drawback</strong></td><td>Incentivo à exportação: suspende, isenta ou restitui tributos de insumos usados em produto a ser exportado.</td><td>Modalidades: Suspensão, Isenção e Restituição.</td></tr><tr><td><strong>Entreposto Aduaneiro</strong></td><td>Permite armazenagem de mercadoria em recinto alfandegado com suspensão de tributos (na importação ou exportação).</td><td>Suspensão do pagamento durante a permanência.</td></tr><tr><td><strong>RECOF</strong></td><td>Importação/aquisição interna de peças para industrialização de produtos destinados à exportação ou mercado interno.</td><td>Forte controle informatizado de estoques.</td></tr></table></div><div class=\"nota\"><b>➕ Complemento (não está no PDF):</b> Há outros regimes especiais no Regulamento Aduaneiro, como a exportação temporária.</div>"
  },
  {
   "id": "pdf-adu-5",
   "heading": "Aduaneira • 5. Valoração Aduaneira e Penalidades (Perdimento)",
   "body": "<p>A <strong>Valoração Aduaneira </strong>segue o Acordo de Valoração Aduaneira (AVA/GATT), composto por <strong>seis métodos sucessivos </strong>(só se passa ao próximo se não for possível aplicar o anterior): <strong>1º </strong>Valor de Transação (regra geral); <strong>2º </strong>Mercadorias Idênticas; <strong>3º </strong>Mercadorias Similares; <strong>4º </strong>Valor Dedutivo; <strong>5º</strong> Valor Computado; <strong>6º </strong>Último Recurso (critério razoável). O 4º e o 5º métodos podem ser invertidos a pedido do importador.</p><p><strong>Pena de Perdimento: </strong>é a mais severa penalidade administrativa aduaneira, aplicada em hipóteses graves como dano ao erário, contrabando, descaminho, ocultação do sujeito passivo/real adquirente (interposição fraudulenta), falsificação de documentos e mercadoria abandonada. No Brasil, o perdimento aplica-se à mercadoria, ao veículo transportador (quando em conluio/infração) e à moeda excedente não declarada.</p><div class=\"nota\"><b>➕ Complemento (não está no PDF):</b> No Brasil, a inversão do 4º com o 5º método depende também da concordância da autoridade aduaneira (reserva ao Acordo de Valoração).</div>"
  },
  {
   "id": "pdf-adu-6",
   "heading": "Aduaneira • Mapa da Aprovação",
   "body": "<p><strong>MAPA DA APROVAÇÃO • RECEITA FEDERAL (ANALISTA-TRIBUTÁRIO)</strong></p><p><strong>MAPA 10 • LEGISLAÇÃO ADUANEIRA (22 QUESTÕES — PESO 2)</strong></p><p><strong>Jurisdição, Despacho, Regimes e Valoração</strong></p><p><strong>O núcleo do Decreto nº 6.759/2009 para gabaritar as 22 questões</strong></p><div class=\"mapa-grid\"><div><p><strong>CONCEITO-CHAVE</strong></p><p>O Regulamento Aduaneiro controla a entrada e saída de bens no território nacional por meio da <strong>zona primária e secundária</strong>, do <strong>despacho (DI/DU-E) </strong>e dos <strong>regimes especiais</strong>.</p></div><div><p><strong>IDEIA CENTRAL</strong></p><p><strong>Atenção aos detalhes de prova: </strong>diferencie os <strong>4 canais</strong>, lembre que <strong>Porto Seco fica na zona secundária </strong>e memorize a ordem dos <strong>6 métodos de valoração </strong>(e a inversão do 4º com o 5º).</p></div></div><div class=\"mapa-grid\"><div><p><strong>JURISDIÇÃO E II / IE</strong></p><p><strong>Zona Primária: </strong>portos, aeroportos e pontos de fronteira alfandegados.<br><strong>Zona Secundária: </strong>restante do território (inclui <strong>Porto Seco / EADI</strong>).<br><strong>Fato Gerador II: </strong>registro da <strong>DI</strong>.<br><strong>Extrafiscais: </strong>II e IE (sem anterioridade).</p></div><div><p><strong>CANAIS DE PARAMETRIZAÇÃO</strong></p><p><strong>Verde: </strong>desembaraço automático.<br><strong>Amarelo: </strong>só exame documental.<br><strong>Vermelho: </strong>exame documental + verificação física.<br><strong>Cinza: </strong>documental + física + <strong>procedimento especial </strong>(fraude).</p></div><div><p><strong>REGIMES E VALORAÇÃO</strong></p><p><strong>Drawback: </strong>Suspensão, Isenção e Restituição.<br><strong>Valoração (6 métodos):</strong><br>1. Transação; 2. Idênticas; 3. Similares; 4. Dedutivo; 5. Computado; 6. Último recurso.<br>(4º e 5º podem inverter!)</p></div></div><p><strong>PORTO SECO = ZONA SECUNDÁRIA | CINZA = PROCEDIMENTO ESPECIAL | 4º E 5º MÉTODOS = INVERSÍVEIS</strong></p><div class=\"mapa-grid\"><div><p><strong>EXEMPLO</strong></p><p>Empresa importa insumos com <strong>suspensão </strong>de II, IPI e PIS/Cofins para fabricar calçados que serão exportados.<br>Regime aplicado: <strong>Drawback Suspensão</strong>.</p></div><div><p><strong>CUIDADO COM A PEGADINHA</strong></p><p>\"O Porto Seco (EADI) localiza-se na zona primária.\" <strong>Errado: </strong>o Porto Seco fica sempre na <strong>zona secundária</strong>.<br>\"O canal vermelho dispensa o exame documental.\" <strong>Errado: </strong>exige documental <strong>e </strong>físico.</p></div><div><p><strong>NA PRÁTICA (FGV)</strong></p><p><strong>Pena de Perdimento:</strong><br>• Dano ao erário; • Contrabando / descaminho; • Interposição fraudulenta; • Mercadoria abandonada.<br>Independe de intenção (responsabilidade objetiva na infração).</p></div></div><div class=\"mapa-grid\"><div><p><strong>PASSO MENTAL</strong></p><p><strong>1. </strong>A carga está no porto ou num Porto Seco? → Primária vs. Secundária.<br><strong>2. </strong>Quando ocorre o fato gerador do II? → Registro da <strong>DI</strong>.<br><strong>3. </strong>Tem suspeita de fraude de preço? → <strong>Canal Cinza</strong>.<br><strong>4. </strong>Insumo importado para exportar produto final? → <strong>Drawback</strong>.<br><strong>5. </strong>Ordem de valoração: 1º ao 6º (pode inverter 4º e 5º).</p></div><div><p><strong>LEMBRETE RÁPIDO</strong></p><p><strong>DESEMBARAÇO: </strong>ato final que libera a mercadoria.<br><strong>TRÂNSITO ADUANEIRO: </strong>transporte com suspensão de tributos.<br><strong>ADMISSÃO TEMPORÁRIA: </strong>permanência por prazo certo.<br><strong>II E IE: </strong>alíquota alterável por decreto (sem noventena).<br><strong>VALORAÇÃO (1º MÉTODO): </strong>valor de transação (CIF).</p></div></div><p><strong>PARA FIXAR: </strong>☐ Zona Primária x Secundária (Porto Seco) ☐ 4 Canais e Regimes Especiais ☐ 6 Métodos de Valoração e Perdimento</p>"
  }
 ]
};
const NEW_MODULES = [
 {
  "id": "e3-tributario",
  "group": "especificos",
  "stepNumber": "E2",
  "moduleTitle": "Módulo II • Específico 02",
  "shortTitle": "Tributário",
  "subtitle": "Tributos, Princípios e Imunidades",
  "discipline": "Direito Tributário",
  "estimatedTime": "leitura ativa",
  "intro": ""
 },
 {
  "id": "e4-credito",
  "group": "especificos",
  "stepNumber": "E3",
  "moduleTitle": "Módulo II • Específico 03",
  "shortTitle": "Crédito Tributário",
  "subtitle": "Obrigação, Responsabilidade e Crédito",
  "discipline": "Direito Tributário (CTN)",
  "estimatedTime": "leitura ativa",
  "intro": ""
 },
 {
  "id": "e5-legislacao",
  "group": "especificos",
  "stepNumber": "E4",
  "moduleTitle": "Módulo II • Específico 04",
  "shortTitle": "Legislação Trib.",
  "subtitle": "IR, IPI, PIS/Cofins, Simples e PAF",
  "discipline": "Legislação Tributária",
  "estimatedTime": "leitura ativa",
  "intro": ""
 },
 {
  "id": "e6-previdenciario",
  "group": "especificos",
  "stepNumber": "E5",
  "moduleTitle": "Módulo II • Específico 05",
  "shortTitle": "Previdenciário",
  "subtitle": "Seguridade Social e Custeio",
  "discipline": "Direito Previdenciário",
  "estimatedTime": "leitura ativa",
  "intro": ""
 },
 {
  "id": "e7-aduaneira",
  "group": "especificos",
  "stepNumber": "E6",
  "moduleTitle": "Módulo II • Específico 06",
  "shortTitle": "Aduaneira",
  "subtitle": "Jurisdição, II/IE, Despacho, Regimes, Valoração e Perdimento",
  "discipline": "Legislação Aduaneira",
  "estimatedTime": "leitura ativa",
  "intro": ""
 }
];

// Junta o conteúdo dos PDFs aos módulos
STUDY_TOPICS.push(...NEW_MODULES);
STUDY_TOPICS.forEach((m) => {
  const antigas = (m.sections || []).map((s) => ({ ...s, heading: `Complemento (já estava no caderno) • ${s.heading}` }));
  m.oldIds = antigas.map((s) => s.id);
  m.sections = [...(PDF_SECTIONS[m.id] || []), ...antigas];
});

const STORAGE_KEY = 'caderno_rfb_progresso_v1';
let state = {
  completedModules: [],
  checkedTopics: {},
  currentGroup: 'basicos',
  currentModuleId: 'bas1-port-ingles',
};

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    state.completedModules = Array.isArray(saved.completedModules) ? saved.completedModules : [];
    state.checkedTopics = saved.checkedTopics && typeof saved.checkedTopics === 'object' ? saved.checkedTopics : {};
    STUDY_TOPICS.forEach((m) => m.oldIds.forEach((id, i) => {
      const k = `${m.id}:${i}`;
      if (k in state.checkedTopics) { state.checkedTopics[id] = state.checkedTopics[k]; delete state.checkedTopics[k]; }
    }));
  } catch {
    state.completedModules = [];
    state.checkedTopics = {};
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({
    completedModules: state.completedModules,
    checkedTopics: state.checkedTopics,
  }));
}

function showToast(msg) {
  const box = document.getElementById('toast-box');
  const text = document.getElementById('toast-msg');
  if (!box || !text) return;
  text.textContent = msg;
  box.classList.remove('opacity-0', 'translate-y-3');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    box.classList.add('opacity-0', 'translate-y-3');
  }, 2400);
}

function updateProgressUI() {
  const total = STUDY_TOPICS.length;
  const done = state.completedModules.length;
  const pct = Math.round((done / total) * 100);
  const progressText = document.getElementById('progress-text');
  const progressBar = document.getElementById('progress-bar');
  if (progressText) progressText.textContent = `${done}/${total} módulos (${pct}%)`;
  if (progressBar) progressBar.style.width = `${pct}%`;

  const basicosDone = STUDY_TOPICS.filter((m) => m.group === 'basicos' && state.completedModules.includes(m.id)).length;
  const espDone = STUDY_TOPICS.filter((m) => m.group === 'especificos' && state.completedModules.includes(m.id)).length;
  const bBadge = document.getElementById('badge-basicos');
  const eBadge = document.getElementById('badge-especificos');
  if (bBadge) bBadge.textContent = `${basicosDone}/${STUDY_TOPICS.filter((m) => m.group === 'basicos').length}`;
  if (eBadge) eBadge.textContent = `${espDone}/${STUDY_TOPICS.filter((m) => m.group === 'especificos').length}`;

  const checklistItems = document.querySelectorAll('#edital-accordion-container input[type="checkbox"]');
  const totalChecks = checklistItems.length;
  const checkedCount = Array.from(checklistItems).filter((c) => c.checked).length;
  const checkPct = totalChecks ? Math.round((checkedCount / totalChecks) * 100) : 0;
  const cText = document.getElementById('checklist-progress-text');
  const cBar = document.getElementById('checklist-progress-bar');
  if (cText) cText.textContent = `${checkedCount}/${totalChecks} (${checkPct}%)`;
  if (cBar) cBar.style.width = `${checkPct}%`;
}

function setActiveTab(tabKey) {
  const map = {
    guia: document.getElementById('tab-guia'),
    basicos: document.getElementById('tab-basicos'),
    especificos: document.getElementById('tab-especificos'),
    material: document.getElementById('tab-material'),
  };
  Object.entries(map).forEach(([key, el]) => {
    if (!el) return;
    const active = key === tabKey;
    el.classList.toggle('bg-[#feefb8]', active);
    el.classList.toggle('text-[#432f2e]', active);
    el.classList.toggle('font-extrabold', active);
    el.classList.toggle('shadow-sm', active);
    el.classList.toggle('text-[#feefb8]/85', !active);
    el.classList.toggle('font-bold', !active);
  });
}

function renderTimeline(group) {
  const container = document.getElementById('svg-nodes-container');
  const heading = document.getElementById('timeline-heading');
  if (!container) return;

  const list = STUDY_TOPICS.filter((m) => m.group === group);
  if (heading) {
    heading.textContent =
      group === 'especificos'
        ? 'Módulo II: Conhecimentos Específicos (6 Módulos Integrados • Banca FGV)'
        : 'Módulo I: Conhecimentos Básicos (5 Módulos Integrados • Banca FGV)';
  }

  const startX = 140;
  const gap = list.length > 1 ? 880 / (list.length - 1) : 0;

  container.innerHTML = list
    .map((mod, idx) => {
      const cx = startX + idx * gap;
      const isCurrent = mod.id === state.currentModuleId;
      const isDone = state.completedModules.includes(mod.id);
      const fill = isCurrent ? '#432f2e' : isDone ? '#c4dae8' : '#fffdf7';
      const textFill = isCurrent ? '#feefb8' : '#432f2e';
      return `
        <g class="svg-node" onclick="selectModule('${mod.id}')">
          <circle cx="${cx}" cy="95" r="28" fill="${fill}" stroke="#432f2e" stroke-width="3" />
          <text x="${cx}" y="101" text-anchor="middle" fill="${textFill}" font-size="14" font-weight="800">${mod.stepNumber}</text>
          <text x="${cx}" y="148" text-anchor="middle" fill="#432f2e" font-size="12" font-weight="700">${mod.shortTitle}</text>
        </g>
      `;
    })
    .join('');
}

function renderModule(modId) {
  const mod = STUDY_TOPICS.find((m) => m.id === modId);
  const studyContainer = document.getElementById('study-container');
  if (!mod || !studyContainer) return;

  state.currentModuleId = mod.id;
  state.currentGroup = mod.group;
  renderTimeline(mod.group);

  const isDone = state.completedModules.includes(mod.id);
  const scriptText = (typeof AUDIO_SCRIPTS !== 'undefined' && AUDIO_SCRIPTS[mod.id]) || mod.subtitle;

  const sectionsHtml = (mod.sections || [])
    .map(
      (sec) => `
      <section class="bg-[#fffdf7] border-2 border-[#432f2e]/15 rounded-2xl p-6 shadow-sm space-y-3">
        <h3 class="text-lg font-extrabold text-[#432f2e]">${sec.heading}</h3>
        ${sec.body}
      </section>
    `
    )
    .join('');

  const trapsHtml = (mod.fgvTraps || [])
    .map((t) => `<li class="text-sm text-[#432f2e]/90">${t}</li>`)
    .join('');

  const quizHtml = (mod.quiz || [])
    .map(
      (q, qi) => `
      <div class="bg-[#fcfaf2] border border-[#432f2e]/15 rounded-xl p-4 space-y-2.5">
        <p class="text-sm font-bold text-[#432f2e]">${qi + 1}. ${q.question}</p>
        <ul class="space-y-1.5 text-xs sm:text-sm text-[#432f2e]/90 list-disc list-inside">
          ${q.options.map((opt) => `<li>${opt}</li>`).join('')}
        </ul>
        <p class="text-xs font-bold text-[#432f2e] bg-[#feefb8] px-3 py-2 rounded-lg">${q.explanation}</p>
      </div>
    `
    )
    .join('');

  studyContainer.innerHTML = `
    <article class="bg-[#fffdf7] border-2 border-[#c4dae8] rounded-2xl p-6 shadow-sm space-y-4">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div class="flex items-center gap-2 flex-wrap">
          <span class="px-3 py-1 rounded-lg bg-[#432f2e] text-[#feefb8] text-xs font-extrabold">${mod.moduleTitle}</span>
          <span class="text-xs font-mono font-bold text-[#432f2e]/75">${mod.discipline} • ${mod.estimatedTime}</span>
        </div>
        <button
          type="button"
          onclick="toggleModuleCompleted('${mod.id}')"
          class="px-4 py-2 rounded-xl text-xs font-extrabold border-2 transition-all ${
            isDone
              ? 'bg-[#c4dae8] text-[#432f2e] border-[#432f2e]'
              : 'bg-[#feefb8] text-[#432f2e] border-[#432f2e]/30 hover:bg-[#f9e396]'
          }"
        >
          ${isDone ? '✓ Módulo Concluído' : 'Marcar Módulo como Concluído'}
        </button>
      </div>

      <h2 class="text-2xl font-extrabold text-[#432f2e]">${mod.shortTitle} — ${mod.subtitle}</h2>
      ${mod.intro}

      <div class="audio-teacher-bar">
        <div class="audio-teacher-info">
          <span class="audio-wave-badge">🎧</span>
          <span>Roteiro em Áudio da Professora</span>
        </div>
        <div class="audio-teacher-controls">
          <button type="button" class="btn-audio-play" onclick="speakModule('${mod.id}')">▶ Ouvir</button>
          <button type="button" class="btn-audio-stop" onclick="stopSpeech()">■ Parar</button>
        </div>
      </div>
    </article>

    ${sectionsHtml}

    ${mod.svgDiagram ? `<section class="bg-[#fffdf7] border-2 border-[#432f2e]/15 rounded-2xl p-6 shadow-sm space-y-3">
      <h3 class="text-lg font-extrabold text-[#432f2e]">${mod.svgDiagramTitle}</h3>
      ${mod.svgDiagram}
    </section>` : ''}

    ${trapsHtml ? `<section class="bg-[#fffdf7] border-2 border-[#feefb8] rounded-2xl p-6 shadow-sm space-y-3">
      <h3 class="text-lg font-extrabold text-[#432f2e]">Pegadinhas Clássicas da FGV</h3>
      <ul class="space-y-2 list-disc list-inside">${trapsHtml}</ul>
    </section>` : ''}

    ${quizHtml ? `<section class="bg-[#fffdf7] border-2 border-[#c4dae8] rounded-2xl p-6 shadow-sm space-y-3">
      <h3 class="text-lg font-extrabold text-[#432f2e]">Questões Comentadas</h3>
      <div class="space-y-3">${quizHtml}</div>
    </section>` : ''}
  `;
}

function renderChecklistAccordion() {
  const container = document.getElementById('edital-accordion-container');
  if (!container) return;

  container.innerHTML = STUDY_TOPICS.map((mod) => {
    const items = (mod.sections || []);
    const list = items;
    return `
      <div class="accordion-item" data-mod-id="${mod.id}">
        <button type="button" class="accordion-header" onclick="toggleAccordionItem(this)">
          <div>
            <span class="text-xs font-mono font-bold text-[#432f2e]/70">${mod.stepNumber}</span>
            <strong class="ml-2 text-sm font-extrabold text-[#432f2e]">${mod.discipline}</strong>
          </div>
          <span class="accordion-chevron text-[#432f2e] font-extrabold">▾</span>
        </button>
        <div class="accordion-body">
          <div class="space-y-2">
            ${list
              .map(({ id, heading: label }) => {
                const key = id;
                const checked = Boolean(state.checkedTopics[key]);
                return `
                  <label class="checklist-label ${checked ? 'is-checked' : ''}">
                    <input type="checkbox" ${checked ? 'checked' : ''} onchange="toggleChecklistTopic('${key}', this)" />
                    <span class="text-xs sm:text-sm font-semibold text-[#432f2e]">${label}</span>
                  </label>
                `;
              })
              .join('')}
          </div>
        </div>
      </div>
    `;
  }).join('');
}

window.toggleAccordionItem = function toggleAccordionItem(btn) {
  const item = btn.closest('.accordion-item');
  if (item) item.classList.toggle('is-open');
};

window.toggleAllAccordions = function toggleAllAccordions(open) {
  document.querySelectorAll('#edital-accordion-container .accordion-item').forEach((item) => {
    item.classList.toggle('is-open', Boolean(open));
  });
};

window.toggleChecklistTopic = function toggleChecklistTopic(key, input) {
  state.checkedTopics[key] = Boolean(input.checked);
  const label = input.closest('.checklist-label');
  if (label) label.classList.toggle('is-checked', input.checked);
  saveState();
  updateProgressUI();
};

window.toggleModuleCompleted = function toggleModuleCompleted(modId) {
  const idx = state.completedModules.indexOf(modId);
  if (idx >= 0) {
    state.completedModules.splice(idx, 1);
    showToast('Marcação de conclusão removida.');
  } else {
    state.completedModules.push(modId);
    showToast('Módulo marcado como concluído!');
  }
  saveState();
  updateProgressUI();
  renderModule(modId);
};

window.openHomePage = function openHomePage() {
  stopSpeech();
  document.getElementById('panel-material')?.classList.add('hidden');
  document.getElementById('timeline-section')?.classList.add('hidden');
  document.getElementById('study-container')?.classList.add('hidden');
  document.getElementById('home-page-container')?.classList.remove('hidden');
  setActiveTab('guia');
};

window.switchModuleGroup = function switchModuleGroup(group) {
  stopSpeech();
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

  const first = STUDY_TOPICS.find((m) => m.group === group);
  if (first) renderModule(first.id);
};

window.selectModule = function selectModule(modId) {
  stopSpeech();
  document.getElementById('panel-material')?.classList.add('hidden');
  document.getElementById('home-page-container')?.classList.add('hidden');
  document.getElementById('timeline-section')?.classList.remove('hidden');
  document.getElementById('study-container')?.classList.remove('hidden');
  const mod = STUDY_TOPICS.find((m) => m.id === modId);
  if (mod) setActiveTab(mod.group);
  renderModule(modId);
};

window.speakModule = function speakModule(id) {
  const m = STUDY_TOPICS.find((t) => t.id === id);
  speakScript((typeof AUDIO_SCRIPTS !== 'undefined' && AUDIO_SCRIPTS[id]) || m.subtitle);
};

window.speakScript = function speakScript(text) {
  if (!('speechSynthesis' in window)) {
    showToast('Leitura em áudio não suportada neste navegador.');
    return;
  }
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text.replace(/\s+/g, ' ').trim());
  utter.lang = 'pt-BR';
  window.speechSynthesis.speak(utter);
};

window.stopSpeech = function stopSpeech() {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
};

function setupSearch() {
  const input = document.getElementById('search-input');
  const results = document.getElementById('search-results');
  if (!input || !results) return;

  input.addEventListener('input', () => {
    const norm = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const q = norm(input.value.trim());
    if (!q) {
      results.classList.add('hidden');
      results.innerHTML = '';
      return;
    }
    const matches = STUDY_TOPICS.filter((m) => norm([m.shortTitle, m.subtitle, m.discipline,
      ...m.sections.map((s) => s.heading + ' ' + s.body.replace(/<[^>]+>/g, ' '))].join(' ')).includes(q));
    results.innerHTML = matches.length
      ? matches
          .map(
            (m) => `
            <button type="button" onclick="selectModule('${m.id}'); document.getElementById('search-results').classList.add('hidden');" class="w-full text-left px-3.5 py-2.5 text-xs font-bold text-[#432f2e] hover:bg-[#feefb8] border-b border-[#432f2e]/10 last:border-b-0">
              ${m.stepNumber} • ${m.shortTitle}
            </button>
          `
          )
          .join('')
      : `<div class="px-3.5 py-2.5 text-xs font-semibold text-[#432f2e]/70">Nenhum resultado encontrado.</div>`;
    results.classList.remove('hidden');
  });
}

document.addEventListener('DOMContentLoaded', () => {
  loadState();
  renderChecklistAccordion();
  updateProgressUI();
  setupSearch();
  document.getElementById('reset-progress-btn')?.addEventListener('click', () => {
    state.completedModules = [];
    state.checkedTopics = {};
    saveState();
    renderChecklistAccordion();
    updateProgressUI();
    showToast('Progresso reiniciado.');
  });
});