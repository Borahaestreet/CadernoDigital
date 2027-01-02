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
        Diferentemente do ENEM, em que a leitura global e sociocultural predomina, a banca <span class="term-hl">FGV</span> trata a <span class="term-hl">Língua Portuguesa</span> como uma prova de precisão lógico-semântica. O examinador avalia sua capacidade de perceber alterações sutis de sentido na <span class="term-hl">reescrita de frases</span>, o valor argumentativo dos <span class="term-hl">conectivos (conjunções e preposições)</span>, a <span class="term-hl">referenciação pronominal</span> e a distinção rigorosa entre <span class="term-hl">tipologias textuais</span>.
      </p>
      <p class="leading-relaxed text-[#432f2e]/90 mt-3">
        Em <span class="term-hl">Língua Inglesa</span>, a FGV apresenta textos autênticos sobre economia, tributação global e comércio exterior, exigindo <span class="term-hl">compreensão inferencial</span> e domínio de <span class="term-hl">falsos cognatos</span>.
      </p>
    `,
    sections: [
      {
        id: 'b1-sec1',
        heading: '1. Língua Portuguesa na FGV: Semântica, Reescrita e Valor dos Conectivos',
        body: `
          <ul class="mt-2.5 space-y-2 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">Reescrita de Frases:</span> Deve manter correção gramatical e sentido lógico original.</li>
            <li><span class="term-hl">Conjunções:</span> Concessivas (<em>embora, conquanto, malgrado, posto que</em>), Causais (<em>visto que, já que, porquanto</em>), Consecutivas e Condicionais.</li>
            <li><span class="term-hl">Coesão:</span> Anáfora, catáfora e emprego correto de <em>este/isto</em> e <em>esse/isso</em>.</li>
          </ul>
        `
      },
      {
        id: 'b1-sec2',
        heading: '2. Língua Inglesa: Estratégia de Leitura Técnica e Conectivos de Contraste',
        body: `
          <ul class="mt-2 space-y-2 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">Linking Words:</span> <em>However, Nevertheless, Nonetheless, Although, Even though, Whereas, While, Despite</em>.</li>
            <li><span class="term-hl">Falsos Cognatos:</span> <em>Tax evasion</em> (sonegação) vs. <em>Tax avoidance</em> (elisão); <em>Customs</em> (aduana); <em>Actually</em> (na verdade).</li>
          </ul>
        `
      }
    ],
    svgDiagramTitle: 'Mapa Semântico FGV: Conectivos Lógicos em Português e Inglês',
    svgDiagram: `
      <svg viewBox="0 0 840 120" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e]">
        <text x="420" y="65" text-anchor="middle" fill="#feefb8" font-size="14" font-weight="800">Concessão (embora/posto que) • Causa (visto que) • Conclusão (portanto)</text>
      </svg>
    `,
    fgvTraps: [
      'A locução "posto que" tem valor CONCESSIVO (equivale a "embora"), e não causal.',
      'Na voz passiva sintética ("Analisam-se os processos fiscais"), o verbo concorda com o sujeito paciente.'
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
    fgvWeight: 'Alta incidência',
    intro: `<p class="leading-relaxed text-[#432f2e]/90">Lógica formal, combinatória, probabilidade e estatística descritiva/inferencial aplicadas à fiscalização.</p>`,
    sections: [
      {
        id: 'b2-sec1',
        heading: '1. Lógica Proposicional e Equivalências',
        body: `<p class="text-[#432f2e]/90 leading-relaxed">A negação de <span class="term-hl">p → q</span> é <span class="term-hl">p ∧ ~q</span>. A contrapositiva equivalente é <span class="term-hl">~q → ~p</span>.</p>`
      }
    ],
    svgDiagramTitle: 'Curva Normal Padrão & Negação de Quantificadores',
    svgDiagram: `<svg viewBox="0 0 840 120" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e]"><text x="420" y="65" text-anchor="middle" fill="#feefb8" font-size="16" font-weight="800">Z = (X - μ) / σ • Negação de "Se P, então Q" = P e não Q</text></svg>`,
    fgvTraps: ['Negar "Todo" com "Nenhum" está errado; use "Algum... não".'],
    quiz: [{ question: '(Estilo FGV) Equivalente a "Se importar sem licença, haverá perdimento":', options: ['Se não importar, não haverá.', 'Se não houver perdimento, não importou sem licença.', 'Importou e não houve.', 'Se houver perdimento, importou.'], correctIndex: 1, explanation: 'Correta: B. Contrapositiva (~q → ~p).' }]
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
    sections: [{ id: 'b3-sec1', heading: '1. Anulação, Revogação e Responsabilidade Civil', body: `<p class="text-[#432f2e]/90 leading-relaxed">Anulação tem efeitos <span class="term-hl">ex tunc</span>; revogação tem efeitos <span class="term-hl">ex nunc</span>.</p>` }],
    svgDiagramTitle: 'Controle dos Atos Administrativos',
    svgDiagram: `<svg viewBox="0 0 840 120" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e]"><text x="420" y="65" text-anchor="middle" fill="#c4dae8" font-size="16" font-weight="800">Anulação (ilegalidade) • Revogação (mérito) • Art. 37, § 6º CF</text></svg>`,
    fgvTraps: ['Pelo Tema 940 do STF, a ação indenizatória é proposta contra o Estado.'],
    quiz: [{ question: '(Estilo FGV) Modalidade para alienar bens apreendidos pela RFB:', options: ['Pregão', 'Concorrência', 'Leilão', 'Diálogo competitivo'], correctIndex: 2, explanation: 'Correta: C. Leilão (maior lance).' }]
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
    sections: [{ id: 'b4-sec1', heading: '1. Orçamento e Estágios da Despesa', body: `<p class="text-[#432f2e]/90 leading-relaxed">Lei nº 4.320/1964: <span class="term-hl">Empenho</span>, <span class="term-hl">Liquidação</span> e <span class="term-hl">Pagamento</span>.</p>` }],
    svgDiagramTitle: 'Ciclo Orçamentário (PPA, LDO, LOA)',
    svgDiagram: `<svg viewBox="0 0 840 120" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e]"><text x="420" y="65" text-anchor="middle" fill="#feefb8" font-size="16" font-weight="800">PPA (4 anos) → LDO (anual) → LOA (anual)</text></svg>`,
    fgvTraps: ['Orçamento público adota regime misto (art. 35, Lei nº 4.320/1964).'],
    quiz: [{ question: '(Estilo FGV) Estágio que confere o direito adquirido do credor:', options: ['Empenho', 'Fixação', 'Liquidação', 'Restos a pagar'], correctIndex: 2, explanation: 'Correta: C. Liquidação.' }]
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
    sections: [{ id: 'b5-sec1', heading: '1. Ordem SQL e Supervisão Humana', body: `<p class="text-[#432f2e]/90 leading-relaxed"><span class="term-hl">WHERE</span> filtra linhas; <span class="term-hl">HAVING</span> filtra grupos agregados.</p>` }],
    svgDiagramTitle: 'Pipeline RAG & Portaria RFB nº 647/2026',
    svgDiagram: `<svg viewBox="0 0 840 120" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e]"><text x="420" y="65" text-anchor="middle" fill="#c4dae8" font-size="16" font-weight="800">FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY</text></svg>`,
    fgvTraps: ['A IA não substitui a supervisão humana na constituição do crédito tributário.'],
    quiz: [{ question: '(Estilo FGV) Cláusula correta para filtrar SUM(imposto_devido) > 50000:', options: ['WHERE', 'HAVING', 'ORDER BY', 'DISTINCT'], correctIndex: 1, explanation: 'Correta: B. HAVING.' }]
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
    intro: `<p class="leading-relaxed text-[#432f2e]/90">Ativo = Passivo + Patrimônio Líquido, sob o <span class="term-hl">Regime de Competência</span>.</p>`,
    sections: [{ id: 'm1-sec1', heading: '1. Natureza das Contas e Balancete de Verificação', body: `<p class="text-[#432f2e]/90 leading-relaxed">Ativo tem natureza devedora; Passivo e PL têm natureza credora.</p>` }],
    svgDiagramTitle: 'Fluxo Contábil',
    svgDiagram: `<svg viewBox="0 0 840 120" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e]"><text x="420" y="65" text-anchor="middle" fill="#feefb8" font-size="16" font-weight="800">Fato Gerador → Lançamento (D = C) → Razonetes → Balancete</text></svg>`,
    fgvTraps: ['Igualdade de débitos e créditos não impede inversão de contas de mesma natureza.'],
    quiz: [{ question: '(Estilo FGV) Contas retificadoras do Ativo possuem natureza:', options: ['Devedora', 'Credora', 'De resultado', 'Extrapatrimonial'], correctIndex: 1, explanation: 'Correta: B. Ex.: Depreciação Acumulada.' }]
  }
];

const PDF_SECTIONS = {
  "bas1-port-ingles": [
    { id: "pdf-pt-1", heading: "Português • 1. Interpretação, Compreensão e Tipologia Textual", body: "<p>Compreensão (literal) vs. Inferência (dedução lógica sem extrapolação).</p>" }
  ],
  "bas2-rlm-estatistica": [
    { id: "pdf-rlm-1", heading: "RLM • 1. Lógica Proposicional, Negação e Equivalência", body: "<p>Negação de p → q: p ∧ ¬q. Contrapositiva: ¬q → ¬p.</p>" }
  ],
  "bas3-const-adm": [
    { id: "pdf-con-1", heading: "Constitucional • 1. Princípios e Remédios", body: "<p>HC, HD, Mandado de Segurança e Ação Popular.</p>" }
  ],
  "bas4-adm-econ-fin": [
    { id: "pdf-ger-1", heading: "Adm. e Finanças • 1. PODC e Ciclo Orçamentário", body: "<p>PPA, LDO e LOA (art. 165 CF).</p>" }
  ],
  "bas5-fluencia-dados-ia": [
    { id: "pdf-dados-1", heading: "Dados • 1. SQL, BI e LGPD", body: "<p>PK/FK, WHERE vs. HAVING e governança.</p>" }
  ],
  "mod1-contab-estrutura": [
    { id: "pdf-cont-1", heading: "Contabilidade • 1. Equação Patrimonial", body: "<p>Ativo = Passivo + PL.</p>" }
  ],
  "e3-tributario": [
    { id: "pdf-trib-1", heading: "Tributário • 1. Espécies e Princípios", body: "<p>Legalidade, anterioridade e imunidades.</p>" }
  ],
  "e4-credito": [
    { id: "pdf-trib-2", heading: "Crédito Tributário • 2. Suspensão, Extinção e Exclusão", body: "<p>Arts. 151, 156 e 175 do CTN.</p>" }
  ],
  "e5-legislacao": [
    { id: "pdf-leg-1", heading: "Legislação • 1. IR, IPI, PIS/Cofins e PAF", body: "<p>Decreto nº 70.235/1972 e LC nº 123/2006.</p>" }
  ],
  "e6-previdenciario": [
    { id: "pdf-prev-1", heading: "Previdenciário • 1. Seguridade e Custeio", body: "<p>Art. 195 da CF e Lei nº 8.212/1991.</p>" }
  ],
  "e7-aduaneira": [
    { id: "pdf-adu-1", heading: "Aduaneira • 1. Jurisdição, Despacho e Valoração", body: "<p>Decreto nº 6.759/2009.</p>" }
  ]
};

const NEW_MODULES = [
  { id: 'e3-tributario', group: 'especificos', stepNumber: 'E2', moduleTitle: 'Módulo II • Específico 02', shortTitle: 'Tributário', subtitle: 'Tributos, Princípios e Imunidades', discipline: 'Direito Tributário', estimatedTime: 'leitura ativa', intro: '' },
  { id: 'e4-credito', group: 'especificos', stepNumber: 'E3', moduleTitle: 'Módulo II • Específico 03', shortTitle: 'Crédito Tributário', subtitle: 'Obrigação, Responsabilidade e Crédito', discipline: 'Direito Tributário (CTN)', estimatedTime: 'leitura ativa', intro: '' },
  { id: 'e5-legislacao', group: 'especificos', stepNumber: 'E4', moduleTitle: 'Módulo II • Específico 04', shortTitle: 'Legislação Trib.', subtitle: 'IR, IPI, PIS/Cofins, Simples e PAF', discipline: 'Legislação Tributária', estimatedTime: 'leitura ativa', intro: '' },
  { id: 'e6-previdenciario', group: 'especificos', stepNumber: 'E5', moduleTitle: 'Módulo II • Específico 05', shortTitle: 'Previdenciário', subtitle: 'Seguridade Social e Custeio', discipline: 'Direito Previdenciário', estimatedTime: 'leitura ativa', intro: '' },
  { id: 'e7-aduaneira', group: 'especificos', stepNumber: 'E6', moduleTitle: 'Módulo II • Específico 06', shortTitle: 'Aduaneira', subtitle: 'Jurisdição, II/IE, Despacho, Regimes, Valoração e Perdimento', discipline: 'Legislação Aduaneira', estimatedTime: 'leitura ativa', intro: '' }
];

STUDY_TOPICS.push(...NEW_MODULES);
STUDY_TOPICS.forEach((m) => {
  const antigas = (m.sections || []).map((s) => ({ ...s, heading: `Complemento • ${s.heading}` }));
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
  showToast._timer = setTimeout(() => box.classList.add('opacity-0', 'translate-y-3'), 2400);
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
    heading.textContent = group === 'especificos'
      ? 'Módulo II: Conhecimentos Específicos (6 Módulos Integrados • Banca FGV)'
      : 'Módulo I: Conhecimentos Básicos (5 Módulos Integrados • Banca FGV)';
  }

  const startX = 140;
  const gap = list.length > 1 ? 880 / (list.length - 1) : 0;

  container.innerHTML = list.map((mod, idx) => {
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
  }).join('');
}

function navigateGroup(delta) {
  const order = ['basicos', 'especificos'];
  const idx = order.indexOf(state.currentGroup);
  const nextGroup = order[idx + delta];
  if (!nextGroup) return;

  const list = STUDY_TOPICS.filter((m) => m.group === nextGroup);
  if (list.length === 0) return;

  stopSpeech();
  state.currentGroup = nextGroup;
  state.currentModuleId = delta > 0 ? list[0].id : list[list.length - 1].id;
  setActiveTab(nextGroup);
  document.getElementById('panel-material')?.classList.add('hidden');
  document.getElementById('home-page-container')?.classList.add('hidden');
  document.getElementById('timeline-section')?.classList.remove('hidden');
  document.getElementById('study-container')?.classList.remove('hidden');
  renderModule(state.currentModuleId);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function buildModulePagerHtml(mod) {
  const list = STUDY_TOPICS.filter((m) => m.group === mod.group);
  const idx = list.findIndex((m) => m.id === mod.id);
  const prevMod = idx > 0 ? list[idx - 1] : null;
  const nextMod = idx < list.length - 1 ? list[idx + 1] : null;
  const hasPrevGroup = mod.group === 'especificos';
  const hasNextGroup = mod.group === 'basicos';

  return `
    <nav class="flex flex-wrap items-center justify-between gap-3 pt-4 border-t-2 border-dashed border-[#432f2e]/20" aria-label="Navegação entre módulos e matérias">
      <button
        type="button"
        onclick="${prevMod ? `selectModule('${prevMod.id}')` : hasPrevGroup ? 'navigateGroup(-1)' : ''}"
        ${!prevMod && !hasPrevGroup ? 'disabled' : ''}
        class="px-4 py-2.5 rounded-xl border-2 border-[#432f2e]/25 bg-[#fffdf7] text-[#432f2e] text-xs sm:text-sm font-extrabold disabled:opacity-40"
      >
        ← ${prevMod ? prevMod.shortTitle : hasPrevGroup ? 'Matéria anterior (Básicos)' : 'Início'}
      </button>
      <button
        type="button"
        onclick="${nextMod ? `selectModule('${nextMod.id}')` : hasNextGroup ? 'navigateGroup(1)' : ''}"
        ${!nextMod && !hasNextGroup ? 'disabled' : ''}
        class="px-4 py-2.5 rounded-xl bg-[#432f2e] text-[#feefb8] text-xs sm:text-sm font-extrabold disabled:opacity-40"
      >
        ${nextMod ? `Próximo: ${nextMod.shortTitle}` : hasNextGroup ? 'Próxima matéria (Específicos)' : 'Fim'} →
      </button>
    </nav>
  `;
}

function renderModule(modId) {
  const mod = STUDY_TOPICS.find((m) => m.id === modId);
  const studyContainer = document.getElementById('study-container');
  if (!mod || !studyContainer) return;

  state.currentModuleId = mod.id;
  state.currentGroup = mod.group;
  renderTimeline(mod.group);

  const isDone = state.completedModules.includes(mod.id);
  const sectionsHtml = (mod.sections || []).map((sec) => `
    <section class="bg-[#fffdf7] border-2 border-[#432f2e]/15 rounded-2xl p-6 shadow-sm space-y-3">
      <h3 class="text-lg font-extrabold text-[#432f2e]">${sec.heading}</h3>
      ${sec.body}
    </section>
  `).join('');

  const trapsHtml = (mod.fgvTraps || []).map((t) => `<li class="text-sm text-[#432f2e]/90">${t}</li>`).join('');
  const quizHtml = (mod.quiz || []).map((q, qi) => `
    <div class="bg-[#fcfaf2] border border-[#432f2e]/15 rounded-xl p-4 space-y-2.5">
      <p class="text-sm font-bold text-[#432f2e]">${qi + 1}. ${q.question}</p>
      <ul class="space-y-1.5 text-xs sm:text-sm text-[#432f2e]/90 list-disc list-inside">
        ${q.options.map((opt) => `<li>${opt}</li>`).join('')}
      </ul>
      <p class="text-xs font-bold text-[#432f2e] bg-[#feefb8] px-3 py-2 rounded-lg">${q.explanation}</p>
    </div>
  `).join('');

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
            isDone ? 'bg-[#c4dae8] text-[#432f2e] border-[#432f2e]' : 'bg-[#feefb8] text-[#432f2e] border-[#432f2e]/30 hover:bg-[#f9e396]'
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

    ${buildModulePagerHtml(mod)}
  `;
}

function renderChecklistAccordion() {
  const container = document.getElementById('edital-accordion-container');
  if (!container) return;

  container.innerHTML = STUDY_TOPICS.map((mod) => {
    const items = mod.sections || [];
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
            ${items.map(({ id, heading: label }) => {
              const checked = Boolean(state.checkedTopics[id]);
              return `
                <label class="checklist-label ${checked ? 'is-checked' : ''}">
                  <input type="checkbox" ${checked ? 'checked' : ''} onchange="toggleChecklistTopic('${id}', this)" />
                  <span class="text-xs sm:text-sm font-semibold text-[#432f2e]">${label}</span>
                </label>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  }).join('');
}

window.toggleAccordionItem = (btn) => btn.closest('.accordion-item')?.classList.toggle('is-open');
window.toggleAllAccordions = (open) => document.querySelectorAll('#edital-accordion-container .accordion-item').forEach((item) => item.classList.toggle('is-open', Boolean(open)));

window.toggleChecklistTopic = function toggleChecklistTopic(key, input) {
  state.checkedTopics[key] = Boolean(input.checked);
  input.closest('.checklist-label')?.classList.toggle('is-checked', input.checked);
  saveState();
  updateProgressUI();
};

window.toggleModuleCompleted = function toggleModuleCompleted(modId) {
  const idx = state.completedModules.indexOf(modId);
  if (idx >= 0) { state.completedModules.splice(idx, 1); showToast('Marcação de conclusão removida.'); }
  else { state.completedModules.push(modId); showToast('Módulo marcado como concluído!'); }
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

window.speakModule = (id) => speakScript((typeof AUDIO_SCRIPTS !== 'undefined' && AUDIO_SCRIPTS[id]) || STUDY_TOPICS.find((t) => t.id === id)?.subtitle || '');
window.speakScript = function speakScript(text) {
  if (!('speechSynthesis' in window)) { showToast('Leitura em áudio não suportada neste navegador.'); return; }
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text.replace(/\s+/g, ' ').trim());
  utter.lang = 'pt-BR';
  window.speechSynthesis.speak(utter);
};
window.stopSpeech = () => { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); };

function setupSearch() {
  const input = document.getElementById('search-input');
  const results = document.getElementById('search-results');
  if (!input || !results) return;
  input.addEventListener('input', () => {
    const norm = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const q = norm(input.value.trim());
    if (!q) { results.classList.add('hidden'); results.innerHTML = ''; return; }
    const matches = STUDY_TOPICS.filter((m) => norm([m.shortTitle, m.subtitle, m.discipline, ...m.sections.map((s) => s.heading + ' ' + s.body.replace(/<[^>]+>/g, ' '))].join(' ')).includes(q));
    results.innerHTML = matches.length
      ? matches.map((m) => `<button type="button" onclick="selectModule('${m.id}'); document.getElementById('search-results').classList.add('hidden');" class="w-full text-left px-3.5 py-2.5 text-xs font-bold text-[#432f2e] hover:bg-[#feefb8] border-b border-[#432f2e]/10 last:border-b-0">${m.stepNumber} • ${m.shortTitle}</button>`).join('')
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
