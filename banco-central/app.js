/* ============================================================================
   CADERNO DIGITAL - BANCO CENTRAL DO BRASIL (BCB 2026 • BANCA FGV)
   Arquivo: app.js (Lógica, Renderização, Busca, Progresso, Áudio e Checklist)
   ============================================================================ */

const STUDY_TOPICS = [
  // =========================================================================
  // MÓDULO I: CONHECIMENTOS GERAIS (3 MÓDULOS)
  // =========================================================================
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
    intro: `
      <p class="leading-relaxed text-[#432f2e]/90">
        Na <span class="term-hl">FGV</span>, a prova de Língua Portuguesa exige mais do que regra seca: avalia <span class="term-hl">compreensão vs. inferência</span>, valor lógico de conectivos, mudança de sentido pela posição do adjetivo, crase, regência, colocação pronominal e <span class="term-hl">reescrita de frases</span>.
      </p>
    `,
    sections: [
      {
        id: 'b1-interp',
        heading: '1. Compreensão, Interpretação e Tipologia Textual',
        body: `
          <div class="overflow-x-auto rounded-xl border border-[#432f2e]/20">
            <table class="w-full text-left border-collapse text-xs sm:text-sm">
              <thead><tr class="bg-[#432f2e] text-[#feefb8]"><th class="p-3">Conceito</th><th class="p-3">Definição e Como a FGV Cobra</th></tr></thead>
              <tbody class="divide-y divide-[#432f2e]/15 text-[#432f2e]">
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">Compreensão</td><td class="p-3">Informação explícita ("Segundo o texto...", "O autor afirma que...").</td></tr>
                <tr class="bg-[#f7f2e4]"><td class="p-3 font-extrabold">Interpretação</td><td class="p-3">Conclusão lógica apoiada em pistas reais ("Infere-se...", "Conclui-se...").</td></tr>
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">Extrapolação</td><td class="p-3">Erro comum: afirmação sem respaldo no texto.</td></tr>
                <tr class="bg-[#f7f2e4]"><td class="p-3 font-extrabold">Redução / Contradição</td><td class="p-3">Restringe demais (ex.: "alguns" por "todos") ou nega a tese.</td></tr>
              </tbody>
            </table>
          </div>
          <ul class="mt-3 space-y-1.5 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">Narrativo:</span> ações no tempo/espaço (pretérito perfeito e imperfeito).</li>
            <li><span class="term-hl">Descritivo:</span> retrato de seres/cenas (adjetivos e verbos de estado).</li>
            <li><span class="term-hl">Dissertativo-Expositivo:</span> informa/explica de forma neutra.</li>
            <li><span class="term-hl">Dissertativo-Argumentativo:</span> defende tese com argumentos.</li>
            <li><span class="term-hl">Injuntivo:</span> ordens/instruções (imperativo ou infinitivo).</li>
          </ul>
        `
      },
      {
        id: 'b1-coesao',
        heading: '2. Coesão Textual, Conectores e Onde / Aonde / Em que',
        body: `
          <div class="overflow-x-auto rounded-xl border border-[#432f2e]/20">
            <table class="w-full text-left border-collapse text-xs sm:text-sm">
              <thead><tr class="bg-[#432f2e] text-[#feefb8]"><th class="p-3">Relação Lógica</th><th class="p-3">Principais Conectores</th><th class="p-3">Dica FGV</th></tr></thead>
              <tbody class="divide-y divide-[#432f2e]/15 text-[#432f2e]">
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">Adversidade</td><td class="p-3">mas, porém, contudo, todavia, entretanto, no entanto</td><td class="p-3">Ênfase na 2ª ideia.</td></tr>
                <tr class="bg-[#f7f2e4]"><td class="p-3 font-extrabold">Concessão</td><td class="p-3">embora, ainda que, mesmo que, apesar de, conquanto, posto que</td><td class="p-3">Ênfase na oração principal.</td></tr>
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">Causa</td><td class="p-3">porque, visto que, já que, uma vez que, como (início)</td><td class="p-3">Origem/motivo do fato.</td></tr>
                <tr class="bg-[#f7f2e4]"><td class="p-3 font-extrabold">Consequência</td><td class="p-3">de modo que, de forma que, tanto que, tamanho... que</td><td class="p-3">Efeito da causa.</td></tr>
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">Condição / Finalidade</td><td class="p-3">se, caso, desde que / para que, a fim de que</td><td class="p-3">Hipótese / objetivo.</td></tr>
                <tr class="bg-[#f7f2e4]"><td class="p-3 font-extrabold">Proporção / Conformidade</td><td class="p-3">à medida que, à proporção que / conforme, segundo</td><td class="p-3">Simultaneidade / norma.</td></tr>
              </tbody>
            </table>
          </div>
          <p class="mt-3 text-[#432f2e]/90"><span class="term-hl">Onde</span>: lugar estático. <span class="term-hl">Aonde</span>: destino/movimento. <span class="term-hl">Em que / No qual</span>: tempo, documentos ou ideias.</p>
        `
      },
      {
        id: 'b1-morfosintaxe',
        heading: '3. Verbos, Morfossintaxe, Pontuação, Regência, Crase e Colocação',
        body: `
          <ul class="space-y-2 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">Correlação verbal:</span> se tivesse tempo, faria; quando tiver tempo, farei.</li>
            <li><span class="term-hl">Posição do adjetivo:</span> "funcionário grande" (estatura) vs. "grande funcionário" (excelente); "velho amigo" vs. "amigo velho".</li>
            <li><span class="term-hl">Termo "SE":</span> partícula apassivadora (VTD → concorda) ou índice de indeterminação (VTI/VI/VL → singular).</li>
            <li><span class="term-hl">Pontuação:</span> não se separa sujeito de verbo nem verbo de complemento por vírgula única; restritiva sem vírgula, explicativa com vírgulas.</li>
            <li><span class="term-hl">Impessoais:</span> haver (existir/tempo) e fazer (tempo/clima) ficam no singular; existir concorda.</li>
            <li><span class="term-hl">Regência e crase:</span> assistir/aspirar/visar (sentido de objetivo) pedem <em>a</em>; obedecer pede <em>a</em>; preferir pede <em>a</em> (sem "do que"). Crase proibida antes de verbo, masculino, pronome pessoal/indefinido e "a" singular + plural.</li>
            <li><span class="term-hl">Colocação pronominal:</span> próclise com atrativos (negação, advérbios sem vírgula, subordinativas); proibida iniciar frase com pronome oblíquo.</li>
            <li><span class="term-hl">Reescrita:</span> exija correção gramatical + manutenção do sentido lógico original.</li>
          </ul>
        `
      }
    ],
    svgDiagramTitle: 'Checklist FGV: Reescrita, Conectores e Regência',
    svgDiagram: `<svg viewBox="0 0 840 130" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e]"><text x="420" y="54" text-anchor="middle" fill="#feefb8" font-size="14" font-weight="800">Posto que = Concessão • Na medida em que = Causa • À medida que = Proporção</text><text x="420" y="88" text-anchor="middle" fill="#c4dae8" font-size="12.5" font-weight="700">Duplo filtro na reescrita: (1) Norma culta + (2) Sentido lógico original</text></svg>`,
    fgvTraps: [
      '"Posto que" na norma culta cobrada pela FGV tem valor concessivo ("embora"), não causal.',
      '"A pessoas" (singular antes de plural) e "à ela" (antes de pronome pessoal) não levam crase.'
    ],
    quiz: [
      { question: '1. (Sentido) Troca de posição do adjetivo que altera o sentido:', options: ['A) Excelente profissional / Profissional excelente', 'B) Velho amigo / Amigo velho', 'C) Decisão urgente / Urgente decisão', 'D) Documento oficial / Oficial documento'], correctIndex: 1, explanation: 'B. "Velho amigo" = amizade antiga; "amigo velho" = idade avançada.' },
      { question: '2. (Conectores) Equivalente a "todavia" em "O edital foi publicado; todavia...":', options: ['A) porquanto', 'B) conquanto', 'C) entretanto', 'D) portanto'], correctIndex: 2, explanation: 'C. "Todavia" e "entretanto" são adversativos.' },
      { question: '3. (Concordância / Regência) Frase correta:', options: ['A) Haviam muitos candidatos...', 'B) Fazem dois anos que ele aspira...', 'C) Prefiro estudar teoria do que...', 'D) Obedecer às normas é indispensável à aprovação.'], correctIndex: 3, explanation: 'D. Regência de obedecer e indispensável com "a".' },
      { question: '4. (Crase / Onde) Opção adequada:', options: ['A) A prova onde houve...', 'B) Refiro-me à pessoas...', 'C) Dirigi-me à sala aonde...', 'D) O momento em que vivemos exige dedicação à leitura.'], correctIndex: 3, explanation: 'D. Tempo usa "em que", e "à leitura" tem crase obrigatória.' },
      { question: '5. (Colocação / Pontuação) Opção correta:', options: ['A) Me informaram que, o resultado...', 'B) Não se deve deixar a revisão para a última hora.', 'C) Os candidatos, que chegaram atrasados perderam...', 'D) Embora esforçasse-se muito...'], correctIndex: 1, explanation: 'B. "Não" atrai o pronome "se" (próclise obrigatória).' }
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
    intro: `
      <p class="leading-relaxed text-[#432f2e]/90">
        Abrange <span class="term-hl">bancos de dados</span>, <span class="term-hl">SQL vs. NoSQL</span>, <span class="term-hl">Tríade CID</span>, ataques cibernéticos, princípios da <span class="term-hl">LGPD</span> e limites de <span class="term-hl">IA Generativa / LLMs</span>.
      </p>
    `,
    sections: [
      {
        id: 'b2-bd',
        heading: '1. Banco de Dados Relacional, CRUD e SQL vs. NoSQL',
        body: `
          <ul class="space-y-1.5 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">PK:</span> identifica unicamente (NOT NULL). <span class="term-hl">FK:</span> referencia PK de outra tabela (integridade referencial). <span class="term-hl">Normalização:</span> reduz redundância.</li>
            <li><span class="term-hl">CRUD / SQL:</span> SELECT (consulta), INSERT (insere), UPDATE (atualiza), DELETE (exclui).</li>
          </ul>
          <div class="overflow-x-auto rounded-xl border border-[#432f2e]/20 mt-3">
            <table class="w-full text-left border-collapse text-xs sm:text-sm">
              <thead><tr class="bg-[#432f2e] text-[#feefb8]"><th class="p-3">Critério</th><th class="p-3">Relacional (SQL)</th><th class="p-3">Não Relacional (NoSQL)</th></tr></thead>
              <tbody class="divide-y divide-[#432f2e]/15 text-[#432f2e]">
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">Estrutura</td><td class="p-3">Tabelas (esquema fixo)</td><td class="p-3">Documentos/JSON, chave-valor, colunas, grafos</td></tr>
                <tr class="bg-[#f7f2e4]"><td class="p-3 font-extrabold">Escala</td><td class="p-3">Vertical</td><td class="p-3">Horizontal (cluster)</td></tr>
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">Uso</td><td class="p-3">Transações bancárias</td><td class="p-3">Big Data e dados não estruturados</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: 'b2-seg',
        heading: '2. Segurança da Informação, LGPD e IA Generativa',
        body: `
          <ul class="space-y-1.5 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">Tríade CID:</span> confidencialidade (sigilo/criptografia), integridade (sem alteração/hash) e disponibilidade (acesso/backup). Autenticação (quem é) ≠ autorização (o que pode).</li>
            <li><span class="term-hl">Ameaças:</span> malware, ransomware (sequestro com resgate), phishing/engenharia social; firewall (rede) vs. antivírus (dispositivo).</li>
            <li><span class="term-hl">LGPD:</span> finalidade, adequação, necessidade (minimização), transparência e segurança.</li>
            <li><span class="term-hl">IA / ML / LLMs:</span> supervisionado (rotulado), não supervisionado (clusters), reforço; treino/validação/teste (evitar <em>overfitting</em>); <span class="term-hl">alucinações</span> e vieses exigem supervisão humana.</li>
          </ul>
        `
      }
    ],
    svgDiagramTitle: 'Hierarquia de IA & Controles de Segurança',
    svgDiagram: `<svg viewBox="0 0 840 120" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e]"><text x="420" y="65" text-anchor="middle" fill="#c4dae8" font-size="14" font-weight="800">IA → Machine Learning → Deep Learning • LLMs (RAG + Revisão Humana)</text></svg>`,
    fgvTraps: ['Alucinação de LLM é resposta falsa/inventada com aparência convincente; não substitui conferência.'],
    quiz: [
      { question: '1. CPF (único) e Cod_Departamento (FK):', options: ['A) FK e PK', 'B) PK e FK', 'C) Composta e única', 'D) Multivalorada e candidata'], correctIndex: 1, explanation: 'B. Chave primária (PK) e chave estrangeira (FK).' },
      { question: '2. Consulta SQL de nomes na Auditoria:', options: ['A) INSERT...', 'B) UPDATE...', 'C) SELECT nome FROM Funcionarios WHERE setor = \'Auditoria\';', 'D) DELETE...'], correctIndex: 2, explanation: 'C. SELECT + FROM + WHERE.' },
      { question: '3. Sequestro por criptografia com resgate:', options: ['A) Phishing', 'B) Spyware', 'C) Firewall', 'D) Ransomware'], correctIndex: 3, explanation: 'D. Ransomware.' },
      { question: '4. Treino com transações legítimas/fraudulentas:', options: ['A) Não supervisionado', 'B) Reforço', 'C) Supervisionado', 'D) Aleatório'], correctIndex: 2, explanation: 'C. Aprendizado supervisionado.' },
      { question: '5. Lei e súmula inventadas por LLM:', options: ['A) Engenharia social', 'B) Alucinação', 'C) Integridade', 'D) MFA'], correctIndex: 1, explanation: 'B. Alucinação.' }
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
    intro: `
      <p class="leading-relaxed text-[#432f2e]/90">
        Reúne <span class="term-hl">tabelas-verdade</span>, negações/equivalências, combinatória, probabilidade, estatística e <span class="term-hl">Matemática Financeira</span> aplicada a operações bancárias.
      </p>
    `,
    sections: [
      {
        id: 'b3-logica',
        heading: '1. Lógica Proposicional, Negação, Equivalência e Combinatória',
        body: `
          <ul class="space-y-1.5 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">Condicional (p → q):</span> só falsa em V → F. Negação (MA-NÉ): p ∧ ¬q. Equivalências: ¬q → ¬p (contrapositiva) e ¬p ∨ q.</li>
            <li><span class="term-hl">De Morgan:</span> ¬(p ∧ q) ≡ ¬p ∨ ¬q; ¬(p ∨ q) ≡ ¬p ∧ ¬q. <span class="term-hl">Quantificadores:</span> negar "Todo" = "Algum... não"; negar "Nenhum" = "Algum".</li>
            <li><span class="term-hl">Combinatória:</span> permutação (n!), arranjo (ordem importa), combinação (ordem não importa). Probabilidade: favoráveis / possíveis; união subtrai interseção.</li>
          </ul>
        `
      },
      {
        id: 'b3-matfin',
        heading: '2. Matemática Financeira: Juros, Descontos, Amortização e VPL/TIR',
        body: `
          <div class="overflow-x-auto rounded-xl border border-[#432f2e]/20">
            <table class="w-full text-left border-collapse text-xs sm:text-sm">
              <thead><tr class="bg-[#432f2e] text-[#feefb8]"><th class="p-3">Conceito</th><th class="p-3">Regra / Fórmula</th></tr></thead>
              <tbody class="divide-y divide-[#432f2e]/15 text-[#432f2e]">
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">Juros Simples / Compostos</td><td class="p-3">M = C(1 + i·t) • M = C(1 + i)ᵗ • (1+i_ano) = (1+i_mês)¹²</td></tr>
                <tr class="bg-[#f7f2e4]"><td class="p-3 font-extrabold">Taxa Real</td><td class="p-3">(1 + i_aparente) = (1 + i_real)(1 + i_inflação)</td></tr>
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">Descontos</td><td class="p-3">Comercial (por fora): Dc = N·i·t &gt; Racional (por dentro): N = Ar(1+i·t)</td></tr>
                <tr class="bg-[#f7f2e4]"><td class="p-3 font-extrabold">Amortização</td><td class="p-3">SAC: amortização fixa (parcelas caem em PA) • Price: prestação fixa • SAM: média</td></tr>
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">VPL / TIR / Payback</td><td class="p-3">Viável se VPL &gt; 0 e TIR &gt; TMA</td></tr>
              </tbody>
            </table>
          </div>
        `
      }
    ],
    svgDiagramTitle: 'Resumo: Lógica (MA-NÉ) & Taxa Real (Fisher)',
    svgDiagram: `<svg viewBox="0 0 840 120" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e]"><text x="420" y="65" text-anchor="middle" fill="#feefb8" font-size="14" font-weight="800">¬(p → q) = p ∧ ¬q • (1 + i_aparente) = (1 + r)(1 + π)</text></svg>`,
    fgvTraps: ['Desconto comercial (por fora) é maior que o racional (por dentro) para mesma taxa e prazo positivos.'],
    quiz: [
      { question: '1. Negação de "Se o dólar subir, então a inflação aumentará":', options: ['A) Se não subir...', 'B) Não sobe e não aumenta', 'C) O dólar sobe e a inflação não aumentará.', 'D) Não sobe ou não aumenta'], correctIndex: 2, explanation: 'C. Regra MA-NÉ (p ∧ ¬q).' },
      { question: '2. Equivalente a "Se estudo todos os dias, então sou aprovado":', options: ['A) Se não sou aprovado, então não estudo todos os dias.', 'B) Se sou aprovado...', 'C) Estudo e sou aprovado', 'D) Não estudo e sou aprovado'], correctIndex: 0, explanation: 'A. Contrapositiva (¬q → ¬p).' },
      { question: '3. Comissões de 3 entre 6 candidatos:', options: ['A) 18', 'B) 20', 'C) 60', 'D) 120'], correctIndex: 1, explanation: 'B. Combinação C(6,3) = 20.' },
      { question: '4. Taxa aparente 21% e inflação 10% → taxa real:', options: ['A) 9%', 'B) 10,0%', 'C) 11%', 'D) 12,1%'], correctIndex: 1, explanation: 'B. 1,21 / 1,10 = 1,10 → 10%.' },
      { question: '5. SAC R$ 120.000 em 12x a 1% a.m. → 1ª prestação:', options: ['A) R$ 10.000', 'B) R$ 10.100', 'C) R$ 11.200', 'D) R$ 12.000'], correctIndex: 2, explanation: 'C. Amortização R$ 10.000 + juros R$ 1.200 = R$ 11.200.' }
    ]
  },

  // =========================================================================
  // MÓDULO II: CONHECIMENTOS ESPECÍFICOS (7 MÓDULOS)
  // =========================================================================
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
    intro: `<p class="leading-relaxed text-[#432f2e]/90">Requisitos <span class="term-hl">CO-FI-FO-M-OB</span>, atributos <span class="term-hl">P-A-T-I</span>, invalidação, teoria dos motivos determinantes e <span class="term-hl">Lei nº 8.112/1990</span>.</p>`,
    sections: [
      {
        id: 'e1-atos',
        heading: '1. Requisitos, Atributos e Extinção dos Atos',
        body: `
          <ul class="space-y-1.5 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">CO-FI-FO-M-OB:</span> competência (excesso), finalidade (desvio), forma, motivo (Teoria dos Motivos Determinantes) e objeto.</li>
            <li><span class="term-hl">P-A-T-I:</span> presunção relativa, autoexecutoriedade (nem todo ato), tipicidade e imperatividade.</li>
            <li><span class="term-hl">Extinção:</span> anulação (ex tunc, ilegalidade), revogação (ex nunc, mérito/Administração), cassação (descumprimento), convalidação (ex tunc, FO-CO).</li>
          </ul>
        `
      },
      {
        id: 'e1-8112',
        heading: '2. Lei nº 8.112/1990: Provimento, Vacância, Prazos e Vantagens',
        body: `
          <ul class="space-y-1.5 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">Provimento (art. 8º):</span> nomeação, readaptação, reversão, aproveitamento, reintegração, recondução e promoção. <span class="term-hl">Vacância (art. 33):</span> exoneração, demissão, promoção, readaptação, aposentadoria, posse em outro cargo inacumulável e falecimento.</li>
            <li><span class="term-hl">Prazos:</span> 30 dias para posse; 15 dias para exercício; estabilidade em 3 anos.</li>
            <li><span class="term-hl">Vantagens:</span> indenizações (ajuda de custo, diárias, transporte, auxílio-moradia) não incorporam; advertência (180d), suspensão (2a), demissão (5a).</li>
          </ul>
        `
      }
    ],
    svgDiagramTitle: 'Extinção e Convalidação de Atos',
    svgDiagram: `<svg viewBox="0 0 840 110" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e]"><text x="420" y="60" text-anchor="middle" fill="#feefb8" font-size="14" font-weight="800">Anulação (ex tunc) • Revogação (ex nunc) • Convalidação (FO-CO)</text></svg>`,
    fgvTraps: ['Declarado o motivo (mesmo em ato discricionário), sua falsidade torna o ato nulo.'],
    quiz: [
      { question: '1. Ato válido inconveniente:', options: ['A) Anulação', 'B) Revogação (ex nunc)', 'C) Convalidação', 'D) Cassação'], correctIndex: 1, explanation: 'B. Revogação por conveniência e oportunidade.' },
      { question: '2. Exoneração em comissão com motivo falso:', options: ['A) Válido', 'B) Revogável', 'C) Nulo', 'D) Convalidável'], correctIndex: 2, explanation: 'C. Teoria dos Motivos Determinantes.' },
      { question: '3. Retorno de estável demitido ilegalmente:', options: ['A) Reversão', 'B) Recondução', 'C) Aproveitamento', 'D) Reintegração'], correctIndex: 3, explanation: 'D. Reintegração (art. 28).' },
      { question: '4. Prazos de posse e exercício:', options: ['A) 15 e 30', 'B) 30 e 30', 'C) 30 e 15', 'D) 15 e 15'], correctIndex: 2, explanation: 'C. 30 dias para posse e 15 para exercício.' },
      { question: '5. Indenização que não incorpora:', options: ['A) ATS', 'B) 13º', 'C) Insalubridade', 'D) Ajuda de custo'], correctIndex: 3, explanation: 'D. Ajuda de custo é indenização.' }
    ]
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
    intro: `<p class="leading-relaxed text-[#432f2e]/90">Diferença entre <span class="term-hl">Estado, Governo e Administração</span>, departamentalização, <span class="term-hl">SWOT/BSC</span>, conflitos (Thomas-Kilmann) e governança.</p>`,
    sections: [
      {
        id: 'e2-estado',
        heading: '1. Estado, Governo, Descentralização e Estratégia',
        body: `
          <ul class="space-y-1.5 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">Desconcentração:</span> órgãos internos (hierarquia). <span class="term-hl">Descentralização:</span> nova pessoa jurídica (tutela/vinculação).</li>
            <li><span class="term-hl">Estratégia:</span> SWOT (internas: forças/fraquezas; externas: oportunidades/ameaças); no setor público, o topo do BSC é sociedade/valor público.</li>
          </ul>
        `
      },
      {
        id: 'e2-conflitos',
        heading: '2. Comunicação, Conflitos e Governança',
        body: `
          <ul class="space-y-1.5 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">Thomas-Kilmann:</span> colaboração (ganha-ganha), compromisso, competição, acomodação e evitação.</li>
            <li><span class="term-hl">Governança (Dec. 9.203/2017):</span> capacidade técnica/entrega ≠ governabilidade (legitimidade política).</li>
          </ul>
        `
      }
    ],
    svgDiagramTitle: 'Desconcentração vs. Descentralização',
    svgDiagram: `<svg viewBox="0 0 840 110" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e]"><text x="420" y="60" text-anchor="middle" fill="#c4dae8" font-size="14" font-weight="800">COm órgão = desCOncentração • Outra entidade = dEscentralização</text></svg>`,
    fgvTraps: ['Governança ≠ governabilidade; no BSC público, o topo é o valor público.'],
    quiz: [
      { question: '1. Criação de autarquia:', options: ['A) Desconcentração', 'B) Descentralização', 'C) Delegação interna', 'D) Centralização'], correctIndex: 1, explanation: 'B. Descentralização administrativa.' },
      { question: '2. Mudança legal que reduz orçamento:', options: ['A) Força', 'B) Fraqueza', 'C) Oportunidade', 'D) Ameaça'], correctIndex: 3, explanation: 'D. Ameaça (ambiente externo).' },
      { question: '3. Topo do BSC público:', options: ['A) Lucro', 'B) Sociedade / valor público', 'C) TI', 'D) RH'], correctIndex: 1, explanation: 'B. Sociedade/cidadão.' },
      { question: '4. Solução conjunta ganha-ganha:', options: ['A) Competição', 'B) Evitação', 'C) Acomodação', 'D) Colaboração'], correctIndex: 3, explanation: 'D. Colaboração.' },
      { question: '5. Capacidade técnica de entrega:', options: ['A) Governabilidade', 'B) Governança', 'C) Patrimonialismo', 'D) Rigidez'], correctIndex: 1, explanation: 'B. Governança.' }
    ]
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
    intro: `<p class="leading-relaxed text-[#432f2e]/90">Ética vs. moral, <span class="term-hl">Decreto nº 1.171/1994</span>, responsabilidades e <span class="term-hl">Improbidade Administrativa</span> (Lei nº 14.230/2021).</p>`,
    sections: [
      {
        id: 'e3-etica',
        heading: '1. Ética, Comissão de Ética e Lei nº 8.112/1990',
        body: `
          <ul class="space-y-1.5 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">Comissão de Ética:</span> aplica apenas <strong>censura</strong>.</li>
            <li><span class="term-hl">Prescrição (art. 142):</span> demissão (5 anos), suspensão (2 anos) e advertência (180 dias). Absolvição penal só afasta o administrativo se negar fato ou autoria.</li>
          </ul>
        `
      },
      {
        id: 'e3-lia',
        heading: '2. Improbidade Administrativa (Dolo Obrigatório)',
        body: `<p class="text-[#432f2e]/90">Não há improbidade culposa. Art. 9º (enriquecimento), art. 10 (erário) e art. 11 (princípios — sem perda de função nem suspensão de direitos políticos).</p>`
      }
    ],
    svgDiagramTitle: 'Prescrição Disciplinar (Lei 8.112/1990)',
    svgDiagram: `<svg viewBox="0 0 840 110" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e]"><text x="420" y="60" text-anchor="middle" fill="#feefb8" font-size="14" font-weight="800">Advertência: 180d • Suspensão: 2a • Demissão: 5a</text></svg>`,
    fgvTraps: ['Comissão de Ética não aplica advertência, suspensão nem demissão.'],
    quiz: [
      { question: '1. Pena da Comissão de Ética:', options: ['A) Advertência', 'B) Censura', 'C) Suspensão', 'D) Demissão'], correctIndex: 1, explanation: 'B. Censura.' },
      { question: '2. Prescrição (demissão, suspensão, advertência):', options: ['A) 5a, 2a, 180d', 'B) 5a, 3a, 1a', 'C) 10a, 5a, 2a', 'D) 3a, 2a, 180d'], correctIndex: 0, explanation: 'A. Art. 142.' },
      { question: '3. Absolvição penal afasta o administrativo quando:', options: ['A) Falta de provas', 'B) Prescrição', 'C) Nega fato ou autoria', 'D) Réu primário'], correctIndex: 2, explanation: 'C. Art. 126.' },
      { question: '4. Modalidade exigida na LIA:', options: ['A) Culpa leve', 'B) Culpa grave', 'C) Dolo', 'D) Objetiva'], correctIndex: 2, explanation: 'C. Dolo.' },
      { question: '5. Não cabe no art. 11 (princípios):', options: ['A) Multa', 'B) Proibição contratar', 'C) Suspensão direitos políticos', 'D) Ressarcimento'], correctIndex: 2, explanation: 'C. Art. 12, III.' }
    ]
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
    intro: `<p class="leading-relaxed text-[#432f2e]/90">Consumo vs. permanente, <span class="term-hl">Ponto de Pedido</span>, <span class="term-hl">Curva ABC</span>, PEPS/CMP (UEPS vedado), manutenção e <span class="term-hl">TTD</span>.</p>`,
    sections: [
      {
        id: 'e4-estoques',
        heading: '1. Estoques, Curva ABC e Avaliação',
        body: `
          <ul class="space-y-1.5 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">PP:</span> (Consumo Médio × Tempo de Reposição) + Estoque de Segurança.</li>
            <li><span class="term-hl">ABC:</span> A (poucos itens, alto valor); B (médio); C (muitos itens, baixo valor). Não mede criticidade (XYZ).</li>
            <li><span class="term-hl">Avaliação:</span> PEPS e CMP aceitos; UEPS não aceito no CPC 16 / fisco.</li>
          </ul>
        `
      },
      {
        id: 'e4-patrimonio',
        heading: '2. Patrimônio, Manutenção e Documentação',
        body: `
          <ul class="space-y-1.5 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">Tombamento, depreciação e baixa.</span> Manutenção: preventiva, corretiva e preditiva.</li>
            <li><span class="term-hl">TTD:</span> define prazos e destinação; arquivo permanente é inalienável e imprescritível.</li>
          </ul>
        `
      }
    ],
    svgDiagramTitle: 'Ponto de Pedido & Manutenção',
    svgDiagram: `<svg viewBox="0 0 840 110" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e]"><text x="420" y="60" text-anchor="middle" fill="#c4dae8" font-size="14" font-weight="800">PP = (Consumo × TR) + ES • Preventiva • Corretiva • Preditiva</text></svg>`,
    fgvTraps: ['Curva ABC mede valor financeiro, não criticidade operacional.'],
    quiz: [
      { question: '1. Classe A:', options: ['A) Muitos itens/baixo valor', 'B) Poucos itens/alto valor', 'C) Criticidade', 'D) Baixa'], correctIndex: 1, explanation: 'B. Pareto.' },
      { question: '2. Sensores de vibração e termografia:', options: ['A) Corretiva', 'B) Preventiva', 'C) Preditiva', 'D) Paliativa'], correctIndex: 2, explanation: 'C. Manutenção preditiva.' },
      { question: '3. Identificação numérica do bem:', options: ['A) Depreciação', 'B) Baixa', 'C) Tombamento', 'D) Amortização'], correctIndex: 2, explanation: 'C. Tombamento.' },
      { question: '4. PP com 10/dia, 5d e ES 20:', options: ['A) 30', 'B) 50', 'C) 70', 'D) 80'], correctIndex: 2, explanation: 'C. 10×5 + 20 = 70.' },
      { question: '5. Prazos e destinação documental:', options: ['A) Plaqueta', 'B) ABC', 'C) TTD', 'D) SRP'], correctIndex: 2, explanation: 'C. Tabela de Temporalidade Documental.' }
    ]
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
    intro: `<p class="leading-relaxed text-[#432f2e]/90">Convivência entre <span class="term-hl">OGU</span> e <span class="term-hl">OAM</span>, estágios da despesa, <span class="term-hl">Restos a Pagar</span>, Lei nº 14.133/2021 e <span class="term-hl">LRF</span>.</p>`,
    sections: [
      {
        id: 'e5-ciclo',
        heading: '1. OGU/OAM, PPA/LDO/LOA e Créditos Adicionais',
        body: `<p class="text-[#432f2e]/90">PPA (4 anos), LDO (metas/prioridades e anexos fiscais), LOA (anual). Créditos: suplementares, especiais e extraordinários (MP na União, sem indicação prévia de recursos).</p>`
      },
      {
        id: 'e5-exec',
        heading: '2. Despesa, RAP, Contratos e LRF',
        body: `<p class="text-[#432f2e]/90">Ordem: Empenho (ordinário, estimativo, global) → Liquidação → Pagamento. RAP processados (liquidados) vs. não processados. Pessoal/RCL: 50% União; 60% Estados/Municípios.</p>`
      }
    ],
    svgDiagramTitle: 'Execução da Despesa Pública',
    svgDiagram: `<svg viewBox="0 0 840 110" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e]"><text x="420" y="60" text-anchor="middle" fill="#feefb8" font-size="14" font-weight="800">Empenho → Liquidação → Pagamento • Segregação de Funções</text></svg>`,
    fgvTraps: ['Em regra, é vedado pagar antes de liquidar.'],
    quiz: [
      { question: '1. Metas, prioridades e anexos fiscais:', options: ['A) PPA', 'B) LDO', 'C) LOA', 'D) OAM'], correctIndex: 1, explanation: 'B. LDO.' },
      { question: '2. Calamidade pública:', options: ['A) Suplementar', 'B) Especial', 'C) Extraordinário', 'D) Ordinário'], correctIndex: 2, explanation: 'C. Crédito extraordinário.' },
      { question: '3. Água e energia:', options: ['A) Ordinário', 'B) Estimativo', 'C) Global', 'D) Residual'], correctIndex: 1, explanation: 'B. Empenho estimativo.' },
      { question: '4. Empenhado e liquidado até 31/12:', options: ['A) DEA', 'B) RAP não processado', 'C) RAP processado', 'D) Suprimento'], correctIndex: 2, explanation: 'C. Restos a Pagar Processados.' },
      { question: '5. Evita acúmulo de funções incompatíveis:', options: ['A) Economicidade', 'B) Competência', 'C) Segregação de funções', 'D) Repactuação'], correctIndex: 2, explanation: 'C. Segregação de funções.' }
    ]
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
    intro: `<p class="leading-relaxed text-[#432f2e]/90">Ativo, vulnerabilidade, ameaça e risco; <span class="term-hl">RTO vs. RPO</span>; Triângulo da Fraude; <span class="term-hl">Inteligência Competitiva</span> e SIC.</p>`,
    sections: [
      {
        id: 'e6-riscos',
        heading: '1. Riscos, Continuidade e Fraudes',
        body: `<p class="text-[#432f2e]/90">Mitigar, evitar, transferir, aceitar. BIA: RTO (tempo de parada) e RPO (perda máxima de dados). Triângulo da fraude: pressão, oportunidade (controlável pelo órgão) e racionalização.</p>`
      },
      {
        id: 'e6-ic',
        heading: '2. Inteligência Competitiva e SIC',
        body: `<p class="text-[#432f2e]/90">IC usa fontes lícitas (não é espionagem). SIC: MFA, mesa/tela limpa, combate a phishing, ransomware e DDoS.</p>`
      }
    ],
    svgDiagramTitle: 'BIA: RTO vs. RPO',
    svgDiagram: `<svg viewBox="0 0 840 110" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e]"><text x="420" y="60" text-anchor="middle" fill="#c4dae8" font-size="14" font-weight="800">RTO = Tempo máximo de parada • RPO = Perda máxima de dados</text></svg>`,
    fgvTraps: ['A oportunidade é o vértice do triângulo da fraude mais controlável por controles internos.'],
    quiz: [
      { question: '1. Servidor sem atualização:', options: ['A) Ativo', 'B) Ameaça', 'C) Vulnerabilidade', 'D) Transferência'], correctIndex: 2, explanation: 'C. Vulnerabilidade.' },
      { question: '2. Perda máxima de dados:', options: ['A) RTO', 'B) RPO', 'C) SLA', 'D) MFA'], correctIndex: 1, explanation: 'B. RPO.' },
      { question: '3. Fator mais controlável por controles:', options: ['A) Pressão', 'B) Racionalização', 'C) Oportunidade', 'D) Crise'], correctIndex: 2, explanation: 'C. Oportunidade.' },
      { question: '4. Inteligência Competitiva:', options: ['A) Invasão', 'B) Espionagem', 'C) Fontes lícitas', 'D) Substitui firewall'], correctIndex: 2, explanation: 'C. Fontes abertas e lícitas.' },
      { question: '5. E-mail urgente pedindo senha:', options: ['A) Phishing / engenharia social', 'B) Criptografia', 'C) Backup', 'D) Segregação'], correctIndex: 0, explanation: 'A. Phishing.' }
    ]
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
    intro: `<p class="leading-relaxed text-[#432f2e]/90">Modelos de gestão, recrutamento vs. seleção, <span class="term-hl">vieses de avaliação</span>, <span class="term-hl">TD&E</span> e SIRH.</p>`,
    sections: [
      {
        id: 'e7-rh',
        heading: '1. Modelos, Recrutamento e QVT',
        body: `<p class="text-[#432f2e]/90">Patrimonialista, burocrático e gerencial. 6 processos (Chiavenato). Recrutamento (atração) ≠ seleção (escolha). QVT e benefícios.</p>`
      },
      {
        id: 'e7-desemp',
        heading: '2. Avaliação, Vieses e TD&E',
        body: `<p class="text-[#432f2e]/90">Escalas, 360°, incidentes críticos, APO. Vieses: halo/horn, tendência central, leniência, rigor, recência. TD&E: diagnóstico, desenho, execução, avaliação (Kirkpatrick).</p>`
      }
    ],
    svgDiagramTitle: 'TD&E: Prazo e Foco',
    svgDiagram: `<svg viewBox="0 0 840 110" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e]"><text x="420" y="60" text-anchor="middle" fill="#feefb8" font-size="14" font-weight="800">Treinamento = Cargo atual • Desenvolvimento = Carreira futura</text></svg>`,
    fgvTraps: ['Efeito halo ocorre quando um destaque contamina todos os demais critérios.'],
    quiz: [
      { question: '1. Foco em resultados e cidadão:', options: ['A) Patrimonialista', 'B) Burocrático', 'C) Gerencial', 'D) Autocrático'], correctIndex: 2, explanation: 'C. Nova Gestão Pública.' },
      { question: '2. Divulgação interna:', options: ['A) Externo', 'B) Interno', 'C) Misto', 'D) LNT'], correctIndex: 1, explanation: 'B. Recrutamento interno.' },
      { question: '3. Um relatório puxa todas as notas:', options: ['A) Tendência central', 'B) Rigor', 'C) Efeito halo', 'D) Leniência'], correctIndex: 2, explanation: 'C. Efeito halo.' },
      { question: '4. Preparo para cargos futuros:', options: ['A) Recrutamento', 'B) Treinamento', 'C) Desenvolvimento', 'D) Reação'], correctIndex: 2, explanation: 'C. Desenvolvimento.' },
      { question: '5. Feedback múltiplo + autoavaliação:', options: ['A) Avaliação 360°', 'B) Incidentes', 'C) Escala', 'D) Escolha forçada'], correctIndex: 0, explanation: 'A. Avaliação 360 graus.' }
    ]
  }
];

/* ============================================================================
   MOTOR DE VOZ DA PROFESSORA (SEM ID DUPLICADO)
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
      <button type="button" onclick="navigateTopic(-1)" ${indexInGroup === 0 ? 'disabled' : ''} class="px-5 py-3 rounded-xl border-2 border-[#432f2e]/25 bg-[#fffdf7] text-[#432f2e] text-sm font-extrabold disabled:opacity-40">← Módulo Anterior</button>
      <button type="button" onclick="navigateTopic(1)" ${indexInGroup === groupTopics.length - 1 ? 'disabled' : ''} class="px-5 py-3 rounded-xl bg-[#432f2e] text-[#feefb8] text-sm font-extrabold disabled:opacity-40">Próximo Módulo →</button>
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

/* ============================================================================
   CHECKLIST DO EDITAL
   ============================================================================ */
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
