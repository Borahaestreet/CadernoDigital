/* ============================================================================
   CADERNO DIGITAL - CRP-RJ (5ª REGIÃO • AGENTE ADMINISTRATIVO • BANCA FGV)
   Arquivo: app.js (Lógica, Renderização, Busca, Progresso, Checklist e Áudio)
   ============================================================================ */

const STUDY_TOPICS = [
  // =========================================================================
  // MÓDULO I: CONHECIMENTOS GERAIS (4 MÓDULOS)
  // =========================================================================
  {
    id: 'ger1-portugues',
    group: 'gerais',
    stepNumber: 'G1',
    moduleTitle: 'Módulo I • Geral 01',
    shortTitle: 'Língua Portuguesa',
    subtitle: 'Modos Discursivos, Reescrita, Adjetivos Relacionais, Pontuação e Crase',
    discipline: 'Língua Portuguesa (15 Questões)',
    level: 'Peso Máximo nos Gerais',
    estimatedTime: '60 min de leitura ativa',
    fgvWeight: 'Altíssima incidência (25% da prova objetiva total)',
    intro: `
      <p class="leading-relaxed text-[#432f2e]/90">
        Na banca <span class="term-hl">FGV</span>, a prova de Língua Portuguesa avalia a <span class="term-hl">precisão semântico-discursiva</span> do candidato. Em vez de cobrar definições gramaticais isoladas, o examinador testa como a escolha de uma preposição, a posição de um adjetivo ou a inserção de uma vírgula altera o sentido lógico da frase.
      </p>
      <p class="leading-relaxed text-[#432f2e]/90 mt-3">
        Os pilares mais cobrados para cargos administrativos de nível médio incluem os <span class="term-hl">modos de organização discursiva</span>, a <span class="term-hl">reescrita de períodos</span> com preservação do sentido original, a distinção entre <span class="term-hl">inferência</span> e <span class="term-hl">extrapolação</span>, o valor semântico de conjunções e o domínio rigoroso de <span class="term-hl">crase, regência e concordância</span>.
      </p>
    `,
    sections: [
      {
        id: 'g1-sec1',
        heading: '1. Modos Discursivos, Inferência e Reescrita de Frases',
        body: `
          <ul class="space-y-2 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">Os 5 Modos de Organização Discursiva:</span> <span class="term-hl">Narração</span> (sucessão temporal de fatos, verbos no pretérito perfeito e imperfeito); <span class="term-hl">Descrição</span> (retrato estático e simultâneo, predomínio de substantivos, adjetivos e verbos de estado); <span class="term-hl">Exposição</span> (apresentação neutra de dados e conceitos, sem defesa de opinião); <span class="term-hl">Argumentação</span> (defesa explícita de tese com provas lógicas e modalizadores); e <span class="term-hl">Injunção</span> (instrução, ordem ou procedimento com verbos no <span class="term-hl">imperativo</span>, como manuais de atendimento e normas).</li>
            <li><span class="term-hl">Inferência vs. Extrapolação:</span> A <span class="term-hl">inferência</span> é uma dedução lógica obrigatoriamente sustentada pelas pistas do texto. A <span class="term-hl">extrapolação</span> ocorre quando a alternativa traz uma informação verdadeira no mundo real, mas que não pode ser comprovada pelo texto-base (armadilha clássica da FGV).</li>
            <li><span class="term-hl">Reescrita e Transformações:</span> Para uma reescrita estar correta, deve preservar simultaneamente o <span class="term-hl">sentido original</span>, a <span class="term-hl">correção gramatical</span> e o <span class="term-hl">tempo/modo verbal</span>. Atenção especial à <span class="term-hl">nominalização</span> (substituir verbo por substantivo abstrato: "analisaram os processos" para "a análise dos processos") e à conversão entre voz ativa e passiva.</li>
          </ul>
        `
      },
      {
        id: 'g1-sec2',
        heading: '2. Morfossintaxe Aplicada: Adjetivos, Pontuação, Crase e Concordância',
        body: `
          <ul class="space-y-2 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">Adjetivos Explicativos vs. Relacionais:</span> Os <span class="term-hl">explicativos/subjetivos</span> expressam julgamento de valor ou estado (ex.: "relatório excelente"). Os <span class="term-hl">relacionais/objetivos</span> classificam o substantivo, derivam de substantivos e não admitem variação de grau (ex.: <span class="term-hl">gestão orçamentária</span>, <span class="term-hl">parecer psicológico</span>). Além disso, a posição altera o sentido: <span class="term-hl">pobre homem</span> (infeliz) difere de <span class="term-hl">homem pobre</span> (sem recursos).</li>
            <li><span class="term-hl">Orações Adjetivas e Pontuação:</span> Sem vírgulas (<span class="term-hl">Restritiva</span>), a oração delimita um subconjunto ("Os servidores que fizeram o curso receberão certificado" indica que apenas parte deles fez). Com vírgulas (<span class="term-hl">Explicativa</span>), generaliza para todo o conjunto ("Os servidores, que fizeram o curso, receberão certificado" indica que todos fizeram).</li>
            <li><span class="term-hl">Regras Essenciais de Crase e Concordância:</span> Proíbe-se crase antes de <span class="term-hl">verbo</span>, palavra masculina, pronomes pessoais/indefinidos (<span class="term-hl">a todos</span>) e no singular antes de palavra plural (<span class="term-hl">a pessoas</span>). Em paralelismo, usa-se "de segunda a sexta-feira" (sem artigo) ou "da segunda à sexta-feira" (com artigo). Na concordância, o verbo <span class="term-hl">haver</span> no sentido de existir é impessoal e permanece no <span class="term-hl">singular</span> ("Havia muitos candidatos").</li>
          </ul>
        `
      }
    ],
    svgDiagramTitle: 'Mapa Semântico FGV: Conectivos, Pontuação e Adjetivos',
    svgDiagram: `
      <svg viewBox="0 0 840 215" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e] p-2">
        <text x="420" y="24" text-anchor="middle" fill="#feefb8" font-size="13" font-weight="800">EIXO SEMÂNTICO-SINTÁTICO DA BANCA FGV</text>
        <rect x="20" y="42" width="255" height="156" rx="10" fill="#2f201f" stroke="#feefb8" stroke-width="1.6" />
        <text x="147" y="64" text-anchor="middle" fill="#feefb8" font-size="11.5" font-weight="800">CONECTIVOS RECORRENTES</text>
        <line x1="34" y1="74" x2="260" y2="74" stroke="#feefb8" stroke-opacity="0.25" />
        <text x="36" y="96" fill="#c4dae8" font-size="10.5" font-weight="800">Concessão (+ Subjuntivo):</text>
        <text x="36" y="111" fill="#fffdf7" font-size="10" font-weight="600">Embora, conquanto, posto que, ainda que.</text>
        <text x="36" y="135" fill="#c4dae8" font-size="10.5" font-weight="800">Causa / Explicação:</text>
        <text x="36" y="150" fill="#fffdf7" font-size="10" font-weight="600">Visto que, já que, porquanto, uma vez que.</text>
        <text x="36" y="176" fill="#feefb8" font-size="10" font-weight="700">Proporção: À medida que / À proporção que.</text>
        <rect x="292" y="42" width="255" height="156" rx="10" fill="#2f201f" stroke="#c4dae8" stroke-width="1.6" />
        <text x="419" y="64" text-anchor="middle" fill="#c4dae8" font-size="11.5" font-weight="800">VÍRGULA NAS ADJETIVAS</text>
        <line x1="306" y1="74" x2="532" y2="74" stroke="#c4dae8" stroke-opacity="0.25" />
        <text x="308" y="96" fill="#feefb8" font-size="10.5" font-weight="800">SEM VÍRGULA (Restritiva):</text>
        <text x="308" y="111" fill="#fffdf7" font-size="10" font-weight="600">Limita a uma parte do grupo (somente os).</text>
        <text x="308" y="138" fill="#c4dae8" font-size="10.5" font-weight="800">COM VÍRGULA (Explicativa):</text>
        <text x="308" y="153" fill="#fffdf7" font-size="10" font-weight="600">Generaliza para todos sem exceção.</text>
        <text x="308" y="180" fill="#e5dcc5" font-size="9.5">Nunca separe sujeito de verbo com vírgula!</text>
        <rect x="564" y="42" width="255" height="156" rx="10" fill="#2f201f" stroke="#feefb8" stroke-width="1.6" />
        <text x="691" y="64" text-anchor="middle" fill="#feefb8" font-size="11.5" font-weight="800">COMPLEMENTO VS. ADJUNTO</text>
        <line x1="578" y1="74" x2="804" y2="74" stroke="#feefb8" stroke-opacity="0.25" />
        <text x="580" y="96" fill="#c4dae8" font-size="10.5" font-weight="800">Complemento Nominal:</text>
        <text x="580" y="111" fill="#fffdf7" font-size="10" font-weight="600">Completa subst. abstrato/adj./adv. (Alvo/Passivo).</text>
        <text x="580" y="138" fill="#feefb8" font-size="10.5" font-weight="800">Adjunto Adnominal:</text>
        <text x="580" y="153" fill="#fffdf7" font-size="10" font-weight="600">Acompanha substantivo (Agente/Ativo ou posse).</text>
        <text x="580" y="180" fill="#e5dcc5" font-size="9.5">Ex.: "A decisão do juiz" = Adjunto Adnominal.</text>
      </svg>
    `,
    fgvTraps: [
      'A locução "posto que" possui valor CONCESSIVO (equivale a "embora"), nunca causal! Substituí-la por "porque" ou "visto que" invalida a reescrita na FGV.',
      'Em manuais de atendimento ou regulamentos, a presença de verbos no imperativo ("Confira os dados", "Emita o protocolo") caracteriza o modo INJUNTIVO, mesmo quando há sequência temporal de etapas ("Em seguida").',
      'Na voz passiva sintética ("Analisam-se os requerimentos"), o termo "os requerimentos" é sujeito paciente, obrigando o verbo a ir para o plural. Já em "Precisa-se de agentes", o verbo fica no singular.'
    ],
    quiz: [
      {
        question: '(Estilo FGV) Considere a frase: "Conquanto a digitalização dos prontuários tenha agilizado o atendimento, o setor administrativo ainda recebe muitos requerimentos físicos." A reescrita que preserva o sentido original e a correção gramatical é:',
        options: [
          'Visto que a digitalização dos prontuários agiliza o atendimento, o setor administrativo ainda recebe muitos requerimentos físicos.',
          'Embora a digitalização dos prontuários tenha agilizado o atendimento, o setor administrativo ainda recebe muitos requerimentos físicos.',
          'Porquanto a digitalização dos prontuários agiliza o atendimento, o setor administrativo ainda recebe muitos requerimentos físicos.',
          'À medida que a digitalização dos prontuários agilizou o atendimento, o setor administrativo ainda recebe muitos requerimentos físicos.'
        ],
        correctIndex: 1,
        explanation: 'Correta: B. A conjunção "conquanto" tem valor concessivo e exige o verbo no subjuntivo ("tenha agilizado"). A conjunção "embora" possui exatamente o mesmo valor concessivo e preserva o tempo e o modo verbal. "Visto que" e "porquanto" são causais, e "à medida que" é proporcional.'
      },
      {
        question: '(Estilo FGV) Assinale a opção em que o emprego do acento grave indicativo de crase está plenamente de acordo com a norma culta.',
        options: [
          'O atendimento presencial ocorre de segunda à sexta-feira na sede do Conselho.',
          'A comissão encaminhou o processo disciplinar àquela psicóloga inscrita no regional.',
          'O regulamento aplica-se à todos os empregados públicos da autarquia.',
          'O agente administrativo dedicou-se à organizar os arquivos correntes.'
        ],
        correctIndex: 1,
        explanation: 'Correta: B. O verbo "encaminhar" exige a preposição "a" (encaminhar algo a alguém), que se funde com o "a" inicial do pronome demonstrativo "aquela", formando "àquela". Em A falta paralelismo de artigo; em C há pronome indefinido masculino ("todos"); e em D há verbo no infinitivo ("organizar").'
      }
    ]
  },
  {
    id: 'ger2-rlm',
    group: 'gerais',
    stepNumber: 'G2',
    moduleTitle: 'Módulo I • Geral 02',
    shortTitle: 'Raciocínio Lógico',
    subtitle: 'Proposições, Equivalências, Quantificadores, Conjuntos e Matemática Básica',
    discipline: 'Raciocínio Lógico (5 Questões)',
    level: 'Núcleo Comum Obrigatório',
    estimatedTime: '55 min de leitura ativa',
    fgvWeight: 'Alta precisão (5 questões que definem desempate na nota geral)',
    intro: `
      <p class="leading-relaxed text-[#432f2e]/90">
        Para o cargo de Agente Administrativo do CRP-RJ, o bloco de <span class="term-hl">Raciocínio Lógico-Matemático</span> corresponde a <span class="term-hl">5 questões</span> focadas em duas frentes: a <span class="term-hl">Lógica Formal</span> (proposições, conectivos, tabelas-verdade, negações, equivalências, quantificadores e diagramas lógicos) e a <span class="term-hl">Matemática Básica Aplicada</span> (operações com conjuntos, porcentagem, proporcionalidade direta e inversa, equações, leitura de gráficos e sistema de medidas).
      </p>
    `,
    sections: [
      {
        id: 'g2-sec1',
        heading: '1. Lógica Proposicional: Negações e Equivalências (Leis de De Morgan)',
        body: `
          <p class="text-[#432f2e]/90 leading-relaxed">
            Uma <span class="term-hl">proposição lógica</span> é toda sentença declarativa fechada que admite valor <span class="term-hl">Verdadeiro (V)</span> ou <span class="term-hl">Falso (F)</span> (perguntas, ordens e exclamações não são proposições). Domine as regras de negação e equivalência mais cobradas pela FGV:
          </p>
          <div class="mt-3 overflow-x-auto rounded-xl border border-[#432f2e]/20">
            <table class="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr class="bg-[#432f2e] text-[#feefb8]">
                  <th class="p-3 font-extrabold">Estrutura Lógica</th>
                  <th class="p-3 font-extrabold">Valor Verdade</th>
                  <th class="p-3 font-extrabold">Negação Lógica (~)</th>
                  <th class="p-3 font-extrabold">Equivalência Principal</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-[#432f2e]/15 text-[#432f2e]">
                <tr class="bg-[#fffdf7]">
                  <td class="p-3 font-extrabold">Conjunção (p ∧ q: "p e q")</td>
                  <td class="p-3 font-medium">Só é <span class="term-hl">V</span> quando ambas são V.</td>
                  <td class="p-3 font-medium"><span class="term-hl">~p ∨ ~q</span> (Nega ambas e troca E por OU)</td>
                  <td class="p-3 font-medium">Comutativa: p ∧ q ⇔ q ∧ p</td>
                </tr>
                <tr class="bg-[#f7f2e4]">
                  <td class="p-3 font-extrabold">Disjunção (p ∨ q: "p ou q")</td>
                  <td class="p-3 font-medium">Só é <span class="term-hl">F</span> quando ambas são F.</td>
                  <td class="p-3 font-medium"><span class="term-hl">~p ∧ ~q</span> (Nega ambas e troca OU por E)</td>
                  <td class="p-3 font-medium">Comutativa: p ∨ q ⇔ q ∨ p</td>
                </tr>
                <tr class="bg-[#fffdf7]">
                  <td class="p-3 font-extrabold">Condicional (p → q: "Se p, então q")</td>
                  <td class="p-3 font-medium">Só é <span class="term-hl">F</span> quando V → F.</td>
                  <td class="p-3 font-medium"><span class="term-hl">p ∧ ~q</span> (Mantém a 1ª E nega a 2ª)</td>
                  <td class="p-3 font-medium"><span class="term-hl">~q → ~p</span> (Contrapositiva) ou <span class="term-hl">~p ∨ q</span></td>
                </tr>
                <tr class="bg-[#f7f2e4]">
                  <td class="p-3 font-extrabold">Quantificador Universal ("Todo A é B")</td>
                  <td class="p-3 font-medium">Todo elemento de A pertence a B.</td>
                  <td class="p-3 font-medium"><span class="term-hl">Algum A não é B</span> (Pelo menos um)</td>
                  <td class="p-3 font-medium">Se é A, então é B.</td>
                </tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: 'g2-sec2',
        heading: '2. Conjuntos, Proporcionalidade, Porcentagem e Sistema de Medidas',
        body: `
          <ul class="space-y-2 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">União de Conjuntos (Princípio da Inclusão-Exclusão):</span> Para dois conjuntos A e B, <span class="term-hl">n(A ∪ B) = n(A) + n(B) - n(A ∩ B)</span>. Em problemas de pesquisa com duas opções, sempre comece preenchendo o diagrama de Venn pela <span class="term-hl">interseção (A ∩ B)</span>.</li>
            <li><span class="term-hl">Porcentagem e Fatores de Multiplicação:</span> Para aumentar um valor V em <em>i%</em>, multiplique por <span class="term-hl">(1 + i/100)</span> (ex.: +15% equivale a multiplicar por 1,15). Para descontar <em>i%</em>, multiplique por <span class="term-hl">(1 - i/100)</span> (ex.: -20% equivale a multiplicar por 0,80). Aumentos e descontos sucessivos multiplicam-se entre si.</li>
            <li><span class="term-hl">Proporcionalidade e Regra de Três:</span> Grandezas <span class="term-hl">diretamente proporcionais</span> variam no mesmo sentido (multiplica-se cruzado). Grandezas <span class="term-hl">inversamente proporcionais</span> variam em sentidos opostos (ex.: mais agentes trabalhando reduzem o tempo de análise de processos; multiplica-se em linha reta).</li>
            <li><span class="term-hl">Conversão de Medidas:</span> <span class="term-hl">1 hora = 60 minutos = 3.600 segundos</span>; <span class="term-hl">1 m³ = 1.000 litros</span>; <span class="term-hl">1 dm³ = 1 litro</span>; <span class="term-hl">1 hectare (ha) = 10.000 m²</span>.</li>
          </ul>
        `
      }
    ],
    svgDiagramTitle: 'Guia Visual Rápido: Negações Lógicas, Diagramas e Medidas',
    svgDiagram: `
      <svg viewBox="0 0 840 215" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e] p-2">
        <text x="420" y="24" text-anchor="middle" fill="#feefb8" font-size="13" font-weight="800">FERRAMENTAS DE RESOLUÇÃO RÁPIDA EM RLM (FGV)</text>
        <rect x="20" y="42" width="265" height="156" rx="10" fill="#2f201f" stroke="#feefb8" stroke-width="1.6" />
        <text x="152" y="64" text-anchor="middle" fill="#feefb8" font-size="11.5" font-weight="800">NEGAÇÃO DO "SE... ENTÃO"</text>
        <line x1="34" y1="74" x2="270" y2="74" stroke="#feefb8" stroke-opacity="0.25" />
        <text x="36" y="96" fill="#c4dae8" font-size="10.5" font-weight="800">Proposição:</text>
        <text x="105" y="96" fill="#fffdf7" font-size="10.5" font-weight="600">Se P, então Q.</text>
        <text x="36" y="122" fill="#feefb8" font-size="11" font-weight="800">Negação: P e NÃO Q</text>
        <text x="36" y="140" fill="#fffdf7" font-size="10" font-weight="600">(Mantém a 1ª e nega a 2ª).</text>
        <text x="36" y="172" fill="#c4dae8" font-size="10" font-weight="700">Equivalência: Se NÃO Q, então NÃO P.</text>
        <rect x="300" y="42" width="255" height="156" rx="10" fill="#2f201f" stroke="#c4dae8" stroke-width="1.6" />
        <text x="427" y="64" text-anchor="middle" fill="#c4dae8" font-size="11.5" font-weight="800">QUANTIFICADORES LÓGICOS</text>
        <line x1="314" y1="74" x2="540" y2="74" stroke="#c4dae8" stroke-opacity="0.25" />
        <text x="316" y="96" fill="#feefb8" font-size="10.5" font-weight="800">Negação de "TODO A é B":</text>
        <text x="316" y="112" fill="#fffdf7" font-size="10" font-weight="600">→ Algum A não é B (Pelo menos um).</text>
        <text x="316" y="140" fill="#c4dae8" font-size="10.5" font-weight="800">Negação de "NENHUM A é B":</text>
        <text x="316" y="156" fill="#fffdf7" font-size="10" font-weight="600">→ Algum A é B (Existe A que é B).</text>
        <text x="316" y="182" fill="#e5dcc5" font-size="9.5">Nunca negue "Todo" usando "Nenhum"!</text>
        <rect x="570" y="42" width="250" height="156" rx="10" fill="#2f201f" stroke="#feefb8" stroke-width="1.6" />
        <text x="695" y="64" text-anchor="middle" fill="#feefb8" font-size="11.5" font-weight="800">CONJUNTOS &amp; PORCENTAGEM</text>
        <line x1="584" y1="74" x2="806" y2="74" stroke="#feefb8" stroke-opacity="0.25" />
        <text x="586" y="96" fill="#c4dae8" font-size="10.5" font-weight="800">União de Conjuntos:</text>
        <text x="586" y="112" fill="#fffdf7" font-size="10" font-weight="600">n(A ∪ B) = n(A) + n(B) - n(A ∩ B)</text>
        <text x="586" y="140" fill="#feefb8" font-size="10.5" font-weight="800">Variação Sucessiva:</text>
        <text x="586" y="156" fill="#fffdf7" font-size="10" font-weight="600">+10% depois -10% = 1,10 × 0,90 = 0,99</text>
        <text x="586" y="176" fill="#c4dae8" font-size="10" font-weight="700">(Resulta em redução líquida de 1%).</text>
      </svg>
    `,
    fgvTraps: [
      'A negação de "Todo psicólogo inscrito votou" NÃO é "Nenhum psicólogo inscrito votou". Basta existir um único psicólogo que não votou para falsificar a frase ("Algum psicólogo inscrito não votou").',
      'Em problemas de regra de três composta, isole a grandeza que contém a incógnita X e compare cada outra grandeza individualmente com ela (verificando se é direta ou inversa), sem comparar as demais entre si.',
      'Um aumento de 20% seguido de um desconto de 20% não volta ao valor inicial: 1,20 × 0,80 = 0,96, gerando queda real de 4%.'
    ],
    quiz: [
      {
        question: '(Estilo FGV) Considere a sentença: "Se o requerimento estiver completo, então o registro será deferido." A negação lógica dessa sentença é:',
        options: [
          'Se o requerimento não estiver completo, então o registro não será deferido.',
          'O requerimento está completo e o registro não será deferido.',
          'O requerimento não está completo ou o registro não será deferido.',
          'Se o registro não for deferido, então o requerimento não estava completo.'
        ],
        correctIndex: 1,
        explanation: 'Correta: B. A negação da condicional "Se P, então Q" (p → q) é a conjunção "P e não Q" (p ∧ ~q): mantém-se a primeira parte e nega-se a segunda. A letra D corresponde à equivalência contrapositiva, e não à negação.'
      },
      {
        question: '(Estilo FGV) Em um setor do CRP-RJ, 6 agentes administrativos conseguem digitalizar 300 processos em 5 dias úteis, trabalhando no mesmo ritmo. Caso 4 novos agentes com a mesma produtividade sejam incorporados à equipe, o número de dias úteis necessários para digitalizar 600 processos será de:',
        options: ['4 dias.', '5 dias.', '6 dias.', '8 dias.'],
        correctIndex: 2,
        explanation: 'Correta: C. Cada agente digitaliza 300 / (6 × 5) = 10 processos por dia. Com 6 + 4 = 10 agentes, a equipe digitaliza 10 × 10 = 100 processos por dia. Para digitalizar 600 processos, serão necessários 600 / 100 = 6 dias úteis.'
      }
    ]
  },
  {
    id: 'ger3-leg-conselhos',
    group: 'gerais',
    stepNumber: 'G3',
    moduleTitle: 'Módulo I • Geral 03',
    shortTitle: 'Conselhos & Cadastro',
    subtitle: 'Leis 4.119/62 e 5.766/71, Decreto 79.822/77, Inscrições e Documentos CFP',
    discipline: 'Legislação Institucional (Parte 1)',
    level: 'Foco Agente Administrativo',
    estimatedTime: '60 min de leitura ativa',
    fgvWeight: 'Altíssima incidência (Rotinas de registro, competências e resoluções)',
    intro: `
      <p class="leading-relaxed text-[#432f2e]/90">
        O bloco de <span class="term-hl">Legislação Institucional e Ética</span> responde por <span class="term-hl">10 das 60 questões</span> da prova objetiva. Para o cargo de Agente Administrativo, a FGV cobra a <span class="term-hl">letra da lei</span> aplicada diretamente às rotinas de secretaria, cadastro, protocolo e apoio à fiscalização dentro do Sistema Conselhos de Psicologia.
      </p>
    `,
    sections: [
      {
        id: 'g3-sec1',
        heading: '1. Regulamentação da Profissão e Natureza Jurídica do CFP e dos CRPs',
        body: `
          <ul class="space-y-2 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">Lei nº 4.119/1962 (Atribuições Privativas do Psicólogo):</span> Constitui função privativa do psicólogo a utilização de métodos e técnicas psicológicas com os objetivos de: (1) <span class="term-hl">diagnóstico psicológico</span>; (2) <span class="term-hl">orientação e seleção profissional</span>; (3) <span class="term-hl">orientação psicopedagógica</span>; e (4) <span class="term-hl">solução de problemas de ajustamento</span>.</li>
            <li><span class="term-hl">Lei nº 5.766/1971 e Decreto nº 79.822/1977:</span> O Conselho Federal (CFP) e os Conselhos Regionais de Psicologia (CRPs) constituem uma <span class="term-hl">autarquia federal</span> de direito público com autonomia administrativa e financeira. Seus empregados (como o Agente Administrativo do CRP-RJ) são contratados pelo regime da <span class="term-hl">CLT</span> mediante concurso público.</li>
            <li><span class="term-hl">Competências CFP vs. CRP-RJ (5ª Região):</span> Ao <span class="term-hl">CRP-RJ</span> compete efetuar o registro de pessoas físicas e jurídicas, expedir a Carteira de Identidade Profissional (CIP), cobrar anuidades e taxas (natureza tributária) e julgar infrações disciplinares em <span class="term-hl">1ª instância</span>. Ao <span class="term-hl">CFP</span> compete expedir resoluções normativas e funcionar como tribunal superior de ética (<span class="term-hl">2ª instância recursal</span>). O mandato dos conselheiros é de <span class="term-hl">3 anos</span>, sendo o voto obrigatório aos psicólogos inscritos.</li>
            <li><span class="term-hl">Estrutura Regimental:</span> <span class="term-hl">Plenário</span> (órgão deliberativo máximo), <span class="term-hl">Diretoria</span> (órgão executivo: Presidente, Vice-Presidente, Secretário e Tesoureiro), <span class="term-hl">COE</span> (Comissão de Orientação e Ética) e <span class="term-hl">COF</span> (Comissão de Orientação e Fiscalização).</li>
          </ul>
        `
      },
      {
        id: 'g3-sec2',
        heading: '2. Resoluções do CFP sobre Cadastro, Atendimento On-line e Documentos',
        body: `
          <ul class="space-y-2 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">Modalidades de Registro (Resoluções CFP nº 001/2009, nº 016/2019 e nº 008/2025):</span> <span class="term-hl">Inscrição Principal</span> (domicílio profissional principal); <span class="term-hl">Inscrição Secundária</span> (atuação em outra jurisdição por mais de <span class="term-hl">90 dias</span> no ano); <span class="term-hl">Inscrição Provisória</span> (com certidão de colação de grau enquanto aguarda o diploma); <span class="term-hl">Interrupção Temporária</span> (suspende anuidades futuras por afastamento); e <span class="term-hl">Cancelamento</span> (encerra o registro definitivo; débitos anteriores não impedem o cancelamento, mas continuam sendo cobrados). Pessoas Jurídicas (PJ) que prestam serviços de Psicologia devem registrar-se e indicar um <span class="term-hl">Psicólogo Responsável Técnico (RT)</span>.</li>
            <li><span class="term-hl">Atendimento On-line (Resolução CFP nº 009/2024):</span> Regula os serviços psicológicos mediados por Tecnologias Digitais (TDICs). Substituiu o antigo cadastro prévio na plataforma e-Psi pela responsabilização ética e técnica do profissional, exigindo apenas <span class="term-hl">inscrição ativa</span> no CRP.</li>
            <li><span class="term-hl">Os 5 Documentos Psicológicos (Resolução CFP nº 006/2019):</span> (1) <span class="term-hl">Declaração</span> (informa comparecimento ou horário pontual, sem sintomas ou diagnóstico); (2) <span class="term-hl">Atestado Psicológico</span> (certifica estado psicológico para justificativa de faltas, afastamento ou aptidão); (3) <span class="term-hl">Relatório Psicológico</span> (comunica atuação profissional e encaminhamentos, podendo ser multiprofissional); (4) <span class="term-hl">Laudo Psicológico</span> (resultado conclusivo de avaliação psicológica); e (5) <span class="term-hl">Parecer Psicológico</span> (resposta fundamentada a uma questão-problema específica). Prazo mínimo de guarda documental: <span class="term-hl">5 anos</span>.</li>
          </ul>
        `
      }
    ],
    svgDiagramTitle: 'Estrutura do Sistema Conselhos & Os 5 Documentos Psicológicos (Res. 006/2019)',
    svgDiagram: `
      <svg viewBox="0 0 840 215" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e] p-2">
        <text x="420" y="24" text-anchor="middle" fill="#feefb8" font-size="13" font-weight="800">SISTEMA CONSELHOS DE PSICOLOGIA &amp; ROTINAS DE CADASTRO</text>
        <rect x="20" y="42" width="380" height="156" rx="10" fill="#2f201f" stroke="#c4dae8" stroke-width="1.6" />
        <text x="210" y="64" text-anchor="middle" fill="#c4dae8" font-size="11.5" font-weight="800">CFP x CRP-RJ (LEI Nº 5.766/1971)</text>
        <line x1="34" y1="74" x2="386" y2="74" stroke="#c4dae8" stroke-opacity="0.25" />
        <text x="36" y="95" fill="#feefb8" font-size="10.5" font-weight="800">• Natureza:</text>
        <text x="102" y="95" fill="#fffdf7" font-size="10" font-weight="600">Autarquia Federal (Empregados CLT).</text>
        <text x="36" y="117" fill="#c4dae8" font-size="10.5" font-weight="800">• CRP-RJ:</text>
        <text x="92" y="117" fill="#fffdf7" font-size="10" font-weight="600">Inscreve, fiscaliza, cobra anuidade (1ª inst.).</text>
        <text x="36" y="139" fill="#c4dae8" font-size="10.5" font-weight="800">• CFP:</text>
        <text x="76" y="139" fill="#fffdf7" font-size="10" font-weight="600">Normatiza e julga recursos (2ª instância).</text>
        <text x="36" y="161" fill="#feefb8" font-size="10.5" font-weight="800">• Inscrição Secundária:</text>
        <text x="172" y="161" fill="#fffdf7" font-size="10" font-weight="600">Atuação &gt; 90 dias fora da base.</text>
        <text x="36" y="182" fill="#e5dcc5" font-size="9.5">Mandato de conselheiros: 3 anos | Voto obrigatório.</text>
        <rect x="420" y="42" width="400" height="156" rx="10" fill="#2f201f" stroke="#feefb8" stroke-width="1.6" />
        <text x="620" y="64" text-anchor="middle" fill="#feefb8" font-size="11.5" font-weight="800">5 DOCUMENTOS PSICOLÓGICOS (RES. 006/2019)</text>
        <line x1="434" y1="74" x2="806" y2="74" stroke="#feefb8" stroke-opacity="0.25" />
        <text x="436" y="95" fill="#fffdf7" font-size="10" font-weight="600"><tspan font-weight="800" fill="#c4dae8">1. Declaração:</tspan> Comparecimento/horário (sem diagnóstico).</text>
        <text x="436" y="114" fill="#fffdf7" font-size="10" font-weight="600"><tspan font-weight="800" fill="#c4dae8">2. Atestado:</tspan> Justifica falta, afastamento ou aptidão.</text>
        <text x="436" y="133" fill="#fffdf7" font-size="10" font-weight="600"><tspan font-weight="800" fill="#c4dae8">3. Relatório:</tspan> Comunica atuação e encaminhamentos.</text>
        <text x="436" y="152" fill="#fffdf7" font-size="10" font-weight="600"><tspan font-weight="800" fill="#c4dae8">4. Laudo:</tspan> Resultado de Avaliação Psicológica.</text>
        <text x="436" y="171" fill="#fffdf7" font-size="10" font-weight="600"><tspan font-weight="800" fill="#c4dae8">5. Parecer:</tspan> Resposta técnica a questão-problema.</text>
        <text x="436" y="188" fill="#feefb8" font-size="9.5" font-weight="700">Guarda documental obrigatória: mínimo de 5 anos.</text>
      </svg>
    `,
    fgvTraps: [
      'Conselhos Profissionais (CFP/CRPs) são autarquias federais destinadas a fiscalizar a profissão e zelar pela ética; NÃO são sindicatos e não defendem reivindicações trabalhistas ou salariais da categoria.',
      'A existência de anuidades em atraso NÃO impede o pedido de cancelamento da inscrição profissional pelo psicólogo; o Conselho cancela o registro para cessar fatos geradores futuros e cobra os débitos anteriores pelas vias próprias.',
      'A Declaração (Resolução CFP nº 006/2019) serve exclusivamente para informar comparecimento, dia e horário de atendimento, sendo expressamente vedado o registro de sintomas, situações ou estados psicológicos.'
    ],
    quiz: [
      {
        question: '(Estilo FGV) Determinado psicólogo regularmente inscrito no CRP-RJ (5ª Região) pretende prestar serviços profissionais temporários no estado de São Paulo pelo período contínuo de 120 dias no mesmo ano civil, mantendo seu domicílio profissional principal no Rio de Janeiro. De acordo com as normas do Sistema Conselhos de Psicologia, esse profissional deverá:',
        options: [
          'Solicitar o cancelamento imediato de sua inscrição no CRP-RJ antes de viajar.',
          'Requerer inscrição secundária no CRP de São Paulo, pois a atuação excede 90 dias no ano.',
          'Atuar livremente sem qualquer comunicação aos Conselhos, pois o registro é nacional.',
          'Requerer inscrição provisória válida por 30 dias.'
        ],
        correctIndex: 1,
        explanation: 'Correta: B. Conforme as resoluções cadastrais do CFP, o exercício profissional eventual em outra jurisdição por período superior a 90 dias no ano exige o requerimento de inscrição secundária perante o Conselho Regional onde ocorrerá a atuação.'
      },
      {
        question: '(Estilo FGV) De acordo com a Resolução CFP nº 006/2019, o documento psicológico que tem por finalidade apresentar o resultado conclusivo de um processo de avaliação psicológica denomina-se:',
        options: ['Declaração psicológica.', 'Atestado psicológico.', 'Laudo psicológico.', 'Parecer psicológico.'],
        correctIndex: 2,
        explanation: 'Correta: C. Na Resolução CFP nº 006/2019, o Laudo Psicológico é o documento resultante de processo de avaliação psicológica, enquanto o Parecer responde a uma questão-problema específica (consulta técnica), o Atestado certifica estado psicológico e a Declaração apenas informa comparecimento/horário.'
      }
    ]
  },
  {
    id: 'ger4-etica-sociais',
    group: 'gerais',
    stepNumber: 'G4',
    moduleTitle: 'Módulo I • Geral 04',
    shortTitle: 'Ética & Leis Sociais',
    subtitle: 'Código de Ética, Processo Disciplinar, Estatutos (Idoso, ECA, LBI), Estágio e Mediação',
    discipline: 'Ética e Legislação Social',
    level: 'Foco Atendimento e Protocolo',
    estimatedTime: '60 min de leitura ativa',
    fgvWeight: 'Altíssima incidência (Penalidades, Sigilo e Prioridades no Atendimento)',
    intro: `
      <p class="leading-relaxed text-[#432f2e]/90">
        Na secretaria da Comissão de Orientação e Ética (COE) e no balcão de atendimento ao público do CRP-RJ, o Agente Administrativo aplica diariamente as regras de tramitação do <span class="term-hl">Código de Processamento Disciplinar (CPD)</span>, os preceitos do <span class="term-hl">Código de Ética Profissional do Psicólogo</span> e as leis de proteção social (<span class="term-hl">Estatuto da Pessoa Idosa, ECA, LBI, Lei do Estágio e Lei de Mediação</span>).
      </p>
    `,
    sections: [
      {
        id: 'g4-sec1',
        heading: '1. Código de Ética (Res. 010/2005) e Processo Disciplinar (CPD)',
        body: `
          <ul class="space-y-2 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">Vedações Expressas ao Psicólogo (Art. 2º):</span> Praticar ou ser conivente com negligência, discriminação ou violência; induzir convicções políticas, filosóficas, morais, ideológicas, religiosas ou de orientação sexual; usar o <span class="term-hl">preço do serviço como forma de propaganda</span>; realizar atendimentos gratuitos fora das exceções previstas; desviar pacientes de instituição pública ou privada para clínica particular; e atuar como perito ou parecerista quando houver vínculo pessoal ou profissional (<span class="term-hl">impedimento/suspeição</span>).</li>
            <li><span class="term-hl">Sigilo Profissional (Arts. 9º e 10):</span> O sigilo é dever fundamental para proteger a intimidade das pessoas atendidas. A <span class="term-hl">quebra de sigilo</span> só é admitida em situação de conflito entre o dever de sigilo e os princípios fundamentais do Código, devendo o psicólogo basear sua decisão na <span class="term-hl">busca do menor prejuízo</span> e limitar-se a prestar o estritamente necessário.</li>
            <li><span class="term-hl">Rito do CPD e 5 Penalidades:</span> Os processos disciplinares tramitam sob <span class="term-hl">sigilo absoluto</span>. Fluxo: Representação/Denúncia → <span class="term-hl">Sindicância</span> (COE apura indícios) → <span class="term-hl">Processo Ético</span> (ampla defesa e contraditório) → Julgamento pelo Plenário do CRP → Recurso ao CFP. As <span class="term-hl">5 penalidades</span> (Lei nº 5.766/1971, art. 27), em ordem crescente de gravidade, são: (1) <span class="term-hl">Advertência</span>; (2) <span class="term-hl">Multa</span>; (3) <span class="term-hl">Censura pública</span>; (4) <span class="term-hl">Suspensão do exercício profissional por até 30 dias</span> (<em>ad referendum</em> do CFP); e (5) <span class="term-hl">Cassação do exercício profissional</span> (<em>ad referendum</em> do CFP).</li>
          </ul>
        `
      },
      {
        id: 'g4-sec2',
        heading: '2. Atendimento Prioritário e Leis Correlatas no CRP-RJ',
        body: `
          <div class="mt-2 overflow-x-auto rounded-xl border border-[#432f2e]/20">
            <table class="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr class="bg-[#432f2e] text-[#feefb8]">
                  <th class="p-3 font-extrabold">Norma Legal</th>
                  <th class="p-3 font-extrabold">Regras-Chave Cobradas pela FGV</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-[#432f2e]/15 text-[#432f2e]">
                <tr class="bg-[#fffdf7]">
                  <td class="p-3 font-extrabold">Estatuto da Pessoa Idosa<br><span class="text-xs font-normal">(Lei nº 10.741/2003)</span></td>
                  <td class="p-3 font-medium">Idoso é a pessoa com <span class="term-hl">60 anos ou mais</span>. Assegura-se <span class="term-hl">prioridade especial aos maiores de 80 anos</span> sobre os demais idosos e regras de proteção e comunicação de violências.</td>
                </tr>
                <tr class="bg-[#f7f2e4]">
                  <td class="p-3 font-extrabold">ECA<br><span class="text-xs font-normal">(Lei nº 8.069/1990)</span></td>
                  <td class="p-3 font-medium">Criança: <span class="term-hl">até 12 anos incompletos</span>; Adolescente: <span class="term-hl">12 a 18 anos</span>. Foco do edital: artigos sobre <span class="term-hl">direito ao sigilo, quebra de sigilo e notificação compulsória</span>.</td>
                </tr>
                <tr class="bg-[#fffdf7]">
                  <td class="p-3 font-extrabold">Estatuto da Pessoa com Deficiência<br><span class="text-xs font-normal">(Lei nº 13.146/2015)</span></td>
                  <td class="p-3 font-medium">Atendimento prioritário estendido ao <span class="term-hl">acompanhante ou atendente pessoal</span>. Proteção e comunicação de violências; deficiência <span class="term-hl">não afeta a plena capacidade civil</span>.</td>
                </tr>
                <tr class="bg-[#f7f2e4]">
                  <td class="p-3 font-extrabold">Lei do Estágio<br><span class="text-xs font-normal">(Lei nº 11.788/2008)</span></td>
                  <td class="p-3 font-medium">Não gera vínculo empregatício. Jornada máxima: <span class="term-hl">6h/dia e 30h/semana</span> (médio/superior) ou <span class="term-hl">4h/dia e 20h/semana</span> (especial/EJA). Duração máxima de <span class="term-hl">2 anos</span> (exceto PCD). Recesso de <span class="term-hl">30 dias</span> a cada ano.</td>
                </tr>
                <tr class="bg-[#fffdf7]">
                  <td class="p-3 font-extrabold">Lei de Mediação<br><span class="text-xs font-normal">(Lei nº 13.140/2015)</span></td>
                  <td class="p-3 font-medium">Autocomposição por terceiro imparcial <span class="term-hl">sem poder decisório</span>. Princípios: imparcialidade, isonomia, oralidade, informalidade, autonomia da vontade, <span class="term-hl">confidencialidade</span> e boa-fé.</td>
                </tr>
              </tbody>
            </table>
          </div>
        `
      }
    ],
    svgDiagramTitle: 'Escala de Penalidades Disciplinares & Critérios de Atendimento Prioritário',
    svgDiagram: `
      <svg viewBox="0 0 840 215" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e] p-2">
        <text x="420" y="24" text-anchor="middle" fill="#feefb8" font-size="13" font-weight="800">PENALIDADES DISCIPLINARES (ART. 27 LEI 5.766/71) &amp; PRIORIDADES LEGAIS</text>
        <rect x="20" y="42" width="400" height="156" rx="10" fill="#2f201f" stroke="#feefb8" stroke-width="1.6" />
        <text x="220" y="64" text-anchor="middle" fill="#feefb8" font-size="11.5" font-weight="800">5 PENALIDADES (ORDEM DE GRAVIDADE)</text>
        <line x1="34" y1="74" x2="406" y2="74" stroke="#feefb8" stroke-opacity="0.25" />
        <text x="36" y="96" fill="#fffdf7" font-size="10.5" font-weight="600"><tspan font-weight="800" fill="#c4dae8">1º</tspan> Advertência (caráter reservado)</text>
        <text x="36" y="116" fill="#fffdf7" font-size="10.5" font-weight="600"><tspan font-weight="800" fill="#c4dae8">2º</tspan> Multa</text>
        <text x="36" y="136" fill="#fffdf7" font-size="10.5" font-weight="600"><tspan font-weight="800" fill="#c4dae8">3º</tspan> Censura Pública</text>
        <text x="36" y="156" fill="#fffdf7" font-size="10.5" font-weight="600"><tspan font-weight="800" fill="#feefb8">4º</tspan> Suspensão até 30 dias (ad referendum CFP)</text>
        <text x="36" y="176" fill="#fffdf7" font-size="10.5" font-weight="600"><tspan font-weight="800" fill="#feefb8">5º</tspan> Cassação do exercício (ad referendum CFP)</text>
        <rect x="438" y="42" width="382" height="156" rx="10" fill="#2f201f" stroke="#c4dae8" stroke-width="1.6" />
        <text x="629" y="64" text-anchor="middle" fill="#c4dae8" font-size="11.5" font-weight="800">MARCOS LEGAIS NO ATENDIMENTO</text>
        <line x1="452" y1="74" x2="806" y2="74" stroke="#c4dae8" stroke-opacity="0.25" />
        <text x="454" y="96" fill="#fffdf7" font-size="10.5" font-weight="600"><tspan font-weight="800" fill="#feefb8">Idoso:</tspan> ≥ 60 anos (Prioridade especial &gt; 80 anos).</text>
        <text x="454" y="118" fill="#fffdf7" font-size="10.5" font-weight="600"><tspan font-weight="800" fill="#feefb8">ECA:</tspan> Criança &lt; 12 anos | Adolescente 12 a 18.</text>
        <text x="454" y="140" fill="#fffdf7" font-size="10.5" font-weight="600"><tspan font-weight="800" fill="#feefb8">LBI:</tspan> Prioridade estendida ao acompanhante.</text>
        <text x="454" y="162" fill="#fffdf7" font-size="10.5" font-weight="600"><tspan font-weight="800" fill="#c4dae8">Estágio:</tspan> Máx. 6h/dia (30h/sem) e 2 anos (exceto PCD).</text>
        <text x="454" y="184" fill="#e5dcc5" font-size="9.5">Mediação: terceiro imparcial sem poder decisório.</text>
      </svg>
    `,
    fgvTraps: [
      'A pena de suspensão do exercício profissional aplicada pelos Conselhos de Psicologia tem prazo máximo de ATÉ 30 DIAS (e não 90 dias ou 1 ano) e depende de referendo (ad referendum) do CFP, assim como a cassação.',
      'No atendimento prioritário da Pessoa com Deficiência (Lei nº 13.146/2015), a prioridade estende-se ao acompanhante no balcão presencial, mas NÃO se estende ao acompanhante quanto à prioridade na restituição do Imposto de Renda ou tramitação processual judicial.',
      'O estágio não cria vínculo empregatício, mas se o estagiário cumprir jornada superior à permitida em lei ou exercer atividades dissociadas do plano de atividades, caracteriza-se vínculo de emprego.'
    ],
    quiz: [
      {
        question: '(Estilo FGV) Após regular tramitação de processo ético-disciplinar instaurado perante o CRP-RJ, o Plenário decidiu aplicar ao psicólogo infrator a penalidade de suspensão do exercício profissional. De acordo com a Lei nº 5.766/1971, essa suspensão pode ser aplicada pelo prazo máximo de:',
        options: [
          '15 dias, independentemente de comunicação ao CFP.',
          'Até 30 dias, ad referendum do Conselho Federal de Psicologia.',
          'Até 90 dias, sem necessidade de referendo superior.',
          'Até 1 ano, mediante decisão exclusiva da Diretoria.'
        ],
        correctIndex: 1,
        explanation: 'Correta: B. Conforme o art. 27, IV, da Lei nº 5.766/1971, a suspensão do exercício profissional tem duração máxima de até 30 dias e está sujeita ao referendo (ad referendum) do Conselho Federal de Psicologia (CFP).'
      },
      {
        question: '(Estilo FGV) Comparecem simultaneamente ao setor de atendimento presencial do CRP-RJ dois cidadãos solicitando prioridade legal: o Sr. Antônio, de 65 anos, e a Sra. Helena, de 83 anos. À luz do Estatuto da Pessoa Idosa (Lei nº 10.741/2003), o Agente Administrativo deverá:',
        options: [
          'Atender primeiro o Sr. Antônio por ordem alfabética, pois ambos possuem a mesma prioridade.',
          'Garantir prioridade especial à Sra. Helena, atendendo-a preferencialmente em relação ao Sr. Antônio.',
          'Encaminhar ambos para a fila comum, pois Conselhos Profissionais não se sujeitam ao Estatuto.',
          'Exigir laudo médico para comprovar a idade superior a 80 anos.'
        ],
        correctIndex: 1,
        explanation: 'Correta: B. Conforme o art. 3º, § 2º, do Estatuto da Pessoa Idosa, dentre os idosos (60 anos ou mais), é assegurada prioridade especial aos maiores de 80 anos, atendendo-se suas necessidades sempre preferencialmente em relação aos demais idosos.'
      }
    ]
  },

  // =========================================================================
  // MÓDULO II: CONHECIMENTOS ESPECÍFICOS (4 MÓDULOS)
  // =========================================================================
  {
    id: 'esp1-adm-publica',
    group: 'especificos',
    stepNumber: 'E1',
    moduleTitle: 'Módulo II • Específico 01',
    shortTitle: 'Administração & Atos',
    subtitle: 'Funções Administrativas (PODC), Administração Indireta, Atos e Serviços Públicos',
    discipline: 'Administração Geral e Pública',
    level: 'Base dos Conhecimentos Específicos',
    estimatedTime: '60 min de leitura ativa',
    fgvWeight: 'Altíssima incidência (50% da prova objetiva está nos Específicos)',
    intro: `
      <p class="leading-relaxed text-[#432f2e]/90">
        O bloco de <span class="term-hl">Conhecimentos Específicos</span> concentra <span class="term-hl">30 das 60 questões</span> da prova do CRP-RJ. Neste primeiro módulo específico, dominaremos as funções da administração (<span class="term-hl">PODC</span>), a organização da Administração Pública (com destaque para as <span class="term-hl">autarquias</span>), os requisitos e atributos dos <span class="term-hl">atos administrativos</span> e os princípios dos <span class="term-hl">serviços públicos</span>.
      </p>
    `,
    sections: [
      {
        id: 'e1-sec1',
        heading: '1. Processo Administrativo (PODC) e Organização da Administração Pública',
        body: `
          <ul class="space-y-2 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">Funções Administrativas (PODC):</span> <span class="term-hl">Planejar</span> (definir objetivos, metas e recursos antecipadamente nos níveis estratégico, tático e operacional); <span class="term-hl">Organizar</span> (estruturar setores, dividir tarefas e definir autoridade/hierarquia); <span class="term-hl">Dirigir</span> (liderar, motivar, comunicar e coordenar pessoas); e <span class="term-hl">Controlar</span> (monitorar resultados, comparar o realizado com o planejado e corrigir desvios).</li>
            <li><span class="term-hl">Desconcentração vs. Descentralização:</span> A <span class="term-hl">Desconcentração</span> ocorre dentro da mesma pessoa jurídica, criando órgãos públicos sem personalidade jurídica própria (ex.: criar uma delegacia regional dentro do próprio CRP-RJ). A <span class="term-hl">Descentralização</span> transfere competências para outra pessoa jurídica (como ocorre na criação das entidades da Administração Indireta).</li>
            <li><span class="term-hl">Autarquias (Natureza dos Conselhos):</span> Pessoas jurídicas de <span class="term-hl">direito público</span> criadas diretamente por lei para executar atividades típicas de Estado, com patrimônio próprio e autonomia administrativa e financeira. Não há subordinação hierárquica entre a União e a autarquia, mas apenas <span class="term-hl">vinculação (controle finalístico ou supervisão ministerial)</span>.</li>
          </ul>
        `
      },
      {
        id: 'e1-sec2',
        heading: '2. Atos Administrativos (Requisitos e Atributos) e Serviços Públicos',
        body: `
          <ul class="space-y-2 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">Os 5 Requisitos/Elementos (CO-FI-FO-MO-OB):</span> <span class="term-hl">Competência</span> (poder legal atribuído ao agente, sempre vinculada, irrenunciável e improrrogável); <span class="term-hl">Finalidade</span> (interesse público, sempre vinculada); <span class="term-hl">Forma</span> (revestimento exterior do ato, escrita em regra); <span class="term-hl">Motivo</span> (pressuposto de fato e de direito que justifica o ato, admite discricionariedade; atenção à <span class="term-hl">Teoria dos Motivos Determinantes</span>); e <span class="term-hl">Objeto</span> (conteúdo jurídico imediato do ato).</li>
            <li><span class="term-hl">Os 4 Atributos (PATI):</span> <span class="term-hl">Presunção de Legitimidade e Veracidade</span> (relativa / <em>juris tantum</em>); <span class="term-hl">Autoexecutoriedade</span> (execução direta pela Administração sem autorização judicial prévia); <span class="term-hl">Tipicidade</span> (o ato deve corresponder a figuras definidas previamente em lei); e <span class="term-hl">Imperatividade</span> (imposição unilateral aos administrados).</li>
            <li><span class="term-hl">Princípios dos Serviços Públicos:</span> Continuidade, generalidade/universalidade, eficiência, modicidade tarifária, cortesia e atualidade.</li>
          </ul>
        `
      }
    ],
    svgDiagramTitle: 'Matriz de Administração Pública: PODC, Autarquias e Atos Administrativos',
    svgDiagram: `
      <svg viewBox="0 0 840 215" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e] p-2">
        <text x="420" y="24" text-anchor="middle" fill="#feefb8" font-size="13" font-weight="800">ADMINISTRAÇÃO GERAL E PÚBLICA (FOCO CRP-RJ)</text>
        <rect x="20" y="42" width="255" height="156" rx="10" fill="#2f201f" stroke="#feefb8" stroke-width="1.6" />
        <text x="147" y="64" text-anchor="middle" fill="#feefb8" font-size="11.5" font-weight="800">PROCESSO ADMIN. (PODC)</text>
        <line x1="34" y1="74" x2="260" y2="74" stroke="#feefb8" stroke-opacity="0.25" />
        <text x="36" y="96" fill="#fffdf7" font-size="10.5" font-weight="600"><tspan font-weight="800" fill="#c4dae8">P - Planejar:</tspan> Metas e estratégias.</text>
        <text x="36" y="118" fill="#fffdf7" font-size="10.5" font-weight="600"><tspan font-weight="800" fill="#c4dae8">O - Organizar:</tspan> Estrutura e divisão.</text>
        <text x="36" y="140" fill="#fffdf7" font-size="10.5" font-weight="600"><tspan font-weight="800" fill="#c4dae8">D - Dirigir:</tspan> Liderança e motivação.</text>
        <text x="36" y="162" fill="#fffdf7" font-size="10.5" font-weight="600"><tspan font-weight="800" fill="#c4dae8">C - Controlar:</tspan> Medir e corrigir desvios.</text>
        <rect x="292" y="42" width="255" height="156" rx="10" fill="#2f201f" stroke="#c4dae8" stroke-width="1.6" />
        <text x="419" y="64" text-anchor="middle" fill="#c4dae8" font-size="11.5" font-weight="800">REQUISITOS DO ATO (COFIFOMOOB)</text>
        <line x1="306" y1="74" x2="532" y2="74" stroke="#c4dae8" stroke-opacity="0.25" />
        <text x="308" y="96" fill="#feefb8" font-size="10.5" font-weight="800">Sempre Vinculados:</text>
        <text x="308" y="112" fill="#fffdf7" font-size="10" font-weight="600">Competência, Finalidade e Forma (regra).</text>
        <text x="308" y="138" fill="#c4dae8" font-size="10.5" font-weight="800">Admite Discricionariedade:</text>
        <text x="308" y="154" fill="#fffdf7" font-size="10" font-weight="600">Motivo e Objeto (mérito administrativo).</text>
        <text x="308" y="180" fill="#e5dcc5" font-size="9.5">Anulação = ilegalidade | Revogação = mérito.</text>
        <rect x="564" y="42" width="255" height="156" rx="10" fill="#2f201f" stroke="#feefb8" stroke-width="1.6" />
        <text x="691" y="64" text-anchor="middle" fill="#feefb8" font-size="11.5" font-weight="800">ATRIBUTOS DO ATO (PATI)</text>
        <line x1="578" y1="74" x2="804" y2="74" stroke="#feefb8" stroke-opacity="0.25" />
        <text x="580" y="96" fill="#fffdf7" font-size="10.5" font-weight="600"><tspan font-weight="800" fill="#c4dae8">P:</tspan> Presunção de legitimidade (relativa).</text>
        <text x="580" y="118" fill="#fffdf7" font-size="10.5" font-weight="600"><tspan font-weight="800" fill="#c4dae8">A:</tspan> Autoexecutoriedade (sem juiz prévio).</text>
        <text x="580" y="140" fill="#fffdf7" font-size="10.5" font-weight="600"><tspan font-weight="800" fill="#c4dae8">T:</tspan> Tipicidade (previsão em lei).</text>
        <text x="580" y="162" fill="#fffdf7" font-size="10.5" font-weight="600"><tspan font-weight="800" fill="#c4dae8">I:</tspan> Imperatividade (imposição unilateral).</text>
      </svg>
    `,
    fgvTraps: [
      'Não confunda MOTIVO do ato administrativo (pressuposto de fato e de direito que antecede o ato) com MOTIVAÇÃO (exposição escrita dos motivos que justificam a edição do ato, integrante da forma).',
      'A presunção de legitimidade e veracidade dos atos administrativos é RELATIVA (juris tantum), e não absoluta, admitindo prova em contrário pelo administrado.',
      'Entre a União e as autarquias federais (como o CRP-RJ) NÃO existe hierarquia nem subordinação, mas sim vinculação administrativa para controle finalístico.'
    ],
    quiz: [
      {
        question: '(Estilo FGV) Mesmo quando a lei faculta ao administrador público a prática de determinado ato discricionário sem exigir motivação obrigatória, caso o agente público decida explicitar os motivos de fato que justificaram sua decisão e posteriormente comprove-se que tais fatos eram inexistentes, o ato será invalidado com base na:',
        options: [
          'Teoria da Imprevisão Administrativa.',
          'Teoria dos Motivos Determinantes.',
          'Presunção absoluta de veracidade.',
          'Revogação judicial por conveniência.'
        ],
        correctIndex: 1,
        explanation: 'Correta: B. Pela Teoria dos Motivos Determinantes, os motivos invocados pela Administração para a prática do ato vinculam sua validade; se os fatos alegados forem falsos ou inexistentes, o ato torna-se nulo por vício no motivo.'
      },
      {
        question: '(Estilo FGV) No âmbito das funções administrativas clássicas (PODC), a etapa responsável por estabelecer padrões de desempenho, monitorar os resultados alcançados pelos setores do Conselho e corrigir eventuais desvios em relação às metas traçadas denomina-se:',
        options: ['Planejamento estratégico.', 'Organização funcional.', 'Direção operacional.', 'Controle.'],
        correctIndex: 3,
        explanation: 'Correta: D. O Controle é a função administrativa que fecha o ciclo PODC, medindo o desempenho real, comparando-o com os padrões planejados e promovendo ações corretivas.'
      }
    ]
  },
  {
    id: 'esp2-arquivo-redacao',
    group: 'especificos',
    stepNumber: 'E2',
    moduleTitle: 'Módulo II • Específico 02',
    shortTitle: 'Arquivo & Redação Oficial',
    subtitle: 'Teoria das Três Idades, Protocolo, Métodos de Arquivamento, Padrão Ofício e Atendimento',
    discipline: 'Arquivologia e Redação Oficial',
    level: 'Foco Secretaria e Protocolo',
    estimatedTime: '60 min de leitura ativa',
    fgvWeight: 'Altíssima incidência (Questões diretas de rotina documental)',
    intro: `
      <p class="leading-relaxed text-[#432f2e]/90">
        A gestão eficiente de documentos físicos e digitais, as rotinas de <span class="term-hl">protocolo</span>, a elaboração de comunicações institucionais segundo o <span class="term-hl">Manual de Redação da Presidência da República (3ª Edição)</span> e as técnicas de <span class="term-hl">atendimento ao público</span> compõem o cotidiano direto do Agente Administrativo no CRP-RJ.
      </p>
    `,
    sections: [
      {
        id: 'e2-sec1',
        heading: '1. Arquivologia: Teoria das Três Idades, Protocolo e Métodos de Arquivamento',
        body: `
          <ul class="space-y-2 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">Ciclo Vital dos Documentos (Teoria das 3 Idades):</span> (1) <span class="term-hl">Arquivo Corrente (1ª Idade)</span>: documentos em tramitação ou consultados frequentemente, mantidos próximos ao setor produtor; (2) <span class="term-hl">Arquivo Intermediário (2ª Idade)</span>: pouca frequência de uso administrativo, aguardam prazos legais de prescrição ou precaução; e (3) <span class="term-hl">Arquivo Permanente ou Histórico (3ª Idade)</span>: documentos de valor histórico, probatório ou cultural que <span class="term-hl">jamais podem ser eliminados</span> (guarda definitiva).</li>
            <li><span class="term-hl">Atividades de Protocolo:</span> Recebimento, classificação, registro (controle em sistema), <span class="term-hl">autuação</span> (formação de processo com capa, numeração e rubrica), tramitação/movimentação e expedição.</li>
            <li><span class="term-hl">Métodos de Arquivamento:</span> <span class="term-hl">Alfabético</span> (pelo nome; último sobrenome primeiro); <span class="term-hl">Numérico</span> (simples, cronológico ou dígito-terminal); <span class="term-hl">Geográfico</span> (por Estado, Cidade e Correspondente); e <span class="term-hl">Ideográfico</span> (por assunto, alfabético ou numérico).</li>
          </ul>
        `
      },
      {
        id: 'e2-sec2',
        heading: '2. Redação Oficial (Manual da Presidência) e Atendimento ao Público',
        body: `
          <ul class="space-y-2 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">Princípios e Padrão Ofício:</span> A redação oficial exige <span class="term-hl">impessoalidade</span>, clareza, concisão, formalidade, padronização e uso da norma culta. A 3ª edição do Manual unificou <span class="term-hl">Aviso, Ofício e Memorando</span> sob a diagramação única do <span class="term-hl">Padrão Ofício</span>.</li>
            <li><span class="term-hl">Pronomes de Tratamento, Vocativos e Fechos:</span> Concordância sempre na <span class="term-hl">3ª pessoa</span> ("Vossa Excelência encaminhou..."). Vocativo <span class="term-hl">"Excelentíssimo Senhor..."</span> apenas para Chefes de Poder (Presidente da República, do Congresso e do STF); usa-se <span class="term-hl">"Senhor..."</span> para as demais autoridades. Fechos oficiais: <span class="term-hl">Respeitosamente</span> (autoridades superiores) e <span class="term-hl">Atenciosamente</span> (mesma hierarquia ou inferior).</li>
            <li><span class="term-hl">Atas e Atendimento ao Cidadão:</span> A <span class="term-hl">Ata</span> registra ocorrências de reuniões e plenárias, sem espaços em branco ou rasuras. No atendimento presencial, telefônico e digital, priorizam-se a <span class="term-hl">escuta ativa</span>, a postura assertiva e a mediação objetiva de conflitos.</li>
          </ul>
        `
      }
    ],
    svgDiagramTitle: 'Ciclo Vital dos Arquivos & Padrão Oficial (Vocativos e Fechos)',
    svgDiagram: `
      <svg viewBox="0 0 840 215" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e] p-2">
        <text x="420" y="24" text-anchor="middle" fill="#feefb8" font-size="13" font-weight="800">GESTÃO DOCUMENTAL (3 IDADES) &amp; REDAÇÃO OFICIAL (3ª EDIÇÃO)</text>
        <rect x="20" y="42" width="400" height="156" rx="10" fill="#2f201f" stroke="#c4dae8" stroke-width="1.6" />
        <text x="220" y="64" text-anchor="middle" fill="#c4dae8" font-size="11.5" font-weight="800">TEORIA DAS TRÊS IDADES (ARQUIVO)</text>
        <line x1="34" y1="74" x2="406" y2="74" stroke="#c4dae8" stroke-opacity="0.25" />
        <text x="36" y="96" fill="#fffdf7" font-size="10.5" font-weight="600"><tspan font-weight="800" fill="#feefb8">1ª Corrente:</tspan> Uso frequente, junto ao setor.</text>
        <text x="36" y="118" fill="#fffdf7" font-size="10.5" font-weight="600"><tspan font-weight="800" fill="#feefb8">2ª Intermediário:</tspan> Pouco uso, aguarda prazo legal.</text>
        <text x="36" y="140" fill="#fffdf7" font-size="10.5" font-weight="600"><tspan font-weight="800" fill="#c4dae8">3ª Permanente:</tspan> Valor histórico/probatório.</text>
        <text x="36" y="168" fill="#feefb8" font-size="10" font-weight="700">Tabela de Temporalidade define eliminação ou guarda.</text>
        <text x="36" y="185" fill="#e5dcc5" font-size="9.5">Documentos permanentes NUNCA podem ser eliminados!</text>
        <rect x="438" y="42" width="382" height="156" rx="10" fill="#2f201f" stroke="#feefb8" stroke-width="1.6" />
        <text x="629" y="64" text-anchor="middle" fill="#feefb8" font-size="11.5" font-weight="800">MANUAL DE REDAÇÃO DA PRESIDÊNCIA</text>
        <line x1="452" y1="74" x2="806" y2="74" stroke="#feefb8" stroke-opacity="0.25" />
        <text x="454" y="96" fill="#fffdf7" font-size="10.5" font-weight="600"><tspan font-weight="800" fill="#c4dae8">Padrão Ofício:</tspan> Unificou Aviso, Ofício e Memorando.</text>
        <text x="454" y="118" fill="#fffdf7" font-size="10.5" font-weight="600"><tspan font-weight="800" fill="#c4dae8">Concordância:</tspan> Sempre na 3ª pessoa (V. Exa. solicita).</text>
        <text x="454" y="140" fill="#fffdf7" font-size="10.5" font-weight="600"><tspan font-weight="800" fill="#feefb8">Fecho Superior:</tspan> Respeitosamente,</text>
        <text x="454" y="162" fill="#fffdf7" font-size="10.5" font-weight="600"><tspan font-weight="800" fill="#feefb8">Fecho Igual/Inferior:</tspan> Atenciosamente,</text>
        <text x="454" y="184" fill="#e5dcc5" font-size="9.5">"Cordialmente" não existe no Manual oficial.</text>
      </svg>
    `,
    fgvTraps: [
      'Na Redação Oficial, o vocativo "Excelentíssimo Senhor" é exclusivo para Chefes de Poder (Presidente da República, do Congresso Nacional e do STF). Para os demais, usa-se "Senhor + Cargo".',
      'Na alfabetação arquivística, artigos e preposições ("de", "da", "dos") e títulos ("Doutor", "Professor") não entram na ordenação alfabética principal.',
      'Arquivo permanente não é "arquivo morto": é arquivo histórico/probatório de guarda definitiva.'
    ],
    quiz: [
      {
        question: '(Estilo FGV) De acordo com a 3ª edição do Manual de Redação da Presidência da República, ao redigir um ofício destinado a uma autoridade de hierarquia superior à do signatário (exceto Chefes de Poder quanto ao vocativo), o vocativo e o fecho adequados são, respectivamente:',
        options: [
          'Excelentíssimo Senhor Diretor / Cordialmente,',
          'Senhor Diretor / Respeitosamente,',
          'Ilustríssimo Senhor Diretor / Atenciosamente,',
          'Digníssimo Senhor Diretor / Respeitosamente,'
        ],
        correctIndex: 1,
        explanation: 'Correta: B. A 3ª edição do Manual aboliu o uso de "Ilustríssimo" e "Digníssimo", reservando "Excelentíssimo Senhor" apenas aos Chefes de Poder. Para autoridades de hierarquia superior, emprega-se "Senhor + Cargo" no vocativo e "Respeitosamente," no fecho.'
      },
      {
        question: '(Estilo FGV) Determinados processos administrativos do CRP-RJ já tiveram sua tramitação concluída e possuem baixa frequência de consulta, mas precisam ser conservados por 5 anos para atender a eventuais auditorias e prazos prescricionais antes de sua destinação final. Segundo a Arquivologia, esses documentos encontram-se no arquivo:',
        options: ['Corrente.', 'Intermediário.', 'Permanente.', 'Setorial ativo.'],
        correctIndex: 1,
        explanation: 'Correta: B. O Arquivo Intermediário (2ª idade) reúne documentos que deixaram de ser frequentemente consultados no setor produtor, mas aguardam o cumprimento de prazos legais de prescrição ou precaução antes da eliminação ou recolhimento ao arquivo permanente.'
      }
    ]
  },
  {
    id: 'esp3-materiais-licitacoes',
    group: 'especificos',
    stepNumber: 'E3',
    moduleTitle: 'Módulo II • Específico 03',
    shortTitle: 'Patrimônio & Licitações',
    subtitle: 'Estoques (PEPS), Tombamento, Execução da Despesa e Lei nº 14.133/2021',
    discipline: 'Materiais, Finanças e Licitações',
    level: 'Foco Compras e Contratos',
    estimatedTime: '60 min de leitura ativa',
    fgvWeight: 'Altíssima incidência (Lei nº 14.133/2021 é tema obrigatório da FGV)',
    intro: `
      <p class="leading-relaxed text-[#432f2e]/90">
        O Agente Administrativo atua diretamente no controle de <span class="term-hl">almoxarifado e bens patrimoniais</span>, na conferência de notas fiscais e recibos para <span class="term-hl">execução da despesa pública</span> e na instrução processual de compras e contratos regidos pela <span class="term-hl">Nova Lei de Licitações e Contratos Administrativos (Lei nº 14.133/2021)</span>.
      </p>
    `,
    sections: [
      {
        id: 'e3-sec1',
        heading: '1. Gestão de Materiais, Patrimônio e Rotinas Financeiras',
        body: `
          <ul class="space-y-2 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">Avaliação de Estoques (Almoxarifado):</span> <span class="term-hl">PEPS (FIFO)</span> significa "Primeiro que Entra, Primeiro que Sai", ideal para materiais sujeitos a prazo de validade; <span class="term-hl">Custo Médio Ponderado</span> recalcula o valor unitário a cada nova entrada; e <span class="term-hl">UEPS (LIFO)</span> é vedado pela legislação fiscal brasileira. O <span class="term-hl">Inventário Físico</span> confronta a contagem real com os registros contábeis.</li>
            <li><span class="term-hl">Gestão Patrimonial (Bens Permanentes):</span> Bens duráveis passam pelo <span class="term-hl">Tombamento</span> (registro no cadastro patrimonial e afixação de plaqueta numérica), controle de carga patrimonial, inventário anual e <span class="term-hl">baixa patrimonial</span>.</li>
            <li><span class="term-hl">Estágios da Despesa Pública (Lei nº 4.320/1964):</span> Seguem a ordem obrigatória: (1) <span class="term-hl">Empenho</span> (reserva de dotação orçamentária; vedada despesa sem prévio empenho); (2) <span class="term-hl">Liquidação</span> (conferência da entrega do bem/serviço e atesto na nota fiscal); e (3) <span class="term-hl">Pagamento</span> (quitação financeira mediante ordem bancária).</li>
          </ul>
        `
      },
      {
        id: 'e3-sec2',
        heading: '2. Nova Lei de Licitações e Contratos (Lei nº 14.133/2021)',
        body: `
          <ul class="space-y-2 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">Princípio da Segregação de Funções:</span> Proíbe que o mesmo agente público atue simultaneamente em funções suscetíveis a riscos (quem conduz a licitação não fiscaliza o contrato).</li>
            <li><span class="term-hl">As 5 Modalidades de Licitação (Art. 28):</span> <span class="term-hl">Pregão</span> (bens e serviços comuns, menor preço ou maior desconto); <span class="term-hl">Concorrência</span>; <span class="term-hl">Concurso</span>; <span class="term-hl">Leilão</span>; e <span class="term-hl">Diálogo Competitivo</span>. <em>(Tomada de Preços e Convite foram extintos).</em></li>
            <li><span class="term-hl">Contratação Direta:</span> <span class="term-hl">Inexigibilidade</span> (art. 74, rol exemplificativo: inviabilidade de competição) versus <span class="term-hl">Dispensa</span> (art. 75, rol taxativo: competição viável, dispensada por lei).</li>
            <li><span class="term-hl">Formalização e Eficácia dos Contratos:</span> A divulgação no <span class="term-hl">Portal Nacional de Contratações Públicas (PNCP)</span> é condição indispensável para a eficácia do contrato.</li>
          </ul>
        `
      }
    ],
    svgDiagramTitle: 'Fluxo de Compras Públicas (Lei nº 14.133/2021) & Execução da Despesa',
    svgDiagram: `
      <svg viewBox="0 0 840 215" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e] p-2">
        <text x="420" y="24" text-anchor="middle" fill="#feefb8" font-size="13" font-weight="800">LICITAÇÕES (LEI Nº 14.133/2021) &amp; ESTÁGIOS DA DESPESA PÚBLICA</text>
        <rect x="20" y="42" width="400" height="156" rx="10" fill="#2f201f" stroke="#feefb8" stroke-width="1.6" />
        <text x="220" y="64" text-anchor="middle" fill="#feefb8" font-size="11.5" font-weight="800">MODALIDADES &amp; CONTRATAÇÃO DIRETA</text>
        <line x1="34" y1="74" x2="406" y2="74" stroke="#feefb8" stroke-opacity="0.25" />
        <text x="36" y="96" fill="#fffdf7" font-size="10.5" font-weight="600"><tspan font-weight="800" fill="#c4dae8">Pregão:</tspan> Bens e serviços comuns (Menor preço).</text>
        <text x="36" y="116" fill="#fffdf7" font-size="10.5" font-weight="600"><tspan font-weight="800" fill="#c4dae8">Concorrência / Concurso / Leilão / Diálogo Comp.</tspan></text>
        <text x="36" y="140" fill="#fffdf7" font-size="10.5" font-weight="600"><tspan font-weight="800" fill="#feefb8">Inexigibilidade:</tspan> Inviável competir (Exclusivo).</text>
        <text x="36" y="160" fill="#fffdf7" font-size="10.5" font-weight="600"><tspan font-weight="800" fill="#feefb8">Dispensa:</tspan> Viável competir, mas lei dispensa.</text>
        <text x="36" y="182" fill="#e5dcc5" font-size="9.5">Divulgação no PNCP = condição de eficácia do contrato.</text>
        <rect x="438" y="42" width="382" height="156" rx="10" fill="#2f201f" stroke="#c4dae8" stroke-width="1.6" />
        <text x="629" y="64" text-anchor="middle" fill="#c4dae8" font-size="11.5" font-weight="800">DESPESA PÚBLICA &amp; PATRIMÔNIO</text>
        <line x1="452" y1="74" x2="806" y2="74" stroke="#c4dae8" stroke-opacity="0.25" />
        <text x="454" y="96" fill="#fffdf7" font-size="10.5" font-weight="600"><tspan font-weight="800" fill="#feefb8">1. Empenho:</tspan> Reserva dotação (prévio obrigatório).</text>
        <text x="454" y="116" fill="#fffdf7" font-size="10.5" font-weight="600"><tspan font-weight="800" fill="#feefb8">2. Liquidação:</tspan> Conferência do bem/serviço (atesto).</text>
        <text x="454" y="136" fill="#fffdf7" font-size="10.5" font-weight="600"><tspan font-weight="800" fill="#feefb8">3. Pagamento:</tspan> Entrega do valor ao credor.</text>
        <text x="454" y="160" fill="#fffdf7" font-size="10.5" font-weight="600"><tspan font-weight="800" fill="#c4dae8">Tombamento:</tspan> Registro e plaqueta em bem permanente.</text>
        <text x="454" y="182" fill="#e5dcc5" font-size="9.5">Estoque: PEPS (Primeiro que entra, primeiro que sai).</text>
      </svg>
    `,
    fgvTraps: [
      'Na Lei nº 14.133/2021, NÃO existem mais as modalidades Tomada de Preços e Convite.',
      'É expressamente vedado o pagamento antecipado de despesa pública antes da regular fase de LIQUIDAÇÃO (salvo exceções legais específicas com garantias).',
      'Na inexigibilidade (art. 74), o rol legal é EXEMPLIFICATIVO; na dispensa (art. 75), o rol legal é TAXATIVO.'
    ],
    quiz: [
      {
        question: '(Estilo FGV) O CRP-RJ necessita contratar empresa especializada para fornecer material de expediente padronizado (bens comuns) para sua sede administrativa. De acordo com a Lei nº 14.133/2021, a modalidade de licitação obrigatória para essa contratação é:',
        options: ['Convite.', 'Tomada de preços.', 'Pregão.', 'Concurso.'],
        correctIndex: 2,
        explanation: 'Correta: C. Conforme a Lei nº 14.133/2021, o Pregão é a modalidade de licitação obrigatória para aquisição de bens e serviços comuns, cujo critério de julgamento poderá ser o de menor preço ou o de maior desconto.'
      },
      {
        question: '(Estilo FGV) Ao receber uma remessa de novos computadores adquiridos para os setores administrativos do CRP-RJ, o agente responsável procedeu ao registro patrimonial e à afixação de plaqueta numérica de identificação em cada equipamento. Esse procedimento administrativo denomina-se:',
        options: ['Empenho ordinário.', 'Tombamento.', 'Baixa patrimonial.', 'Inventário rotativo.'],
        correctIndex: 1,
        explanation: 'Correta: B. O Tombamento consiste na formalização da inclusão de um bem permanente no acervo patrimonial da instituição, atribuindo-lhe número de registro (plaqueta) e termo de responsabilidade.'
      }
    ]
  },
  {
    id: 'esp4-informatica-rotinas',
    group: 'especificos',
    stepNumber: 'E4',
    moduleTitle: 'Módulo II • Específico 04',
    shortTitle: 'Informática & CRP-RJ',
    subtitle: 'Planilhas, Segurança da Informação (CID/LGPD) e Apoio Operacional aos Conselhos',
    discipline: 'Informática e Rotinas do CRP-RJ',
    level: 'Fechamento Operacional',
    estimatedTime: '55 min de leitura ativa',
    fgvWeight: 'Alta incidência (Fechamento do bloco específico)',
    intro: `
      <p class="leading-relaxed text-[#432f2e]/90">
        Para concluir sua preparação nos Conhecimentos Específicos, este módulo reúne as ferramentas de <span class="term-hl">Informática Aplicada</span> (planilhas eletrônicas, editores de texto, navegadores, correio eletrônico e segurança digital) integradas às <span class="term-hl">rotinas operacionais do CRP-RJ</span> (inscrição, transferência e cancelamento de registros PF/PJ, organização de plenárias e apoio à COF e à COE).
      </p>
    `,
    sections: [
      {
        id: 'e4-sec1',
        heading: '1. Informática Aplicada: Planilhas, Correio Eletrônico e Segurança da Informação',
        body: `
          <ul class="space-y-2 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">Planilhas Eletrônicas (Excel / LibreOffice Calc):</span> O símbolo <span class="term-hl">$</span> fixa linha ou coluna na cópia de fórmulas (<span class="term-hl">$A$1</span> é referência absoluta). Funções essenciais: <span class="term-hl">=SE(teste; verdadeiro; falso)</span>, <span class="term-hl">=CONT.SE(intervalo; critério)</span>, <span class="term-hl">=SOMASE</span> e <span class="term-hl">=PROCV</span>.</li>
            <li><span class="term-hl">Correio Eletrônico e Navegadores:</span> <span class="term-hl">CC</span> exibe todos os destinatários entre si; <span class="term-hl">CCO</span> oculta os endereços (essencial ao enviar comunicados coletivos para cumprir a LGPD). O protocolo <span class="term-hl">HTTPS</span> garante comunicação criptografada.</li>
            <li><span class="term-hl">Segurança da Informação (Tríade CID e Ameaças):</span> <span class="term-hl">Confidencialidade</span>, <span class="term-hl">Integridade</span> e <span class="term-hl">Disponibilidade</span>. Principais ameaças: <span class="term-hl">Phishing</span> (engenharia social para roubar senhas) e <span class="term-hl">Ransomware</span> (sequestro de dados por criptografia).</li>
          </ul>
        `
      },
      {
        id: 'e4-sec2',
        heading: '2. Rotinas Administrativas do CRP-RJ (Cadastro, Plenárias, COF e COE)',
        body: `
          <ul class="space-y-2 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">Gestão Cadastral de PF e PJ:</span> Emissão de primeira e segunda via de carteira profissional, conferência de inscrição principal, secundária, provisória, <span class="term-hl">transferência</span>, interrupção temporária e cancelamento. No registro de Pessoa Jurídica, verificar a indicação obrigatória de <span class="term-hl">Psicólogo Responsável Técnico (RT)</span>.</li>
            <li><span class="term-hl">Rotinas Financeiras e Eventos:</span> Conciliação de extratos bancários, cobrança e parcelamento de anuidades atrasadas, preenchimento de diárias/ajudas de custo, organização de pautas e atas de plenárias e apoio logístico às comissões (COF e COE).</li>
          </ul>
        `
      }
    ],
    svgDiagramTitle: 'Tríade de Segurança da Informação (CID) & Fluxo Operacional no CRP-RJ',
    svgDiagram: `
      <svg viewBox="0 0 840 215" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e] p-2">
        <text x="420" y="24" text-anchor="middle" fill="#feefb8" font-size="13" font-weight="800">INFORMÁTICA APLICADA &amp; SUPORTE OPERACIONAL NO CRP-RJ</text>
        <rect x="20" y="42" width="400" height="156" rx="10" fill="#2f201f" stroke="#c4dae8" stroke-width="1.6" />
        <text x="220" y="64" text-anchor="middle" fill="#c4dae8" font-size="11.5" font-weight="800">SEGURANÇA DIGITAL &amp; PLANILHAS</text>
        <line x1="34" y1="74" x2="406" y2="74" stroke="#c4dae8" stroke-opacity="0.25" />
        <text x="36" y="96" fill="#fffdf7" font-size="10.5" font-weight="600"><tspan font-weight="800" fill="#feefb8">CID:</tspan> Confidencialidade, Integridade, Disponibilidade.</text>
        <text x="36" y="116" fill="#fffdf7" font-size="10.5" font-weight="600"><tspan font-weight="800" fill="#feefb8">Phishing:</tspan> Enganação para capturar senhas/dados.</text>
        <text x="36" y="136" fill="#fffdf7" font-size="10.5" font-weight="600"><tspan font-weight="800" fill="#feefb8">Ransomware:</tspan> Sequestro criptográfico de arquivos.</text>
        <text x="36" y="158" fill="#fffdf7" font-size="10.5" font-weight="600"><tspan font-weight="800" fill="#c4dae8">Excel/Calc:</tspan> $A$1 (absoluta) | CCO (oculta e-mails).</text>
        <text x="36" y="182" fill="#e5dcc5" font-size="9.5">Use CCO em envios coletivos para cumprir a LGPD.</text>
        <rect x="438" y="42" width="382" height="156" rx="10" fill="#2f201f" stroke="#feefb8" stroke-width="1.6" />
        <text x="629" y="64" text-anchor="middle" fill="#feefb8" font-size="11.5" font-weight="800">ROTINAS DE SECRETARIA DO CRP-RJ</text>
        <line x1="452" y1="74" x2="806" y2="74" stroke="#feefb8" stroke-opacity="0.25" />
        <text x="454" y="96" fill="#fffdf7" font-size="10.5" font-weight="600"><tspan font-weight="800" fill="#c4dae8">Cadastro PJ:</tspan> Exige Responsável Técnico (RT) ativo.</text>
        <text x="454" y="118" fill="#fffdf7" font-size="10.5" font-weight="600"><tspan font-weight="800" fill="#c4dae8">Transferência:</tspan> Remessa de prontuário entre CRPs.</text>
        <text x="454" y="140" fill="#fffdf7" font-size="10.5" font-weight="600"><tspan font-weight="800" fill="#feefb8">Plenárias:</tspan> Pauta, quórum, ata e deliberações.</text>
        <text x="454" y="162" fill="#fffdf7" font-size="10.5" font-weight="600"><tspan font-weight="800" fill="#feefb8">COF e COE:</tspan> Controle de prazos e sigilo processual.</text>
        <text x="454" y="184" fill="#e5dcc5" font-size="9.5">Atuação administrativa sem invadir atos privativos.</text>
      </svg>
    `,
    fgvTraps: [
      'Em planilhas eletrônicas (Excel e Calc), o separador de argumentos em português é sempre o PONTO E VÍRGULA (;), enquanto os DOIS-PONTOS (:) indicam intervalo contínuo.',
      'A navegação privativa/anônima impede o salvamento local de histórico e cookies, mas NÃO torna o usuário anônimo na internet perante o provedor ou o site acessado.',
      'O Backup Incremental copia apenas os arquivos criados ou alterados desde o último backup (completo ou incremental).'
    ],
    quiz: [
      {
        question: '(Estilo FGV) Um Agente Administrativo do CRP-RJ precisa enviar um comunicado institucional por correio eletrônico para 400 psicólogos inscritos, assegurando que nenhum destinatário visualize o endereço de e-mail dos demais colegas. Para isso, os endereços devem ser inseridos no campo:',
        options: ['Para.', 'CC (Com Cópia).', 'CCO (Com Cópia Oculta).', 'Assunto.'],
        correctIndex: 2,
        explanation: 'Correta: C. O campo CCO (Com Cópia Oculta) oculta os endereços de e-mail dos destinatários inseridos nesse campo em relação aos demais recebedores da mensagem.'
      },
      {
        question: '(Estilo FGV) Em uma planilha eletrônica do setor financeiro do CRP-RJ, a célula B2 contém a fórmula =A2*$D$1. Caso essa fórmula seja copiada e colada na célula B5, a expressão resultante na célula B5 será:',
        options: ['=A5*$D$4', '=A5*$D$1', '=A2*$D$4', '=D5*$A$1'],
        correctIndex: 1,
        explanation: 'Correta: B. A referência A2 é relativa, portanto, ao descer 3 linhas, ajusta-se para A5. Já a referência $D$1 é absoluta, permanecendo fixa em $D$1.'
      }
    ]
  }
];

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
  if (!selectedVoiceName && preferred) {
    selectedVoiceName = preferred.name;
  }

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
  window.speechSynthesis.onvoiceschanged = () => {
    populateVoiceSelector();
  };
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
    .replace(/\barts?\.\s*/gi, "artigo ")
    .replace(/§\s*1º/g, "parágrafo primeiro")
    .replace(/§\s*2º/g, "parágrafo segundo")
    .replace(/§\s*/g, "parágrafo ")
    .replace(/\bLei\s+nº\s*/gi, "Lei número ")
    .replace(/\bDecreto\s+nº\s*/gi, "Decreto número ")
    .replace(/\bCRP-RJ\b/gi, "Cê Erre Pê Rio de Janeiro")
    .replace(/\bCFP\b/g, "Cê Éfe Pê")
    .replace(/\bFGV\b/g, "Éfe Gê Vê")
    .replace(/\bCLT\b/g, "Cê Ele Tê")
    .replace(/\bLGPD\b/g, "Ele Gê Pê Dê")
    .replace(/\bPODC\b/g, "Pê Ó Dê Cê")
    .replace(/\bPNCP\b/g, "Pê Ene Cê Pê")
    .replace(/\bCOE\b/g, "Cê Ó É")
    .replace(/\bCOF\b/g, "Cê Ó Éfe")
    .replace(/⇒|→/g, ", gerando ")
    .replace(/[•✦★]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function buildTeacherSpeechText(topic) {
  if (typeof AUDIO_SCRIPTS !== "undefined" && AUDIO_SCRIPTS[topic.id]) {
    return cleanTextForSpeech(AUDIO_SCRIPTS[topic.id]);
  }
  const parts = [];
  parts.push(`Vamos estudar agora ${cleanTextForSpeech(topic.shortTitle)}: ${cleanTextForSpeech(topic.subtitle)}.`);
  parts.push(cleanTextForSpeech(topic.intro));
  if (Array.isArray(topic.sections)) {
    topic.sections.forEach((sec) => {
      parts.push(`Sobre ${cleanTextForSpeech(sec.heading)}: ${cleanTextForSpeech(sec.body)}`);
    });
  }
  if (Array.isArray(topic.fgvTraps) && topic.fgvTraps.length > 0) {
    parts.push("Atenção às pegadinhas da banca Éfe Gê Vê:");
    topic.fgvTraps.forEach((trap) => parts.push(cleanTextForSpeech(trap)));
  }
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
        <button type="button" class="btn-audio-play" id="audio-play-btn">
          <span>▶️ Ouvir explicação</span>
        </button>
        <button type="button" class="btn-audio-stop hidden" id="audio-stop-btn">
          <span>⏹️ Parar</span>
        </button>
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
  const audioPlayBtn = document.getElementById("audio-play-btn");
  const audioStopBtn = document.getElementById("audio-stop-btn");
  const audioSpeedSelect = document.getElementById("audio-speed-select");
  if (audioPlayBtn) audioPlayBtn.addEventListener("click", toggleTeacherSpeech);
  if (audioStopBtn) audioStopBtn.addEventListener("click", stopTeacherSpeech);

  populateVoiceSelector();
  const audioVoiceSelect = document.getElementById("audio-voice-select");
  if (audioVoiceSelect) {
    audioVoiceSelect.addEventListener("change", (e) => {
      selectedVoiceName = e.target.value;
      if (isSpeaking) {
        const savedIdx = speechChunkIndex;
        const savedChunks = [...speechChunks];
        window.speechSynthesis.cancel();
        speechChunks = savedChunks;
        speechChunkIndex = savedIdx;
        isSpeaking = true;
        isSpeechPaused = false;
        updateAudioBarUI();
        speakNextChunk();
      }
    });
  }
  if (audioSpeedSelect) {
    audioSpeedSelect.addEventListener("change", (e) => {
      speechRate = parseFloat(e.target.value) || 1;
      if (isSpeaking) {
        const savedIdx = speechChunkIndex;
        const savedChunks = [...speechChunks];
        window.speechSynthesis.cancel();
        speechChunks = savedChunks;
        speechChunkIndex = savedIdx;
        isSpeaking = true;
        isSpeechPaused = false;
        updateAudioBarUI();
        speakNextChunk();
      }
    });
  }
}

window.addEventListener("beforeunload", stopTeacherSpeech);

/* ============================================================================
   ESTADO DA APLICAÇÃO E RENDERIZAÇÃO
   ============================================================================ */
let currentView = 'home';
let activeGroup = 'gerais';
let activeTopicId = STUDY_TOPICS[0].id;
let completedIds = [];
let quizAnswers = {};
let toastTimer = null;

const STORAGE_KEY = 'crprj_fgv_completed_modules_v1';

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) completedIds = parsed;
    }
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
  return STUDY_TOPICS.filter(t => t.group === group);
}

function getActiveTopic() {
  return STUDY_TOPICS.find(t => t.id === activeTopicId) || STUDY_TOPICS[0];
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
  toastTimer = setTimeout(() => {
    box.classList.add('opacity-0', 'translate-y-3');
  }, 2800);
}

window.openHomePage = function() {
  stopTeacherSpeech();
  currentView = 'home';
  renderAll();
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

window.switchModuleGroup = function(group) {
  stopTeacherSpeech();
  currentView = 'study';
  if (activeGroup !== group) {
    activeGroup = group;
    const groupTopics = getTopicsByGroup(group);
    if (groupTopics.length > 0) activeTopicId = groupTopics[0].id;
  }
  renderAll();
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

function updateHeaderProgress() {
  const total = STUDY_TOPICS.length;
  const done = completedIds.length;
  const pct = Math.round((done / total) * 100);

  document.getElementById('progress-text').textContent = `${done}/${total} módulos (${pct}%)`;
  document.getElementById('progress-bar').style.width = `${pct}%`;

  const geraisList = getTopicsByGroup('gerais');
  const espList = getTopicsByGroup('especificos');
  const geraisDone = geraisList.filter(t => completedIds.includes(t.id)).length;
  const espDone = espList.filter(t => completedIds.includes(t.id)).length;

  document.getElementById('badge-gerais').textContent = `${geraisDone}/${geraisList.length}`;
  document.getElementById('badge-especificos').textContent = `${espDone}/${espList.length}`;

  const tabGuia = document.getElementById('tab-guia');
  const tabGerais = document.getElementById('tab-gerais');
  const tabEsp = document.getElementById('tab-especificos');

  const inactiveClass = 'flex-1 sm:flex-initial px-3.5 py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-2 text-[#feefb8]/85 hover:text-[#feefb8] hover:bg-[#432f2e]';
  tabGuia.className = inactiveClass;
  tabGerais.className = inactiveClass;
  tabEsp.className = inactiveClass;

  if (currentView === 'home') {
    tabGuia.className = 'flex-1 sm:flex-initial px-3.5 py-2 rounded-lg text-xs font-extrabold transition-all flex items-center justify-center gap-1.5 bg-[#feefb8] text-[#432f2e] shadow-sm';
  } else if (activeGroup === 'gerais') {
    tabGerais.className = 'flex-1 sm:flex-initial px-3.5 py-2 rounded-lg text-xs font-extrabold transition-all flex items-center justify-center gap-2 bg-[#c4dae8] text-[#432f2e] shadow-sm';
    document.getElementById('timeline-heading').textContent = 'Módulo I: Conhecimentos Gerais (4 Módulos Integrados • Banca FGV)';
  } else {
    tabEsp.className = 'flex-1 sm:flex-initial px-3.5 py-2 rounded-lg text-xs font-extrabold transition-all flex items-center justify-center gap-2 bg-[#feefb8] text-[#432f2e] shadow-sm';
    document.getElementById('timeline-heading').textContent = 'Módulo II: Conhecimentos Específicos (4 Módulos Integrados • Banca FGV)';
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
  const xPositions = [155, 435, 725, 1005];

  if (activeGroup === 'gerais') {
    blocksBg.innerHTML = `
      <rect x="10" y="10" width="560" height="192" rx="14" fill="#fffdf7" stroke="#432f2e" stroke-opacity="0.22" stroke-width="1.5" />
      <text x="26" y="33" fill="#432f2e" font-size="10.5" font-weight="800" letter-spacing="1">BLOCO A • LINGUAGEM E RACIOCÍNIO LÓGICO (20 QUESTÕES)</text>
      <rect x="590" y="10" width="560" height="192" rx="14" fill="#fffdf7" stroke="#432f2e" stroke-opacity="0.22" stroke-width="1.5" />
      <text x="606" y="33" fill="#432f2e" font-size="10.5" font-weight="800" letter-spacing="1">BLOCO B • LEGISLAÇÃO INSTITUCIONAL, ÉTICA E LEIS SOCIAIS (10 QUESTÕES)</text>
    `;
  } else {
    blocksBg.innerHTML = `
      <rect x="10" y="10" width="560" height="192" rx="14" fill="#fffdf7" stroke="#432f2e" stroke-opacity="0.22" stroke-width="1.5" />
      <text x="26" y="33" fill="#432f2e" font-size="10.5" font-weight="800" letter-spacing="1">BLOCO A • ADMINISTRAÇÃO, ARQUIVOS E REDAÇÃO OFICIAL</text>
      <rect x="590" y="10" width="560" height="192" rx="14" fill="#fffdf7" stroke="#432f2e" stroke-opacity="0.22" stroke-width="1.5" />
      <text x="606" y="33" fill="#432f2e" font-size="10.5" font-weight="800" letter-spacing="1">BLOCO B • PATRIMÔNIO, LICITAÇÕES (14.133/21) E ROTINAS CRP-RJ</text>
    `;
  }

  trackBg.setAttribute('x1', '155');
  trackBg.setAttribute('x2', '1005');
  trackFg.setAttribute('x1', '155');
  trackFg.setAttribute('x2', '1005');

  groupTopics.forEach((topic, index) => {
    const x = xPositions[index];
    const y = 95;
    const isSelected = topic.id === activeTopicId;
    const isCompleted = completedIds.includes(topic.id);

    let fillCol = '#fcfaf2';
    let strokeCol = '#432f2e';
    let textCol = '#432f2e';
    let badgeText = topic.stepNumber;

    if (isCompleted && isSelected) {
      fillCol = '#432f2e'; strokeCol = '#feefb8'; textCol = '#feefb8'; badgeText = '✓';
    } else if (isCompleted) {
      fillCol = '#c4dae8'; strokeCol = '#432f2e'; textCol = '#432f2e'; badgeText = '✓';
    } else if (isSelected) {
      fillCol = '#432f2e'; strokeCol = '#feefb8'; textCol = '#feefb8';
    }

    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('class', 'svg-node');
    g.setAttribute('tabindex', '0');
    g.setAttribute('role', 'button');
    g.setAttribute('aria-label', `Abrir módulo ${topic.stepNumber}: ${topic.shortTitle}`);

    if (isSelected) {
      const pulseRing = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      pulseRing.setAttribute('cx', x); pulseRing.setAttribute('cy', y); pulseRing.setAttribute('r', '28');
      pulseRing.setAttribute('fill', '#feefb8'); pulseRing.setAttribute('stroke', '#432f2e'); pulseRing.setAttribute('stroke-width', '2');
      g.appendChild(pulseRing);
    }

    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    circle.setAttribute('cx', x); circle.setAttribute('cy', y); circle.setAttribute('r', '21');
    circle.setAttribute('fill', fillCol); circle.setAttribute('stroke', strokeCol); circle.setAttribute('stroke-width', isSelected ? '2.5' : '2');
    g.appendChild(circle);

    const numText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    numText.setAttribute('x', x); numText.setAttribute('y', y + 5); numText.setAttribute('text-anchor', 'middle');
    numText.setAttribute('fill', textCol); numText.setAttribute('font-size', '13.5'); numText.setAttribute('font-weight', '800');
    numText.textContent = badgeText;
    g.appendChild(numText);

    const titleText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    titleText.setAttribute('x', x); titleText.setAttribute('y', y + 41); titleText.setAttribute('text-anchor', 'middle');
    titleText.setAttribute('fill', '#432f2e'); titleText.setAttribute('font-size', '11.5'); titleText.setAttribute('font-weight', isSelected ? '800' : '700');
    titleText.textContent = topic.shortTitle;
    g.appendChild(titleText);

    const subText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    subText.setAttribute('x', x); subText.setAttribute('y', y + 57); subText.setAttribute('text-anchor', 'middle');
    subText.setAttribute('fill', '#432f2e'); subText.setAttribute('fill-opacity', '0.75'); subText.setAttribute('font-size', '9.5'); subText.setAttribute('font-weight', '600');
    subText.textContent = topic.discipline;
    g.appendChild(subText);

    const statusText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    statusText.setAttribute('x', x); statusText.setAttribute('y', y + 73); statusText.setAttribute('text-anchor', 'middle');
    statusText.setAttribute('fill', isCompleted ? '#1e5b43' : (isSelected ? '#432f2e' : '#6b5856'));
    statusText.setAttribute('font-size', '9'); statusText.setAttribute('font-weight', '800');
    statusText.textContent = isCompleted ? 'CONCLUÍDO' : (isSelected ? 'ESTUDANDO AGORA' : 'CLIQUE PARA ABRIR');
    g.appendChild(statusText);

    g.addEventListener('click', () => {
      stopTeacherSpeech();
      activeTopicId = topic.id;
      renderAll();
    });
    g.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        stopTeacherSpeech();
        activeTopicId = topic.id;
        renderAll();
      }
    });
    container.appendChild(g);
  });
}

function renderStudyContent() {
  const topic = getActiveTopic();
  const groupTopics = getTopicsByGroup(activeGroup);
  const indexInGroup = groupTopics.findIndex(t => t.id === topic.id);
  const isCompleted = completedIds.includes(topic.id);
  const container = document.getElementById('study-container');

  container.classList.remove('animate-content');
  void container.offsetWidth;
  container.classList.add('animate-content');

  const quickNavHTML = topic.sections.map(sec => `
    <a href="#${sec.id}" class="px-3 py-1.5 rounded-lg bg-[#fcfaf2] hover:bg-[#feefb8] border border-[#432f2e]/20 text-xs font-bold text-[#432f2e] transition-colors">
      ${sec.heading}
    </a>
  `).join('');

  const sectionsHTML = topic.sections.map(sec => `
    <article id="${sec.id}" class="scroll-mt-28 bg-[#fffdf7] border-2 border-[#432f2e]/15 rounded-2xl p-5 sm:p-6 shadow-sm">
      <h3 class="text-base sm:text-lg font-extrabold text-[#432f2e] mb-3 flex items-center gap-2.5">
        <span class="w-2 h-6 rounded-full ${topic.group === 'gerais' ? 'bg-[#c4dae8] border border-[#432f2e]/40' : 'bg-[#feefb8] border border-[#432f2e]/40'} inline-block shrink-0"></span>
        <span>${sec.heading}</span>
      </h3>
      <div class="text-sm sm:text-[15px] font-medium space-y-2.5">
        ${sec.body}
      </div>
    </article>
  `).join('');

  const trapsHTML = topic.fgvTraps.map((trap, i) => `
    <li class="flex items-start gap-3 bg-[#feefb8]/55 border border-[#432f2e]/20 rounded-xl p-3.5">
      <span class="px-2 py-0.5 rounded-md bg-[#432f2e] text-[#feefb8] font-mono text-xs font-extrabold shrink-0 mt-0.5">ALERTA 0${i + 1}</span>
      <span class="text-sm font-semibold text-[#432f2e] leading-relaxed">${trap}</span>
    </li>
  `).join('');

  const quizHTML = topic.quiz.map((q, qIdx) => {
    const answerKey = `${topic.id}-${qIdx}`;
    const chosenIndex = quizAnswers[answerKey];
    const hasAnswered = chosenIndex !== undefined;

    const optionsHTML = q.options.map((opt, optIdx) => {
      let btnClasses = 'w-full text-left p-3.5 rounded-xl border-2 text-sm font-semibold transition-all flex items-start gap-3 ';
      const letters = ['A', 'B', 'C', 'D'];
      if (!hasAnswered) {
        btnClasses += 'bg-[#fcfaf2] border-[#432f2e]/15 hover:border-[#432f2e] hover:bg-[#feefb8]/50 text-[#432f2e] cursor-pointer';
      } else if (optIdx === q.correctIndex) {
        btnClasses += 'bg-[#c4dae8] border-[#432f2e] text-[#432f2e] font-extrabold';
      } else if (optIdx === chosenIndex && chosenIndex !== q.correctIndex) {
        btnClasses += 'bg-rose-100 border-rose-700 text-rose-950';
      } else {
        btnClasses += 'bg-[#fcfaf2]/60 border-[#432f2e]/10 text-[#432f2e]/55';
      }
      return `
        <button type="button" onclick="handleQuizAnswer('${topic.id}', ${qIdx}, ${optIdx})" class="${btnClasses}">
          <span class="w-6 h-6 rounded-lg bg-[#432f2e] text-[#feefb8] flex items-center justify-center text-xs font-extrabold shrink-0">${letters[optIdx]}</span>
          <span class="leading-relaxed">${opt}</span>
        </button>
      `;
    }).join('');

    return `
      <div class="bg-[#fcfaf2] border-2 border-[#432f2e]/15 rounded-2xl p-4 sm:p-5 space-y-3.5">
        <p class="text-sm sm:text-[15px] font-extrabold text-[#432f2e] leading-relaxed">${q.question}</p>
        <div class="space-y-2.5">${optionsHTML}</div>
        ${hasAnswered ? `
          <div class="mt-3 p-4 rounded-xl bg-[#432f2e] text-[#feefb8] text-xs sm:text-sm font-medium leading-relaxed">
            <strong class="block mb-1 uppercase tracking-wider text-[11px] font-extrabold text-[#c4dae8]">
              ${chosenIndex === q.correctIndex ? '✓ Resposta Correta (Fundamentação do Examinador):' : '✕ Atenção ao Detalhe (Fundamentação do Examinador):'}
            </strong>
            ${q.explanation}
          </div>
        ` : ''}
      </div>
    `;
  }).join('');

  container.innerHTML = `
    ${buildAudioTeacherBarHtml()}

    <div class="bg-gradient-to-br from-[#fffdf7] to-[#eef5f9] border-2 border-[#c4dae8] rounded-2xl p-5 sm:p-7 shadow-md">
      <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div class="space-y-2">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="px-2.5 py-1 rounded-lg ${topic.group === 'gerais' ? 'bg-[#c4dae8] text-[#432f2e]' : 'bg-[#feefb8] border border-[#432f2e]/25 text-[#432f2e]'} text-xs font-extrabold">
              ${topic.moduleTitle.toUpperCase()}
            </span>
            <span class="px-2.5 py-1 rounded-lg bg-[#432f2e] text-[#feefb8] text-xs font-bold">${topic.discipline}</span>
            <span class="px-2.5 py-1 rounded-lg bg-[#fcfaf2] border border-[#432f2e]/20 text-[#432f2e] text-xs font-bold">⏱ ${topic.estimatedTime}</span>
          </div>
          <h2 class="text-xl sm:text-2xl font-extrabold text-[#432f2e] tracking-tight">${topic.shortTitle}: ${topic.subtitle}</h2>
          <p class="text-xs sm:text-sm font-semibold text-[#432f2e]/85"><strong class="font-extrabold text-[#432f2e]">Incidência na Banca FGV:</strong> ${topic.fgvWeight}</p>
        </div>

        <div class="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onclick="toggleTopicComplete('${topic.id}')"
            class="w-full sm:w-auto px-5 py-3 rounded-xl font-extrabold text-sm flex items-center justify-center gap-2 transition-all shadow-md ${
              isCompleted ? 'bg-[#c4dae8] text-[#432f2e] border-2 border-[#432f2e]' : 'bg-[#432f2e] hover:bg-[#573e3d] text-[#feefb8]'
            }"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.6" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            <span>${isCompleted ? 'Módulo Concluído (Desmarcar)' : 'Marcar Módulo como Concluído'}</span>
          </button>
        </div>
      </div>

      <div class="mt-4 pt-4 border-t border-[#432f2e]/15 flex items-center gap-2 flex-wrap">
        <span class="text-[11px] font-extrabold uppercase tracking-wider text-[#432f2e] mr-1">Sumário do Módulo:</span>
        ${quickNavHTML}
      </div>

      <div class="mt-4 pt-4 border-t border-[#432f2e]/15 text-sm sm:text-[15px] font-medium">
        ${topic.intro}
      </div>
    </div>

    <div class="space-y-5">${sectionsHTML}</div>

    <div class="bg-[#fffdf7] border-2 border-[#432f2e]/15 rounded-2xl p-5 sm:p-6 shadow-sm">
      <div class="flex items-center justify-between gap-2 mb-3">
        <h3 class="text-sm sm:text-base font-extrabold text-[#432f2e] flex items-center gap-2">
          <svg class="w-5 h-5 text-[#432f2e] shrink-0" fill="none" stroke="currentColor" stroke-width="2.3" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
          </svg>
          <span>${topic.svgDiagramTitle}</span>
        </h3>
      </div>
      <div class="w-full overflow-x-auto"><div class="min-w-[660px]">${topic.svgDiagram}</div></div>
    </div>

    <div class="bg-[#fffdf7] border-2 border-[#432f2e]/20 rounded-2xl p-5 sm:p-6 shadow-sm">
      <h3 class="text-base sm:text-lg font-extrabold text-[#432f2e] mb-3 flex items-center gap-2">
        <svg class="w-5 h-5 text-[#432f2e] shrink-0" fill="none" stroke="currentColor" stroke-width="2.4" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
        <span>O que a FGV mais cobra (Pegadinhas e Detalhes Legais)</span>
      </h3>
      <ul class="space-y-3">${trapsHTML}</ul>
    </div>

    <div class="bg-[#fffdf7] border-2 border-[#c4dae8] rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
      <div>
        <h3 class="text-base sm:text-lg font-extrabold text-[#432f2e] flex items-center gap-2">
          <span class="w-3 h-3 rounded-full bg-[#432f2e]"></span>
          <span>Treino de Prova: Estudos de Caso Comentados (Padrão FGV)</span>
        </h3>
        <p class="text-xs font-semibold text-[#432f2e]/75 mt-0.5">Selecione uma alternativa para conferir o gabarito e o raciocínio do examinador.</p>
      </div>
      <div class="space-y-4">${quizHTML}</div>
    </div>

    <div class="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
      <button type="button" onclick="navigateTopic(-1)" ${indexInGroup === 0 ? 'disabled' : ''} class="w-full sm:w-auto px-5 py-3 rounded-xl border-2 border-[#432f2e]/25 bg-[#fffdf7] text-[#432f2e] text-sm font-extrabold hover:bg-[#c4dae8]/50 disabled:opacity-40 disabled:pointer-events-none transition-all">← Módulo Anterior</button>
      <span class="text-xs text-[#432f2e] font-mono font-bold">${activeGroup === 'gerais' ? 'Módulo I (Gerais)' : 'Módulo II (Específicos)'} • Etapa ${indexInGroup + 1} de ${groupTopics.length}</span>
      <button type="button" onclick="navigateTopic(1)" ${indexInGroup === groupTopics.length - 1 ? 'disabled' : ''} class="w-full sm:w-auto px-5 py-3 rounded-xl bg-[#432f2e] text-[#feefb8] text-sm font-extrabold hover:bg-[#573e3d] disabled:opacity-40 disabled:pointer-events-none transition-all">Próximo Módulo →</button>
    </div>
  `;

  attachAudioEvents();
  updateAudioBarUI();
}

function setupSearch() {
  const input = document.getElementById('search-input');
  const resultsBox = document.getElementById('search-results');

  function stripHtml(html) {
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || '';
  }

  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    if (q.length < 2) {
      resultsBox.classList.add('hidden');
      resultsBox.innerHTML = '';
      return;
    }

    const matches = [];
    STUDY_TOPICS.forEach((topic) => {
      const fullText = stripHtml(
        topic.shortTitle + ' ' + topic.subtitle + ' ' + topic.intro + ' ' +
        topic.sections.map(s => s.heading + ' ' + s.body).join(' ') + ' ' +
        topic.fgvTraps.join(' ')
      ).toLowerCase();
      if (fullText.includes(q)) matches.push(topic);
    });

    if (matches.length === 0) {
      resultsBox.innerHTML = `<div class="p-3 text-xs font-semibold text-[#432f2e]/75">Nenhum conceito encontrado para "${input.value}".</div>`;
    } else {
      resultsBox.innerHTML = matches.map(m => `
        <button type="button" onclick="selectSearchedTopic('${m.id}', '${m.group}')" class="w-full text-left px-3.5 py-2.5 hover:bg-[#feefb8] border-b border-[#432f2e]/15 last:border-b-0 transition-colors">
          <div class="text-[11px] font-extrabold text-[#432f2e]">${m.moduleTitle} • ${m.discipline}</div>
          <div class="text-xs font-extrabold text-[#432f2e]">${m.shortTitle}</div>
          <div class="text-[11px] font-medium text-[#432f2e]/75 truncate">${m.subtitle}</div>
        </button>
      `).join('');
    }
    resultsBox.classList.remove('hidden');
  });

  document.addEventListener('click', (e) => {
    if (!input.contains(e.target) && !resultsBox.contains(e.target)) resultsBox.classList.add('hidden');
  });
}

window.selectSearchedTopic = function(topicId, group) {
  stopTeacherSpeech();
  currentView = 'study';
  activeGroup = group;
  activeTopicId = topicId;
  document.getElementById('search-results').classList.add('hidden');
  document.getElementById('search-input').value = '';
  renderAll();
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

window.toggleTopicComplete = function(topicId) {
  const idx = completedIds.indexOf(topicId);
  if (idx === -1) {
    completedIds.push(topicId);
    showToast('Excelente! Módulo marcado como concluído.', true);
  } else {
    completedIds.splice(idx, 1);
    showToast('Módulo desmarcado para nova revisão.', false);
  }
  saveProgress();
  renderAll();
};

window.handleQuizAnswer = function(topicId, qIdx, optIdx) {
  quizAnswers[`${topicId}-${qIdx}`] = optIdx;
  renderStudyContent();
};

window.navigateTopic = function(delta) {
  const groupTopics = getTopicsByGroup(activeGroup);
  const currentIdx = groupTopics.findIndex(t => t.id === activeTopicId);
  const nextIdx = currentIdx + delta;
  if (nextIdx >= 0 && nextIdx < groupTopics.length) {
    stopTeacherSpeech();
    activeTopicId = groupTopics[nextIdx].id;
    renderAll();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
};

function renderAll() {
  updateHeaderProgress();
  const timelineSection = document.getElementById('timeline-section');
  const homeContainer = document.getElementById('home-page-container');
  const studyContainer = document.getElementById('study-container');

  if (currentView === 'home') {
    timelineSection.classList.add('hidden');
    studyContainer.classList.add('hidden');
    homeContainer.classList.remove('hidden');
    homeContainer.classList.remove('animate-content');
    void homeContainer.offsetWidth;
    homeContainer.classList.add('animate-content');
  } else {
    homeContainer.classList.add('hidden');
    timelineSection.classList.remove('hidden');
    studyContainer.classList.remove('hidden');
    renderTimelineSVG();
    renderStudyContent();
  }
}

document.getElementById('reset-progress-btn').addEventListener('click', () => {
  completedIds = [];
  quizAnswers = {};
  saveProgress();
  renderAll();
  showToast('Seu progresso foi reiniciado.', false);
});

loadProgress();
setupSearch();
renderAll();

// =========================================================================
// CHECKLIST VERTICALIZADO COMPLETO DO EDITAL CRP-RJ 2026 (ABRIR E FECHAR)
// =========================================================================
const EDITAL_CHECKLIST_KEY = 'crprj_fgv_edital_checklist_v1';

const EDITAL_DATA = [
  {
    id: 'ed-portugues',
    group: 'GERAIS • MÓDULO I (15 QUESTÕES)',
    title: 'Língua Portuguesa',
    badgeClass: 'bg-[#c4dae8] text-[#432f2e]',
    topics: [
      '1. Interpretação e compreensão de texto: organização estrutural, coesão, coerência e intertextualidade',
      'Modos de organização discursiva: descrição, narração, exposição, argumentação e injunção',
      '2. Tipos textuais: informativo, normativo e didático; textos literários e não literários',
      'Estrutura da frase portuguesa: deslocamento, substituição, modificação e correção',
      'Norma culta, pontuação e sinais gráficos',
      '3. Organização sintática das frases: termos, orações, ordem direta/inversa e tipos de discurso',
      '4. Linguagem: registros, funções da linguagem e elementos dos atos de comunicação',
      'Estrutura e formação de palavras e formas de abreviação',
      'Classes de palavras (aspectos morfológicos, sintáticos, semânticos e textuais) e modalizadores',
      '5. Semântica: sentido próprio/figurado, sinônimos, antônimos, parônimos, hiperônimos, polissemia e ambiguidade',
      '6. Os dicionários: tipos e organização de verbetes',
      '7. Vocabulário: neologismos, arcaísmos, estrangeirismos, latinismos, ortografia e acentuação gráfica'
    ]
  },
  {
    id: 'ed-rlm',
    group: 'GERAIS • MÓDULO I (5 QUESTÕES)',
    title: 'Raciocínio Lógico',
    badgeClass: 'bg-[#c4dae8] text-[#432f2e]',
    topics: [
      '1. Lógica: proposições, conectivos, equivalências lógicas, quantificadores e predicados',
      '2. Conjuntos e suas operações; diagramas',
      '3. Números inteiros, racionais e reais e suas operações; porcentagem',
      '4. Proporcionalidade direta e inversa',
      '5. Medidas de comprimento, área, volume, massa e tempo',
      '6. Estrutura lógica de relações arbitrárias entre pessoas, lugares, objetos ou eventos',
      '7. Raciocínio verbal, matemático, sequencial, padrões, orientação espacial e temporal',
      '8. Compreensão de dados apresentados em gráficos e tabelas',
      '9. Problemas de lógica e raciocínio'
    ]
  },
  {
    id: 'ed-legislacao',
    group: 'GERAIS • MÓDULO I (10 QUESTÕES)',
    title: 'Legislação Institucional e Ética (27 Normas do Edital)',
    badgeClass: 'bg-[#c4dae8] text-[#432f2e]',
    topics: [
      '1. Lei nº 5.766/1971: criação, natureza jurídica, finalidade e competências do CFP e CRPs',
      '2. Decreto nº 79.822/1977: regulamentação da Lei nº 5.766/1971',
      '3. Lei nº 4.119/1962: regulamentação da profissão de psicólogo',
      '4. Regimento Interno do Conselho Federal de Psicologia (CFP)',
      '5. Regimento Interno do CRP-RJ',
      '6. Código de Ética Profissional do Psicólogo (Resolução CFP nº 010/2005)',
      '7. Código de Processamento Disciplinar (CPD) do Sistema Conselhos de Psicologia',
      '8. Resolução CFP nº 010/2017 (Política de Orientação e Fiscalização)',
      '9. Resolução CFP nº 001/2009 (alterada pela 005/2010): registro documental / prontuários',
      '10. Resolução CFP nº 006/2019: elaboração de documentos escritos (5 tipos)',
      '11. Resolução CFP nº 013/2022: diretrizes e deveres para o exercício da psicoterapia',
      '12. Resolução CFP nº 009/2024: exercício profissional mediado por TDICs (on-line)',
      '13. Resolução CFP nº 007/2023: caráter laico da prática psicológica',
      '14. Nota Técnica CFP nº 01/2022: uso profissional das redes sociais e publicidade',
      '15. Resolução CFP nº 031/2022: Avaliação Psicológica e SATEPSI',
      '16. Resolução CFP nº 008/2025: Avaliação Psicológica em concursos públicos',
      '17. Resolução CFP nº 016/2019: registro/cadastro de Pessoas Jurídicas e Responsável Técnico',
      '18. Resolução CFP nº 023/2022: registro de especialista e especialidades da Psicologia',
      '19. Lei nº 11.788/2008: Lei do Estágio',
      '20. Resolução CFP nº 005/2025: orientação, supervisão e coordenação de estágio',
      '21. Nota Técnica CFP nº 31/2024: acompanhamento de estágios obrigatórios',
      '22. ECA (Lei nº 8.069/1990): sigilo, quebra de sigilo e notificação compulsória',
      '23. Estatuto da Pessoa Idosa (10.741/2003) e da Pessoa com Deficiência (13.146/2015): proteção e violências',
      '24. Resolução CFP nº 017/2022: parâmetros de saúde e Cálculo de Hora-Assistencial',
      '25. Resolução CFP nº 001/2019: perícia psicológica no contexto do trânsito',
      '26. Resolução CRP-RJ nº 002/2022 (COMSCC)',
      '27. Lei nº 13.140/2015: Lei de Mediação de conflitos'
    ]
  },
  {
    id: 'ed-especificos',
    group: 'ESPECÍFICOS • MÓDULO II (30 QUESTÕES)',
    title: 'Conhecimentos Específicos — Agente Administrativo',
    badgeClass: 'bg-[#feefb8] text-[#432f2e] border border-[#432f2e]/20',
    topics: [
      '1. Noções de Administração: funções administrativas (PODC), estruturas, eficiência e eficácia',
      '2. Rotinas e procedimentos administrativos: controle de documentos, relatórios, agendas, reuniões e prazos',
      '3. Atendimento ao Público: presencial, telefônico, digital, acessibilidade e resolução de conflitos',
      '4. Gestão Documental e Arquivologia: protocolo, fases do arquivo, métodos de arquivamento e guarda',
      '5. Redação Oficial: ofícios, e-mails, atas, comunicados e Manual de Redação da Presidência',
      '6. Noções de Administração Pública: direta e indireta, atos administrativos e serviços públicos',
      '7. Gestão de Materiais e Patrimônio: estoque, almoxarifado, inventário e tombamento',
      '8. Administração Financeira e Contratações: receitas, despesas, pagamentos e Lei nº 14.133/2021',
      '9. Informática Aplicada: editores de texto, planilhas, apresentações, e-mail, navegadores e segurança digital',
      '10. Apoio às Atividades dos Conselhos: inscrição, atualização cadastral, orientação e fiscalização'
    ]
  }
];

let editalChecked = {};
let openAccordions = new Set(['ed-portugues']);

function loadEditalChecklist() {
  try {
    const raw = localStorage.getItem(EDITAL_CHECKLIST_KEY);
    if (raw) editalChecked = JSON.parse(raw) || {};
  } catch (e) {
    editalChecked = {};
  }
}

function saveEditalChecklist() {
  try {
    localStorage.setItem(EDITAL_CHECKLIST_KEY, JSON.stringify(editalChecked));
  } catch (e) {}
}

window.toggleAccordion = function(id) {
  if (openAccordions.has(id)) openAccordions.delete(id);
  else openAccordions.add(id);
  renderEditalChecklist();
};

window.toggleAllAccordions = function(open) {
  if (open) EDITAL_DATA.forEach(item => openAccordions.add(item.id));
  else openAccordions.clear();
  renderEditalChecklist();
};

window.toggleEditalTopic = function(key) {
  editalChecked[key] = !editalChecked[key];
  saveEditalChecklist();
  renderEditalChecklist();
};

function renderEditalChecklist() {
  const container = document.getElementById('edital-accordion-container');
  const progressText = document.getElementById('checklist-progress-text');
  const progressBar = document.getElementById('checklist-progress-bar');
  if (!container) return;

  let totalTopics = 0;
  let checkedTopics = 0;

  container.innerHTML = EDITAL_DATA.map(subject => {
    const subTotal = subject.topics.length;
    let subDone = 0;
    subject.topics.forEach((_, idx) => {
      if (editalChecked[`${subject.id}-${idx}`]) subDone++;
    });

    totalTopics += subTotal;
    checkedTopics += subDone;

    const isOpen = openAccordions.has(subject.id);

    const topicsHtml = subject.topics.map((topic, idx) => {
      const key = `${subject.id}-${idx}`;
      const isChecked = !!editalChecked[key];
      return `
        <label class="checklist-label ${isChecked ? 'is-checked' : ''}">
          <input type="checkbox" ${isChecked ? 'checked' : ''} onchange="toggleEditalTopic('${key}')" />
          <span class="text-xs sm:text-sm font-semibold text-[#432f2e] leading-snug">${topic}</span>
        </label>
      `;
    }).join('');

    return `
      <div class="accordion-item ${isOpen ? 'is-open' : ''}">
        <button type="button" class="accordion-header" onclick="toggleAccordion('${subject.id}')">
          <div class="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-3">
            <span class="px-2.5 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wider w-fit ${subject.badgeClass}">
              ${subject.group}
            </span>
            <h4 class="text-sm sm:text-base font-extrabold text-[#432f2e]">${subject.title}</h4>
          </div>
          <div class="flex items-center gap-3 shrink-0">
            <span class="font-mono text-xs font-extrabold text-[#432f2e]/80 bg-[#feefb8]/60 border border-[#432f2e]/15 px-2.5 py-1 rounded-lg">
              ${subDone}/${subTotal}
            </span>
            <svg class="accordion-chevron w-5 h-5 text-[#432f2e]" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </button>
        <div class="accordion-body">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            ${topicsHtml}
          </div>
        </div>
      </div>
    `;
  }).join('');

  if (progressText && progressBar) {
    const pct = totalTopics > 0 ? Math.round((checkedTopics / totalTopics) * 100) : 0;
    progressText.textContent = `${checkedTopics}/${totalTopics} (${pct}%)`;
    progressBar.style.width = `${pct}%`;
  }
}

loadEditalChecklist();
renderEditalChecklist();
