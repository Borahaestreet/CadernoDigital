/* ============================================================================
   CADERNO DIGITAL - BANCO CENTRAL DO BRASIL (BCB 2026 • BANCA FGV)
   Arquivo: app.js (Versão limpa, sem IDs duplicados e com navegação contínua)
   ============================================================================ */

const STUDY_TOPICS = [
  {
    id: 'bcb-b1-portugues',
    group: 'basicos',
    stepNumber: 'B1',
    moduleTitle: 'Módulo I • Geral 01',
    shortTitle: 'Língua Portuguesa',
    subtitle: 'Compreensão, Tipologia, Conectores, Morfossintaxe, Crase e Reescrita',
    discipline: 'Língua Portuguesa (FGV)',
    level: 'Conhecimentos Gerais',
    estimatedTime: '65 min de leitura ativa',
    fgvWeight: '10 pontos (Semântica, reescrita de frases e efeitos de sentido)',
    intro: `<p class="leading-relaxed text-[#432f2e]/90">Na <span class="term-hl">FGV</span>, a prova de Língua Portuguesa avalia compreensão vs. inferência, valor lógico de conectivos, regência, crase, colocação pronominal e reescrita de frases.</p>`,
    sections: [
      {
        id: 'b1-interp',
        heading: '1. Compreensão, Interpretação e Tipologia Textual',
        body: `
          <ul class="space-y-1.5 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">Compreensão:</span> informação explícita; <span class="term-hl">Interpretação:</span> conclusão lógica sem extrapolação.</li>
            <li>Tipologias: narrativo, descritivo, dissertativo-expositivo, dissertativo-argumentativo e injuntivo.</li>
          </ul>
        `
      },
      {
        id: 'b1-coesao',
        heading: '2. Coesão, Conectores, Regência, Crase e Colocação',
        body: `
          <ul class="space-y-1.5 text-[#432f2e]/90 list-disc list-inside">
            <li><strong>Posto que</strong> tem valor concessivo (embora); <strong>na medida em que</strong> indica causa.</li>
            <li>Não se separa sujeito de verbo por vírgula única; crase proibida antes de verbo ou palavra masculina.</li>
          </ul>
        `
      }
    ],
    svgDiagramTitle: 'Checklist FGV: Reescrita, Conectores e Regência',
    svgDiagram: `<svg viewBox="0 0 840 120" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e]"><text x="420" y="65" text-anchor="middle" fill="#feefb8" font-size="14" font-weight="800">Posto que = Concessão • Na medida em que = Causa</text></svg>`,
    fgvTraps: ['"Posto que" na norma culta cobrada pela FGV tem valor concessivo ("embora"), não causal.'],
    quiz: [
      { question: '1. Equivalente a "todavia" em "O edital foi publicado; todavia...":', options: ['A) porquanto', 'B) conquanto', 'C) entretanto', 'D) portanto'], correctIndex: 2, explanation: 'C. "Todavia" e "entretanto" são adversativos.' }
    ]
  },
  {
    id: 'bcb-b2-tecnologia',
    group: 'basicos',
    stepNumber: 'B2',
    moduleTitle: 'Módulo I • Geral 02',
    shortTitle: 'Letramento em Tecnologia',
    subtitle: 'Bancos Relacionais, SQL, NoSQL, Segurança (CID), LGPD e IA/LLMs',
    discipline: 'Letramento em Tecnologia (FGV)',
    level: 'Conhecimentos Gerais',
    estimatedTime: '55 min de leitura ativa',
    fgvWeight: '10 pontos (Modelagem, CRUD, ameaças e IA generativa)',
    intro: `<p class="leading-relaxed text-[#432f2e]/90">Abrange bancos de dados, SQL vs. NoSQL, Tríade CID, ataques cibernéticos, LGPD e IA generativa.</p>`,
    sections: [
      {
        id: 'b2-bd',
        heading: '1. Banco de Dados Relacional, CRUD e Segurança (CID)',
        body: `<p class="text-[#432f2e]/90">PK identifica unicamente; FK garante integridade referencial. Confidencialidade, integridade e disponibilidade formam a Tríade CID.</p>`
      }
    ],
    svgDiagramTitle: 'Hierarquia de IA & Controles de Segurança',
    svgDiagram: `<svg viewBox="0 0 840 120" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e]"><text x="420" y="65" text-anchor="middle" fill="#c4dae8" font-size="14" font-weight="800">IA → Machine Learning → Deep Learning • LLMs (RAG + Revisão Humana)</text></svg>`,
    fgvTraps: ['Alucinação de LLM é resposta falsa/inventada com aparência convincente.'],
    quiz: [
      { question: '1. Sequestro por criptografia com resgate:', options: ['A) Phishing', 'B) Spyware', 'C) Firewall', 'D) Ransomware'], correctIndex: 3, explanation: 'D. Ransomware.' }
    ]
  },
  {
    id: 'bcb-b3-rlm',
    group: 'basicos',
    stepNumber: 'B3',
    moduleTitle: 'Módulo I • Geral 03',
    shortTitle: 'Raciocínio Lógico Matemático',
    subtitle: 'Lógica, Equivalências, Combinatória, Estatística e Matemática Financeira',
    discipline: 'Raciocínio Lógico Matemático (FGV)',
    level: 'Conhecimentos Gerais',
    estimatedTime: '65 min de leitura ativa',
    fgvWeight: '6 questões (Lógica formal + juros, descontos, SAC/Price, VPL e TIR)',
    intro: `<p class="leading-relaxed text-[#432f2e]/90">Tabelas-verdade, negações/equivalências, combinatória, estatística e matemática financeira.</p>`,
    sections: [
      {
        id: 'b3-logica',
        heading: '1. Lógica Proposicional e Matemática Financeira',
        body: `<p class="text-[#432f2e]/90">Negação de p → q: p ∧ ¬q. No SAC, a amortização é constante e as prestações caem em PA.</p>`
      }
    ],
    svgDiagramTitle: 'Resumo: Lógica (MA-NÉ) & Taxa Real (Fisher)',
    svgDiagram: `<svg viewBox="0 0 840 120" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e]"><text x="420" y="65" text-anchor="middle" fill="#feefb8" font-size="14" font-weight="800">¬(p → q) = p ∧ ¬q • (1 + i_aparente) = (1 + r)(1 + π)</text></svg>`,
    fgvTraps: ['Desconto comercial (por fora) é maior que o racional (por dentro) para mesma taxa e prazo.'],
    quiz: [
      { question: '1. Equivalente a "Se estudo todos os dias, então sou aprovado":', options: ['A) Se não sou aprovado, então não estudo todos os dias.', 'B) Se sou aprovado...', 'C) Estudo e sou aprovado', 'D) Não estudo e sou aprovado'], correctIndex: 0, explanation: 'A. Contrapositiva (¬q → ¬p).' }
    ]
  },
  {
    id: 'bcb-e1-direito-adm',
    group: 'especificos',
    stepNumber: 'E1',
    moduleTitle: 'Módulo II • Específico 01',
    shortTitle: 'Direito Administrativo',
    subtitle: 'Atos Administrativos, Extinção, Lei nº 8.112/1990 e Seguridade',
    discipline: 'Direito Administrativo (FGV)',
    level: 'Conhecimentos Específicos (Peso 1,2)',
    estimatedTime: '60 min de leitura ativa',
    fgvWeight: 'Integrado a Constitucional (10 questões • Peso 1,2)',
    intro: `<p class="leading-relaxed text-[#432f2e]/90">Requisitos CO-FI-FO-M-OB, atributos P-A-T-I, invalidação e Lei nº 8.112/1990.</p>`,
    sections: [{ id: 'e1-atos', heading: '1. Atos e Lei nº 8.112/1990', body: `<p class="text-[#432f2e]/90">Anulação (ex tunc) vs. revogação (ex nunc). Posse em 30 dias; exercício em 15 dias.</p>` }],
    svgDiagramTitle: 'Extinção e Convalidação de Atos',
    svgDiagram: `<svg viewBox="0 0 840 110" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e]"><text x="420" y="60" text-anchor="middle" fill="#feefb8" font-size="14" font-weight="800">Anulação (ex tunc) • Revogação (ex nunc) • Convalidação (FO-CO)</text></svg>`,
    fgvTraps: ['Declarado o motivo (mesmo em ato discricionário), sua falsidade torna o ato nulo.'],
    quiz: [{ question: '1. Ato válido inconveniente:', options: ['A) Anulação', 'B) Revogação (ex nunc)', 'C) Convalidação', 'D) Cassação'], correctIndex: 1, explanation: 'B. Revogação.' }]
  },
  {
    id: 'bcb-e2-gestao-publica',
    group: 'especificos',
    stepNumber: 'E2',
    moduleTitle: 'Módulo II • Específico 02',
    shortTitle: 'Gestão Pública',
    subtitle: 'Estado, Governo, Descentralização, SWOT, BSC, Conflitos e Governança',
    discipline: 'Gestão Pública (FGV)',
    level: 'Conhecimentos Específicos (Peso 1,2)',
    estimatedTime: '60 min de leitura ativa',
    fgvWeight: '8 questões (9,6 pontos)',
    intro: `<p class="leading-relaxed text-[#432f2e]/90">Estado vs. governo, desconcentração vs. descentralização, SWOT, BSC e governança.</p>`,
    sections: [{ id: 'e2-estado', heading: '1. Organização e Governança', body: `<p class="text-[#432f2e]/90">Desconcentração tem hierarquia; descentralização cria nova pessoa jurídica.</p>` }],
    svgDiagramTitle: 'Desconcentração vs. Descentralização',
    svgDiagram: `<svg viewBox="0 0 840 110" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e]"><text x="420" y="60" text-anchor="middle" fill="#c4dae8" font-size="14" font-weight="800">COm órgão = desCOncentração • Outra entidade = dEscentralização</text></svg>`,
    fgvTraps: ['Governança ≠ governabilidade; no topo do BSC público está o valor público.'],
    quiz: [{ question: '1. Criação de autarquia:', options: ['A) Desconcentração', 'B) Descentralização', 'C) Delegação', 'D) Centralização'], correctIndex: 1, explanation: 'B. Descentralização.' }]
  },
  {
    id: 'bcb-e3-cidadania',
    group: 'especificos',
    stepNumber: 'E3',
    moduleTitle: 'Módulo II • Específico 03',
    shortTitle: 'Cidadania',
    subtitle: 'Ética, Decreto nº 1.171/1994, Regime Disciplinar e Improbidade',
    discipline: 'Cidadania (FGV)',
    level: 'Conhecimentos Específicos',
    estimatedTime: '50 min de leitura ativa',
    fgvWeight: '4 questões (Censura, prescrição e dolo na LIA)',
    intro: `<p class="leading-relaxed text-[#432f2e]/90">Decreto nº 1.171/1994, prescrição na Lei nº 8.112/1990 e improbidade administrativa.</p>`,
    sections: [{ id: 'e3-etica', heading: '1. Comissão de Ética e LIA', body: `<p class="text-[#432f2e]/90">A Comissão de Ética aplica apenas censura. Improbidade exige dolo.</p>` }],
    svgDiagramTitle: 'Prescrição Disciplinar',
    svgDiagram: `<svg viewBox="0 0 840 110" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e]"><text x="420" y="60" text-anchor="middle" fill="#feefb8" font-size="14" font-weight="800">Advertência: 180d • Suspensão: 2a • Demissão: 5a</text></svg>`,
    fgvTraps: ['Comissão de Ética não aplica advertência, suspensão nem demissão.'],
    quiz: [{ question: '1. Pena da Comissão de Ética:', options: ['A) Advertência', 'B) Censura', 'C) Suspensão', 'D) Demissão'], correctIndex: 1, explanation: 'B. Censura.' }]
  },
  {
    id: 'bcb-e4-logistica',
    group: 'especificos',
    stepNumber: 'E4',
    moduleTitle: 'Módulo II • Específico 04',
    shortTitle: 'Logística & Patrimônio',
    subtitle: 'Materiais, Estoque (PP, ABC, PEPS/CMP), Tombamento, Manutenção e TTD',
    discipline: 'Gestão Logística e Patrimonial (FGV)',
    level: 'Conhecimentos Específicos (Peso 1,2)',
    estimatedTime: '55 min de leitura ativa',
    fgvWeight: '8 questões (9,6 pontos)',
    intro: `<p class="leading-relaxed text-[#432f2e]/90">Ponto de pedido, curva ABC, avaliação de estoques, manutenção e arquivologia.</p>`,
    sections: [{ id: 'e4-estoques', heading: '1. Estoques e TTD', body: `<p class="text-[#432f2e]/90">PP = (Consumo × TR) + ES. Arquivo permanente é inalienável e imprescritível.</p>` }],
    svgDiagramTitle: 'Ponto de Pedido & Manutenção',
    svgDiagram: `<svg viewBox="0 0 840 110" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e]"><text x="420" y="60" text-anchor="middle" fill="#c4dae8" font-size="14" font-weight="800">PP = (Consumo × TR) + ES • Preventiva • Corretiva • Preditiva</text></svg>`,
    fgvTraps: ['Curva ABC mede valor financeiro, não criticidade operacional.'],
    quiz: [{ question: '1. Classe A:', options: ['A) Muitos itens', 'B) Poucos itens e alto valor', 'C) Criticidade', 'D) Baixa'], correctIndex: 1, explanation: 'B. Pareto.' }]
  },
  {
    id: 'bcb-e5-orcamento',
    group: 'especificos',
    stepNumber: 'E5',
    moduleTitle: 'Módulo II • Específico 05',
    shortTitle: 'Gestão Orçamentária e Financeira',
    subtitle: 'OGU/OAM, PPA/LDO/LOA, Créditos, Empenho, RAP, Licitações e LRF',
    discipline: 'Gestão Orçamentária e Financeira (FGV)',
    level: 'Conhecimentos Específicos (Peso 1,2)',
    estimatedTime: '60 min de leitura ativa',
    fgvWeight: '8 questões (9,6 pontos)',
    intro: `<p class="leading-relaxed text-[#432f2e]/90">OGU e OAM, PPA/LDO/LOA, créditos adicionais, estágios da despesa e LRF.</p>`,
    sections: [{ id: 'e5-ciclo', heading: '1. Ciclo Orçamentário e Despesa', body: `<p class="text-[#432f2e]/90">Empenho → Liquidação → Pagamento. RAP processados vs. não processados.</p>` }],
    svgDiagramTitle: 'Execução da Despesa Pública',
    svgDiagram: `<svg viewBox="0 0 840 110" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e]"><text x="420" y="60" text-anchor="middle" fill="#feefb8" font-size="14" font-weight="800">Empenho → Liquidação → Pagamento • Segregação de Funções</text></svg>`,
    fgvTraps: ['Em regra, é vedado pagar antes de liquidar.'],
    quiz: [{ question: '1. Metas, prioridades e anexos fiscais:', options: ['A) PPA', 'B) LDO', 'C) LOA', 'D) OAM'], correctIndex: 1, explanation: 'B. LDO.' }]
  },
  {
    id: 'bcb-e6-seguranca',
    group: 'especificos',
    stepNumber: 'E6',
    moduleTitle: 'Módulo II • Específico 06',
    shortTitle: 'Segurança Institucional',
    subtitle: 'Riscos, Continuidade (BIA, RTO, RPO), Fraudes, IC e SIC',
    discipline: 'Segurança Institucional (FGV)',
    level: 'Conhecimentos Específicos (Peso 1,2)',
    estimatedTime: '50 min de leitura ativa',
    fgvWeight: '8 questões (9,6 pontos)',
    intro: `<p class="leading-relaxed text-[#432f2e]/90">Ativo, vulnerabilidade, ameaça, risco, BIA (RTO/RPO), fraudes e SIC.</p>`,
    sections: [{ id: 'e6-riscos', heading: '1. Riscos e Continuidade', body: `<p class="text-[#432f2e]/90">RTO = tempo de parada; RPO = perda máxima de dados.</p>` }],
    svgDiagramTitle: 'BIA: RTO vs. RPO',
    svgDiagram: `<svg viewBox="0 0 840 110" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e]"><text x="420" y="60" text-anchor="middle" fill="#c4dae8" font-size="14" font-weight="800">RTO = Tempo máximo de parada • RPO = Perda máxima de dados</text></svg>`,
    fgvTraps: ['A oportunidade é o vértice do triângulo da fraude mais controlável por controles internos.'],
    quiz: [{ question: '1. Perda máxima de dados:', options: ['A) RTO', 'B) RPO', 'C) SLA', 'D) MFA'], correctIndex: 1, explanation: 'B. RPO.' }]
  },
  {
    id: 'bcb-e7-gestao-pessoas',
    group: 'especificos',
    stepNumber: 'E7',
    moduleTitle: 'Módulo II • Específico 07',
    shortTitle: 'Gestão de Pessoas',
    subtitle: 'Modelos, Recrutamento, QVT, Avaliação (Vieses), TD&E e SIRH',
    discipline: 'Gestão de Pessoas (FGV)',
    level: 'Conhecimentos Específicos (Peso 1,2)',
    estimatedTime: '50 min de leitura ativa',
    fgvWeight: '8 questões (9,6 pontos)',
    intro: `<p class="leading-relaxed text-[#432f2e]/90">Modelos de gestão, recrutamento vs. seleção, vieses de avaliação e TD&E.</p>`,
    sections: [{ id: 'e7-rh', heading: '1. Desempenho e TD&E', body: `<p class="text-[#432f2e]/90">Treinamento foca no cargo atual; desenvolvimento foca na carreira futura.</p>` }],
    svgDiagramTitle: 'TD&E: Prazo e Foco',
    svgDiagram: `<svg viewBox="0 0 840 110" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e]"><text x="420" y="60" text-anchor="middle" fill="#feefb8" font-size="14" font-weight="800">Treinamento = Cargo atual • Desenvolvimento = Carreira futura</text></svg>`,
    fgvTraps: ['Efeito halo ocorre quando um destaque contamina todos os demais critérios.'],
    quiz: [{ question: '1. Foco em resultados e cidadão:', options: ['A) Patrimonialista', 'B) Burocrático', 'C) Gerencial', 'D) Autocrático'], correctIndex: 2, explanation: 'C. Nova Gestão Pública.' }]
  }
];

/* ============================================================================
   MOTOR DE VOZ DA PROFESSORA (ÚNICO, SEM ID DUPLICADO)
   ============================================================================ */
let speechRate = 1;
let selectedVoiceName = "";
let isSpeaking = false;
let isSpeechPaused = false;
let speechChunks = [];
let speechChunkIndex = 0;

function getPtBrVoices() {
  if (!("speechSynthesis" in window)) return [];
  return window.speechSynthesis.getVoices().filter((v) => v.lang && v.lang.toLowerCase().startsWith("pt"));
}

function getPreferredPtBrVoice() {
  const ptVoices = getPtBrVoices();
  if (ptVoices.length === 0) return null;
  if (selectedVoiceName) {
    const chosen = ptVoices.find((v) => v.name === selectedVoiceName);
    if (chosen) return chosen;
  }
  return ptVoices.find((v) => v.lang.toLowerCase() === "pt-br") || ptVoices[0];
}

function populateVoiceSelector() {
  const voiceSelect = document.getElementById("audio-voice-select");
  if (!voiceSelect) return;
  const ptVoices = getPtBrVoices();
  if (ptVoices.length === 0) {
    voiceSelect.classList.add("hidden");
    return;
  }
  const preferred = getPreferredPtBrVoice();
  if (!selectedVoiceName && preferred) selectedVoiceName = preferred.name;
  voiceSelect.classList.remove("hidden");
  voiceSelect.innerHTML = ptVoices.map((v) => `<option value="${v.name}" ${v.name === selectedVoiceName ? "selected" : ""}>🗣️ ${v.name}</option>`).join("");
}

if ("speechSynthesis" in window) {
  window.speechSynthesis.onvoiceschanged = populateVoiceSelector;
}

function cleanTextForSpeech(html) {
  if (!html) return "";
  return String(html).replace(/<svg[\s\S]*?<\/svg>/gi, " ").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

function buildTeacherSpeechText(topic) {
  if (typeof AUDIO_SCRIPTS !== "undefined" && AUDIO_SCRIPTS[topic.id]) {
    return cleanTextForSpeech(AUDIO_SCRIPTS[topic.id]);
  }
  const parts = [`${topic.shortTitle}: ${topic.subtitle}.`, cleanTextForSpeech(topic.intro)];
  (topic.sections || []).forEach((sec) => parts.push(`${sec.heading}. ${cleanTextForSpeech(sec.body)}`));
  return parts.join(" ");
}

function splitSpeechIntoChunks(fullText) {
  const sentences = fullText.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [fullText];
  const chunks = [];
  let buf = "";
  sentences.forEach((s) => {
    const t = s.trim();
    if (!t) return;
    if ((buf + " " + t).length > 650 && buf) {
      chunks.push(buf.trim());
      buf = t;
    } else {
      buf += (buf ? " " : "") + t;
    }
  });
  if (buf.trim()) chunks.push(buf.trim());
  return chunks;
}

function updateAudioBarUI() {
  const playBtn = document.getElementById("audio-play-btn");
  const stopBtn = document.getElementById("audio-stop-btn");
  const statusEl = document.getElementById("audio-teacher-status");
  if (!playBtn || !statusEl) return;
  if (isSpeaking && !isSpeechPaused) {
    playBtn.innerHTML = "<span>⏸️ Pausar</span>";
    statusEl.textContent = "Professora explicando...";
    stopBtn?.classList.remove("hidden");
  } else if (isSpeaking && isSpeechPaused) {
    playBtn.innerHTML = "<span>▶️ Continuar</span>";
    statusEl.textContent = "Explicação pausada";
    stopBtn?.classList.remove("hidden");
  } else {
    playBtn.innerHTML = "<span>▶️ Ouvir explicação</span>";
    statusEl.textContent = "Explicação em áudio";
    stopBtn?.classList.add("hidden");
  }
}

function speakNextChunk() {
  if (!isSpeaking || speechChunkIndex >= speechChunks.length) {
    stopTeacherSpeech();
    return;
  }
  const u = new SpeechSynthesisUtterance(speechChunks[speechChunkIndex]);
  const voice = getPreferredPtBrVoice();
  if (voice) u.voice = voice;
  u.lang = "pt-BR";
  u.rate = speechRate;
  u.onend = () => {
    if (!isSpeaking || isSpeechPaused) return;
    speechChunkIndex++;
    speakNextChunk();
  };
  u.onerror = stopTeacherSpeech;
  window.speechSynthesis.speak(u);
}

function toggleTeacherSpeech() {
  if (!("speechSynthesis" in window)) return;
  if (isSpeaking && !isSpeechPaused) {
    window.speechSynthesis.pause();
    isSpeechPaused = true;
    updateAudioBarUI();
    return;
  }
  if (isSpeaking && isSpeechPaused) {
    window.speechSynthesis.resume();
    isSpeechPaused = false;
    updateAudioBarUI();
    return;
  }
  const topic = getActiveTopic();
  if (!topic) return;
  window.speechSynthesis.cancel();
  speechChunks = splitSpeechIntoChunks(buildTeacherSpeechText(topic));
  speechChunkIndex = 0;
  isSpeaking = true;
  isSpeechPaused = false;
  updateAudioBarUI();
  speakNextChunk();
}

function stopTeacherSpeech() {
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  isSpeaking = false;
  isSpeechPaused = false;
  speechChunks = [];
  speechChunkIndex = 0;
  updateAudioBarUI();
}

function buildAudioTeacherBarHtml() {
  return `
    <div class="audio-teacher-bar">
      <div class="audio-teacher-info">
        <span class="audio-wave-badge" aria-hidden="true">🎧</span>
        <span id="audio-teacher-status">Explicação em áudio</span>
      </div>
      <div class="audio-teacher-controls">
        <button type="button" class="btn-audio-play" id="audio-play-btn"><span>▶️ Ouvir explicação</span></button>
        <button type="button" class="btn-audio-stop hidden" id="audio-stop-btn"><span>⏹️ Parar</span></button>
        <select class="audio-speed-select hidden" id="audio-voice-select" aria-label="Escolha a voz"></select>
        <select class="audio-speed-select" id="audio-speed-select" aria-label="Velocidade da voz">
          <option value="1" ${speechRate === 1 ? "selected" : ""}>1.0x</option>
          <option value="1.25" ${speechRate === 1.25 ? "selected" : ""}>1.25x</option>
          <option value="1.5" ${speechRate === 1.5 ? "selected" : ""}>1.5x</option>
        </select>
      </div>
    </div>
  `;
}

function attachAudioEvents() {
  document.getElementById("audio-play-btn")?.addEventListener("click", toggleTeacherSpeech);
  document.getElementById("audio-stop-btn")?.addEventListener("click", stopTeacherSpeech);
  populateVoiceSelector();
  document.getElementById("audio-voice-select")?.addEventListener("change", (e) => {
    selectedVoiceName = e.target.value;
  });
  document.getElementById("audio-speed-select")?.addEventListener("change", (e) => {
    speechRate = parseFloat(e.target.value) || 1;
  });
}

window.addEventListener("beforeunload", stopTeacherSpeech);

/* ============================================================================
   ESTADO DA APLICAÇÃO E RENDERIZAÇÃO
   ============================================================================ */
let currentView = 'home';
let activeGroup = 'basicos';
let activeTopicId = STUDY_TOPICS[0].id;
let completedIds = [];
let quizAnswers = {};
let toastTimer = null;

const STORAGE_KEY = 'bcb_fgv_completed_modules_v2';

function loadProgress() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    if (Array.isArray(raw)) completedIds = raw;
  } catch (e) {
    completedIds = [];
  }
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(completedIds));
  } catch (e) {}
}

function getTopicsByGroup(group) {
  return STUDY_TOPICS.filter((t) => t.group === group);
}

function getActiveTopic() {
  return STUDY_TOPICS.find((t) => t.id === activeTopicId) || STUDY_TOPICS[0];
}

function showToast(msg, isSuccess = true) {
  const box = document.getElementById('toast-box');
  const inner = document.getElementById('toast-inner');
  const msgEl = document.getElementById('toast-msg');
  if (!box || !inner || !msgEl) return;
  msgEl.textContent = msg;
  inner.className = isSuccess
    ? 'bg-[#432f2e] border-2 border-[#c4dae8] text-[#c4dae8] px-4 py-3 rounded-xl shadow-2xl text-xs font-extrabold flex items-center gap-2.5'
    : 'bg-[#432f2e] border-2 border-[#feefb8] text-[#feefb8] px-4 py-3 rounded-xl shadow-2xl text-xs font-extrabold flex items-center gap-2.5';
  box.classList.remove('opacity-0', 'translate-y-3');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => box.classList.add('opacity-0', 'translate-y-3'), 2800);
}

window.openHomePage = function () {
  stopTeacherSpeech();
  currentView = 'home';
  renderAll();
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

window.switchModuleGroup = function (group) {
  stopTeacherSpeech();
  currentView = 'study';
  if (activeGroup !== group) {
    activeGroup = group;
    const list = getTopicsByGroup(group);
    if (list.length > 0) activeTopicId = list[0].id;
  }
  renderAll();
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

function updateHeaderProgress() {
  const total = STUDY_TOPICS.length;
  const done = completedIds.filter((id) => STUDY_TOPICS.some((t) => t.id === id)).length;
  const pct = Math.round((done / total) * 100);

  document.getElementById('progress-text').textContent = `${done}/${total} módulos (${pct}%)`;
  document.getElementById('progress-bar').style.width = `${pct}%`;

  const basicosList = getTopicsByGroup('basicos');
  const espList = getTopicsByGroup('especificos');
  document.getElementById('badge-basicos').textContent = `${basicosList.filter((t) => completedIds.includes(t.id)).length}/${basicosList.length}`;
  document.getElementById('badge-especificos').textContent = `${espList.filter((t) => completedIds.includes(t.id)).length}/${espList.length}`;

  const tabGuia = document.getElementById('tab-guia');
  const tabBasicos = document.getElementById('tab-basicos');
  const tabEsp = document.getElementById('tab-especificos');
  const inactive = 'flex-1 sm:flex-initial px-3.5 py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-2 text-[#feefb8]/85 hover:text-[#feefb8] hover:bg-[#432f2e]';

  tabGuia.className = inactive;
  tabBasicos.className = inactive;
  tabEsp.className = inactive;

  if (currentView === 'home') {
    tabGuia.className = 'flex-1 sm:flex-initial px-3.5 py-2 rounded-lg text-xs font-extrabold transition-all flex items-center justify-center gap-1.5 bg-[#feefb8] text-[#432f2e] shadow-sm';
  } else if (activeGroup === 'basicos') {
    tabBasicos.className = 'flex-1 sm:flex-initial px-3.5 py-2 rounded-lg text-xs font-extrabold transition-all flex items-center justify-center gap-2 bg-[#c4dae8] text-[#432f2e] shadow-sm';
    document.getElementById('timeline-heading').textContent = 'Módulo I: Conhecimentos Gerais (3 Módulos Integrados • Banca FGV)';
  } else {
    tabEsp.className = 'flex-1 sm:flex-initial px-3.5 py-2 rounded-lg text-xs font-extrabold transition-all flex items-center justify-center gap-2 bg-[#feefb8] text-[#432f2e] shadow-sm';
    document.getElementById('timeline-heading').textContent = 'Módulo II: Conhecimentos Específicos (7 Módulos Integrados • Banca FGV)';
  }
}

function renderTimelineSVG() {
  const blocksBg = document.getElementById('svg-blocks-bg');
  const container = document.getElementById('svg-nodes-container');
  const trackBg = document.getElementById('svg-track-bg');
  const trackFg = document.getElementById('svg-track-fg');
  blocksBg.innerHTML = '';
  container.innerHTML = '';

  const groupTopics = getTopicsByGroup(activeGroup);
  const startX = 125;
  const endX = 1035;
  const gap = groupTopics.length > 1 ? (endX - startX) / (groupTopics.length - 1) : 0;
  trackBg.setAttribute('x1', String(startX));
  trackBg.setAttribute('x2', String(endX));
  trackFg.setAttribute('x1', String(startX));
  trackFg.setAttribute('x2', String(endX));

  groupTopics.forEach((topic, idx) => {
    const x = startX + idx * gap;
    const y = 95;
    const isSelected = topic.id === activeTopicId;
    const isCompleted = completedIds.includes(topic.id);

    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('class', 'svg-node');
    g.innerHTML = `
      <circle cx="${x}" cy="${y}" r="22" fill="${isSelected ? '#432f2e' : isCompleted ? '#c4dae8' : '#fcfaf2'}" stroke="#432f2e" stroke-width="2.5" />
      <text x="${x}" y="${y + 5}" text-anchor="middle" fill="${isSelected ? '#feefb8' : '#432f2e'}" font-size="13" font-weight="800">${isCompleted ? '✓' : topic.stepNumber}</text>
      <text x="${x}" y="${y + 42}" text-anchor="middle" fill="#432f2e" font-size="11.5" font-weight="800">${topic.shortTitle}</text>
    `;
    g.addEventListener('click', () => {
      stopTeacherSpeech();
      activeTopicId = topic.id;
      renderAll();
    });
    container.appendChild(g);
  });
}

function renderStudyContent() {
  const topic = getActiveTopic();
  const groupTopics = getTopicsByGroup(activeGroup);
  const indexInGroup = groupTopics.findIndex((t) => t.id === topic.id);
  const isCompleted = completedIds.includes(topic.id);
  const container = document.getElementById('study-container');

  const sectionsHTML = topic.sections.map((sec) => `
    <article id="${sec.id}" class="scroll-mt-28 bg-[#fffdf7] border-2 border-[#432f2e]/15 rounded-2xl p-5 sm:p-6 shadow-sm">
      <h3 class="text-base sm:text-lg font-extrabold text-[#432f2e] mb-3">${sec.heading}</h3>
      <div class="text-sm sm:text-[15px] font-medium space-y-2.5">${sec.body}</div>
    </article>
  `).join('');

  const trapsHTML = topic.fgvTraps.map((trap, i) => `
    <li class="flex items-start gap-3 bg-[#feefb8]/55 border border-[#432f2e]/20 rounded-xl p-3.5">
      <span class="px-2 py-0.5 rounded-md bg-[#432f2e] text-[#feefb8] font-mono text-xs font-extrabold shrink-0">ALERTA 0${i + 1}</span>
      <span class="text-sm font-semibold text-[#432f2e]">${trap}</span>
    </li>
  `).join('');

  const quizHTML = topic.quiz.map((q, qIdx) => {
    const chosen = quizAnswers[`${topic.id}-${qIdx}`];
    const done = chosen !== undefined;
    return `
      <div class="bg-[#fcfaf2] border-2 border-[#432f2e]/15 rounded-2xl p-4 sm:p-5 space-y-3">
        <p class="text-sm sm:text-[15px] font-extrabold text-[#432f2e]">${q.question}</p>
        <div class="space-y-2">
          ${q.options.map((opt, optIdx) => `
            <button type="button" onclick="handleQuizAnswer('${topic.id}', ${qIdx}, ${optIdx})"
              class="w-full text-left p-3 rounded-xl border-2 text-sm font-semibold ${
                !done ? 'bg-[#fffdf7] border-[#432f2e]/15 hover:bg-[#feefb8]/50'
                  : optIdx === q.correctIndex ? 'bg-[#c4dae8] border-[#432f2e] font-extrabold'
                  : optIdx === chosen ? 'bg-rose-100 border-rose-700' : 'bg-[#fcfaf2]/60 border-[#432f2e]/10 opacity-60'
              }">${opt}</button>
          `).join('')}
        </div>
        ${done ? `<div class="p-3.5 rounded-xl bg-[#432f2e] text-[#feefb8] text-xs sm:text-sm">${q.explanation}</div>` : ''}
      </div>
    `;
  }).join('');

  const hasPrev = indexInGroup > 0 || activeGroup === 'especificos';
  const hasNext = indexInGroup < groupTopics.length - 1 || activeGroup === 'basicos';

  container.innerHTML = `
    ${buildAudioTeacherBarHtml()}
    <div class="bg-gradient-to-br from-[#fffdf7] to-[#eef5f9] border-2 border-[#c4dae8] rounded-2xl p-5 sm:p-7 shadow-md">
      <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div class="space-y-2">
          <span class="px-2.5 py-1 rounded-lg bg-[#432f2e] text-[#feefb8] text-xs font-extrabold">${topic.moduleTitle} • ${topic.discipline}</span>
          <h2 class="text-xl sm:text-2xl font-extrabold text-[#432f2e]">${topic.shortTitle}: ${topic.subtitle}</h2>
          <p class="text-xs sm:text-sm font-semibold text-[#432f2e]/85"><strong>FGV:</strong> ${topic.fgvWeight}</p>
        </div>
        <button type="button" onclick="toggleTopicComplete('${topic.id}')"
          class="px-5 py-3 rounded-xl font-extrabold text-sm ${isCompleted ? 'bg-[#c4dae8] text-[#432f2e] border-2 border-[#432f2e]' : 'bg-[#432f2e] text-[#feefb8]'}">
          ${isCompleted ? '✓ Módulo Concluído' : 'Marcar Módulo como Concluído'}
        </button>
      </div>
      <div class="mt-4 pt-4 border-t border-[#432f2e]/15">${topic.intro}</div>
    </div>
    <div class="space-y-5">${sectionsHTML}</div>
    <div class="bg-[#fffdf7] border-2 border-[#432f2e]/15 rounded-2xl p-5 sm:p-6 shadow-sm">
      <h3 class="text-sm sm:text-base font-extrabold text-[#432f2e] mb-3">${topic.svgDiagramTitle}</h3>
      ${topic.svgDiagram}
    </div>
    <div class="bg-[#fffdf7] border-2 border-[#432f2e]/20 rounded-2xl p-5 sm:p-6 shadow-sm">
      <h3 class="text-base sm:text-lg font-extrabold text-[#432f2e] mb-3">Pontos de Atenção (FGV)</h3>
      <ul class="space-y-3">${trapsHTML}</ul>
    </div>
    <div class="bg-[#fffdf7] border-2 border-[#c4dae8] rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
      <h3 class="text-base sm:text-lg font-extrabold text-[#432f2e]">Mini-Simulado Comentado (Estilo FGV)</h3>
      <div class="space-y-4">${quizHTML}</div>
    </div>
    <div class="flex items-center justify-between gap-3 pt-2">
      <button type="button" onclick="navigateTopic(-1)" ${!hasPrev ? 'disabled' : ''} class="px-5 py-3 rounded-xl border-2 border-[#432f2e]/25 bg-[#fffdf7] text-[#432f2e] text-sm font-extrabold disabled:opacity-40">← Módulo Anterior</button>
      <button type="button" onclick="navigateTopic(1)" ${!hasNext ? 'disabled' : ''} class="px-5 py-3 rounded-xl bg-[#432f2e] text-[#feefb8] text-sm font-extrabold disabled:opacity-40">Próximo Módulo →</button>
    </div>
  `;

  attachAudioEvents();
  updateAudioBarUI();
}

function setupSearch() {
  const input = document.getElementById('search-input');
  const resultsBox = document.getElementById('search-results');
  input?.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    if (q.length < 2) {
      resultsBox?.classList.add('hidden');
      return;
    }
    const matches = STUDY_TOPICS.filter((t) =>
      (t.shortTitle + ' ' + t.subtitle + ' ' + t.sections.map((s) => s.heading + ' ' + s.body).join(' ')).toLowerCase().includes(q)
    );
    resultsBox.innerHTML = matches.length
      ? matches.map((m) => `<button type="button" onclick="selectSearchedTopic('${m.id}', '${m.group}')" class="w-full text-left px-3.5 py-2.5 hover:bg-[#feefb8] border-b border-[#432f2e]/15 text-xs font-extrabold text-[#432f2e]">${m.stepNumber} • ${m.shortTitle}</button>`).join('')
      : `<div class="p-3 text-xs text-[#432f2e]/75">Nenhum resultado.</div>`;
    resultsBox.classList.remove('hidden');
  });
}

window.selectSearchedTopic = function (topicId, group) {
  stopTeacherSpeech();
  currentView = 'study';
  activeGroup = group;
  activeTopicId = topicId;
  document.getElementById('search-results')?.classList.add('hidden');
  renderAll();
};

window.toggleTopicComplete = function (topicId) {
  const i = completedIds.indexOf(topicId);
  if (i === -1) {
    completedIds.push(topicId);
    showToast('Módulo marcado como concluído!', true);
  } else {
    completedIds.splice(i, 1);
    showToast('Marcação removida.', false);
  }
  saveProgress();
  renderAll();
};

window.handleQuizAnswer = function (topicId, qIdx, optIdx) {
  quizAnswers[`${topicId}-${qIdx}`] = optIdx;
  renderStudyContent();
};

window.navigateTopic = function (delta) {
  const list = getTopicsByGroup(activeGroup);
  const idx = list.findIndex((t) => t.id === activeTopicId);
  const next = idx + delta;

  if (next >= 0 && next < list.length) {
    stopTeacherSpeech();
    activeTopicId = list[next].id;
    renderAll();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  if (delta > 0 && activeGroup === 'basicos') {
    const esp = getTopicsByGroup('especificos');
    if (esp.length > 0) {
      stopTeacherSpeech();
      activeGroup = 'especificos';
      activeTopicId = esp[0].id;
      renderAll();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  } else if (delta < 0 && activeGroup === 'especificos') {
    const bas = getTopicsByGroup('basicos');
    if (bas.length > 0) {
      stopTeacherSpeech();
      activeGroup = 'basicos';
      activeTopicId = bas[bas.length - 1].id;
      renderAll();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }
};

function renderAll() {
  updateHeaderProgress();
  const isHome = currentView === 'home';
  document.getElementById('timeline-section')?.classList.toggle('hidden', isHome);
  document.getElementById('home-page-container')?.classList.toggle('hidden', !isHome);
  document.getElementById('study-container')?.classList.toggle('hidden', isHome);
  if (!isHome) {
    renderTimelineSVG();
    renderStudyContent();
  }
}

const EDITAL_CHECKLIST_DATA = STUDY_TOPICS.map((t) => ({
  id: `chk-${t.id}`,
  title: `${t.stepNumber} • ${t.discipline}`,
  tag: t.group === 'basicos' ? 'Geral' : 'Específico',
  topics: t.sections.map((s) => s.heading)
}));

const CHECKLIST_STORAGE_KEY = 'bcb_edital_checklist_v2';
let checkedTopics = {};
let openChecklistGroups = {};

function loadChecklistState() {
  try {
    checkedTopics = JSON.parse(localStorage.getItem(CHECKLIST_STORAGE_KEY) || '{}') || {};
  } catch (e) {
    checkedTopics = {};
  }
}

function saveChecklistState() {
  try {
    localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checkedTopics));
  } catch (e) {}
}

window.toggleChecklistGroup = (id) => { openChecklistGroups[id] = !openChecklistGroups[id]; renderEditalChecklist(); };
window.toggleAllChecklistAccordions = (open) => { EDITAL_CHECKLIST_DATA.forEach((g) => { openChecklistGroups[g.id] = open; }); renderEditalChecklist(); };
window.toggleChecklistItem = (key) => { checkedTopics[key] = !checkedTopics[key]; saveChecklistState(); renderEditalChecklist(); };

function renderEditalChecklist() {
  const container = document.getElementById('edital-checklist-container');
  if (!container) return;
  let total = 0;
  let done = 0;

  container.innerHTML = EDITAL_CHECKLIST_DATA.map((g) => {
    const isOpen = !!openChecklistGroups[g.id];
    const gDone = g.topics.filter((_, idx) => !!checkedTopics[`${g.id}-${idx}`]).length;
    total += g.topics.length;
    done += gDone;
    return `
      <div class="checklist-group ${isOpen ? 'is-open' : ''}">
        <button type="button" class="checklist-header" onclick="toggleChecklistGroup('${g.id}')">
          <span class="text-sm font-extrabold text-[#432f2e]">${g.title}</span>
          <span class="font-mono text-xs font-extrabold text-[#432f2e]">${gDone}/${g.topics.length}</span>
        </button>
        <div class="checklist-body">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-1.5">
            ${g.topics.map((tp, idx) => {
              const key = `${g.id}-${idx}`;
              const checked = !!checkedTopics[key];
              return `<label class="checklist-item ${checked ? 'is-done' : ''}"><input type="checkbox" ${checked ? 'checked' : ''} onchange="toggleChecklistItem('${key}')" /><span class="text-xs sm:text-sm font-semibold text-[#432f2e]">${tp}</span></label>`;
            }).join('')}
          </div>
        </div>
      </div>
    `;
  }).join('');

  const pct = total ? Math.round((done / total) * 100) : 0;
  const badge = document.getElementById('checklist-global-badge');
  const bar = document.getElementById('checklist-global-bar');
  if (badge) badge.textContent = `${done}/${total} tópicos (${pct}%)`;
  if (bar) bar.style.width = `${pct}%`;
}

document.getElementById('reset-progress-btn')?.addEventListener('click', () => {
  completedIds = [];
  quizAnswers = {};
  checkedTopics = {};
  saveProgress();
  saveChecklistState();
  renderAll();
  renderEditalChecklist();
  showToast('Progresso reiniciado.', false);
});

loadProgress();
loadChecklistState();
setupSearch();
renderAll();
renderEditalChecklist();
