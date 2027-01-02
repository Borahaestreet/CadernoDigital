/* ============================================================================
   ESTADO DA APLICAÇÃO E PERSISTÊNCIA LOCAL (LOCALSTORAGE)
   ============================================================================ */
const STORAGE_MASTERED_KEY = "caderno_enem_mastered_v1";
const STORAGE_STATS_KEY = "caderno_enem_stats_v1";
const STORAGE_CARDS_KEY = "caderno_enem_cards_perf_v1";
const STORAGE_MM_STYLE_KEY = "caderno_enem_mm_style_v1";

let masteredTopics = new Set();
let userStats = { answered: 0, right: 0, wrong: 0 };
let cardPerf = {};
let currentMindmapStyle = "classic"; // "classic" | "organic" | "editorial"
let isMindmapExpanded = false;

try {
  const savedM = JSON.parse(localStorage.getItem(STORAGE_MASTERED_KEY) || "[]");
  if (Array.isArray(savedM)) masteredTopics = new Set(savedM);
} catch (e) {
  masteredTopics = new Set();
}

try {
  const savedS = JSON.parse(localStorage.getItem(STORAGE_STATS_KEY) || "null");
  if (savedS && typeof savedS.answered === "number") {
    userStats = {
      answered: savedS.answered || 0,
      right: savedS.right || 0,
      wrong: savedS.wrong || 0
    };
  }
} catch (e) {
  userStats = { answered: 0, right: 0, wrong: 0 };
}

try {
  const savedC = JSON.parse(localStorage.getItem(STORAGE_CARDS_KEY) || "{}");
  if (savedC && typeof savedC === "object") cardPerf = savedC;
} catch (e) {
  cardPerf = {};
}

try {
  const savedStyle = localStorage.getItem(STORAGE_MM_STYLE_KEY);
  if (savedStyle === "classic" || savedStyle === "organic" || savedStyle === "editorial") {
    currentMindmapStyle = savedStyle;
  }
} catch (e) {
  currentMindmapStyle = "classic";
}

function saveMindmapStyle(style) {
  currentMindmapStyle = style;
  try {
    localStorage.setItem(STORAGE_MM_STYLE_KEY, style);
  } catch (e) {}
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_MASTERED_KEY, JSON.stringify([...masteredTopics]));
    localStorage.setItem(STORAGE_STATS_KEY, JSON.stringify(userStats));
    localStorage.setItem(STORAGE_CARDS_KEY, JSON.stringify(cardPerf));
  } catch (e) {}
  updateGlobalStats();
  renderHomeStats();
}

let currentView = "home"; // "home" | "topic" | "empty"
let currentSubjectId = STUDY_DATA[0].id;
let currentTopicId = STUDY_DATA[0].topics[0].id;
let currentMode = "mindmap"; // "mindmap" | "flashcards" | "fillblank" | "vestibular" | "port-supermap"

// Estado dos flashcards
let activeDeck = [];
let cardIndex = 0;
let isFlipped = false;
let correctCount = 0;
let missedCards = [];
let isTransitioning = false;
let fcReinforcementRead = false;

// Estado do joguinho Completar
let fbDeck = [];
let fbIndex = 0;
let fbSlots = [];
let fbChips = [];
let fbFirstTryCorrect = 0;
let fbAttemptedCurrent = false;
let fbLocked = false;
let fbMissedItems = [];
let fbReinforcementRead = false;

/* ============================================================================
   MOTOR DE VOZ DA PROFESSORA (WEB SPEECH API - PT-BR NATURAL)
   ============================================================================ */
let speechRate = 1;
let selectedVoiceName = "";
let isSpeaking = false;
let isSpeechPaused = false;
let speechChunks = [];
let speechChunkIndex = 0;

function getPtBrVoices() {
  if (!("speechSynthesis" in window)) return [];
  return window.speechSynthesis
    .getVoices()
    .filter((v) => v.lang && v.lang.toLowerCase().startsWith("pt"));
}

function getPreferredPtBrVoice() {
  const ptVoices = getPtBrVoices();
  if (ptVoices.length === 0) return null;

  if (selectedVoiceName) {
    const chosen = ptVoices.find((v) => v.name === selectedVoiceName);
    if (chosen) return chosen;
  }

  const priorityHints = ["francisca", "thalita", "natural", "online", "google português", "luciana", "vitória", "camila"];
  for (const hint of priorityHints) {
    const match = ptVoices.find((v) => v.name.toLowerCase().includes(hint));
    if (match) return match;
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
  voiceSelect.innerHTML = ptVoices
    .map((v) => {
      const cleanName = v.name
        .replace(/Microsoft\s+/i, "")
        .replace(/\s+-\s+Portuguese\s*\(Brazil\)/i, "")
        .replace(/Online\s*\(Natural\)/i, "(Natural)");
      return `<option value="${v.name}" ${v.name === selectedVoiceName ? "selected" : ""}>🗣️ ${cleanName}</option>`;
    })
    .join("");
}

if ("speechSynthesis" in window) {
  window.speechSynthesis.onvoiceschanged = () => populateVoiceSelector();
}

function cleanTextForSpeech(html) {
  if (!html) return "";
  return String(html)
    .replace(/<svg[\s\S]*?<\/svg>/gi, " ")
    .replace(/<br\s*\/?>/gi, ". ")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, " e ")
    .replace(/&lt;/gi, " menor que ")
    .replace(/&gt;/gi, " maior que ")
    .replace(/\bH₂O\b/g, "água")
    .replace(/\bCO₂\b/g, "gás carbônico")
    .replace(/\bO₂\b/g, "gás oxigênio")
    .replace(/\bN₂\b/g, "gás nitrogênio")
    .replace(/\bC₆H₁₂O₆\b/g, "glicose")
    .replace(/\bex\.:\s*/gi, "por exemplo: ")
    .replace(/\bvs\.\s*/gi, "versus ")
    .replace(/\bpH\b/g, "pê agá")
    .replace(/\bATP\b/g, "a tê pê")
    .replace(/\bDNA\b/g, "dê ene a")
    .replace(/\bRNA\b/g, "erre ene a")
    .replace(/°C/g, " graus Celsius")
    .replace(/km\/h/g, "quilômetros por hora")
    .replace(/m\/s/g, "metros por segundo")
    .replace(/⇒|→/g, ", gerando ")
    .replace(/[•✦★]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function buildTeacherSpeechText(topic) {
  if (typeof AUDIO_SCRIPTS !== "undefined" && AUDIO_SCRIPTS[topic.id]) {
    return cleanTextForSpeech(AUDIO_SCRIPTS[topic.id]);
  }
  if (topic.audioScript) return cleanTextForSpeech(topic.audioScript);

  const parts = [];
  if (topic.mindmap && Array.isArray(topic.mindmap.nodes)) {
    topic.mindmap.nodes.forEach((node) => {
      parts.push(`Sobre ${cleanTextForSpeech(node.title).replace(/^\d+[\.\)]\s*/, "")}:`);
      if (Array.isArray(node.items)) {
        node.items.forEach((item) => {
          const text = cleanTextForSpeech(item);
          if (text) parts.push(text.endsWith(".") ? text : `${text}.`);
        });
      }
      if (node.formula) parts.push(`Guarde esta relação importante: ${cleanTextForSpeech(node.formula)}.`);
    });
  }
  parts.push("Agora que revisamos os pontos principais, pratique nos Flashcards, no jogo Completar e nas Questões de Vestibulares.");
  return parts.join(" ");
}

function splitSpeechIntoChunks(fullText) {
  const sentences = fullText.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [fullText];
  const chunks = [];
  let buffer = "";
  sentences.forEach((s) => {
    const trimmed = s.trim();
    if (!trimmed) return;
    if ((buffer + " " + trimmed).length > 650 && buffer.length > 0) {
      chunks.push(buffer.trim());
      buffer = trimmed;
    } else {
      buffer += (buffer ? " " : "") + trimmed;
    }
  });
  if (buffer.trim()) chunks.push(buffer.trim());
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
    if (stopBtn) stopBtn.classList.remove("hidden");
  } else if (isSpeaking && isSpeechPaused) {
    playBtn.innerHTML = "<span>▶️ Continuar</span>";
    statusEl.textContent = "Explicação pausada";
    if (stopBtn) stopBtn.classList.remove("hidden");
  } else {
    playBtn.innerHTML = "<span>▶️ Ouvir explicação</span>";
    statusEl.textContent = "Explicação em áudio";
    if (stopBtn) stopBtn.classList.add("hidden");
  }
}

function speakNextChunk() {
  if (!isSpeaking || speechChunkIndex >= speechChunks.length) {
    stopTeacherSpeech();
    return;
  }
  const utterance = new SpeechSynthesisUtterance(speechChunks[speechChunkIndex]);
  const voice = getPreferredPtBrVoice();
  if (voice) utterance.voice = voice;
  utterance.lang = "pt-BR";
  utterance.rate = speechRate;
  utterance.pitch = 1.0;
  utterance.onend = () => {
    if (!isSpeaking || isSpeechPaused) return;
    speechChunkIndex++;
    speakNextChunk();
  };
  utterance.onerror = () => stopTeacherSpeech();
  window.speechSynthesis.speak(utterance);
}

function toggleTeacherSpeech() {
  if (!("speechSynthesis" in window)) {
    alert("Seu navegador não possui suporte para leitura de áudio automática.");
    return;
  }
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
  const topic = getCurrentTopic();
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

window.addEventListener("beforeunload", stopTeacherSpeech);

/* ============================================================================
   REFERÊNCIAS DO DOM
   ============================================================================ */
const topbarInnerEl = document.querySelector(".topbar-inner");
const appLayoutEl = document.querySelector(".app-layout");
const homeSideLeftEl = document.getElementById("home-side-left");
const homeSideRightEl = document.getElementById("home-side-right");
const brandHomeBtn = document.getElementById("brand-home-btn");
const sidebarHomeBtn = document.getElementById("sidebar-home-btn");
const sidebarCurrentSubjectEl = document.getElementById("sidebar-current-subject");
const toggleSubjectsBtn = document.getElementById("toggle-subjects-btn");
const subjectTabsEl = document.getElementById("subject-tabs");
const topicListEl = document.getElementById("topic-list");
const topicsHeadingEl = document.getElementById("topics-heading");
const globalProgressPillEl = document.getElementById("global-progress-pill");

const portSupermapBtn = document.getElementById("port-supermap-btn");
const viewPortSupermapEl = document.getElementById("view-port-supermap");

const viewHomeEl = document.getElementById("view-home");
const viewEmptySubjectEl = document.getElementById("view-empty-subject");
const emptySubjectIconEl = document.getElementById("empty-subject-icon");
const emptySubjectCrumbEl = document.getElementById("empty-subject-crumb");
const emptySubjectTitleEl = document.getElementById("empty-subject-title");
const emptyBackHomeBtn = document.getElementById("empty-back-home-btn");
const viewTopicContainerEl = document.getElementById("view-topic-container");
const workspaceCrumbEl = document.getElementById("workspace-crumb");
const workspaceTitleEl = document.getElementById("workspace-title");

const statAnsweredEl = document.getElementById("stat-answered");
const statRightEl = document.getElementById("stat-right");
const statWrongEl = document.getElementById("stat-wrong");
const statMasteredEl = document.getElementById("stat-mastered");
const ratioRightLabelEl = document.getElementById("ratio-right-label");
const ratioWrongLabelEl = document.getElementById("ratio-wrong-label");
const ratioFillRightEl = document.getElementById("ratio-fill-right");
const ratioFillWrongEl = document.getElementById("ratio-fill-wrong");
const resetProgressBtn = document.getElementById("reset-progress-btn");
const resetConfirmBox = document.getElementById("reset-confirm-box");
const resetConfirmYes = document.getElementById("reset-confirm-yes");
const resetConfirmNo = document.getElementById("reset-confirm-no");

const quickSubjectSelect = document.getElementById("quick-subject-select");
const quickTopicSelect = document.getElementById("quick-topic-select");
const quickGoMindmapBtn = document.getElementById("quick-go-mindmap");
const quickGoFlashcardsBtn = document.getElementById("quick-go-flashcards");
const quickGoFillblankBtn = document.getElementById("quick-go-fillblank");

const modeSwitcherEl = document.querySelector(".mode-switcher");
const tabMindmapBtn = document.getElementById("tab-mindmap");
const tabFlashcardsBtn = document.getElementById("tab-flashcards");
const tabFillblankBtn = document.getElementById("tab-fillblank");
const tabVestibularBtn = document.getElementById("tab-vestibular");
const viewMindmapEl = document.getElementById("view-mindmap");
const viewFlashcardsEl = document.getElementById("view-flashcards");
const viewFillblankEl = document.getElementById("view-fillblank");
const viewVestibularEl = document.getElementById("view-vestibular");
const vestQuestionsContainerEl = document.getElementById("vest-questions-container");

const fbStudyScreen = document.getElementById("fb-study-screen");
const fbSummaryScreen = document.getElementById("fb-summary-screen");
const fbSegmentsEl = document.getElementById("fb-segments");
const fbCounterEl = document.getElementById("fb-counter");
const fbCardWrapperEl = document.getElementById("fb-card-wrapper");
const fbTypeBadgeEl = document.getElementById("fb-type-badge");
const fbSentenceEl = document.getElementById("fb-sentence");
const fbBankEl = document.getElementById("fb-bank");
const fbFeedbackEl = document.getElementById("fb-feedback");
const fbActionsInitialEl = document.getElementById("fb-actions-initial");
const fbActionsWrongEl = document.getElementById("fb-actions-wrong");
const fbActionsNextEl = document.getElementById("fb-actions-next");
const fbClearBtn = document.getElementById("fb-clear-btn");
const fbCheckBtn = document.getElementById("fb-check-btn");
const fbRetryBtn = document.getElementById("fb-retry-btn");
const fbRevealBtn = document.getElementById("fb-reveal-btn");
const fbNextBtn = document.getElementById("fb-next-btn");
const fbScorePercentEl = document.getElementById("fb-score-percent");
const fbScoreHeadlineEl = document.getElementById("fb-score-headline");
const fbScoreFeedbackEl = document.getElementById("fb-score-feedback");
const fbMissedBoxEl = document.getElementById("fb-missed-box");
const fbMissedCountEl = document.getElementById("fb-missed-count");
const fbMissedListEl = document.getElementById("fb-missed-list");
const fbLockHintEl = document.getElementById("fb-lock-hint");
const fbAckReadBtn = document.getElementById("fb-ack-read-btn");
const fbRetryMissedBtn = document.getElementById("fb-retry-missed-btn");
const fbRestartBtn = document.getElementById("fb-restart-btn");
const fbGotoFcBtn = document.getElementById("fb-goto-fc-btn");

const fcWelcomeScreen = document.getElementById("fc-welcome-screen");
const fcStudyScreen = document.getElementById("fc-study-screen");
const fcSummaryScreen = document.getElementById("fc-summary-screen");
const fcWelcomeTitle = document.getElementById("fc-welcome-title");
const fcWelcomeTopic = document.getElementById("fc-welcome-topic");
const fcDeckCount = document.getElementById("fc-deck-count");
const fcPriorityNotice = document.getElementById("fc-priority-notice");
const fcStartBtn = document.getElementById("fc-start-btn");
const fcSegmentsEl = document.getElementById("fc-segments");
const fcCounterEl = document.getElementById("fc-counter");
const cardWrapperEl = document.getElementById("card-wrapper");
const cardContainerEl = document.getElementById("card-container");
const cardInnerEl = document.getElementById("card-inner");
const cardFocusBadgeEl = document.getElementById("card-focus-badge");
const cardFrontTextEl = document.getElementById("card-front-text");
const cardBackHighlightEl = document.getElementById("card-back-highlight");
const cardBackExplanationEl = document.getElementById("card-back-explanation");
const fcWrongBtn = document.getElementById("fc-wrong-btn");
const fcRightBtn = document.getElementById("fc-right-btn");
const fcScorePercentEl = document.getElementById("fc-score-percent");
const fcScoreHeadlineEl = document.getElementById("fc-score-headline");
const fcScoreFeedbackEl = document.getElementById("fc-score-feedback");
const fcMissedBoxEl = document.getElementById("fc-missed-box");
const fcMissedCountEl = document.getElementById("fc-missed-count");
const fcMissedListEl = document.getElementById("fc-missed-list");
const fcLockHintEl = document.getElementById("fc-lock-hint");
const fcAckReadBtn = document.getElementById("fc-ack-read-btn");
const fcRetryMissedBtn = document.getElementById("fc-retry-missed-btn");
const fcRestartAllBtn = document.getElementById("fc-restart-all-btn");

const redMistOverlay = document.getElementById("red-mist-overlay");
const glitterCanvas = document.getElementById("glitter-canvas");
const ctx = glitterCanvas.getContext("2d");

/* ============================================================================
   FUNÇÕES AUXILIARES
   ============================================================================ */
function getCurrentSubject() {
  return STUDY_DATA.find((s) => s.id === currentSubjectId) || STUDY_DATA[0];
}

function getCurrentTopic() {
  const subj = getCurrentSubject();
  if (!subj.topics || subj.topics.length === 0) return null;
  return subj.topics.find((t) => t.id === currentTopicId) || subj.topics[0];
}

function applySubjectAccent() {
  const subj = getCurrentSubject();
  document.documentElement.style.setProperty("--subj-accent", subj.accent);
  document.documentElement.style.setProperty("--subj-bg", subj.accentBg);
  document.documentElement.style.setProperty("--subj-border", subj.accentBorder || subj.accent);
}

function getTotalTopicsCount() {
  return STUDY_DATA.reduce((acc, s) => acc + s.topics.length, 0);
}

function updateGlobalStats() {
  globalProgressPillEl.textContent = `✦ ${masteredTopics.size}/${getTotalTopicsCount()} tópicos dominados`;
}

function stripHtmlTags(html) {
  return html ? String(html).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim() : "";
}

function extractKeywords(text) {
  const stopWords = new Set(["como", "qual", "quais", "para", "pelo", "pela", "entre", "sobre", "quando", "onde", "porque", "essa", "esse", "esta", "este", "isso", "isto", "mais", "menos", "muito", "cada", "todo", "toda", "todos", "todas"]);
  return stripHtmlTags(text).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter((w) => w.length >= 4 && !stopWords.has(w));
}

function buildReinforcementLesson(topic, queryText, baseExplanation) {
  if (!topic || !topic.mindmap || !Array.isArray(topic.mindmap.nodes)) return baseExplanation || "";
  const keywords = extractKeywords(queryText);
  let bestNode = null;
  let bestSnippets = [];
  let bestScore = 0;

  topic.mindmap.nodes.forEach((node) => {
    const titleNorm = stripHtmlTags(node.title).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    let nodeScore = 0;
    keywords.forEach((kw) => { if (titleNorm.includes(kw)) nodeScore += 3; });
    const scoredItems = [];
    if (Array.isArray(node.items)) {
      node.items.forEach((itemHtml) => {
        if (itemHtml.includes("<svg")) return;
        const plain = stripHtmlTags(itemHtml).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        let itemScore = 0;
        keywords.forEach((kw) => { if (plain.includes(kw)) itemScore += 2; });
        if (itemScore > 0) scoredItems.push({ html: itemHtml, score: itemScore });
      });
    }
    scoredItems.sort((a, b) => b.score - a.score);
    const totalScore = nodeScore + scoredItems.reduce((acc, s) => acc + s.score, 0);
    if (totalScore > bestScore && scoredItems.length > 0) {
      bestScore = totalScore;
      bestNode = node;
      bestSnippets = scoredItems.slice(0, 2).map((s) => s.html);
    }
  });

  if (bestNode && bestSnippets.length > 0) {
    return `<strong>Revisão do conteúdo (${stripHtmlTags(bestNode.title)}):</strong><br>${bestSnippets.join("<br>• ")}<br><br><strong>Por que essa é a resposta:</strong> ${baseExplanation}`;
  }
  return `<strong>Explicação detalhada:</strong> ${baseExplanation}`;
}

function updateLayoutForMode() {
  const inMindmap = currentView === "topic" && currentMode === "mindmap";
  const inHome = currentView === "home";
  const isPort = currentSubjectId === "portugues";
  const needsWide = inMindmap && !isPort && (currentMindmapStyle === "organic" || currentMindmapStyle === "editorial");

  if (!inMindmap) isMindmapExpanded = false;
  if (homeSideLeftEl) homeSideLeftEl.classList.toggle("hidden", !inHome);
  if (homeSideRightEl) homeSideRightEl.classList.toggle("hidden", !inHome);
  if (appLayoutEl) {
    appLayoutEl.classList.toggle("is-home", inHome);
    appLayoutEl.classList.toggle("mm-wide", !inHome && needsWide && !isMindmapExpanded);
    appLayoutEl.classList.toggle("mm-fullscreen", inMindmap && isMindmapExpanded);
  }
  if (topbarInnerEl) {
    topbarInnerEl.classList.toggle("mm-wide", inHome || needsWide || (inMindmap && isMindmapExpanded));
  }
}

function drawEditorialConnectors() {
  const grid = viewMindmapEl.querySelector(".mm-editorial-grid");
  const svg = viewMindmapEl.querySelector(".mm-editorial-grid > .mm-connectors-svg");
  const centerEl = viewMindmapEl.querySelector(".mm-editorial-center");
  if (!grid || !svg || !centerEl || window.innerWidth <= 960) {
    if (svg) svg.innerHTML = "";
    return;
  }
  const gRect = grid.getBoundingClientRect();
  const cRect = centerEl.getBoundingClientRect();
  if (!gRect.width || !gRect.height) return;
  svg.setAttribute("viewBox", `0 0 ${Math.round(gRect.width)} ${Math.round(gRect.height)}`);
  const cLeft = cRect.left - gRect.left, cRight = cRect.right - gRect.left, cTop = cRect.top - gRect.top, cBottom = cRect.bottom - gRect.top, cWidth = cRect.width;
  const strokeColor = "#8B6BB8";
  let pathsHtml = "";
  const dot = (x, y) => `<rect x="${(x - 3.5).toFixed(1)}" y="${(y - 3.5).toFixed(1)}" width="7" height="7" rx="1.5" fill="#FAF5EC" stroke="${strokeColor}" stroke-width="1.8" />`;
  function connectColumn(selector, side) {
    const nodes = Array.from(grid.querySelectorAll(selector));
    const topNodes = [], midNodes = [], botNodes = [];
    nodes.forEach((node) => {
      const nRect = node.getBoundingClientRect();
      const midY = nRect.top + nRect.height / 2 - gRect.top;
      if (midY < cTop - 2) topNodes.push({ nRect, midY });
      else if (midY > cBottom + 2) botNodes.push({ nRect, midY });
      else midNodes.push({ nRect, midY });
    });
    topNodes.forEach(({ nRect, midY }, idx) => {
      const sx = side === "left" ? nRect.right - gRect.left + 4 : nRect.left - gRect.left - 4;
      const spread = topNodes.length > 1 ? 0.18 + (idx / (topNodes.length - 1)) * 0.22 : 0.28;
      const elbowX = side === "left" ? cLeft + cWidth * spread : cRight - cWidth * spread;
      const ey = cTop - 6, r = Math.max(4, Math.min(13, Math.abs(ey - midY) * 0.45, Math.abs(elbowX - sx) * 0.45)), dir = side === "left" ? 1 : -1;
      pathsHtml += `<path d="M ${sx.toFixed(1)} ${midY.toFixed(1)} L ${(elbowX - dir * r).toFixed(1)} ${midY.toFixed(1)} Q ${elbowX.toFixed(1)} ${midY.toFixed(1)} ${elbowX.toFixed(1)} ${(midY + r).toFixed(1)} L ${elbowX.toFixed(1)} ${ey.toFixed(1)}" fill="none" stroke="${strokeColor}" stroke-width="2" />` + dot(sx, midY);
    });
    midNodes.forEach(({ nRect, midY }) => {
      const sx = side === "left" ? nRect.right - gRect.left + 4 : nRect.left - gRect.left - 4, ex = side === "left" ? cLeft - 6 : cRight + 6;
      pathsHtml += `<line x1="${sx.toFixed(1)}" y1="${midY.toFixed(1)}" x2="${ex.toFixed(1)}" y2="${midY.toFixed(1)}" stroke="${strokeColor}" stroke-width="2" />` + dot(sx, midY);
    });
    botNodes.forEach(({ nRect, midY }, idx) => {
      const sx = side === "left" ? nRect.right - gRect.left + 4 : nRect.left - gRect.left - 4;
      const spread = botNodes.length > 1 ? 0.18 + (idx / (botNodes.length - 1)) * 0.22 : 0.28;
      const elbowX = side === "left" ? cLeft + cWidth * spread : cRight - cWidth * spread;
      const ey = cBottom + 6, r = Math.max(4, Math.min(13, Math.abs(midY - ey) * 0.45, Math.abs(elbowX - sx) * 0.45)), dir = side === "left" ? 1 : -1;
      pathsHtml += `<path d="M ${sx.toFixed(1)} ${midY.toFixed(1)} L ${(elbowX - dir * r).toFixed(1)} ${midY.toFixed(1)} Q ${elbowX.toFixed(1)} ${midY.toFixed(1)} ${elbowX.toFixed(1)} ${(midY - r).toFixed(1)} L ${elbowX.toFixed(1)} ${ey.toFixed(1)}" fill="none" stroke="${strokeColor}" stroke-width="2" />` + dot(sx, midY);
    });
  }
  connectColumn(".mm-editorial-col.left .mm-editorial-node", "left");
  connectColumn(".mm-editorial-col.right .mm-editorial-node", "right");
  svg.innerHTML = pathsHtml;
}

function drawOrganicConnectors() {
  const wrap = viewMindmapEl.querySelector(".mm-organic-wrap");
  const svg = viewMindmapEl.querySelector(".mm-organic-wrap > .mm-connectors-svg");
  const centerEl = viewMindmapEl.querySelector(".mm-organic-center");
  if (!wrap || !svg || !centerEl || window.innerWidth < 780) {
    if (svg) svg.innerHTML = "";
    return;
  }
  const wRect = wrap.getBoundingClientRect(), cRect = centerEl.getBoundingClientRect();
  if (!wRect.width || !wRect.height) return;
  svg.setAttribute("viewBox", `0 0 ${Math.round(wRect.width)} ${Math.round(wRect.height)}`);
  const cLeft = cRect.left - wRect.left, cTop = cRect.top - wRect.top, cBottom = cRect.bottom - wRect.top, cWidth = cRect.width;
  const toneColors = { "tone-lilac": "#A990CC", "tone-pink": "#E38AB9", "tone-indigo": "#8C9EF5", "tone-amber": "#DFB24C", "tone-emerald": "#6CC59F" };
  let pathsHtml = "";
  const getColor = (el) => Object.keys(toneColors).find((k) => el.classList.contains(k)) ? toneColors[Object.keys(toneColors).find((k) => el.classList.contains(k))] : "#A990CC";
  const topCards = Array.from(wrap.querySelectorAll(".mm-organic-top .mm-node"));
  topCards.forEach((card, i) => {
    const r = card.getBoundingClientRect(), tx = r.left + r.width / 2 - wRect.left, ty = r.bottom - wRect.top + 6, sx = cLeft + cWidth * ((i + 1) / (topCards.length + 1)), sy = cTop - 4;
    pathsHtml += `<path d="M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${(sx + (tx - sx) * 0.35).toFixed(1)} ${(sy - Math.abs(sy - ty) * 0.55).toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)}" fill="none" stroke="${getColor(card)}" stroke-width="3" stroke-linecap="round" />`;
  });
  const bottomCards = Array.from(wrap.querySelectorAll(".mm-organic-bottom .mm-node"));
  bottomCards.forEach((card, i) => {
    const r = card.getBoundingClientRect(), tx = r.left + r.width / 2 - wRect.left, ty = r.top - wRect.top - 6, sx = cLeft + cWidth * ((i + 1) / (bottomCards.length + 1)), sy = cBottom + 4;
    pathsHtml += `<path d="M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${(sx + (tx - sx) * 0.35).toFixed(1)} ${(sy + Math.abs(ty - sy) * 0.55).toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)}" fill="none" stroke="${getColor(card)}" stroke-width="3" stroke-linecap="round" />`;
  });
  svg.innerHTML = pathsHtml;
}

function syncActiveMindmapConnectors() {
  if (currentView !== "topic" || currentMode !== "mindmap" || currentSubjectId === "portugues") return;
  if (currentMindmapStyle === "editorial") drawEditorialConnectors();
  else if (currentMindmapStyle === "organic") drawOrganicConnectors();
}

/* ============================================================================
   HOME & SIDEBAR
   ============================================================================ */
function renderHomeStats() {
  const totalAns = userStats.answered;
  const rightPct = totalAns > 0 ? Math.round((userStats.right / totalAns) * 100) : 0;
  const wrongPct = totalAns > 0 ? 100 - rightPct : 0;
  statAnsweredEl.textContent = totalAns;
  statRightEl.textContent = `${userStats.right} (${rightPct}%)`;
  statWrongEl.textContent = userStats.wrong;
  statMasteredEl.textContent = `${masteredTopics.size}/${getTotalTopicsCount()}`;
  ratioRightLabelEl.textContent = `Acertos: ${rightPct}%`;
  ratioWrongLabelEl.textContent = `Erros: ${wrongPct}%`;
  ratioFillRightEl.style.width = `${rightPct}%`;
  ratioFillWrongEl.style.width = `${wrongPct}%`;
}

function renderHomeQuickSelector() {
  quickSubjectSelect.innerHTML = STUDY_DATA.map((s) => `<option value="${s.id}" ${s.id === currentSubjectId ? "selected" : ""}>${s.icon} ${s.name}${s.topics.length === 0 ? " (em breve)" : ""}</option>`).join("");
  populateQuickTopics(quickSubjectSelect.value);
}

function populateQuickTopics(subjId) {
  const subj = STUDY_DATA.find((s) => s.id === subjId) || STUDY_DATA[0];
  quickTopicSelect.innerHTML = (!subj.topics || subj.topics.length === 0)
    ? `<option value="">Em breve (espaço reservado)</option>`
    : subj.topics.map((t) => `<option value="${t.id}">${t.title} (${t.flashcards.length} cards)</option>`).join("");
}

function setSubjectsDrawerOpen(isOpen) {
  if (!subjectTabsEl || !toggleSubjectsBtn) return;
  subjectTabsEl.classList.toggle("hidden", !isOpen);
  toggleSubjectsBtn.classList.toggle("open", isOpen);
  toggleSubjectsBtn.setAttribute("aria-expanded", String(isOpen));
  toggleSubjectsBtn.textContent = isOpen ? "✕ Fechar" : "⇄ Trocar";
}

function showHome() {
  stopTeacherSpeech();
  currentView = "home";
  setSubjectsDrawerOpen(false);
  viewHomeEl.classList.remove("hidden");
  viewEmptySubjectEl.classList.add("hidden");
  viewTopicContainerEl.classList.add("hidden");
  if (viewPortSupermapEl) viewPortSupermapEl.classList.add("hidden");
  if (modeSwitcherEl) modeSwitcherEl.classList.remove("hidden");
  sidebarHomeBtn.classList.add("active");
  if (quickSubjectSelect) {
    quickSubjectSelect.value = currentSubjectId;
    populateQuickTopics(currentSubjectId);
  }
  updateLayoutForMode();
  renderHomeStats();
  renderSidebar();
   let isTopicListCollapsed = true;

function ensureTopicCollapseControl() {
  const heading = document.getElementById("topics-heading");
  const collapseBtn = document.getElementById("btn-collapse-topics");
  if (!heading || !topicListEl || !collapseBtn) return;

  if (!collapseBtn.dataset.bound) {
    collapseBtn.dataset.bound = "true";
    collapseBtn.addEventListener("click", () => {
      isTopicListCollapsed = !isTopicListCollapsed;
      topicListEl.classList.toggle("is-collapsed", isTopicListCollapsed);
      collapseBtn.setAttribute("aria-expanded", String(!isTopicListCollapsed));
      collapseBtn.textContent = isTopicListCollapsed ? "▾ Ver todos" : "▴ Recolher";
    });
  }

  topicListEl.classList.toggle("is-collapsed", isTopicListCollapsed);
  collapseBtn.setAttribute("aria-expanded", String(!isTopicListCollapsed));
  collapseBtn.textContent = isTopicListCollapsed ? "▾ Ver todos" : "▴ Recolher";
}

function getAdjacentTopicEntry(direction) {
  const subj = getCurrentSubject();
  const topics = Array.isArray(subj.topics) ? subj.topics : [];
  const idx = topics.findIndex((t) => t.id === currentTopicId);

  if (direction === "next") {
    if (idx !== -1 && idx + 1 < topics.length) {
      return { subjectId: subj.id, topicId: topics[idx + 1].id, label: `Próximo: ${topics[idx + 1].title}` };
    }
    const sIdx = STUDY_DATA.findIndex((s) => s.id === subj.id);
    for (let i = sIdx + 1; i < STUDY_DATA.length; i++) {
      if (STUDY_DATA[i].topics && STUDY_DATA[i].topics.length > 0) {
        return {
          subjectId: STUDY_DATA[i].id,
          topicId: STUDY_DATA[i].topics[0].id,
          label: `Próxima matéria: ${STUDY_DATA[i].name}`
        };
      }
    }
    return null;
  }

  if (idx > 0) {
    return { subjectId: subj.id, topicId: topics[idx - 1].id, label: `Anterior: ${topics[idx - 1].title}` };
  }
  const sIdx = STUDY_DATA.findIndex((s) => s.id === subj.id);
  for (let i = sIdx - 1; i >= 0; i--) {
    if (STUDY_DATA[i].topics && STUDY_DATA[i].topics.length > 0) {
      const prevTopics = STUDY_DATA[i].topics;
      const last = prevTopics[prevTopics.length - 1];
      return {
        subjectId: STUDY_DATA[i].id,
        topicId: last.id,
        label: `Matéria anterior: ${STUDY_DATA[i].name}`
      };
    }
  }
  return null;
}

function renderTopicPagerBars() {
  if (!viewTopicContainerEl) return;
  viewTopicContainerEl.querySelectorAll(".topic-nav-bar").forEach((el) => el.remove());

  const prev = getAdjacentTopicEntry("prev");
  const next = getAdjacentTopicEntry("next");

  const buildBar = (pos) => `
    <nav class="topic-nav-bar topic-nav-bar--${pos}" aria-label="Navegação entre tópicos e matérias">
      <button type="button" class="topic-nav-btn" data-dir="prev" ${prev ? "" : "disabled"}>
        <span>← ${prev ? prev.label : "Início"}</span>
      </button>
      <button type="button" class="topic-nav-btn topic-nav-btn--next" data-dir="next" ${next ? "" : "disabled"}>
        <span>${next ? next.label : "Fim"} →</span>
      </button>
    </nav>
  `;

  const headerEl = viewTopicContainerEl.querySelector(".workspace-header");
  if (headerEl) headerEl.insertAdjacentHTML("afterend", buildBar("top"));
  viewTopicContainerEl.insertAdjacentHTML("beforeend", buildBar("bottom"));

  viewTopicContainerEl.querySelectorAll(".topic-nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const entry = getAdjacentTopicEntry(btn.dataset.dir);
      if (!entry) return;
      showTopic(entry.subjectId, entry.topicId, currentMode);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });
}
}

function showEmptySubject(subjectId) {
  stopTeacherSpeech();
  currentView = "empty";
  currentSubjectId = subjectId;
  currentTopicId = null;
  applySubjectAccent();
  const subj = getCurrentSubject();
  emptySubjectIconEl.textContent = subj.icon;
  emptySubjectCrumbEl.textContent = `${subj.icon} ${subj.name.toUpperCase()} • ESPAÇO RESERVADO`;
  emptySubjectTitleEl.textContent = `${subj.name} (em breve)`;
  viewHomeEl.classList.add("hidden");
  viewTopicContainerEl.classList.add("hidden");
  if (viewPortSupermapEl) viewPortSupermapEl.classList.add("hidden");
  viewEmptySubjectEl.classList.remove("hidden");
  sidebarHomeBtn.classList.remove("active");
  updateLayoutForMode();
  renderSidebar();
}

function showTopic(subjectId, topicId, mode = "mindmap") {
  stopTeacherSpeech();
  if (viewPortSupermapEl) viewPortSupermapEl.classList.add("hidden");
  if (modeSwitcherEl) modeSwitcherEl.classList.remove("hidden");
  const subj = STUDY_DATA.find((s) => s.id === subjectId) || STUDY_DATA[0];
  if (!subj.topics || subj.topics.length === 0) { showEmptySubject(subj.id); return; }
  currentView = "topic";
  currentSubjectId = subj.id;
  currentTopicId = topicId || subj.topics[0].id;
  applySubjectAccent();
  viewHomeEl.classList.add("hidden");
  viewEmptySubjectEl.classList.add("hidden");
  viewTopicContainerEl.classList.remove("hidden");
  sidebarHomeBtn.classList.remove("active");
  renderSidebar();
  renderMindmap();
  setMode(mode);
}

function renderSidebar() {
  applySubjectAccent();
  subjectTabsEl.innerHTML = STUDY_DATA.map((subj) => {
    const isActive = subj.id === currentSubjectId;
    const isEmpty = !subj.topics || subj.topics.length === 0;
    return `<button type="button" class="subject-btn ${isActive ? "active" : ""} ${isEmpty ? "is-empty" : ""}" style="--btn-accent: ${subj.accent}; --btn-bg: ${subj.accentBg};" data-subject="${subj.id}" role="tab" aria-selected="${isActive}"><span>${subj.icon}</span><span>${subj.name}</span></button>`;
  }).join("");

  const activeSubject = getCurrentSubject();
  if (sidebarCurrentSubjectEl) sidebarCurrentSubjectEl.textContent = `${activeSubject.icon} ${activeSubject.name}`;
  topicsHeadingEl.textContent = `Tópicos de ${activeSubject.name}`;

  if (portSupermapBtn) {
    const isPort = activeSubject.id === "portugues";
    portSupermapBtn.classList.toggle("hidden", !isPort);
    portSupermapBtn.classList.toggle("active", isPort && currentView === "topic" && currentMode === "port-supermap");
  }

  if (!activeSubject.topics || activeSubject.topics.length === 0) {
    topicListEl.innerHTML = `<div class="topic-empty-hint">Espaço reservado — conteúdos em breve ✨</div>`;
    return;
  }

  topicListEl.innerHTML = activeSubject.topics.map((topic) => {
    const isDone = masteredTopics.has(topic.id);
    const isSelected = currentView === "topic" && currentMode !== "port-supermap" && topic.id === currentTopicId;
    return `<button type="button" class="topic-btn ${isSelected ? "active" : ""}" data-topic="${topic.id}"><span class="topic-btn-title">${topic.title}</span><span class="topic-badge ${isDone ? "done" : ""}">${isDone ? "✓ 100%" : `${topic.flashcards.length} cards`}</span></button>`;
  }).join("");
}

/* ============================================================================
   MAPA MENTAL
   ============================================================================ */
function buildNodeInnerHtml(node) {
  const listHtml = node.items ? `<ul class="mm-list">${node.items.map((item) => `<li>${item}</li>`).join("")}</ul>` : "";
  const formulaHtml = node.formula ? `<div class="mm-formula">${node.formula}</div>` : "";
  const tableHtml = node.table
    ? `<div class="mm-table-wrap"><table class="mm-table"><thead><tr>${node.table[0].map((h) => `<th>${h}</th>`).join("")}</tr></thead><tbody>${node.table.slice(1).map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`
    : "";
  return `${listHtml}${formulaHtml}${tableHtml}`;
}

function buildAudioTeacherBarHtml() {
  return `<div class="audio-teacher-bar"><div class="audio-teacher-info"><span class="audio-wave-badge">🎧</span><span id="audio-teacher-status">Explicação em áudio (Professora)</span></div><div class="audio-teacher-controls"><button type="button" class="btn-audio-play" id="audio-play-btn"><span>▶️ Ouvir explicação</span></button><button type="button" class="btn-audio-stop hidden" id="audio-stop-btn"><span>⏹️ Parar</span></button><select class="audio-speed-select" id="audio-speed-select" aria-label="Velocidade"><option value="1" ${speechRate === 1 ? "selected" : ""}>1.0x</option><option value="1.25" ${speechRate === 1.25 ? "selected" : ""}>1.25x</option><option value="1.5" ${speechRate === 1.5 ? "selected" : ""}>1.5x</option></select></div></div>`;
}

function buildMindmapStyleBarHtml() {
  return `<div class="mm-style-bar"><span class="mm-style-label">Visual do Mapa:</span><div class="mm-style-group" role="tablist"><button type="button" class="mm-style-btn ${currentMindmapStyle === "classic" ? "active" : ""}" data-mm-style="classic">▤ Clássico</button><button type="button" class="mm-style-btn ${currentMindmapStyle === "organic" ? "active" : ""}" data-mm-style="organic">☁️ Orgânico</button><button type="button" class="mm-style-btn ${currentMindmapStyle === "editorial" ? "active" : ""}" data-mm-style="editorial">☍ Conectado</button></div><button type="button" class="mm-expand-btn ${isMindmapExpanded ? "active" : ""}" id="mm-expand-btn"><span>${isMindmapExpanded ? "✕ Recolher" : "⛶ Expandir mapa"}</span></button></div>`;
}

function buildPracticeSectionHtml(topic) {
  if (!topic.practice || topic.practice.length === 0) return "";
  return `<section class="mm-practice"><h3 class="mm-practice-heading"><span>📝</span><span>Na prática: Questões Resolvidas</span></h3><div class="mm-practice-grid">${topic.practice.map((item, idx) => `<article class="practice-card"><div class="practice-q-tag">Exemplo ${idx + 1}</div><p class="practice-q-text">${item.question}</p><button type="button" class="practice-toggle-btn" data-practice-idx="${idx}">👁️ Ver resolução passo a passo</button><div class="practice-solution hidden" id="practice-sol-${idx}"><div class="practice-answer">Resposta: ${item.answer}</div><div>${item.steps}</div></div></article>`).join("")}</div></section>`;
}

function renderMindmap() {
  const subj = getCurrentSubject();
  const topic = getCurrentTopic();
  if (!topic) return;
  workspaceCrumbEl.textContent = `${subj.icon} ${subj.name.toUpperCase()} • TÓPICO ${subj.topics.findIndex((t) => t.id === topic.id) + 1}`;
  workspaceTitleEl.textContent = topic.title;

  const mm = topic.mindmap;
  const isPortugues = subj.id === "portugues";
  const effectiveStyle = isPortugues ? "classic" : currentMindmapStyle;
  const styleBarHtml = isPortugues ? "" : buildMindmapStyleBarHtml();
  let mapBodyHtml = "";

  if (effectiveStyle === "classic") {
    const nodesHtml = mm.nodes.map((node) => `<article class="mm-node ${node.tone}" ${(node.hasMuGraphs || node.fullWidth) ? 'style="grid-column: 1 / -1;"' : ""}><div class="mm-node-header">✦ ${node.title}</div>${buildNodeInnerHtml(node)}</article>`).join("");
    mapBodyHtml = `<div class="mm-root-cloud-wrap"><svg class="mm-cloud-svg" viewBox="0 0 560 120" preserveAspectRatio="none"><path d="M58,98 C24,98 10,78 16,58 C20,42 36,34 52,35 C62,14 96,6 130,14 C156,5 204,4 236,12 C272,4 328,5 362,14 C398,6 446,12 468,30 C494,28 526,38 538,56 C550,74 536,98 502,98 C478,108 426,108 394,102 C356,110 298,110 264,103 C224,110 164,109 132,102 C98,108 72,106 58,98 Z" fill="#FAEECD" stroke="#7B5EA7" stroke-width="2.4" stroke-linejoin="round" /></svg><div class="mm-root-content"><h3>${mm.rootTitle}</h3><p>${mm.rootSub}</p></div></div><div class="mm-grid">${nodesHtml}</div>`;
  } else if (effectiveStyle === "organic") {
    const regularNodes = mm.nodes.filter((n) => !n.hasMuGraphs && !n.fullWidth);
    const fullNodes = mm.nodes.filter((n) => n.hasMuGraphs || n.fullWidth);
    const splitIdx = Math.ceil(regularNodes.length / 2);
    const topNodes = regularNodes.slice(0, splitIdx), bottomNodes = regularNodes.slice(splitIdx);
    const card = (n, full = false) => `<article class="mm-node ${n.tone}" ${full ? 'style="grid-column: 1 / -1;"' : ""}><div class="mm-node-header">${n.title}</div>${buildNodeInnerHtml(n)}</article>`;
    mapBodyHtml = `<div class="mm-organic-wrap"><svg class="mm-connectors-svg"></svg><div class="mm-organic-row mm-organic-top" data-count="${topNodes.length}">${topNodes.map((n) => card(n)).join("")}</div><div class="mm-organic-center"><h3>${mm.rootTitle}</h3><p>${mm.rootSub}</p></div>${bottomNodes.length ? `<div class="mm-organic-row mm-organic-bottom" data-count="${bottomNodes.length}">${bottomNodes.map((n) => card(n)).join("")}</div>` : ""}${fullNodes.length ? `<div class="mm-organic-row" data-count="1">${fullNodes.map((n) => card(n, true)).join("")}</div>` : ""}</div>`;
  } else {
    const regularNodes = mm.nodes.filter((n) => !n.hasMuGraphs && !n.fullWidth);
    const fullNodes = mm.nodes.filter((n) => n.hasMuGraphs || n.fullWidth);
    const leftNodes = [], rightNodes = [];
    regularNodes.forEach((n, i) => (i % 2 === 0 ? leftNodes : rightNodes).push(n));
    const ed = (n) => `<article class="mm-editorial-node ${n.tone}"><div class="mm-editorial-node-title"><span class="mm-editorial-dot"></span><span>${n.title}</span></div>${buildNodeInnerHtml(n)}</article>`;
    mapBodyHtml = `<div class="mm-editorial-board"><div class="mm-editorial-grid"><svg class="mm-connectors-svg"></svg><div class="mm-editorial-col left">${leftNodes.map(ed).join("")}</div><div class="mm-editorial-center"><div class="mm-editorial-kicker">MAPA MENTAL</div><h3>${mm.rootTitle}</h3><p>${mm.rootSub}</p></div><div class="mm-editorial-col right">${rightNodes.map(ed).join("")}</div></div>${fullNodes.length ? `<div class="mm-editorial-full">${fullNodes.map(ed).join("")}</div>` : ""}</div>`;
  }

  viewMindmapEl.innerHTML = `${buildAudioTeacherBarHtml()}${styleBarHtml}${mapBodyHtml}${buildPracticeSectionHtml(topic)}`;
  updateLayoutForMode();
  requestAnimationFrame(syncActiveMindmapConnectors);
  setTimeout(syncActiveMindmapConnectors, 260);

  viewMindmapEl.querySelectorAll(".practice-toggle-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const sol = document.getElementById(`practice-sol-${btn.dataset.practiceIdx}`);
      if (!sol) return;
      btn.textContent = sol.classList.toggle("hidden") ? "👁️ Ver resolução passo a passo" : "🙈 Ocultar resolução";
    });
  });

  const audioPlayBtn = document.getElementById("audio-play-btn");
  const audioStopBtn = document.getElementById("audio-stop-btn");
  const audioSpeedSelect = document.getElementById("audio-speed-select");
  if (audioPlayBtn) audioPlayBtn.addEventListener("click", toggleTeacherSpeech);
  if (audioStopBtn) audioStopBtn.addEventListener("click", stopTeacherSpeech);
  populateVoiceSelector();
  if (audioSpeedSelect) {
    audioSpeedSelect.addEventListener("change", (e) => {
      speechRate = parseFloat(e.target.value) || 1;
      if (isSpeaking) {
        const savedIdx = speechChunkIndex, savedChunks = [...speechChunks];
        window.speechSynthesis.cancel();
        speechChunks = savedChunks; speechChunkIndex = savedIdx; isSpeaking = true; isSpeechPaused = false;
        updateAudioBarUI(); speakNextChunk();
      }
    });
  }

  viewMindmapEl.querySelectorAll(".mm-style-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.mmStyle && btn.dataset.mmStyle !== currentMindmapStyle) {
        saveMindmapStyle(btn.dataset.mmStyle);
        renderMindmap();
      }
    });
  });

  const expandBtn = document.getElementById("mm-expand-btn");
  if (expandBtn) {
    expandBtn.addEventListener("click", () => {
      isMindmapExpanded = !isMindmapExpanded;
      updateLayoutForMode();
      expandBtn.classList.toggle("active", isMindmapExpanded);
      expandBtn.innerHTML = `<span>${isMindmapExpanded ? "✕ Recolher" : "⛶ Expandir mapa"}</span>`;
      setTimeout(syncActiveMindmapConnectors, 270);
    });
  }
}

/* ============================================================================
   MODOS, GLITTER & NÉVOA
   ============================================================================ */
function setMode(mode) {
  stopTeacherSpeech();
  if (viewPortSupermapEl) viewPortSupermapEl.classList.add("hidden");
  if (modeSwitcherEl) modeSwitcherEl.classList.remove("hidden");
  const topic = getCurrentTopic();
  currentMode = topic ? mode : "mindmap";

  tabMindmapBtn.classList.toggle("active", currentMode === "mindmap");
  tabFlashcardsBtn.classList.toggle("active", currentMode === "flashcards");
  tabFillblankBtn.classList.toggle("active", currentMode === "fillblank");
  if (tabVestibularBtn) tabVestibularBtn.classList.toggle("active", currentMode === "vestibular");

  viewMindmapEl.classList.toggle("hidden", currentMode !== "mindmap");
  viewFlashcardsEl.classList.toggle("hidden", currentMode !== "flashcards");
  viewFillblankEl.classList.toggle("hidden", currentMode !== "fillblank");
  if (viewVestibularEl) viewVestibularEl.classList.toggle("hidden", currentMode !== "vestibular");

  updateLayoutForMode();
  if (!topic) return;
  if (currentMode === "mindmap") { requestAnimationFrame(syncActiveMindmapConnectors); setTimeout(syncActiveMindmapConnectors, 260); }
  else if (currentMode === "flashcards") resetFlashcardsToWelcome();
  else if (currentMode === "fillblank") startFillBlankSession();
  else if (currentMode === "vestibular") renderVestibular();
}

function resetFlashcardsToWelcome() {
  const topic = getCurrentTopic();
  fcWelcomeTitle.textContent = "FLASHCARDS";
  fcWelcomeTopic.textContent = topic.title;
  fcDeckCount.textContent = `${topic.flashcards.length} cartões`;
  const hasPriority = topic.flashcards.some((_, i) => {
    const p = cardPerf[`${topic.id}_${i}`];
    return p && (p.lastWrong || p.wrongs > p.rights);
  });
  fcPriorityNotice.classList.toggle("hidden", !hasPriority);
  fcWelcomeScreen.classList.remove("hidden");
  fcStudyScreen.classList.add("hidden");
  fcSummaryScreen.classList.add("hidden");
}

let particles = [], animId = null;
function resizeGlitterCanvas() { glitterCanvas.width = window.innerWidth; glitterCanvas.height = window.innerHeight; }
window.addEventListener("resize", () => { resizeGlitterCanvas(); syncActiveMindmapConnectors(); });
resizeGlitterCanvas();

function spawnGlitters(targetEl = cardContainerEl) {
  const rect = (targetEl || cardContainerEl).getBoundingClientRect();
  const colors = ["#7B5EA7", "#C3B3D4", "#DACADD", "#FAEECD", "#FACC15", "#FFFFFF"];
  for (let i = 0; i < 45; i++) {
    const x = rect.left + Math.random() * rect.width;
    const y = rect.top + Math.random() * rect.height;
    const angle = Math.random() * Math.PI * 2, speed = 1.5 + Math.random() * 4;
    particles.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 1, size: 4 + Math.random() * 5, color: colors[i % colors.length], alpha: 1, decay: 0.02 + Math.random() * 0.015 });
  }
  if (!animId) animateGlitters();
}

function animateGlitters() {
  ctx.clearRect(0, 0, glitterCanvas.width, glitterCanvas.height);
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.x += p.vx; p.y += p.vy; p.vy += 0.06; p.alpha -= p.decay;
    if (p.alpha <= 0) { particles.splice(i, 1); continue; }
    ctx.save(); ctx.globalAlpha = Math.max(0, p.alpha); ctx.fillStyle = p.color;
    ctx.beginPath(); ctx.arc(p.x, p.y, p.size * 0.5, 0, Math.PI * 2); ctx.fill(); ctx.restore();
  }
  animId = particles.length > 0 ? requestAnimationFrame(animateGlitters) : null;
}

function triggerRedMist(target = cardWrapperEl) {
  redMistOverlay.classList.remove("active");
  if (target) target.classList.remove("card-error-aura");
  void redMistOverlay.offsetWidth;
  redMistOverlay.classList.add("active");
  if (target) target.classList.add("card-error-aura");
  setTimeout(() => { redMistOverlay.classList.remove("active"); if (target) target.classList.remove("card-error-aura"); }, 650);
}

function triggerSuccessGlitter(wrapper = cardWrapperEl, target = cardContainerEl) {
  if (wrapper) wrapper.classList.add("card-success-aura");
  spawnGlitters(target);
  setTimeout(() => { if (wrapper) wrapper.classList.remove("card-success-aura"); }, 650);
}

/* ============================================================================
   JOGUINHO COMPLETAR
   ============================================================================ */
function shuffleArray(arr) {
  const c = [...arr];
  for (let i = c.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [c[i], c[j]] = [c[j], c[i]]; }
  return c;
}

function startFillBlankSession(customDeck = null) {
  const topic = getCurrentTopic();
  fbDeck = customDeck ? [...customDeck] : [...(topic.fillblanks || [])];
  fbIndex = 0; fbFirstTryCorrect = 0; fbMissedItems = []; fbReinforcementRead = false;
  fbSummaryScreen.classList.add("hidden"); fbStudyScreen.classList.remove("hidden");
  loadFillBlankChallenge();
}

function loadFillBlankChallenge() {
  const item = fbDeck[fbIndex];
  if (!item) return;
  fbAttemptedCurrent = false; fbLocked = false; fbSlots = item.answers.map(() => null);
  fbChips = shuffleArray([...item.answers, ...item.distractors]).map((text, idx) => ({ id: `chip_${fbIndex}_${idx}`, text, used: false }));
  fbFeedbackEl.classList.add("hidden");
  fbActionsInitialEl.classList.remove("hidden"); fbActionsWrongEl.classList.add("hidden"); fbActionsNextEl.classList.add("hidden");
  renderFillBlankUI();
}

function renderFillBlankUI(validationStates = null) {
  const total = fbDeck.length, item = fbDeck[fbIndex];
  fbCounterEl.textContent = `${fbIndex + 1}/${total}`;
  fbTypeBadgeEl.textContent = `✦ ${item.type}`;
  fbSegmentsEl.innerHTML = Array.from({ length: total }, (_, i) => `<div class="fc-segment ${i <= fbIndex ? "filled" : ""}"></div>`).join("");

  fbSentenceEl.innerHTML = "";
  item.template.split("___").forEach((part, idx) => {
    fbSentenceEl.appendChild(document.createTextNode(part));
    if (idx < item.answers.length) {
      const slotData = fbSlots[idx], blankEl = document.createElement("span");
      blankEl.className = "fb-blank" + (slotData ? " filled" : "") + (validationStates && validationStates[idx] ? (validationStates[idx] === "correct" ? " is-correct" : " is-wrong") : "");
      blankEl.textContent = slotData ? slotData.text : "___";
      blankEl.addEventListener("click", () => { if (!fbLocked) removeChipFromBlank(idx); });
      fbSentenceEl.appendChild(blankEl);
    }
  });

  fbBankEl.innerHTML = "";
  fbChips.forEach((chip) => {
    const btn = document.createElement("button");
    btn.type = "button"; btn.className = `fb-chip ${chip.used ? "used" : ""}`; btn.textContent = chip.text;
    btn.addEventListener("click", () => {
      if (chip.used || fbLocked) return;
      const emptyIdx = fbSlots.findIndex((s) => s === null);
      if (emptyIdx !== -1) placeChipInBlank(chip.id, emptyIdx);
    });
    fbBankEl.appendChild(btn);
  });
}

function placeChipInBlank(chipId, blankIdx) {
  const chip = fbChips.find((c) => c.id === chipId);
  if (!chip || chip.used) return;
  if (fbSlots[blankIdx]) { const prev = fbChips.find((c) => c.id === fbSlots[blankIdx].chipId); if (prev) prev.used = false; }
  chip.used = true; fbSlots[blankIdx] = { chipId: chip.id, text: chip.text };
  fbFeedbackEl.classList.add("hidden"); renderFillBlankUI();
}

function removeChipFromBlank(blankIdx) {
  const slot = fbSlots[blankIdx];
  if (!slot) return;
  const chip = fbChips.find((c) => c.id === slot.chipId);
  if (chip) chip.used = false;
  fbSlots[blankIdx] = null; fbFeedbackEl.classList.add("hidden"); renderFillBlankUI();
}

function clearFillBlanks() {
  if (fbLocked) return;
  fbSlots = fbSlots.map(() => null); fbChips.forEach((c) => (c.used = false));
  fbFeedbackEl.classList.add("hidden"); renderFillBlankUI();
}

function checkFillBlank() {
  const item = fbDeck[fbIndex];
  if (fbSlots.some((s) => s === null)) {
    fbFeedbackEl.className = "fb-feedback info"; fbFeedbackEl.textContent = "Preencha todas as lacunas antes de verificar!";
    fbFeedbackEl.classList.remove("hidden"); return;
  }
  const states = fbSlots.map((slot, idx) => (slot.text === item.answers[idx] ? "correct" : "wrong"));
  userStats.answered++;
  if (states.every((st) => st === "correct")) {
    if (!fbAttemptedCurrent) fbFirstTryCorrect++;
    userStats.right++; saveProgress(); fbLocked = true;
    renderFillBlankUI(states); triggerSuccessGlitter(fbCardWrapperEl, fbCardWrapperEl);
    fbFeedbackEl.className = "fb-feedback success"; fbFeedbackEl.textContent = `✓ Perfeito! ${item.explanation}`; fbFeedbackEl.classList.remove("hidden");
    fbActionsInitialEl.classList.add("hidden"); fbActionsWrongEl.classList.add("hidden"); fbActionsNextEl.classList.remove("hidden");
    fbNextBtn.textContent = fbIndex + 1 < fbDeck.length ? "Próximo desafio →" : "Ver resultado";
  } else {
    fbAttemptedCurrent = true;
    if (!fbMissedItems.includes(item)) fbMissedItems.push(item);
    userStats.wrong++; saveProgress(); renderFillBlankUI(states); triggerRedMist(fbCardWrapperEl);
    fbFeedbackEl.className = "fb-feedback error"; fbFeedbackEl.textContent = "Quase lá! Ajuste as lacunas em vermelho e tente novamente."; fbFeedbackEl.classList.remove("hidden");
    fbActionsInitialEl.classList.add("hidden"); fbActionsWrongEl.classList.remove("hidden");
  }
}

function retryFillBlankWrongOnly() {
  const item = fbDeck[fbIndex];
  fbSlots.forEach((slot, idx) => {
    if (slot && slot.text !== item.answers[idx]) {
      const chip = fbChips.find((c) => c.id === slot.chipId);
      if (chip) chip.used = false;
      fbSlots[idx] = null;
    }
  });
  fbFeedbackEl.classList.add("hidden"); fbActionsWrongEl.classList.add("hidden"); fbActionsInitialEl.classList.remove("hidden");
  renderFillBlankUI();
}

function revealFillBlankAnswer() {
  const item = fbDeck[fbIndex];
  if (!fbMissedItems.includes(item)) fbMissedItems.push(item);
  fbLocked = true;
  fbSlots = item.answers.map((ans, idx) => ({ chipId: `ans_${idx}`, text: ans }));
  fbChips.forEach((c) => (c.used = item.answers.includes(c.text)));
  renderFillBlankUI(item.answers.map(() => "correct"));
  fbFeedbackEl.className = "fb-feedback info"; fbFeedbackEl.textContent = `Gabarito: ${item.explanation}`; fbFeedbackEl.classList.remove("hidden");
  fbActionsWrongEl.classList.add("hidden"); fbActionsNextEl.classList.remove("hidden");
  fbNextBtn.textContent = fbIndex + 1 < fbDeck.length ? "Próximo desafio →" : "Ver resultado";
}

function nextFillBlank() {
  if (fbIndex + 1 < fbDeck.length) { fbIndex++; loadFillBlankChallenge(); }
  else finishFillBlankSession();
}

function finishFillBlankSession() {
  fbStudyScreen.classList.add("hidden"); fbSummaryScreen.classList.remove("hidden");
  const total = fbDeck.length, percent = total > 0 ? Math.round((fbFirstTryCorrect / total) * 100) : 0;
  fbScorePercentEl.textContent = `${percent}%`;
  fbScoreHeadlineEl.textContent = `Você acertou ${fbFirstTryCorrect} de ${total} de primeira!`;
  fbScoreFeedbackEl.textContent = percent === 100 ? "Excelente domínio!" : "Revise os pontos em que houve erro abaixo.";
  if (fbMissedItems.length > 0 && fbMissedBoxEl) {
    fbReinforcementRead = false; fbMissedBoxEl.classList.remove("hidden");
    if (fbRetryMissedBtn) { fbRetryMissedBtn.classList.remove("hidden"); fbRetryMissedBtn.disabled = true; }
    if (fbMissedCountEl) fbMissedCountEl.textContent = fbMissedItems.length;
    if (fbMissedListEl) fbMissedListEl.innerHTML = fbMissedItems.map((item) => `<div class="reinforcement-item"><span class="reinforcement-topic-tag">🧩 ${item.type}</span><div class="reinforcement-lesson">${item.explanation}</div></div>`).join("");
  } else {
    if (fbMissedBoxEl) fbMissedBoxEl.classList.add("hidden");
    if (fbRetryMissedBtn) fbRetryMissedBtn.classList.add("hidden");
  }
}

/* ============================================================================
   VESTIBULARES & FLASHCARDS
   ============================================================================ */
function renderVestibular() {
  const targetEl = vestQuestionsContainerEl || viewVestibularEl;
  if (!targetEl) return;
  const topic = getCurrentTopic();
  const questions = topic && Array.isArray(topic.vestibular) ? topic.vestibular : [];
  if (questions.length === 0) {
    targetEl.innerHTML = `<div class="vest-empty-card"><div class="vest-empty-icon">📝</div><h3 class="vest-empty-title">Questões em preparação</h3><p class="vest-empty-desc">Adicione questões oficiais para <strong>${topic ? topic.title : "este tópico"}</strong>.</p></div>`;
    return;
  }
  const letters = ["A", "B", "C", "D", "E"];
  targetEl.innerHTML = questions.map((q, qIdx) => `<article class="vest-card" id="vest-card-${qIdx}"><div class="vest-card-top"><span class="vest-exam-badge">${q.exam || "Vestibular"}</span><span class="stat-pill">Questão ${qIdx + 1}/${questions.length}</span></div><div class="vest-question-text">${q.statement}</div><div class="vest-options" id="vest-options-${qIdx}">${q.options.map((opt, optIdx) => `<button type="button" class="vest-option-btn" data-q-idx="${qIdx}" data-opt-idx="${optIdx}"><span class="vest-option-letter">${letters[optIdx] || optIdx + 1}</span><span>${opt}</span></button>`).join("")}</div><div class="vest-explanation hidden" id="vest-exp-${qIdx}"><strong>Resolução:</strong><br>${q.explanation}</div></article>`).join("");
  targetEl.querySelectorAll(".vest-option-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const qIdx = Number(btn.dataset.qIdx), chosenIdx = Number(btn.dataset.optIdx), q = questions[qIdx];
      const optionsBox = document.getElementById(`vest-options-${qIdx}`), expBox = document.getElementById(`vest-exp-${qIdx}`);
      if (!q || !optionsBox || optionsBox.dataset.answered === "true") return;
      optionsBox.dataset.answered = "true";
      optionsBox.querySelectorAll(".vest-option-btn").forEach((b, i) => { b.disabled = true; if (i === q.correctIndex) b.classList.add("is-correct"); else if (i === chosenIdx) b.classList.add("is-wrong"); });
      userStats.answered++; chosenIdx === q.correctIndex ? userStats.right++ : userStats.wrong++; saveProgress();
      if (expBox) expBox.classList.remove("hidden");
    });
  });
}

function buildPrioritizedDeck(topic) {
  return topic.flashcards.map((card, origIndex) => {
    const p = cardPerf[`${topic.id}_${origIndex}`];
    return { ...card, origIndex, needsFocus: Boolean(p && (p.lastWrong || p.wrongs > p.rights)), priorityScore: p ? (p.lastWrong ? 100 : 0) + (p.wrongs - p.rights) * 10 : 0 };
  }).sort((a, b) => b.priorityScore !== a.priorityScore ? b.priorityScore - a.priorityScore : a.origIndex - b.origIndex);
}

function startFlashcardSession(deck) {
  activeDeck = [...deck]; cardIndex = 0; correctCount = 0; missedCards = []; isFlipped = false; isTransitioning = false; fcReinforcementRead = false;
  fcWelcomeScreen.classList.add("hidden"); fcSummaryScreen.classList.add("hidden"); fcStudyScreen.classList.remove("hidden");
  renderCard();
}

function renderCard() {
  const total = activeDeck.length, card = activeDeck[cardIndex];
  isFlipped = false; cardInnerEl.classList.remove("is-flipped");
  cardFrontTextEl.textContent = card.front;
  cardBackHighlightEl.textContent = card.highlight;
  cardBackExplanationEl.textContent = card.explanation;
  cardFocusBadgeEl.classList.toggle("hidden", !card.needsFocus);
  fcCounterEl.textContent = `${cardIndex + 1}/${total}`;
  fcSegmentsEl.innerHTML = Array.from({ length: total }, (_, i) => `<div class="fc-segment ${i <= cardIndex ? "filled" : ""}"></div>`).join("");
}

function flipCard() { if (!isTransitioning) { isFlipped = !isFlipped; cardInnerEl.classList.toggle("is-flipped", isFlipped); } }

function evaluateCard(isCorrect) {
  if (isTransitioning) return;
  isTransitioning = true;
  const topic = getCurrentTopic(), currentCard = activeDeck[cardIndex], key = `${topic.id}_${currentCard.origIndex}`;
  if (!cardPerf[key]) cardPerf[key] = { wrongs: 0, rights: 0, lastWrong: false };
  userStats.answered++;
  if (isCorrect) { correctCount++; userStats.right++; cardPerf[key].rights++; cardPerf[key].lastWrong = false; triggerSuccessGlitter(); }
  else { userStats.wrong++; cardPerf[key].wrongs++; cardPerf[key].lastWrong = true; missedCards.push(currentCard); triggerRedMist(); }
  saveProgress();
  setTimeout(() => {
    if (cardIndex + 1 < activeDeck.length) { cardIndex++; renderCard(); isTransitioning = false; }
    else { isTransitioning = false; finishFlashcardSession(); }
  }, 480);
}

function finishFlashcardSession() {
  fcStudyScreen.classList.add("hidden"); fcSummaryScreen.classList.remove("hidden");
  const total = activeDeck.length, percent = Math.round((correctCount / total) * 100), topic = getCurrentTopic();
  fcScorePercentEl.textContent = `${percent}%`;
  fcScoreHeadlineEl.textContent = `Você acertou ${correctCount} de ${total} ${total === 1 ? "cartão" : "cartões"}!`;
  if (percent === 100) { masteredTopics.add(topic.id); saveProgress(); renderSidebar(); fcScoreFeedbackEl.textContent = "Desempenho impecável! Tópico dominado."; }
  else fcScoreFeedbackEl.textContent = "Leia o resumo de reforço abaixo para revisar os erros.";
  if (missedCards.length > 0) {
    fcReinforcementRead = false; fcMissedBoxEl.classList.remove("hidden"); fcRetryMissedBtn.classList.remove("hidden"); fcRetryMissedBtn.disabled = true;
    fcMissedCountEl.textContent = missedCards.length;
    fcMissedListEl.innerHTML = missedCards.map((c) => `<div class="reinforcement-item"><div class="reinforcement-q">${c.front}</div><div class="reinforcement-ans">✓ ${c.highlight}</div><div class="reinforcement-lesson">${c.lesson || buildReinforcementLesson(topic, c.front, c.explanation)}</div></div>`).join("");
  } else { fcMissedBoxEl.classList.add("hidden"); fcRetryMissedBtn.classList.add("hidden"); }
}

/* ============================================================================
   MAPA INTERATIVO GERAL DE PORTUGUÊS (APENAS NA MATÉRIA PORTUGUÊS)
   ============================================================================ */
function renderPortSupermap() {
  if (!viewPortSupermapEl) return;
  viewPortSupermapEl.innerHTML = `
    <div class="psm-stage visible" id="psm-stage-1">
      <div class="psm-stage-title">Nível 1 • A Base das Palavras (Morfologia)</div>
      <div class="psm-grid">
        <article class="psm-card lilac">
          <h3>Classes Gramaticais</h3>
          <ul>
            <li><span class="term-hl">Variáveis (6):</span> substantivo, adjetivo, artigo, numeral, pronome e verbo.</li>
            <li><span class="term-hl">Invariáveis (4):</span> advérbio, preposição, conjunção e interjeição.</li>
          </ul>
          <div class="psm-example">Substantivo nomeia; adjetivo caracteriza; artigo determina.</div>
        </article>
        <article class="psm-card pink">
          <h3>Verbos e Tipos</h3>
          <ul>
            <li><strong>Ligação:</strong> estado (<em>ser, estar, parecer</em>).</li>
            <li><strong>Intransitivo (VI):</strong> sentido completo.</li>
            <li><strong>VTD / VTI:</strong> pede objeto sem ou com preposição.</li>
          </ul>
          <div class="psm-example">Formas nominais: infinitivo, gerúndio e particípio.</div>
        </article>
        <article class="psm-card brown">
          <h3>Pronomes e Preposições</h3>
          <ul>
            <li><span class="term-hl">Reto / Oblíquo:</span> <em>eu, ele</em> (sujeito) e <em>se, o, a, lhe</em> (complemento).</li>
            <li><span class="term-hl">Relativo:</span> <em>que, o qual, onde, em que</em>.</li>
            <li><span class="term-hl">Preposição:</span> liga termos (<em>a, de, em, para, com</em>).</li>
          </ul>
          <div class="psm-example">A preposição exigida gera a <strong>Regência</strong>.</div>
        </article>
      </div>
      <div class="psm-connector">
        <div class="psm-line"></div>
        <button type="button" class="psm-btn-next" data-psm-target="psm-stage-2">Continua: Estrutura da Frase (Sintaxe) →</button>
      </div>
    </div>

    <div class="psm-stage hidden" id="psm-stage-2">
      <div class="psm-stage-title">Nível 2 • Estrutura da Frase (Sintaxe e Regência)</div>
      <div class="psm-grid">
        <article class="psm-card lilac">
          <h3>Sujeito e Concordância</h3>
          <ul>
            <li>O verbo concorda com o <strong>núcleo</strong> do sujeito, mesmo distante.</li>
            <li>Proibido separar sujeito e verbo com uma única vírgula.</li>
          </ul>
          <div class="psm-example">"<em>O rompimento</em> das barragens [...] <strong>agrava</strong> a exposição."</div>
        </article>
        <article class="psm-card pink">
          <h3>Regência Verbal e Nominal</h3>
          <ul>
            <li><em>Referir-se</em> pede <strong>a</strong> (<em>à neutralidade</em>).</li>
            <li><em>Devido</em> e <em>pertencente</em> pedem <strong>a</strong>.</li>
          </ul>
          <div class="psm-example">Preposição <strong>a</strong> + artigo feminino <strong>a</strong> = <strong>Crase (à)</strong>.</div>
        </article>
        <article class="psm-card brown">
          <h3>Advérbio e Locução</h3>
          <ul>
            <li><span class="term-hl">Locução adverbial:</span> 2+ palavras (tempo, lugar, modo, causa).</li>
            <li>Deslocada no início ou meio da frase → pede vírgula.</li>
          </ul>
          <div class="psm-example">Locução feminina geralmente leva crase (<em>às custas de</em>).</div>
        </article>
      </div>
      <div class="psm-connector">
        <div class="psm-line"></div>
        <button type="button" class="psm-btn-next" data-psm-target="psm-stage-3">Continua: Regras Práticas da Redação →</button>
      </div>
    </div>

    <div class="psm-stage hidden" id="psm-stage-3">
      <div class="psm-stage-title">Nível 3 • Aplicação Direta (Crase, Pronomes e Coesão)</div>
      <div class="psm-grid-2">
        <article class="psm-card pink">
          <h3>Crase (à = a + a)</h3>
          <ul>
            <li><strong>Use:</strong> <em>devido à</em>, <em>no que se refere à</em>, <em>às custas de</em>.</li>
            <li><strong>Não use:</strong> antes de verbo, masculino ou plural sem artigo (<em>em direção a áreas</em>).</li>
          </ul>
          <div class="psm-example">Troque por masculina: se virar <em>"ao"</em>, tem crase!</div>
        </article>
        <article class="psm-card brown">
          <h3>Próclise x Ênclise</h3>
          <ul>
            <li><span class="term-hl">Ênclise:</span> após vírgula ou sem atrativo (<em>refere-se</em>).</li>
            <li><span class="term-hl">Próclise:</span> com <strong>que, não, embora</strong> (<em>que se repitam</em>).</li>
          </ul>
          <div class="psm-example">Nunca inicie período com pronome oblíquo.</div>
        </article>
        <article class="psm-card lilac full">
          <h3>Retomada, Coesão e Vírgula</h3>
          <ul>
            <li><strong>onde:</strong> apenas lugar físico. Para autor/obra, use <em>em que / nos quais</em>.</li>
            <li><strong>o mesmo:</strong> evite na norma culta; use <em>ele, o autor, esse órgão</em>.</li>
            <li><strong>queísmo:</strong> troque por <em>o qual/a qual</em>, nominalização ou particípio.</li>
          </ul>
        </article>
      </div>
    </div>
  `;

  viewPortSupermapEl.querySelectorAll(".psm-btn-next").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.getAttribute("data-psm-target"));
      if (!target) return;
      target.classList.remove("hidden");
      target.classList.add("visible");
      btn.classList.add("done");
      btn.disabled = true;
      btn.textContent = "Expandido ↓";
      target.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  });
}

if (portSupermapBtn) {
  portSupermapBtn.addEventListener("click", () => {
    stopTeacherSpeech();
    currentView = "topic";
    currentSubjectId = "portugues";
    currentMode = "port-supermap";
    applySubjectAccent();
    viewHomeEl.classList.add("hidden");
    viewEmptySubjectEl.classList.add("hidden");
    viewTopicContainerEl.classList.remove("hidden");
    if (modeSwitcherEl) modeSwitcherEl.classList.add("hidden");
    viewMindmapEl.classList.add("hidden");
    viewFlashcardsEl.classList.add("hidden");
    viewFillblankEl.classList.add("hidden");
    if (viewVestibularEl) viewVestibularEl.classList.add("hidden");
    workspaceCrumbEl.textContent = "✍️ PORTUGUÊS • VISÃO GERAL";
    workspaceTitleEl.textContent = "Mapa Interativo de Português";
    renderPortSupermap();
    if (viewPortSupermapEl) viewPortSupermapEl.classList.remove("hidden");
    renderSidebar();
  });
}

/* ============================================================================
   EVENTOS DE NAVEGAÇÃO
   ============================================================================ */
brandHomeBtn.addEventListener("click", showHome);
sidebarHomeBtn.addEventListener("click", showHome);
emptyBackHomeBtn.addEventListener("click", showHome);
resetProgressBtn.addEventListener("click", () => { resetProgressBtn.classList.add("hidden"); resetConfirmBox.classList.remove("hidden"); });
resetConfirmNo.addEventListener("click", () => { resetConfirmBox.classList.add("hidden"); resetProgressBtn.classList.remove("hidden"); });
resetConfirmYes.addEventListener("click", () => {
  masteredTopics.clear(); userStats = { answered: 0, right: 0, wrong: 0 }; cardPerf = {};
  saveProgress(); renderSidebar(); resetConfirmBox.classList.add("hidden"); resetProgressBtn.classList.remove("hidden");
});
quickSubjectSelect.addEventListener("change", (e) => populateQuickTopics(e.target.value));
quickGoMindmapBtn.addEventListener("click", () => showTopic(quickSubjectSelect.value, quickTopicSelect.value || null, "mindmap"));
quickGoFlashcardsBtn.addEventListener("click", () => showTopic(quickSubjectSelect.value, quickTopicSelect.value || null, "flashcards"));
quickGoFillblankBtn.addEventListener("click", () => showTopic(quickSubjectSelect.value, quickTopicSelect.value || null, "fillblank"));
if (toggleSubjectsBtn) toggleSubjectsBtn.addEventListener("click", () => setSubjectsDrawerOpen(subjectTabsEl.classList.contains("hidden")));

subjectTabsEl.addEventListener("click", (e) => {
  const btn = e.target.closest(".subject-btn");
  if (!btn) return;
  const newSubjId = btn.dataset.subject;
  setSubjectsDrawerOpen(false);
  if (newSubjId === currentSubjectId && (currentView === "topic" || currentView === "empty")) return;
  currentSubjectId = newSubjId;
  const subj = getCurrentSubject();
  if (!subj.topics || subj.topics.length === 0) showEmptySubject(subj.id);
  else { currentTopicId = subj.topics[0].id; showTopic(currentSubjectId, currentTopicId, "mindmap"); }
});

topicListEl.addEventListener("click", (e) => {
  const btn = e.target.closest(".topic-btn");
  if (!btn) return;
  const nextMode = currentMode === "port-supermap" ? "mindmap" : (currentView === "topic" ? currentMode : "mindmap");
  showTopic(currentSubjectId, btn.dataset.topic, nextMode);
});

tabMindmapBtn.addEventListener("click", () => setMode("mindmap"));
tabFlashcardsBtn.addEventListener("click", () => setMode("flashcards"));
tabFillblankBtn.addEventListener("click", () => setMode("fillblank"));
if (tabVestibularBtn) tabVestibularBtn.addEventListener("click", () => setMode("vestibular"));

fcStartBtn.addEventListener("click", () => { const t = getCurrentTopic(); if (t) startFlashcardSession(buildPrioritizedDeck(t)); });
cardContainerEl.addEventListener("click", flipCard);
fcWrongBtn.addEventListener("click", () => evaluateCard(false));
fcRightBtn.addEventListener("click", () => evaluateCard(true));
if (fcAckReadBtn) fcAckReadBtn.addEventListener("click", () => { fcReinforcementRead = true; fcRetryMissedBtn.disabled = false; fcAckReadBtn.classList.add("confirmed"); fcAckReadBtn.textContent = "✓ Leitura confirmada!"; });
fcRetryMissedBtn.addEventListener("click", () => { if (fcReinforcementRead && missedCards.length > 0) startFlashcardSession(missedCards); });
fcRestartAllBtn.addEventListener("click", () => { const t = getCurrentTopic(); if (t) startFlashcardSession(buildPrioritizedDeck(t)); });

fbClearBtn.addEventListener("click", clearFillBlanks);
fbCheckBtn.addEventListener("click", checkFillBlank);
fbRetryBtn.addEventListener("click", retryFillBlankWrongOnly);
fbRevealBtn.addEventListener("click", revealFillBlankAnswer);
fbNextBtn.addEventListener("click", nextFillBlank);
if (fbAckReadBtn) fbAckReadBtn.addEventListener("click", () => { fbReinforcementRead = true; if (fbRetryMissedBtn) fbRetryMissedBtn.disabled = false; fbAckReadBtn.classList.add("confirmed"); fbAckReadBtn.textContent = "✓ Leitura confirmada!"; });
if (fbRetryMissedBtn) fbRetryMissedBtn.addEventListener("click", () => { if (fbReinforcementRead && fbMissedItems.length > 0) startFillBlankSession(fbMissedItems); });
fbRestartBtn.addEventListener("click", () => startFillBlankSession());
fbGotoFcBtn.addEventListener("click", () => setMode("flashcards"));

updateGlobalStats();
renderHomeQuickSelector();
showHome();
