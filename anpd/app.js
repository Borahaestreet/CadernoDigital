/* ============================================================================
   CADERNO DIGITAL - ANPD 2026 (ESPECIALISTA EM REGULAÇÃO • CARGO 3 • CEBRASPE)
   Arquivo: app.js (Lógica, Renderização, Busca, Progresso, Áudio e Navegação)
   ============================================================================ */

const STUDY_TOPICS = [
  {
    id: 'bas1-direito-adm',
    group: 'basicos',
    stepNumber: 'B1',
    moduleTitle: 'Módulo I • Básico 01',
    shortTitle: 'Direito Administrativo',
    subtitle: 'Atos Administrativos, Poderes, Lei nº 8.112/1990 e Lei nº 9.784/1999',
    discipline: 'Direito Administrativo',
    level: 'Conhecimentos Básicos',
    estimatedTime: '60 min de leitura ativa',
    fgvWeight: 'Altíssima incidência no Cebraspe (anulação vs. revogação, delegação e prazos)',
    intro: `<p class="leading-relaxed text-[#432f2e]/90">Em <span class="term-hl">Direito Administrativo</span> para a ANPD, o Cebraspe cobra a distinção entre conceitos clássicos e a literalidade da Lei nº 8.112/1990 e da Lei nº 9.784/1999.</p>`,
    sections: [],
    svgDiagramTitle: 'Mapa Rápido: Validade (CO-FI-FO-M-OB), Atributos (P-A-T-I) e Extinção',
    svgDiagram: `<svg viewBox="0 0 840 165" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e] p-2"><text x="420" y="24" text-anchor="middle" fill="#feefb8" font-size="13" font-weight="800">ATOS ADMINISTRATIVOS • CO-FI-FO-M-OB • P-A-T-I • EXTINÇÃO</text></svg>`,
    fgvTraps: [
      'O Poder Judiciário não revoga atos administrativos válidos por mérito; apenas anula atos ilegais.',
      'Excesso de poder é vício de competência; desvio de finalidade é atuar dentro da competência buscando fim alheio ao interesse público.',
      'Na Lei nº 8.112/1990, a posse ocorre em até 30 dias da publicação e o exercício em até 15 dias da posse.'
    ],
    quiz: [
      { question: '1. O Poder Judiciário pode revogar um ato administrativo discricionário válido praticado pelo Poder Executivo.', options: ['CERTO', 'ERRADO'], correctIndex: 1, explanation: 'ERRADO. A revogação por mérito é exclusiva da Administração.' }
    ]
  },
  {
    id: 'bas2-regulacao',
    group: 'basicos',
    stepNumber: 'B2',
    moduleTitle: 'Módulo I • Básico 02',
    shortTitle: 'Regulação & Agências',
    subtitle: 'Lei nº 13.848/2019, Falhas de Mercado, Regulação Responsiva e LINDB',
    discipline: 'Noções de Regulação e Agências Reguladoras',
    level: 'Conhecimentos Básicos',
    estimatedTime: '55 min de leitura ativa',
    fgvWeight: 'Altíssima incidência (AIR vs. ARR, prazos de consulta pública e pirâmide responsiva)',
    intro: `<p class="leading-relaxed text-[#432f2e]/90">Domine <span class="term-hl">falhas de mercado</span>, instrumentos da Lei nº 13.848/2019 e regulação responsiva.</p>`,
    sections: [],
    svgDiagramTitle: 'Pirâmide da Regulação Responsiva (ANPD)',
    svgDiagram: `<svg viewBox="0 0 840 120" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e]"><text x="420" y="65" text-anchor="middle" fill="#feefb8" font-size="14" font-weight="800">Base: Orientação • Meio: TACs • Topo: Sanção</text></svg>`,
    fgvTraps: ['A AIR é prévia e a ARR é posterior.'],
    quiz: [
      { question: '1. A consulta pública tem duração mínima de 45 dias, salvo urgência motivada.', options: ['CERTO', 'ERRADO'], correctIndex: 0, explanation: 'CERTO. Lei nº 13.848/2019.' }
    ]
  },
  {
    id: 'bas3-politicas-digitais',
    group: 'basicos',
    stepNumber: 'B3',
    moduleTitle: 'Módulo I • Básico 03',
    shortTitle: 'Políticas Digitais',
    subtitle: 'Ciclo de Políticas Públicas, Lei nº 14.129/2021 e Regulação Internacional',
    discipline: 'Políticas Públicas Digitais',
    level: 'Conhecimentos Básicos',
    estimatedTime: '50 min de leitura ativa',
    fgvWeight: 'Alta incidência (Governo Digital, modelo multissetorial e UE/UK)',
    intro: `<p class="leading-relaxed text-[#432f2e]/90">Políticas públicas, <span class="term-hl">Lei nº 14.129/2021</span> e regulação comparada.</p>`,
    sections: [],
    svgDiagramTitle: 'Ciclo Clássico de Políticas Públicas (5 Etapas)',
    svgDiagram: `<svg viewBox="0 0 840 120" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e]"><text x="420" y="65" text-anchor="middle" fill="#feefb8" font-size="14" font-weight="800">Agenda → Formulação → Decisão → Implementação → Avaliação</text></svg>`,
    fgvTraps: ['A Lei do Governo Digital não elimina o atendimento presencial ou alternativo.'],
    quiz: [
      { question: '1. A formação da agenda é a primeira etapa do ciclo de políticas públicas.', options: ['CERTO', 'ERRADO'], correctIndex: 0, explanation: 'CERTO.' }
    ]
  },
  {
    id: 'bas4-eca-digital',
    group: 'basicos',
    stepNumber: 'B4',
    moduleTitle: 'Módulo I • Básico 04',
    shortTitle: 'ECA Digital',
    subtitle: 'Lei nº 15.211/2025 e Decreto nº 12.880/2026',
    discipline: 'ECA Digital',
    level: 'Conhecimentos Básicos & Discursiva',
    estimatedTime: '45 min de leitura ativa',
    fgvWeight: 'Novidade legislativa de alto peso',
    intro: `<p class="leading-relaxed text-[#432f2e]/90">Proteção integral e <span class="term-hl">melhor interesse</span> em ambientes digitais.</p>`,
    sections: [],
    svgDiagramTitle: 'Tríade Protetiva do ECA Digital',
    svgDiagram: `<svg viewBox="0 0 840 120" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e]"><text x="420" y="65" text-anchor="middle" fill="#c4dae8" font-size="14" font-weight="800">Acesso Provável • Privacy by Default • Sem Perfilamento</text></svg>`,
    fgvTraps: ['Alcança também plataformas de uso geral de acesso provável.'],
    quiz: [
      { question: '1. Configurações padrão devem ser as mais protetivas possíveis.', options: ['CERTO', 'ERRADO'], correctIndex: 0, explanation: 'CERTO.' }
    ]
  },
  {
    id: 'esp1-lgpd',
    group: 'especificos',
    stepNumber: 'E1',
    moduleTitle: 'Módulo II • Específico 01',
    shortTitle: 'LGPD Completa',
    subtitle: 'Lei nº 13.709/2018 (Conceitos, Bases Legais, Direitos, Poder Público e Sanções)',
    discipline: 'LGPD',
    level: 'Núcleo Central da ANPD',
    estimatedTime: '75 min de leitura ativa',
    fgvWeight: 'Espinha dorsal da prova objetiva e discursiva',
    intro: `<p class="leading-relaxed text-[#432f2e]/90">Conceitos, exceções do art. 4º, bases legais (arts. 7º e 11) e sanções da <span class="term-hl">LGPD</span>.</p>`,
    sections: [],
    svgDiagramTitle: 'Resumo Visual LGPD: Comuns (Art. 7º) vs. Sensíveis (Art. 11)',
    svgDiagram: `<svg viewBox="0 0 840 120" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e]"><text x="420" y="65" text-anchor="middle" fill="#feefb8" font-size="14" font-weight="800">Legítimo Interesse: SÓ Art. 7º • Prevenção à Fraude: Art. 11</text></svg>`,
    fgvTraps: ['Multas simples e diária não se aplicam a órgãos e entidades públicos.'],
    quiz: [
      { question: '1. Dados sobre filiação sindical ou política são sensíveis.', options: ['CERTO', 'ERRADO'], correctIndex: 0, explanation: 'CERTO. Art. 5º, II.' }
    ]
  },
  {
    id: 'esp2-metodologia',
    group: 'especificos',
    stepNumber: 'E2',
    moduleTitle: 'Módulo II • Específico 02',
    shortTitle: 'Metodologia & Pesquisa',
    subtitle: 'Pesquisa Científica, Jurídica, Empírica, Avaliação e Foresight',
    discipline: 'Metodologia de Pesquisa e Produção de Conhecimento',
    level: 'Conhecimentos Específicos (Cargo 3)',
    estimatedTime: '55 min de leitura ativa',
    fgvWeight: 'Peso alto em Específicos',
    intro: `<p class="leading-relaxed text-[#432f2e]/90">Validade interna/externa, <span class="term-hl">correlação vs. causalidade</span> e avaliação de políticas públicas.</p>`,
    sections: [],
    svgDiagramTitle: 'Pirâmide Informacional na ANPD',
    svgDiagram: `<svg viewBox="0 0 840 120" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e]"><text x="420" y="65" text-anchor="middle" fill="#c4dae8" font-size="14" font-weight="800">Dados → Informação → Conhecimento → Evidência Regulatória</text></svg>`,
    fgvTraps: ['Correlação não implica causalidade.'],
    quiz: [
      { question: '1. Métodos mistos combinam dados quantitativos e qualitativos.', options: ['CERTO', 'ERRADO'], correctIndex: 0, explanation: 'CERTO.' }
    ]
  },
  {
    id: 'esp3-riscos',
    group: 'especificos',
    stepNumber: 'E3',
    moduleTitle: 'Módulo II • Específico 03',
    shortTitle: 'Gestão de Riscos',
    subtitle: 'Ciclo de Riscos, Controles Internos, Direitos Fundamentais e Remediação',
    discipline: 'Gestão de Riscos, Governança e Conformidade',
    level: 'Conhecimentos Específicos (Cargo 3)',
    estimatedTime: '50 min de leitura ativa',
    fgvWeight: 'Central em Específicos',
    intro: `<p class="leading-relaxed text-[#432f2e]/90">Risco inerente vs. residual, controles <span class="term-hl">preventivo, detectivo e corretivo</span>.</p>`,
    sections: [],
    svgDiagramTitle: 'Tríade dos Controles Internos',
    svgDiagram: `<svg viewBox="0 0 840 120" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e]"><text x="420" y="65" text-anchor="middle" fill="#c4dae8" font-size="14" font-weight="800">Preventivo • Detectivo • Corretivo</text></svg>`,
    fgvTraps: ['Compartilhar o risco não afasta a responsabilidade legal.'],
    quiz: [
      { question: '1. Risco inerente é o risco antes dos controles.', options: ['CERTO', 'ERRADO'], correctIndex: 0, explanation: 'CERTO.' }
    ]
  },
  {
    id: 'esp4-gestao-publica',
    group: 'especificos',
    stepNumber: 'E4',
    moduleTitle: 'Módulo II • Específico 04',
    shortTitle: 'Gestão Pública',
    subtitle: 'Estratégia, KPIs, Gestão por Processos, Lei nº 14.133/2021 e IA',
    discipline: 'Gestão Pública',
    level: 'Conhecimentos Específicos (Cargo 3)',
    estimatedTime: '55 min de leitura ativa',
    fgvWeight: 'SWOT, BSC, KPIs e Nova Lei de Licitações',
    intro: `<p class="leading-relaxed text-[#432f2e]/90">Cadeia de valor, <span class="term-hl">eficiência, eficácia e efetividade</span> e governança de IA.</p>`,
    sections: [],
    svgDiagramTitle: 'Cadeia de Valor Pública',
    svgDiagram: `<svg viewBox="0 0 840 120" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e]"><text x="420" y="65" text-anchor="middle" fill="#feefb8" font-size="14" font-weight="800">Eficiência → Eficácia → Efetividade</text></svg>`,
    fgvTraps: ['No BSC público, o topo é a sociedade e o valor público.'],
    quiz: [
      { question: '1. IA generativa no setor público dispensa supervisão humana.', options: ['CERTO', 'ERRADO'], correctIndex: 1, explanation: 'ERRADO.' }
    ]
  },
  {
    id: 'esp5-discursivas',
    group: 'especificos',
    stepNumber: 'E5',
    moduleTitle: 'Módulo II • Específico 05',
    shortTitle: 'Discursivas Cebraspe',
    subtitle: 'Redação Padrão e Situação-Problema (Até 20 Linhas • Peso 3)',
    discipline: 'Redação e Questão Discursiva',
    level: 'Prova Discursiva (Peso 3)',
    estimatedTime: '45 min de leitura ativa',
    fgvWeight: 'Decisivo na classificação final',
    intro: `<p class="leading-relaxed text-[#432f2e]/90">Texto corrido até <span class="term-hl">20 linhas</span>, sem marcadores na folha definitiva.</p>`,
    sections: [],
    svgDiagramTitle: 'Fórmula Cebraspe',
    svgDiagram: `<svg viewBox="0 0 840 120" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e]"><text x="420" y="65" text-anchor="middle" fill="#feefb8" font-size="14" font-weight="800">NR / NQD = NC - 4 × NE ÷ TL • Limite: 20 linhas</text></svg>`,
    fgvTraps: ['Não assine nem rubrique o texto definitivo.'],
    quiz: [
      { question: '1. Qual prática favorece a nota em NC?', options: ['A) Marcadores', 'B) Texto corrido aderente aos tópicos', 'C) Citações sem base', 'D) Ignorar o limite'], correctIndex: 1, explanation: 'B.' }
    ]
  }
];

const PDF_SECTIONS = {
  "bas1-direito-adm": [
    { id: "adm-1", heading: "1. Atos Administrativos: Requisitos e Atributos", body: "<p>CO-FI-FO-M-OB e P-A-T-I.</p>" },
    { id: "adm-2", heading: "2. Extinção, Convalidação e Decadência", body: "<p>Anulação (ex tunc), revogação (ex nunc) e prazo de 5 anos (art. 54).</p>" }
  ],
  "bas2-regulacao": [
    { id: "reg-1", heading: "1. Lei nº 13.848/2019 e Regulação Responsiva", body: "<p>AIR prévia, ARR posterior e consulta pública mínima de 45 dias.</p>" }
  ],
  "bas3-politicas-digitais": [
    { id: "ppd-1", heading: "1. Lei nº 14.129/2021 e Governança", body: "<p>Governo digital com manutenção de canais alternativos.</p>" }
  ],
  "bas4-eca-digital": [
    { id: "eca-1", heading: "1. Proteção Infantojuvenil em Ambientes Digitais", body: "<p>Privacidade e segurança por padrão.</p>" }
  ],
  "esp1-lgpd": [
    { id: "lgpd-1", heading: "1. Bases Legais e Sanções", body: "<p>Arts. 7º, 11 e 52 da Lei nº 13.709/2018.</p>" }
  ],
  "esp2-metodologia": [
    { id: "met-1", heading: "1. Pesquisa Aplicada e Avaliação", body: "<p>Rastreabilidade, reprodutibilidade e evidências.</p>" }
  ],
  "esp3-riscos": [
    { id: "ris-1", heading: "1. Ciclo de Riscos e Controles", body: "<p>Risco inerente vs. residual e planos de remediação.</p>" }
  ],
  "esp4-gestao-publica": [
    { id: "gp-1", heading: "1. Estratégia, Indicadores e Licitações", body: "<p>SWOT, BSC, KPIs e Lei nº 14.133/2021.</p>" }
  ],
  "esp5-discursivas": [
    { id: "disc-1", heading: "1. Estrutura da Redação e Situação-Problema", body: "<p>Foco nos comandos e clareza argumentativa.</p>" }
  ]
};

STUDY_TOPICS.forEach((m) => {
  m.sections = [...(PDF_SECTIONS[m.id] || []), ...(m.sections || [])];
});

const STORAGE_KEY = 'caderno_anpd_2026_progresso_v1';
let state = {
  completedModules: [],
  checkedTopics: {},
  currentGroup: 'basicos',
  currentModuleId: 'bas1-direito-adm',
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
      ? 'Módulo II: Conhecimentos Específicos (5 Módulos Integrados • Banca Cebraspe)'
      : 'Módulo I: Conhecimentos Básicos (4 Módulos Integrados • Banca Cebraspe)';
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

      <h2 class="text-2xl font-extrabold text-[#432f2e]">${mod.shortTitle}: ${mod.subtitle}</h2>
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
      <h3 class="text-lg font-extrabold text-[#432f2e]">Pontos de Atenção (Cebraspe)</h3>
      <ul class="space-y-2 list-disc list-inside">${trapsHtml}</ul>
    </section>` : ''}

    ${quizHtml ? `<section class="bg-[#fffdf7] border-2 border-[#c4dae8] rounded-2xl p-6 shadow-sm space-y-3">
      <h3 class="text-lg font-extrabold text-[#432f2e]">Mini-Simulado Comentado (Estilo Cebraspe)</h3>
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
