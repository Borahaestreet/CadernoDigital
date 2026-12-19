/* ============================================================================
   CADERNO DIGITAL - BANCO CENTRAL DO BRASIL (BANCA FGV)
   Arquivo: app.js (Lógica, Renderização, Busca, Progresso e Áudio)
   ============================================================================ */

const STUDY_TOPICS = [
  // =========================================================================
  // MÓDULO I: CONHECIMENTOS BÁSICOS (5 MÓDULOS)
  // =========================================================================
  {
    id: 'bcb-bas1-port-ingles',
    group: 'basicos',
    stepNumber: 'B1',
    moduleTitle: 'Módulo I • Básico 01',
    shortTitle: 'Português & Inglês',
    subtitle: 'Semântica FGV, Reescrita de Períodos, Coesão e Inglês Financeiro',
    discipline: 'Língua Portuguesa e Inglesa',
    level: 'Núcleo Comum Obrigatório',
    estimatedTime: '60 min de leitura ativa',
    fgvWeight: 'Altíssima incidência (Principal filtro eliminatório da banca FGV)',
    intro: `
      <p class="leading-relaxed text-[#432f2e]/90">
        Nas provas do Banco Central organizadas pela <span class="term-hl">FGV</span>, a disciplina de <span class="term-hl">Língua Portuguesa</span> avalia com rigor lógico-semântico a capacidade do candidato de interpretar textos densos, reconhecer <span class="term-hl">alterações de sentido na reescrita de frases</span>, dominar a regência, a crase, a pontuação e o valor argumentativo dos <span class="term-hl">conectivos (conjunções e preposições)</span>.
      </p>
      <p class="leading-relaxed text-[#432f2e]/90 mt-3">
        Em <span class="term-hl">Língua Inglesa</span>, os textos provêm de relatórios de bancos centrais internacionais (Federal Reserve, BCE, BIS), do FMI e de periódicos financeiros (<em>The Economist</em>, <em>Financial Times</em>), cobrando <span class="term-hl">compreensão inferencial</span>, terminologia monetária e bancária e conectivos de contraste.
      </p>
    `,
    sections: [
      {
        id: 'b1-sec1',
        heading: '1. Língua Portuguesa na FGV: Reescrita, Conectivos e Tipologias Textuais',
        body: `
          <ul class="space-y-2 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">Critério Duplo da Reescrita FGV:</span> Para que uma reescrita seja correta, ela precisa preservar simultaneamente a <span class="term-hl">correção gramatical</span> (norma culta) e o <span class="term-hl">sentido lógico original</span>. Alterar a voz verbal sem manter o agente, trocar uma conjunção concessiva por causal ou mudar o modo indicativo (certeza) para subjuntivo (hipótese) invalida a opção.</li>
            <li><span class="term-hl">Conjunções Subordinativas e Coordenativas:</span> Domine as substituições equivalentes: <span class="term-hl">Concessivas</span> (<em>embora, conquanto, malgrado, posto que, ainda que</em> + subjuntivo); <span class="term-hl">Causais</span> (<em>visto que, já que, porquanto, uma vez que, haja vista que</em>); <span class="term-hl">Consecutivas</span> (<em>de modo que, tanto que, de sorte que</em>); <span class="term-hl">Proporcionais</span> (<em>à proporção que, à medida que</em>, lembrando que "na medida em que" tem valor causal, nunca proporcional!); e <span class="term-hl">Condicionais</span> (<em>caso, desde que, contanto que, a menos que</em>).</li>
            <li><span class="term-hl">Tipologias Textuais na FGV:</span> <span class="term-hl">Dissertativo-Expositivo</span> apresenta informações e conceitos técnicos sem defender ponto de vista opinativo; <span class="term-hl">Dissertativo-Argumentativo</span> sustenta uma tese com juízo de valor e argumentos; <span class="term-hl">Descritivo</span> retrata propriedades estáticas (predomínio de substantivos, adjetivos e verbos de estado); <span class="term-hl">Narrativo</span> relata progressão temporal de fatos; e <span class="term-hl">Injuntivo</span> instrui ou ordena comportamentos (manuais, normativos do BCB).</li>
            <li><span class="term-hl">Coesão Referencial (Anáfora x Catáfora):</span> <span class="term-hl">Esse/Isso</span> retomam elemento já mencionado no texto (<span class="term-hl">anáfora</span>); <span class="term-hl">Este/Isto</span> apontam para informação que ainda será apresentada (<span class="term-hl">catáfora</span>) ou retomam o termo mais próximo em uma enumeração.</li>
          </ul>
        `
      },
      {
        id: 'b1-sec2',
        heading: '2. Língua Inglesa: Vocabulário de Bancos Centrais e Linking Words',
        body: `
          <ul class="space-y-2 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">Terminologia Monetária e Financeira Essencial:</span> <em>Monetary policy tightening</em> (aperto monetário / elevação de juros); <em>Quantitative easing (QE)</em> (afrouxamento quantitativo / compra de ativos pelo banco central); <em>Reserve requirements</em> (depósitos compulsórios); <em>Exchange rate peg</em> (câmbio fixo/atrelado); <em>Floating exchange rate</em> (câmbio flutuante); <em>Default</em> (inadimplência/calote); <em>Yield curve</em> (curva de juros); <em>Benchmark interest rate</em> (taxa básica de juros, como a SELIC); e <em>Core inflation</em> (núcleo da inflação, que exclui itens voláteis como alimentos e energia).</li>
            <li><span class="term-hl">Falsos Cognatos Clássicos:</span> <em>Policy</em> (política/diretriz institucional, e não polícia); <em>Eventually</em> (finalmente/por fim, e não eventualmente); <em>Actually</em> (na verdade, e não atualmente); <em>Comprehensive</em> (abrangente/completo); <em>Assets</em> (ativos financeiros/patrimoniais); e <em>Liabilities</em> (passivos/obrigações).</li>
            <li><span class="term-hl">Conectivos de Virada Argumentativa:</span> <em>However, Nevertheless, Nonetheless, Yet</em> (contudo/entretanto); <em>Whereas, While</em> (enquanto/ao passo que); <em>Despite, In spite of</em> (apesar de); e <em>Thereby, Thus, Hence</em> (desse modo/portanto).</li>
          </ul>
        `
      }
    ],
    svgDiagramTitle: 'Mapa Semântico FGV: Conectivos Lógicos (PT/EN) e Vocabulário Monetário',
    svgDiagram: `
      <svg viewBox="0 0 840 220" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e] p-2">
        <text x="420" y="24" text-anchor="middle" fill="#feefb8" font-size="13" font-weight="800">EQUIVALÊNCIA DE CONECTIVOS &amp; VOCABULÁRIO MONETÁRIO (PORTUGUÊS E INGLÊS)</text>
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
        <text x="419" y="64" text-anchor="middle" fill="#c4dae8" font-size="11.5" font-weight="800">CAUSA VS. PROPORÇÃO</text>
        <line x1="306" y1="74" x2="532" y2="74" stroke="#c4dae8" stroke-opacity="0.25" />
        <text x="308" y="95" fill="#c4dae8" font-size="10.5" font-weight="800">Causa:</text>
        <text x="348" y="95" fill="#fffdf7" font-size="10" font-weight="600">Visto que, já que, porquanto,</text>
        <text x="308" y="109" fill="#fffdf7" font-size="10" font-weight="600">na medida em que (Because / Since).</text>
        <text x="308" y="135" fill="#feefb8" font-size="10.5" font-weight="800">Proporção:</text>
        <text x="368" y="135" fill="#fffdf7" font-size="10" font-weight="600">À medida que, à proporção</text>
        <text x="308" y="149" fill="#fffdf7" font-size="10" font-weight="600">que (As / The more... the more).</text>
        <text x="308" y="182" fill="#c4dae8" font-size="9.5" font-weight="700">Nunca misture "na medida em que" com "à medida que".</text>
        <rect x="564" y="42" width="255" height="162" rx="10" fill="#2f201f" stroke="#feefb8" stroke-width="1.6" />
        <text x="691" y="64" text-anchor="middle" fill="#feefb8" font-size="11.5" font-weight="800">GLOSSÁRIO BANCO CENTRAL</text>
        <line x1="578" y1="74" x2="804" y2="74" stroke="#feefb8" stroke-opacity="0.25" />
        <text x="580" y="95" fill="#c4dae8" font-size="10" font-weight="800">• Tightening / Hawkish:</text>
        <text x="695" y="95" fill="#fffdf7" font-size="10" font-weight="600">Alta de juros.</text>
        <text x="580" y="117" fill="#c4dae8" font-size="10" font-weight="800">• Easing / Dovish:</text>
        <text x="678" y="117" fill="#fffdf7" font-size="10" font-weight="600">Corte de juros.</text>
        <text x="580" y="139" fill="#c4dae8" font-size="10" font-weight="800">• Core Inflation:</text>
        <text x="665" y="139" fill="#fffdf7" font-size="10" font-weight="600">Núcleo da inflação.</text>
        <text x="580" y="161" fill="#c4dae8" font-size="10" font-weight="800">• Assets / Liabilities:</text>
        <text x="688" y="161" fill="#fffdf7" font-size="10" font-weight="600">Ativos / Passivos.</text>
        <text x="580" y="183" fill="#feefb8" font-size="9.5" font-weight="700">Essencial para textos de economia em inglês.</text>
      </svg>
    `,
    fgvTraps: [
      'A locução "posto que" possui valor CONCESSIVO (equivale a "embora"), e NÃO causal. Já "porquanto" possui valor CAUSAL ou EXPLICATIVO (equivale a "porque / visto que").',
      'Regência verbal favorita da FGV: "visar" no sentido de almejar/objetivar é transitivo indireto com preposição A ("O Copom visa à estabilidade de preços"); "implicar" no sentido de acarretar é transitivo direto, sem preposição ("A alta da Selic implica encarecimento do crédito").',
      'Em textos de bancos centrais em inglês, "hawkish" designa postura rígida de combate à inflação (tendência a subir juros), enquanto "dovish" designa postura acomodatícia voltada ao estímulo econômico (tendência a cortar juros).'
    ],
    quiz: [
      {
        question: '(Estilo FGV) Considere o período: "Na medida em que as expectativas de inflação se desancoraram, o Comitê de Política Monetária elevou a taxa básica de juros." Assinale a opção em que a substituição da locução sublinhada preserva o sentido lógico original e a correção gramatical.',
        options: ['À medida que', 'Visto que', 'Conquanto', 'Ainda que'],
        correctIndex: 1,
        explanation: 'Correta: B. A locução "na medida em que" possui valor CAUSAL (equivale a "visto que / já que / uma vez que"). A locução "à medida que" expressa proporção, e "conquanto / ainda que" expressam concessão.'
      },
      {
        question: '(Estilo FGV - English) In central bank communications, the statement "Despite a temporary decline in headline inflation, persistent core inflation pressures prompted the monetary authority to maintain a hawkish stance" indicates that the central bank:',
        options: [
          'Cut interest rates immediately due to falling headline inflation.',
          'Maintained a strict anti-inflationary posture because underlying inflation remained persistent, even though overall inflation fell temporarily.',
          'Abandoned its inflation target to stimulate short-term employment.',
          'Increased reserve requirements to reduce commercial bank assets.'
        ],
        correctIndex: 1,
        explanation: 'Correta: B. "Despite" (apesar de) introduz o contraste entre a queda temporária da inflação cheia ("headline inflation") e a persistência do núcleo da inflação ("core inflation"), levando a autoridade monetária a manter uma postura rígida contra a inflação ("hawkish stance").'
      }
    ]
  },
  {
    id: 'bcb-bas2-rlm-est-matfin',
    group: 'basicos',
    stepNumber: 'B2',
    moduleTitle: 'Módulo I • Básico 02',
    shortTitle: 'RLM, Est. & Mat. Fin.',
    subtitle: 'Lógica, Estatística Inferencial e Matemática Financeira (Juros e VPL)',
    discipline: 'Raciocínio Lógico, Estatística e Mat. Financeira',
    level: 'Núcleo Comum + Quantitativo',
    estimatedTime: '65 min de leitura ativa',
    fgvWeight: 'Altíssima incidência (Juros Compostos, Taxas Equivalentes, Lógica e Normal)',
    intro: `
      <p class="leading-relaxed text-[#432f2e]/90">
        No concurso do Banco Central, o eixo quantitativo reúne três frentes: <span class="term-hl">Raciocínio Lógico-Matemático</span> (proposições, negações, equivalências, análise combinatória e probabilidade), <span class="term-hl">Estatística</span> (medidas de posição e dispersão, correlação, regressão linear e distribuição normal) e <span class="term-hl">Matemática Financeira</span> (juros simples e compostos, taxas nominal, efetiva e equivalente, descontos, sistemas de amortização SAC/Price e avaliação de investimentos com VPL e TIR).
      </p>
    `,
    sections: [
      {
        id: 'b2-sec1',
        heading: '1. Matemática Financeira: Capitalização, Taxas Equivalentes, SAC vs. Price e VPL',
        body: `
          <ul class="space-y-2 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">Juros Simples vs. Juros Compostos:</span> Nos Juros Simples, a taxa incide apenas sobre o capital inicial: <span class="term-hl">M = C · (1 + i · n)</span> (taxas proporcionais são equivalentes). Nos Juros Compostos, os juros de cada período incorporam-se ao capital (<span class="term-hl">M = C · (1 + i)ⁿ</span>), exigindo o cálculo de <span class="term-hl">Taxas Equivalentes</span> pela fórmula <span class="term-hl">(1 + i_anual) = (1 + i_mensal)¹²</span>.</li>
            <li><span class="term-hl">Taxa Nominal vs. Taxa Efetiva vs. Taxa Real (Equação de Fisher):</span> A <span class="term-hl">Taxa Nominal</span> tem unidade de tempo diferente do período de capitalização (ex: 12% ao ano capitalizados mensalmente → divide-se proporcionalmente para achar a taxa efetiva mensal de 1%, que corresponde a 12,68% ao ano efetivos). A <span class="term-hl">Taxa Real (r)</span> desconta a inflação (π) da taxa aparente/nominal efetiva (i) pela Equação de Fisher: <span class="term-hl">(1 + i) = (1 + r) · (1 + π)</span>.</li>
            <li><span class="term-hl">Sistemas de Amortização (SAC vs. Tabela Price):</span> No <span class="term-hl">SAC (Sistema de Amortização Constante)</span>, a cota de amortização é fixa (<span class="term-hl">A = Saldo Devedor / n</span>), fazendo com que os juros e as prestações <span class="term-hl">decresçam linearmente</span> (em progressão aritmética) ao longo do tempo. Na <span class="term-hl">Tabela Price (Sistema Francês)</span>, as <span class="term-hl">prestações são constantes</span>, enquanto os juros são decrescentes e a amortização é crescente.</li>
            <li><span class="term-hl">Valor Presente Líquido (VPL) e Taxa Interna de Retorno (TIR):</span> O <span class="term-hl">VPL</span> traz todos os fluxos de caixa futuros a valor presente descontados pela Taxa Mínima de Atratividade (TMA) e subtrai o investimento inicial: se <span class="term-hl">VPL &gt; 0</span>, o projeto cria valor e deve ser aceito (nesse caso, <span class="term-hl">TIR &gt; TMA</span>).</li>
          </ul>
        `
      },
      {
        id: 'b2-sec2',
        heading: '2. Lógica Proposicional, Probabilidade e Estatística Descritiva/Inferencial',
        body: `
          <ul class="space-y-2 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">Regras de Ouro da Lógica FGV:</span> A condicional <span class="term-hl">p → q</span> ("Se p, então q") só é falsa quando p é Verdadeira e q é Falsa. Sua negação é <span class="term-hl">p ∧ ~q</span> ("p e não q"), e suas equivalências são a contrapositiva <span class="term-hl">~q → ~p</span> e a disjuntiva <span class="term-hl">~p ∨ q</span>.</li>
            <li><span class="term-hl">Medidas Estatísticas e Distribuição Normal:</span> A <span class="term-hl">Mediana</span> é o valor central do rol ordenado (robusta contra valores extremos), enquanto a <span class="term-hl">Média</span> é sensível a outliers. O <span class="term-hl">Coeficiente de Variação (CV = σ / μ)</span> compara a dispersão relativa entre ativos ou séries com médias distintas. Na <span class="term-hl">Distribuição Normal</span> (<span class="term-hl">Z = (X - μ) / σ</span>), cerca de <span class="term-hl">68%</span> dos dados situam-se em μ ± 1σ, <span class="term-hl">95%</span> em μ ± 2σ e <span class="term-hl">99,7%</span> em μ ± 3σ.</li>
            <li><span class="term-hl">Correlação Linear de Pearson (r) e Regressão:</span> O coeficiente <em>r</em> varia de <span class="term-hl">-1 a +1</span> (mede apenas associação linear, não causalidade!). O <span class="term-hl">Coeficiente de Determinação (R²)</span> indica a proporção da variância da variável dependente Y explicada pela variável independente X.</li>
          </ul>
        `
      }
    ],
    svgDiagramTitle: 'Fórmulas Essenciais: Matemática Financeira (Fisher, SAC, Price) & Estatística',
    svgDiagram: `
      <svg viewBox="0 0 840 220" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e] p-2">
        <text x="420" y="24" text-anchor="middle" fill="#feefb8" font-size="13" font-weight="800">EQUAÇÕES DE ALTA INCIDÊNCIA: MATEMÁTICA FINANCEIRA &amp; ESTATÍSTICA (FGV)</text>
        <rect x="20" y="42" width="255" height="162" rx="10" fill="#2f201f" stroke="#feefb8" stroke-width="1.6" />
        <text x="147" y="64" text-anchor="middle" fill="#feefb8" font-size="11.5" font-weight="800">JUROS &amp; TAXA REAL (FISHER)</text>
        <line x1="34" y1="74" x2="260" y2="74" stroke="#feefb8" stroke-opacity="0.25" />
        <text x="36" y="96" fill="#c4dae8" font-size="10.5" font-weight="800">Juros Compostos:</text>
        <text x="36" y="111" fill="#fffdf7" font-size="10.5" font-weight="700">M = C · (1 + i)ⁿ</text>
        <text x="36" y="135" fill="#c4dae8" font-size="10.5" font-weight="800">Equação de Fisher (Taxa Real r):</text>
        <text x="36" y="151" fill="#feefb8" font-size="11" font-weight="800">(1 + i_aparente) = (1 + r) · (1 + π)</text>
        <text x="36" y="182" fill="#e5dcc5" font-size="9.5">Nunca subtraia diretamente i - π!</text>
        <rect x="292" y="42" width="255" height="162" rx="10" fill="#2f201f" stroke="#c4dae8" stroke-width="1.6" />
        <text x="419" y="64" text-anchor="middle" fill="#c4dae8" font-size="11.5" font-weight="800">AMORTIZAÇÃO: SAC VS. PRICE</text>
        <line x1="306" y1="74" x2="532" y2="74" stroke="#c4dae8" stroke-opacity="0.25" />
        <text x="308" y="96" fill="#feefb8" font-size="10.5" font-weight="800">SAC (Amortização Constante):</text>
        <text x="308" y="111" fill="#fffdf7" font-size="10" font-weight="600">• Amortização fixa = SD₀ / n</text>
        <text x="308" y="125" fill="#fffdf7" font-size="10" font-weight="600">• Prestações e juros decrescentes.</text>
        <text x="308" y="149" fill="#c4dae8" font-size="10.5" font-weight="800">PRICE (Prestação Constante):</text>
        <text x="308" y="164" fill="#fffdf7" font-size="10" font-weight="600">• Prestação fixa (PMT constante)</text>
        <text x="308" y="178" fill="#fffdf7" font-size="10" font-weight="600">• Amortização cresce / Juros caem.</text>
        <rect x="564" y="42" width="255" height="162" rx="10" fill="#2f201f" stroke="#feefb8" stroke-width="1.6" />
        <text x="691" y="64" text-anchor="middle" fill="#feefb8" font-size="11.5" font-weight="800">ESTATÍSTICA &amp; LÓGICA</text>
        <line x1="578" y1="74" x2="804" y2="74" stroke="#feefb8" stroke-opacity="0.25" />
        <text x="580" y="96" fill="#c4dae8" font-size="10.5" font-weight="800">Padronização Normal:</text>
        <text x="580" y="111" fill="#fffdf7" font-size="10.5" font-weight="700">Z = (X - μ) / σ  (±2σ ≈ 95%)</text>
        <text x="580" y="135" fill="#c4dae8" font-size="10.5" font-weight="800">Coeficiente de Variação:</text>
        <text x="580" y="150" fill="#fffdf7" font-size="10.5" font-weight="700">CV = σ / μ (Dispersão relativa)</text>
        <text x="580" y="174" fill="#feefb8" font-size="10" font-weight="800">Negação de (p → q): p e ~q</text>
        <text x="580" y="189" fill="#e5dcc5" font-size="9.5">Equivalência de (p → q): ~q → ~p</text>
      </svg>
    `,
    fgvTraps: [
      'Na Equação de Fisher, se um título rende 15,5% ao ano (taxa aparente) e a inflação do período foi de 5% ao ano, a taxa real NÃO é 10,5%! A conta exata é: (1 + r) = 1,155 / 1,05 = 1,10 → taxa real de 10% ao ano.',
      'Em Desconto Comercial Simples ("por fora"), o desconto incide sobre o Valor Nominal (N) do título: Dc = N · i · n, e o Valor Atual Comercial é Ac = N · (1 - i · n). Já no Desconto Racional ("por dentro"), o desconto incide sobre o Valor Atual (Ar): N = Ar · (1 + i · n).',
      'Na Lógica Proposicional, a negação de "Todo título público é livre de risco" NÃO é "Nenhum título público é livre de risco", mas sim "Algum título público não é livre de risco" (ou "Existe pelo menos um título público que não é livre de risco").'
    ],
    quiz: [
      {
        question: '(Estilo FGV) Um investidor aplicou capital em um título público que proporcionou rendimento nominal (aparente) de 14,4% em determinado ano. Sabendo que a inflação medida pelo IPCA nesse mesmo período foi de 4,0%, assinale a opção que indica a taxa real de juros obtida na operação.',
        options: ['10,4%', '10,0%', '9,6%', '11,2%'],
        correctIndex: 1,
        explanation: 'Correta: B. Pela Equação de Fisher, (1 + i_aparente) = (1 + r) · (1 + π). Substituindo os valores: 1,144 = (1 + r) · 1,04 → (1 + r) = 1,144 / 1,04 = 1,10 → r = 0,10 ou 10,0% ao ano.'
      },
      {
        question: '(Estilo FGV) Em um financiamento habitacional de R$ 240.000,00 contratado pelo Sistema de Amortização Constante (SAC) em 120 parcelas mensais, à taxa de juros de 1% ao mês, o valor da primeira e da segunda prestações serão, respectivamente:',
        options: ['R$ 4.400,00 e R$ 4.380,00.', 'R$ 4.400,00 e R$ 4.400,00.', 'R$ 2.000,00 e R$ 1.980,00.', 'R$ 4.200,00 e R$ 4.180,00.'],
        correctIndex: 0,
        explanation: 'Correta: A. No SAC, a amortização mensal é constante: A = R$ 240.000 / 120 = R$ 2.000,00. No mês 1, os juros incidem sobre R$ 240.000 (1% = R$ 2.400,00), logo Prestação 1 = R$ 2.000 + R$ 2.400 = R$ 4.400,00. Após pagar a 1ª parcela, o saldo devedor cai para R$ 238.000,00; no mês 2, os juros são 1% de R$ 238.000 = R$ 2.380,00, logo Prestação 2 = R$ 2.000 + R$ 2.380 = R$ 4.380,00.'
      }
    ]
  },
  {
    id: 'bcb-bas3-const-adm',
    group: 'basicos',
    stepNumber: 'B3',
    moduleTitle: 'Módulo I • Básico 03',
    shortTitle: 'Constitucional & Adm.',
    subtitle: 'Ordem Econômica (Art. 170-192 CF), Regime Autárquico Especial e Lei 14.133/2021',
    discipline: 'Direito Constitucional e Administrativo',
    level: 'Núcleo Comum Obrigatório',
    estimatedTime: '60 min de leitura ativa',
    fgvWeight: 'Altíssima incidência (Natureza Jurídica do BCB, Poderes, Atos e Licitações)',
    intro: `
      <p class="leading-relaxed text-[#432f2e]/90">
        Como autarquia federal de natureza especial dotada de autonomia técnica, operacional, administrativa e financeira (LC nº 179/2021), o Banco Central do Brasil submete-se integralmente ao regime jurídico de Direito Público. A FGV cobra com intensidade a <span class="term-hl">Ordem Econômica e Financeira na Constituição (arts. 170 a 192)</span>, os <span class="term-hl">Direitos Fundamentais e Remédios Constitucionais</span>, o <span class="term-hl">Poder Normativo e de Polícia</span> da Administração, os <span class="term-hl">Atos Administrativos</span>, a <span class="term-hl">Lei nº 14.133/2021 (Licitações)</span> e a <span class="term-hl">Lei de Improbidade Administrativa</span>.
      </p>
    `,
    sections: [
      {
        id: 'b3-sec1',
        heading: '1. Ordem Econômica e Financeira (Arts. 170 a 192 da CF) e Competências da União',
        body: `
          <ul class="space-y-2 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">Competência Privativa da União (Art. 22, CF):</span> Compete privativamente à União legislar sobre <span class="term-hl">sistema monetário e de medidas</span>, títulos e garantias dos metais, <span class="term-hl">política de crédito, câmbio, seguros e transferência de valores</span>. Além disso, a competência da União para <span class="term-hl">emitir moeda</span> será exercida <span class="term-hl">exclusivamente pelo Banco Central</span> (art. 164, CF).</li>
            <li><span class="term-hl">Vedações Constitucionais ao Banco Central (Art. 164, §§ 1º e 2º, CF):</span> É <span class="term-hl">vedado ao Banco Central conceder, direta ou indiretamente, empréstimos ao Tesouro Nacional</span> e a qualquer órgão ou entidade que não seja instituição financeira (regra de ouro que impede o financiamento monetário direto do déficit fiscal!). Contudo, o BCB <span class="term-hl">pode comprar e vender títulos de emissão do Tesouro Nacional</span> no mercado secundário com o objetivo de regular a oferta de moeda ou a taxa de juros.</li>
            <li><span class="term-hl">Princípios da Ordem Econômica (Art. 170, CF):</span> Fundada na valorização do trabalho humano e na livre iniciativa, observa soberania nacional, propriedade privada, função social da propriedade, livre concorrência, defesa do consumidor, defesa do meio ambiente, redução das desigualdades regionais/sociais, busca do pleno emprego e tratamento favorecido para empresas de pequeno porte.</li>
          </ul>
        `
      },
      {
        id: 'b3-sec2',
        heading: '2. Direito Administrativo: Autarquia Especial, Poderes Administrativos e Licitações',
        body: `
          <ul class="space-y-2 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">Organização Administrativa e Autarquia Especial:</span> O Banco Central integra a <span class="term-hl">Administração Pública Indireta</span> como <span class="term-hl">Autarquia de Natureza Especial</span> (criada por lei específica, personalidade jurídica de direito público, patrimônio e receita próprios, ausência de vinculação a Ministério e ausência de tutela ou subordinação hierárquica). Seus servidores ocupam cargos efetivos regidos pelo regime estatutário (<span class="term-hl">Lei nº 8.112/1990</span>).</li>
            <li><span class="term-hl">Poderes da Administração:</span> <span class="term-hl">Poder Normativo/Regulamentar</span> (edição de Resoluções BCB e Instruções Normativas para fiel execução das leis financeiras, sem inovar na ordem jurídica criando direitos ou obrigações sem base legal); e <span class="term-hl">Poder de Polícia</span> (atividade estatal de condicionar e restringir o exercício de direitos individuais em prol do interesse público, como a supervisão prudencial de bancos, autorização de funcionamento e aplicação de sanções administrativas do SFN).</li>
            <li><span class="term-hl">Atos Administrativos e Lei nº 14.133/2021:</span> Lembre-se da distinção entre <span class="term-hl">Anulação</span> (por ilegalidade, feita pela Administração ou Judiciário, efeitos retroativos <em>ex tunc</em>) e <span class="term-hl">Revogação</span> (por conveniência e oportunidade sobre ato válido e discricionário, feita exclusivamente pela Administração, efeitos prospectivos <em>ex nunc</em>). Na Nova Lei de Licitações, destacam-se as modalidades <span class="term-hl">Pregão, Concorrência, Concurso, Leilão e Diálogo Competitivo</span>.</li>
          </ul>
        `
      }
    ],
    svgDiagramTitle: 'Regime Constitucional do Banco Central (Art. 164 CF) & Poderes Administrativos',
    svgDiagram: `
      <svg viewBox="0 0 840 215" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e] p-2">
        <text x="420" y="24" text-anchor="middle" fill="#feefb8" font-size="13" font-weight="800">ESTATUTO CONSTITUCIONAL DO BCB (ART. 164 CF) &amp; DIREITO ADMINISTRATIVO</text>
        <rect x="20" y="42" width="265" height="156" rx="10" fill="#2f201f" stroke="#feefb8" stroke-width="1.6" />
        <text x="152" y="64" text-anchor="middle" fill="#feefb8" font-size="11.5" font-weight="800">ART. 164 DA CONSTITUIÇÃO</text>
        <line x1="34" y1="74" x2="270" y2="74" stroke="#feefb8" stroke-opacity="0.25" />
        <text x="36" y="96" fill="#c4dae8" font-size="10.5" font-weight="800">• Monopólio de Emissão:</text>
        <text x="36" y="110" fill="#fffdf7" font-size="10" font-weight="600">União emite moeda exclusivamente</text>
        <text x="36" y="123" fill="#fffdf7" font-size="10" font-weight="600">por meio do Banco Central.</text>
        <text x="36" y="146" fill="#feefb8" font-size="10.5" font-weight="800">• Vedação Absoluta (§ 1º):</text>
        <text x="36" y="160" fill="#fffdf7" font-size="10" font-weight="600">Proibido emprestar dinheiro ao</text>
        <text x="36" y="173" fill="#fffdf7" font-size="10" font-weight="600">Tesouro Nacional (direta/indiretam.).</text>
        <rect x="300" y="42" width="255" height="156" rx="10" fill="#2f201f" stroke="#c4dae8" stroke-width="1.6" />
        <text x="427" y="64" text-anchor="middle" fill="#c4dae8" font-size="11.5" font-weight="800">OPEN MARKET &amp; CAIXA UNIÃO</text>
        <line x1="314" y1="74" x2="540" y2="74" stroke="#c4dae8" stroke-opacity="0.25" />
        <text x="316" y="96" fill="#feefb8" font-size="10.5" font-weight="800">• Títulos Públicos (§ 2º):</text>
        <text x="316" y="110" fill="#fffdf7" font-size="10" font-weight="600">BCB pode comprar e vender títulos</text>
        <text x="316" y="123" fill="#fffdf7" font-size="10" font-weight="600">do Tesouro para regular moeda/juros.</text>
        <text x="316" y="146" fill="#feefb8" font-size="10.5" font-weight="800">• Conta Única (§ 3º):</text>
        <text x="316" y="160" fill="#fffdf7" font-size="10" font-weight="600">Disponibilidades de caixa da União</text>
        <text x="316" y="173" fill="#fffdf7" font-size="10" font-weight="600">ficam depositadas no Banco Central.</text>
        <rect x="570" y="42" width="250" height="156" rx="10" fill="#2f201f" stroke="#feefb8" stroke-width="1.6" />
        <text x="695" y="64" text-anchor="middle" fill="#feefb8" font-size="11.5" font-weight="800">AUTARQUIA ESPECIAL</text>
        <line x1="584" y1="74" x2="806" y2="74" stroke="#feefb8" stroke-opacity="0.25" />
        <text x="586" y="96" fill="#fffdf7" font-size="10" font-weight="600">• Criada por lei específica.</text>
        <text x="586" y="116" fill="#fffdf7" font-size="10" font-weight="600">• Sem subordinação hierárquica.</text>
        <text x="586" y="136" fill="#fffdf7" font-size="10" font-weight="600">• Mandatos fixos e não coincidentes</text>
        <text x="594" y="149" fill="#fffdf7" font-size="10" font-weight="600">da Diretoria Colegiada (LC 179/21).</text>
        <text x="586" y="174" fill="#c4dae8" font-size="10" font-weight="800">Servidores: Regime Estatutário.</text>
      </svg>
    `,
    fgvTraps: [
      'Pegadinha clássica do art. 164 da CF: O Banco Central NÃO pode comprar títulos diretamente do Tesouro Nacional no mercado primário (pois isso equivaleria a emprestar dinheiro ao Tesouro), mas PODE comprar e vender títulos do Tesouro no mercado secundário (open market) para regular a liquidez e a taxa de juros.',
      'Diferente das disponibilidades de caixa da União (que ficam depositadas obrigatoriamente no Banco Central), as disponibilidades de caixa dos Estados, Distrito Federal, Municípios e órgãos/empresas por eles controlados devem ser depositadas em INSTITUIÇÕES FINANCEIRAS OFICIAIS, ressalvados os casos previstos em lei (art. 164, § 3º, CF).',
      'As Agências Reguladoras e o Banco Central possuem autonomia administrativa e ausência de subordinação hierárquica, mas seus atos administrativos estão sujeitos ao controle de legalidade pelo Poder Judiciário e ao controle externo pelo Congresso Nacional com auxílio do Tribunal de Contas da União (TCU).'
    ],
    quiz: [
      {
        question: '(Estilo FGV) Diante de um déficit orçamentário momentâneo da União, determinado gestor sugeriu que o Banco Central do Brasil concedesse empréstimo direto de curto prazo ao Tesouro Nacional para cobrir despesas correntes. À luz do art. 164 da Constituição Federal, tal operação é:',
        options: [
          'Permitida, desde que autorizada por Resolução do Conselho Monetário Nacional.',
          'Permitida, desde que o empréstimo seja quitado dentro do mesmo exercício financeiro.',
          'Expressamente vedada pela Constituição Federal, que proíbe ao Banco Central conceder, direta ou indiretamente, empréstimos ao Tesouro Nacional.',
          'Permitida apenas mediante compra direta de títulos públicos no leilão primário do Tesouro.'
        ],
        correctIndex: 2,
        explanation: 'Correta: C. O art. 164, § 1º, da Constituição Federal proíbe terminantemente ao Banco Central conceder, direta ou indiretamente, empréstimos ao Tesouro Nacional e a qualquer órgão ou entidade que não seja instituição financeira.'
      },
      {
        question: '(Estilo FGV) Nos termos do art. 164, § 3º, da Constituição Federal, as disponibilidades de caixa da União serão depositadas no Banco Central do Brasil, ao passo que as disponibilidades de caixa dos Estados, do Distrito Federal, dos Municípios e dos órgãos ou empresas do Poder Público e das empresas por ele controladas serão depositadas:',
        options: [
          'Exclusivamente no Banco Central do Brasil.',
          'Em instituições financeiras oficiais, ressalvados os casos previstos em lei.',
          'Livremente em qualquer instituição financeira privada escolhida por decreto estadual ou municipal.',
          'Na Caixa Econômica Federal, sem qualquer exceção legal.'
        ],
        correctIndex: 1,
        explanation: 'Correta: B. Conforme a literalidade do art. 164, § 3º, da CF, as disponibilidades de caixa dos Estados, DF, Municípios e suas entidades devem ser depositadas em instituições financeiras oficiais, ressalvados os casos previstos em lei.'
      }
    ]
  },
  {
    id: 'bcb-bas4-sfn-autonomia',
    group: 'basicos',
    stepNumber: 'B4',
    moduleTitle: 'Módulo I • Básico 04',
    shortTitle: 'SFN & Autonomia BCB',
    subtitle: 'Estrutura do SFN (CMN, BCB, CVM), Lei 4.595/64 e LC nº 179/2021',
    discipline: 'Sistema Financeiro Nacional (SFN)',
    level: 'Núcleo Comum Obrigatório',
    estimatedTime: '65 min de leitura ativa',
    fgvWeight: 'Altíssima incidência (Competências CMN vs. BCB vs. CVM e LC 179/2021)',
    intro: `
      <p class="leading-relaxed text-[#432f2e]/90">
        Esta é a matéria de identidade do concurso do Banco Central. O <span class="term-hl">Sistema Financeiro Nacional (SFN)</span> organiza-se em três subsistemas principais: <span class="term-hl">Moeda, Crédito, Capitais e Câmbio</span>; <span class="term-hl">Seguros Privados</span>; e <span class="term-hl">Previdência Complementar Fechada</span>, estruturados hierarquicamente em três níveis: <span class="term-hl">Órgãos Normativos</span>, <span class="term-hl">Entidades Supervisoras</span> e <span class="term-hl">Operadores</span>.
      </p>
    `,
    sections: [
      {
        id: 'b4-sec1',
        heading: '1. Arquitetura do SFN: Órgãos Normativos, Entidades Supervisoras e Operadores',
        body: `
          <div class="overflow-x-auto rounded-xl border border-[#432f2e]/20">
            <table class="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr class="bg-[#432f2e] text-[#feefb8]">
                  <th class="p-3 font-extrabold">Subsistema</th>
                  <th class="p-3 font-extrabold">Órgão Normativo</th>
                  <th class="p-3 font-extrabold">Entidade Supervisora</th>
                  <th class="p-3 font-extrabold">Principais Operadores</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-[#432f2e]/15 text-[#432f2e]">
                <tr class="bg-[#fffdf7]">
                  <td class="p-3 font-extrabold">Moeda, Crédito, Capitais e Câmbio</td>
                  <td class="p-3 font-medium"><span class="term-hl">CMN</span> (Conselho Monetário Nacional: Ministro da Fazenda, Min. Planejamento e Presidente do BCB)</td>
                  <td class="p-3 font-medium"><span class="term-hl">BCB</span> (Bancos, crédito, câmbio, pagamentos) e <span class="term-hl">CVM</span> (Valores mobiliários, bolsas, fundos)</td>
                  <td class="p-3 font-medium">Bancos Comerciais, Bancos Múltiplos, Caixa, Cooperativas de Crédito, Instituições de Pagamento, B3.</td>
                </tr>
                <tr class="bg-[#f7f2e4]">
                  <td class="p-3 font-extrabold">Seguros Privados e Capitalização</td>
                  <td class="p-3 font-medium"><span class="term-hl">CNSP</span> (Conselho Nacional de Seguros Privados)</td>
                  <td class="p-3 font-medium"><span class="term-hl">SUSEP</span> (Superintendência de Seguros Privados)</td>
                  <td class="p-3 font-medium">Seguradoras, Resseguradores, Entidades Abertas de Previdência (EAPC) e Sociedades de Capitalização.</td>
                </tr>
                <tr class="bg-[#fffdf7]">
                  <td class="p-3 font-extrabold">Previdência Complementar Fechada</td>
                  <td class="p-3 font-medium"><span class="term-hl">CNPC</span> (Conselho Nacional de Previdência Complementar)</td>
                  <td class="p-3 font-medium"><span class="term-hl">PREVIC</span> (Superintendência Nacional de Previdência Complementar)</td>
                  <td class="p-3 font-medium">Entidades Fechadas de Previdência Complementar (EFPC / Fundos de Pensão, como Previ, Petros, Funcef).</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p class="text-[#432f2e]/90 leading-relaxed mt-3">
            Distinção fundamental: o <span class="term-hl">CMN</span> é órgão exclusivamente <span class="term-hl">normativo</span> (não fiscaliza nem executa operações; formula a política da moeda e do crédito, fixa a meta de inflação e regula a constituição e funcionamento das instituições financeiras). Já o <span class="term-hl">BCB</span> e a <span class="term-hl">CVM</span> são <span class="term-hl">autarquias supervisoras e executoras</span> que fiscalizam o cumprimento das normas do CMN e aplicam penalidades.
          </p>
        `
      },
      {
        id: 'b4-sec2',
        heading: '2. Lei Complementar nº 179/2021 (Autonomia do BCB) e Inovações (Pix, Open Finance, Drex)',
        body: `
          <ul class="space-y-2 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">Objetivos Legais do Banco Central (Art. 1º, LC nº 179/2021):</span> O objetivo fundamental do BCB é <span class="term-hl">assegurar a estabilidade de preços</span>. Sem prejuízo de seu objetivo fundamental, o Banco Central também tem por objetivos <span class="term-hl">zelar pela estabilidade e pela eficiência do sistema financeiro</span>, <span class="term-hl">suavizar as flutuações do nível de atividade econômica</span> e <span class="term-hl">fomentar o pleno emprego</span> (mandato dual hierarquizado: a estabilidade de preços tem precedência!).</li>
            <li><span class="term-hl">Mandatos da Diretoria Colegiada (LC nº 179/2021):</span> A Diretoria Colegiada tem <span class="term-hl">9 membros</span> (Presidente + 8 Diretores), indicados pelo Presidente da República e sabatinados/aprovados pelo <span class="term-hl">Senado Federal</span>. O mandato é de <span class="term-hl">4 anos</span>, permitida <span class="term-hl">uma recondução</span>, sendo <span class="term-hl">não coincidentes com o mandato do Presidente da República</span> (o Presidente do BCB assume no 1º dia útil do 3º ano de mandato do Presidente da República, garantindo independência operacional).</li>
            <li><span class="term-hl">Hipóteses Taxativas de Exoneração (Art. 5º, LC nº 179/2021):</span> Os dirigentes do BCB só podem ser exonerados pelo Presidente da República: (1) a pedido; (2) no caso de acometimento de enfermidade que incapacite o titular para o exercício do cargo; (3) quando sofrerem condenação, mediante decisão transitada em julgado ou proferida por órgão colegiado, pela prática de ato de improbidade administrativa ou de crime cuja pena acarrete, ainda que temporariamente, a proibição de acesso a cargos públicos; ou (4) quando apresentarem <span class="term-hl">comprovado e recorrente desempenho insuficiente</span> para o alcance dos objetivos do BCB (neste último caso, exige submissão pelo CMN ao Presidente da República e <span class="term-hl">aprovação prévia da maioria absoluta do Senado Federal</span>).</li>
            <li><span class="term-hl">Agenda BC# (Pix, Open Finance e Drex):</span> O <span class="term-hl">Pix</span> é o arranjo de pagamentos instantâneos criado e gerido pelo BCB (liquidação em segundos, 24/7, no Sistema de Pagamentos Instantâneos - SPI). O <span class="term-hl">Open Finance</span> permite o compartilhamento padronizado de dados e serviços financeiros mediante consentimento expresso do cliente. O <span class="term-hl">Drex (Real Digital)</span> é a moeda digital de banco central (CBDC) voltada principalmente para liquidação de ativos tokenizados e contratos inteligentes no atacado financeiro, mantendo paridade 1:1 com o Real físico.</li>
          </ul>
        `
      }
    ],
    svgDiagramTitle: 'Hierarquia do Sistema Financeiro Nacional (SFN) & Governança da LC nº 179/2021',
    svgDiagram: `
      <svg viewBox="0 0 840 225" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e] p-2">
        <text x="420" y="24" text-anchor="middle" fill="#feefb8" font-size="13" font-weight="800">ESTRUTURA DO SISTEMA FINANCEIRO NACIONAL &amp; AUTONOMIA DO BCB</text>
        <rect x="25" y="40" width="790" height="44" rx="8" fill="#feefb8" />
        <text x="40" y="59" fill="#432f2e" font-size="11" font-weight="800">NÍVEL 1 • ÓRGÃOS NORMATIVOS (Não executam operações):</text>
        <text x="40" y="75" fill="#432f2e" font-size="10.5" font-weight="700">CMN (Moeda/Crédito/Capitais/Câmbio)  •  CNSP (Seguros)  •  CNPC (Previdência Fechada)</text>
        <rect x="25" y="94" width="790" height="52" rx="8" fill="#c4dae8" />
        <text x="40" y="114" fill="#432f2e" font-size="11" font-weight="800">NÍVEL 2 • ENTIDADES SUPERVISORAS (Autarquias fiscalizadoras e executoras):</text>
        <text x="40" y="131" fill="#432f2e" font-size="10.5" font-weight="700">BCB (Bancos e Pagamentos)  •  CVM (Valores Mobiliários)  •  SUSEP (Seguros)  •  PREVIC (Fundos de Pensão)</text>
        <rect x="25" y="156" width="385" height="54" rx="8" fill="#2f201f" stroke="#c4dae8" stroke-width="1.4" />
        <text x="40" y="176" fill="#c4dae8" font-size="10.5" font-weight="800">NÍVEL 3 • OPERADORES FINANCEIROS:</text>
        <text x="40" y="193" fill="#fffdf7" font-size="10" font-weight="600">Bancos Comerciais/Múltiplos, Caixa, Cooperativas, B3, Seguradoras.</text>
        <rect x="425" y="156" width="390" height="54" rx="8" fill="#2f201f" stroke="#feefb8" stroke-width="1.4" />
        <text x="440" y="176" fill="#feefb8" font-size="10.5" font-weight="800">LC Nº 179/2021 (AUTONOMIA DO BCB):</text>
        <text x="440" y="193" fill="#fffdf7" font-size="10" font-weight="600">Objetivo 1º: Estabilidade de preços | Mandato: 4 anos (não coincidente).</text>
      </svg>
    `,
    fgvTraps: [
      'Cuidado com a distinção entre Bancos Comerciais, Bancos de Investimento e Bancos Múltiplos: apenas Bancos Comerciais (e Bancos Múltiplos com carteira comercial, além da Caixa Econômica Federal e Cooperativas de Crédito) podem captar depósitos à vista (conta corrente), criando moeda escritural!',
      'A CVM fiscaliza o mercado de valores mobiliários (ações, debêntures, fundos de investimento, derivativos), MAS NÃO fiscaliza títulos públicos federais (Tesouro Direto / LFT / LTN / NTN-B), que são regulados pelo Tesouro Nacional e pelo Banco Central.',
      'Pela LC nº 179/2021, a exoneração de dirigente do BCB por desempenho insuficiente exige aprovação prévia da MAIORIA ABSOLUTA do Senado Federal (41 senadores), e não maioria simples.'
    ],
    quiz: [
      {
        question: '(Estilo FGV) De acordo com a Lei Complementar nº 179/2021, que dispõe sobre a autonomia do Banco Central do Brasil, assinale a afirmativa correta acerca dos objetivos legais da autarquia.',
        options: [
          'O objetivo fundamental do Banco Central é fomentar o pleno emprego, ficando a estabilidade de preços condicionada ao crescimento do PIB.',
          'O objetivo fundamental do Banco Central é assegurar a estabilidade de preços e, sem prejuízo desse objetivo fundamental, zelar pela estabilidade e pela eficiência do sistema financeiro, suavizar as flutuações do nível de atividade econômica e fomentar o pleno emprego.',
          'O Banco Central possui como único objetivo legal o controle da taxa de câmbio nominal.',
          'A estabilidade do sistema financeiro prevalece sobre a estabilidade de preços em períodos de recessão.'
        ],
        correctIndex: 1,
        explanation: 'Correta: B. Reproduz com exatidão o art. 1º e seu parágrafo único da LC nº 179/2021: o objetivo fundamental é assegurar a estabilidade de preços; sem prejuízo deste, o BCB zela pela estabilidade/eficiência do sistema financeiro, suaviza flutuações da atividade econômica e fomenta o pleno emprego.'
      },
      {
        question: '(Estilo FGV) No âmbito da estrutura do Sistema Financeiro Nacional (SFN), compete formular a política da moeda e do crédito, fixar as diretrizes e normas da política cambial e estabelecer a meta para a inflação, atuando como órgão exclusivamente normativo sem função executiva de fiscalização:',
        options: [
          'Ao Banco Central do Brasil (BCB).',
          'À Comissão de Valores Mobiliários (CVM).',
          'Ao Conselho Monetário Nacional (CMN).',
          'Ao Comitê de Política Monetária (COPOM).'
        ],
        correctIndex: 2,
        explanation: 'Correta: C. O Conselho Monetário Nacional (CMN) é o órgão normativo máximo do subsistema de moeda, crédito, capitais e câmbio (Lei nº 4.595/1964), cabendo ao BCB e à CVM executar e fiscalizar suas normas.'
      }
    ]
  },
  {
    id: 'bcb-bas5-dados-ia',
    group: 'basicos',
    stepNumber: 'B5',
    moduleTitle: 'Módulo I • Básico 05',
    shortTitle: 'Dados, SQL & IA',
    subtitle: 'Bancos Relacionais, SQL, Python/Pandas, Machine Learning e Governança de IA',
    discipline: 'Ciência de Dados e Tecnologia',
    level: 'Núcleo Comum Obrigatório',
    estimatedTime: '60 min de leitura ativa',
    fgvWeight: 'Alta incidência (Consultas SQL, DataFrames, Aprendizado Supervisionado e Segurança)',
    intro: `
      <p class="leading-relaxed text-[#432f2e]/90">
        A supervisão bancária moderna e o monitoramento do Sistema de Pagamentos Brasileiro (como o Pix e o Drex) dependem diretamente de análise massiva de dados. Por isso, a FGV cobra <span class="term-hl">Bancos de Dados Relacionais e SQL</span>, manipulação tabular em <span class="term-hl">Python (Pandas/NumPy)</span>, fundamentos de <span class="term-hl">Aprendizado de Máquina (Machine Learning)</span>, <span class="term-hl">Inteligência Artificial Generativa (LLMs e RAG)</span> e <span class="term-hl">Segurança da Informação</span>.
      </p>
    `,
    sections: [
      {
        id: 'b5-sec1',
        heading: '1. Bancos de Dados Relacionais, Data Warehouse (OLAP) e Consultas SQL',
        body: `
          <ul class="space-y-2 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">OLTP vs. OLAP:</span> Sistemas transacionais (<span class="term-hl">OLTP</span>) registram operações em tempo real (ex: liquidação de transferências Pix), priorizando integridade e normalização. Sistemas analíticos (<span class="term-hl">OLAP / Data Warehouse</span>) consolidam dados históricos para apoio à decisão, utilizando modelagem dimensional (<span class="term-hl">Esquema Estrela / Star Schema</span> com uma Tabela Fato central cercada por Tabelas Dimensão desnormalizadas).</li>
            <li><span class="term-hl">Ordem Lógica de Execução SQL:</span> <code class="px-1.5 py-0.5 rounded bg-[#432f2e] text-[#feefb8] font-mono text-xs font-bold">FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY</code>. Lembre-se: <span class="term-hl">WHERE</span> filtra linhas antes do agrupamento; <span class="term-hl">HAVING</span> filtra grupos agregados (ex: <code class="px-1.5 py-0.5 rounded bg-[#432f2e] text-[#c4dae8] font-mono text-xs font-bold">HAVING COUNT(*) &gt; 10</code>).</li>
            <li><span class="term-hl">Chaves e Integridade:</span> A <span class="term-hl">Chave Primária (PK)</span> identifica unicamente cada registro (não aceita NULL nem duplicidade); a <span class="term-hl">Chave Estrangeira (FK)</span> garante a integridade referencial entre tabelas relacionadas.</li>
          </ul>
        `
      },
      {
        id: 'b5-sec2',
        heading: '2. Python (Pandas), Machine Learning e Inteligência Artificial',
        body: `
          <ul class="space-y-2 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">Python para Análise de Dados:</span> A biblioteca <span class="term-hl">Pandas</span> trabalha com <span class="term-hl">DataFrames</span> (tabelas bidimensionais) e <span class="term-hl">Series</span> (colunas unidimensionais). Métodos essenciais: <code class="px-1.5 py-0.5 rounded bg-[#432f2e] text-[#c4dae8] font-mono text-xs font-bold">df.groupby('banco')['ativo'].sum()</code> (agregação), <code class="px-1.5 py-0.5 rounded bg-[#432f2e] text-[#c4dae8] font-mono text-xs font-bold">pd.merge(df1, df2, on='cnpj')</code> (junção relacional) e <code class="px-1.5 py-0.5 rounded bg-[#432f2e] text-[#c4dae8] font-mono text-xs font-bold">df.dropna()</code> (remoção de valores ausentes NaN).</li>
            <li><span class="term-hl">Machine Learning Supervisionado vs. Não Supervisionado:</span> No <span class="term-hl">Supervisionado</span>, os dados possuem rótulos históricos (<span class="term-hl">Classificação</span> prevê categorias discretas como "risco de liquidez alto/baixo"; <span class="term-hl">Regressão</span> prevê valores contínuos como projeção do IPCA). No <span class="term-hl">Não Supervisionado</span>, não há rótulos (<span class="term-hl">Clusterização</span> com K-Means agrupa instituições financeiras por perfil similar; detecção de anomalias identifica transações suspeitas de lavagem de dinheiro).</li>
            <li><span class="term-hl">LLMs, RAG e Alucinação:</span> Modelos de linguagem baseados em <span class="term-hl">Transformers</span> utilizam <span class="term-hl">RAG (Retrieval-Augmented Generation)</span> para consultar bases normativas confiáveis antes de gerar respostas, reduzindo o risco de <span class="term-hl">alucinação</span> e preservando a explicabilidade e supervisão humana exigidas na supervisão financeira.</li>
          </ul>
        `
      }
    ],
    svgDiagramTitle: 'Arquitetura Analítica: OLTP vs. OLAP, SQL e Ciência de Dados no BCB',
    svgDiagram: `
      <svg viewBox="0 0 840 215" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e] p-2">
        <text x="420" y="24" text-anchor="middle" fill="#feefb8" font-size="13" font-weight="800">ENGENHARIA DE DADOS, SQL &amp; MACHINE LEARNING NA SUPERVISÃO FINANCEIRA</text>
        <rect x="20" y="42" width="255" height="156" rx="10" fill="#2f201f" stroke="#c4dae8" stroke-width="1.6" />
        <text x="147" y="64" text-anchor="middle" fill="#c4dae8" font-size="11.5" font-weight="800">OLTP VS. OLAP (BI)</text>
        <line x1="34" y1="74" x2="260" y2="74" stroke="#c4dae8" stroke-opacity="0.25" />
        <text x="36" y="96" fill="#feefb8" font-size="10.5" font-weight="800">• OLTP (Transacional):</text>
        <text x="36" y="110" fill="#fffdf7" font-size="10" font-weight="600">Operações diárias, tabelas normalizadas.</text>
        <text x="36" y="135" fill="#feefb8" font-size="10.5" font-weight="800">• OLAP (Data Warehouse):</text>
        <text x="36" y="149" fill="#fffdf7" font-size="10" font-weight="600">Análise histórica, Star Schema</text>
        <text x="36" y="163" fill="#fffdf7" font-size="10" font-weight="600">(Tabela Fato + Dimensões).</text>
        <rect x="292" y="42" width="255" height="156" rx="10" fill="#2f201f" stroke="#feefb8" stroke-width="1.6" />
        <text x="419" y="64" text-anchor="middle" fill="#feefb8" font-size="11.5" font-weight="800">MACHINE LEARNING</text>
        <line x1="306" y1="74" x2="532" y2="74" stroke="#feefb8" stroke-opacity="0.25" />
        <text x="308" y="96" fill="#c4dae8" font-size="10.5" font-weight="800">• Supervisionado (Com Rótulo):</text>
        <text x="308" y="110" fill="#fffdf7" font-size="10" font-weight="600">Classificação (categorias) e Regressão.</text>
        <text x="308" y="135" fill="#c4dae8" font-size="10.5" font-weight="800">• Não Supervisionado (Sem Rótulo):</text>
        <text x="308" y="149" fill="#fffdf7" font-size="10" font-weight="600">Clusterização (K-Means) e Anomalias.</text>
        <text x="308" y="177" fill="#feefb8" font-size="9.5" font-weight="700">Overfitting = decora treino, erra no teste.</text>
        <rect x="564" y="42" width="255" height="156" rx="10" fill="#2f201f" stroke="#c4dae8" stroke-width="1.6" />
        <text x="691" y="64" text-anchor="middle" fill="#c4dae8" font-size="11.5" font-weight="800">IA GENERATIVA &amp; SEGURANÇA</text>
        <line x1="578" y1="74" x2="804" y2="74" stroke="#c4dae8" stroke-opacity="0.25" />
        <text x="580" y="96" fill="#fffdf7" font-size="10" font-weight="600">• <tspan font-weight="800" fill="#feefb8">RAG:</tspan> Busca em normas + LLM.</text>
        <text x="580" y="118" fill="#fffdf7" font-size="10" font-weight="600">• <tspan font-weight="800" fill="#feefb8">Criptografia Assimétrica:</tspan> Chave</text>
        <text x="588" y="132" fill="#fffdf7" font-size="10" font-weight="600">pública e privada (Assinatura Digital).</text>
        <text x="580" y="156" fill="#fffdf7" font-size="10" font-weight="600">• <tspan font-weight="800" fill="#feefb8">Tríade CID:</tspan> Confidencialidade,</text>
        <text x="588" y="170" fill="#fffdf7" font-size="10" font-weight="600">Integridade e Disponibilidade.</text>
      </svg>
    `,
    fgvTraps: [
      'Em SQL, o operador LIKE com "%BCB%" busca qualquer texto que contenha a sigla BCB em qualquer posição, enquanto "BCB_" exige exatamente um caractere após BCB (o sublinhado _ representa 1 caractere; o % representa zero, um ou vários caracteres).',
      'Em Criptografia e Assinatura Digital (ICP-Brasil): para ASSINAR digitalmente um documento (garantindo autenticidade, integridade e não repúdio), o emissor usa sua própria CHAVE PRIVADA, e qualquer destinatário confere a assinatura usando a CHAVE PÚBLICA do emissor!',
      'Na avaliação de modelos de classificação desbalanceados (como detecção de fraude financeira), a Acurácia é enganosa; priorize Recall (Sensibilidade), Precisão e a área sob a curva ROC (AUC-ROC).'
    ],
    quiz: [
      {
        question: '(Estilo FGV) Em um projeto de Business Intelligence (BI) do Banco Central, deseja-se analisar o volume de transações Pix por instituição financeira, região geográfica e data, permitindo consultas analíticas multidimensionais rápidas (OLAP). A modelagem dimensional mais adequada para esse Data Warehouse organiza-se em:',
        options: [
          'Terceira Forma Normal estrita, fragmentando os dados em dezenas de tabelas transacionais.',
          'Esquema Estrela (Star Schema), composto por uma Tabela Fato central contendo as métricas numéricas (valor e quantidade) ligada a Tabelas Dimensão descritivas (instituição, tempo, região).',
          'Bancos de dados não relacionais baseados exclusivamente em grafos sem chaves de ligação.',
          'Arquivos planos de texto sem indexação para evitar redundância.'
        ],
        correctIndex: 1,
        explanation: 'Correta: B. Ambientes OLAP / Data Warehouse utilizam modelagem dimensional, sendo o Esquema Estrela (Star Schema) o padrão clássico: uma Tabela Fato central com medidas quantitativas associada a Tabelas Dimensão desnormalizadas para acelerar consultas analíticas.'
      },
      {
        question: '(Estilo FGV) Para garantir a autenticidade, a integridade e o não repúdio de um comunicado oficial assinado digitalmente no âmbito do Sistema Financeiro Nacional utilizando criptografia assimétrica, o remetente assina o resumo criptográfico (hash) do documento com:',
        options: [
          'A chave pública do destinatário.',
          'Sua própria chave privada, permitindo que o destinatário valide a assinatura com a chave pública do remetente.',
          'Uma chave simétrica compartilhada publicamente na internet.',
          'Sua própria chave pública, mantendo a chave privada com o destinatário.'
        ],
        correctIndex: 1,
        explanation: 'Correta: B. Na assinatura digital assimétrica, o remetente cifra o hash do documento com sua própria chave privada (só ele a possui, garantindo autenticidade e não repúdio), e o destinatário decifra o hash utilizando a chave pública do remetente.'
      }
    ]
  },

  // =========================================================================
  // MÓDULO II: CONHECIMENTOS ESPECÍFICOS (6 MÓDULOS - AUDITOR & TÉCNICO BCB)
  // =========================================================================
  {
    id: 'bcb-esp1-microeconomia',
    group: 'especificos',
    stepNumber: 'E1',
    moduleTitle: 'Módulo II • Específico 01',
    shortTitle: 'Microeconomia',
    subtitle: 'Oferta, Demanda, Elasticidades, Custos e Estruturas de Mercado',
    discipline: 'Economia • Microeconomia',
    level: 'Conhecimentos Específicos (Auditor)',
    estimatedTime: '65 min de leitura ativa',
    fgvWeight: 'Altíssima incidência (Elasticidade, Bem de Giffen, Monopólio e Teoria dos Jogos)',
    intro: `
      <p class="leading-relaxed text-[#432f2e]/90">
        A <span class="term-hl">Microeconomia</span> analisa o comportamento individual dos consumidores, das firmas e a formação de preços nos mercados. Na banca FGV, os temas campeões são: <span class="term-hl">deslocamentos versus movimentos ao longo das curvas</span> de oferta e demanda, <span class="term-hl">elasticidades-preço, renda e cruzada</span>, <span class="term-hl">classificação dos bens (normal, inferior, Giffen, Veblen, substitutos e complementares)</span>, <span class="term-hl">custos de curto e longo prazo</span> e <span class="term-hl">estruturas de mercado (concorrência perfeita, monopólio, oligopólio e concorrência monopolística)</span>.
      </p>
    `,
    sections: [
      {
        id: 'e1-sec1',
        heading: '1. Teoria do Consumidor, Classificação dos Bens e Elasticidades',
        body: `
          <ul class="space-y-2 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">Elasticidade-Preço da Demanda (Epd):</span> Mede a variação percentual na quantidade demandada dividida pela variação percentual no preço. Se <span class="term-hl">|Epd| &gt; 1</span>, a demanda é <span class="term-hl">Elástica</span> (reduzir o preço aumenta a receita total do produtor). Se <span class="term-hl">|Epd| &lt; 1</span>, a demanda é <span class="term-hl">Inelástica</span> (aumentar o preço aumenta a receita total, e o consumidor absorve a maior parte de um imposto).</li>
            <li><span class="term-hl">Elasticidade-Renda da Demanda (Erd):</span> Se <span class="term-hl">Erd &gt; 0</span>, trata-se de um <span class="term-hl">Bem Normal</span> (o consumo sobe quando a renda aumenta; se Erd &gt; 1, é um <span class="term-hl">Bem Superior / de Luxo</span>). Se <span class="term-hl">Erd &lt; 0</span>, trata-se de um <span class="term-hl">Bem Inferior</span> (o consumo cai quando a renda sobe, ex: transporte público ou alimentos básicos de baixa qualidade).</li>
            <li><span class="term-hl">Bem de Giffen (Paradoxo de Giffen):</span> É um caso extremo de <span class="term-hl">bem inferior</span> fortemente presente no orçamento de famílias de baixíssima renda em que o <span class="term-hl">efeito-renda negativo supera o efeito-substituição</span>, fazendo a curva de demanda ter inclinação positivamente inclinada (quando o preço sobe, a quantidade demandada também sobe!). Todo bem de Giffen é inferior, mas nem todo bem inferior é de Giffen.</li>
            <li><span class="term-hl">Elasticidade-Preço Cruzada (Exy):</span> Se <span class="term-hl">Exy &gt; 0</span>, os bens X e Y são <span class="term-hl">Substitutos</span> (ex: café e chá, pois o aumento no preço do café eleva a demanda por chá). Se <span class="term-hl">Exy &lt; 0</span>, são <span class="term-hl">Complementares</span> (ex: automóvel e gasolina, pois o aumento no preço da gasolina reduz a demanda por automóveis).</li>
          </ul>
        `
      },
      {
        id: 'e1-sec2',
        heading: '2. Custos de Produção e Estruturas de Mercado',
        body: `
          <ul class="space-y-2 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">Regra Geral de Maximização de Lucro:</span> Em <span class="term-hl">qualquer estrutura de mercado</span>, a firma maximiza seu lucro econômico no nível de produção em que a <span class="term-hl">Receita Marginal (RMg) iguala o Custo Marginal (CMg)</span> (<span class="term-hl">RMg = CMg</span>).</li>
            <li><span class="term-hl">Concorrência Perfeita:</span> Muitos compradores e vendedores, produto homogêneo, livre entrada e saída no longo prazo e informação perfeita. A firma é tomadora de preços (<span class="term-hl">Preço = RMg = RMe</span>). No longo prazo, o lucro econômico extraordinário é zero (<span class="term-hl">Preço = CMg = CMe mínimo</span>).</li>
            <li><span class="term-hl">Monopólio:</span> Único ofertante sem substitutos próximos e elevadas barreiras à entrada (ex: monopólio natural por economias de escala, patentes). O monopolista tem poder de mercado e cobra preço acima do custo marginal (<span class="term-hl">P &gt; RMg = CMg</span>), gerando perda de bem-estar social (peso morto).</li>
            <li><span class="term-hl">Oligopólio e Teoria dos Jogos:</span> Poucas grandes firmas dominam o mercado com forte interdependência estratégica. No <span class="term-hl">Equilíbrio de Nash</span>, cada jogador escolhe sua melhor estratégia dada a estratégia escolhida pelos demais jogadores, não tendo incentivo unilateral para desviar (ilustrado pelo Dilema dos Prisioneiros na formação e quebra de cartéis).</li>
          </ul>
        `
      }
    ],
    svgDiagramTitle: 'Quadro Comparativo das Estruturas de Mercado & Classificação de Bens',
    svgDiagram: `
      <svg viewBox="0 0 840 220" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e] p-2">
        <text x="420" y="24" text-anchor="middle" fill="#feefb8" font-size="13" font-weight="800">ESTRUTURAS DE MERCADO &amp; CLASSIFICAÇÃO MICROECONÔMICA DOS BENS</text>
        <rect x="20" y="42" width="255" height="162" rx="10" fill="#2f201f" stroke="#c4dae8" stroke-width="1.6" />
        <text x="147" y="64" text-anchor="middle" fill="#c4dae8" font-size="11.5" font-weight="800">CONCORRÊNCIA PERFEITA</text>
        <line x1="34" y1="74" x2="260" y2="74" stroke="#c4dae8" stroke-opacity="0.25" />
        <text x="36" y="96" fill="#fffdf7" font-size="10" font-weight="600">• Produto homogêneo (sem diferenciação).</text>
        <text x="36" y="116" fill="#fffdf7" font-size="10" font-weight="600">• Firma tomadora de preços.</text>
        <text x="36" y="138" fill="#feefb8" font-size="10.5" font-weight="800">• Equilíbrio: P = RMg = CMg</text>
        <text x="36" y="160" fill="#fffdf7" font-size="10" font-weight="600">• Longo prazo: Lucro Econômico = 0.</text>
        <text x="36" y="182" fill="#c4dae8" font-size="9.5" font-weight="700">Eficiência alocativa máxima (sem peso morto).</text>
        <rect x="292" y="42" width="255" height="162" rx="10" fill="#2f201f" stroke="#feefb8" stroke-width="1.6" />
        <text x="419" y="64" text-anchor="middle" fill="#feefb8" font-size="11.5" font-weight="800">MONOPÓLIO &amp; OLIGOPÓLIO</text>
        <line x1="306" y1="74" x2="532" y2="74" stroke="#feefb8" stroke-opacity="0.25" />
        <text x="308" y="96" fill="#c4dae8" font-size="10.5" font-weight="800">Monopólio:</text>
        <text x="308" y="111" fill="#fffdf7" font-size="10" font-weight="600">Barreiras à entrada; <tspan font-weight="800" fill="#feefb8">P &gt; RMg = CMg</tspan>.</text>
        <text x="308" y="135" fill="#c4dae8" font-size="10.5" font-weight="800">Oligopólio:</text>
        <text x="308" y="150" fill="#fffdf7" font-size="10" font-weight="600">Poucas firmas; interdependência</text>
        <text x="308" y="164" fill="#fffdf7" font-size="10" font-weight="600">estratégica (Equilíbrio de Nash).</text>
        <text x="308" y="185" fill="#feefb8" font-size="9.5" font-weight="700">Indice de Lerner: L = (P - CMg) / P = 1 / |Epd|</text>
        <rect x="564" y="42" width="255" height="162" rx="10" fill="#2f201f" stroke="#c4dae8" stroke-width="1.6" />
        <text x="691" y="64" text-anchor="middle" fill="#c4dae8" font-size="11.5" font-weight="800">BENS &amp; ELASTICIDADES</text>
        <line x1="578" y1="74" x2="804" y2="74" stroke="#c4dae8" stroke-opacity="0.25" />
        <text x="580" y="96" fill="#fffdf7" font-size="10" font-weight="600">• <tspan font-weight="800" fill="#feefb8">Normal:</tspan> Erd &gt; 0 (Renda ↑ → Q ↑)</text>
        <text x="580" y="117" fill="#fffdf7" font-size="10" font-weight="600">• <tspan font-weight="800" fill="#feefb8">Inferior:</tspan> Erd &lt; 0 (Renda ↑ → Q ↓)</text>
        <text x="580" y="138" fill="#fffdf7" font-size="10" font-weight="600">• <tspan font-weight="800" fill="#feefb8">Giffen:</tspan> Inferior onde P ↑ → Q ↑</text>
        <text x="580" y="159" fill="#fffdf7" font-size="10" font-weight="600">• <tspan font-weight="800" fill="#c4dae8">Substitutos:</tspan> Exy &gt; 0</text>
        <text x="580" y="180" fill="#fffdf7" font-size="10" font-weight="600">• <tspan font-weight="800" fill="#c4dae8">Complementares:</tspan> Exy &lt; 0</text>
      </svg>
    `,
    fgvTraps: [
      'Não confunda "variação da demanda" (deslocamento de toda a curva de demanda causado por mudança na renda, gostos, expectativas ou preço de bens relacionados) com "variação da quantidade demandada" (movimento ao longo da mesma curva causado exclusivamente pela alteração no preço do próprio bem).',
      'No curto prazo, uma firma em concorrência perfeita só encerra suas atividades (ponto de encerramento / shutdown point) se o preço de mercado cair abaixo do Custo Variável Médio (P < CVMe). Se P estiver entre o CVMe e o Custo Total Médio (CTMe), ela continua operando para cobrir parte dos custos fixos.',
      'Externalidades negativas (como poluição industrial) fazem o Custo Social Marginal superar o Custo Privado Marginal, levando o mercado livre a produzir acima do nível socialmente ótimo, o que pode ser corrigido por impostos pigouvianos ou regulação.'
    ],
    quiz: [
      {
        question: '(Estilo FGV) Determinado bem apresenta elasticidade-renda da demanda negativa e, simultaneamente, quando seu preço de mercado sofre elevação, observa-se aumento na sua quantidade demandada em virtude de o efeito-renda negativo superar o efeito-substituição. Na teoria microeconômica, esse bem é classificado como:',
        options: ['Bem superior de Veblen.', 'Bem complementar perfeito.', 'Bem de Giffen.', 'Bem público não rival.'],
        correctIndex: 2,
        explanation: 'Correta: C. O Bem de Giffen é um caso particular de bem inferior (elasticidade-renda negativa) em que o efeito-renda negativo supera o efeito-substituição, resultando em uma curva de demanda positivamente inclinada (aumento de preço eleva a quantidade demandada).'
      },
      {
        question: '(Estilo FGV) Em relação às condições de equilíbrio de uma firma monopolista maximizadora de lucro em comparação com uma firma em concorrência perfeita, assinale a afirmativa correta.',
        options: [
          'O monopolista maximiza lucro produzindo a quantidade em que o preço iguala o custo marginal (P = CMg).',
          'Tanto o monopolista quanto a firma perfeitamente competitiva maximizam lucro no ponto em que a receita marginal iguala o custo marginal (RMg = CMg), mas no monopólio o preço cobrado é superior ao custo marginal (P > CMg).',
          'O monopolista sempre opera na região inelástica da curva de demanda do mercado.',
          'No longo prazo, a livre entrada de concorrentes zera o lucro econômico do monopolista.'
        ],
        correctIndex: 1,
        explanation: 'Correta: B. A condição de primeira ordem para maximização de lucro em qualquer estrutura de mercado é RMg = CMg. Contudo, como a curva de demanda do monopolista é negativamente inclinada, sua receita marginal fica abaixo do preço (P > RMg), fazendo com que P > CMg no equilíbrio.'
      }
    ]
  },
  {
    id: 'bcb-esp2-macroeconomia',
    group: 'especificos',
    stepNumber: 'E2',
    moduleTitle: 'Módulo II • Específico 02',
    shortTitle: 'Macroeconomia',
    subtitle: 'Contas Nacionais (PIB), Modelo IS-LM-BP, Curva de Phillips e Câmbio',
    discipline: 'Economia • Macroeconomia',
    level: 'Conhecimentos Específicos (Auditor)',
    estimatedTime: '65 min de leitura ativa',
    fgvWeight: 'Altíssima incidência (Identidades do PIB, Multiplicador Keynesiano e Mundell-Fleming)',
    intro: `
      <p class="leading-relaxed text-[#432f2e]/90">
        A <span class="term-hl">Macroeconomia</span> estuda os grandes agregados econômicos e é o coração teórico da atuação do Banco Central. Domine as três óticas de mensuração do <span class="term-hl">Produto Interno Bruto (PIB)</span>, o <span class="term-hl">Modelo Keynesiano Simples e IS-LM</span>, o <span class="term-hl">Modelo Mundell-Fleming (IS-LM-BP em economia aberta)</span> sob câmbio fixo e câmbio flutuante, o <span class="term-hl">Balanço de Pagamentos</span> e a <span class="term-hl">Curva de Phillips com expectativas</span>.
      </p>
    `,
    sections: [
      {
        id: 'e2-sec1',
        heading: '1. Contabilidade Nacional (PIB vs. PNB) e Modelo Keynesiano',
        body: `
          <ul class="space-y-2 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">Óticas do PIB:</span> Pela <span class="term-hl">Ótica da Despesa</span>, <span class="term-hl">PIB = C + I + G + (X - M)</span> (Consumo das famílias + Investimento bruto + Gastos do governo com bens/serviços + Exportações líquidas; transferências assistenciais e juros da dívida não entram em G!). Pela <span class="term-hl">Ótica do Produto (Valor Adicionado)</span>, soma-se apenas o valor adicionado em cada etapa para evitar dupla contagem. Pela <span class="term-hl">Ótica da Renda</span>, somam-se salários, juros, aluguéis e lucros.</li>
            <li><span class="term-hl">PIB vs. PNB (Produto Nacional Bruto):</span> O <span class="term-hl">PIB</span> adota o critério <span class="term-hl">geográfico/territorial</span> (tudo o que é produzido dentro das fronteiras do Brasil, por nacionais ou estrangeiros). O <span class="term-hl">PNB</span> adota o critério da <span class="term-hl">nacionalidade/residência</span>: <span class="term-hl">PNB = PIB - RLEE</span> (onde RLEE é a Renda Líquida Enviada ao Exterior; se o país remete mais lucros e juros ao exterior do que recebe, o PIB é maior que o PNB).</li>
            <li><span class="term-hl">Multiplicador Keynesiano dos Gastos:</span> Em uma economia fechada sem governo, sendo <em>c</em> a Propensão Marginal a Consumir (PMgC = ΔC / ΔY), o multiplicador dos gastos autônomos é <span class="term-hl">k = 1 / (1 - c)</span>. Quanto maior a propensão marginal a consumir, maior o efeito multiplicador sobre o produto.</li>
          </ul>
        `
      },
      {
        id: 'e2-sec2',
        heading: '2. Modelo Mundell-Fleming (IS-LM-BP) e Trindade Impossível',
        body: `
          <p class="text-[#432f2e]/90 leading-relaxed">
            Em uma economia aberta com <span class="term-hl">perfeita mobilidade de capitais</span> (onde a taxa de juros doméstica tende a igualar a taxa internacional <span class="term-hl">i = i*</span>), a eficácia das políticas fiscal e monetária depende radicalmente do regime cambial (resultado clássico de <span class="term-hl">Mundell-Fleming</span>):
          </p>
          <ul class="mt-2 space-y-2 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">Regime de Câmbio Flutuante (caso do Brasil):</span> A <span class="term-hl">Política Monetária é ALTAMENTE EFICAZ</span>! Uma expansão monetária derruba os juros, provoca saída de capitais e <span class="term-hl">desvaloriza o câmbio</span> (o Real fica mais barato frente ao Dólar), barateando exportações e encarecendo importações, o que expande fortemente as exportações líquidas (X - M) e o PIB. Já a <span class="term-hl">Política Fiscal é INEFICAZ</span> (crowding-out cambial total): o gasto público pressiona os juros para cima, atrai capital externo, <span class="term-hl">valoriza o câmbio</span> e derruba as exportações líquidas na mesma magnitude.</li>
            <li><span class="term-hl">Regime de Câmbio Fixo:</span> Inverte-se completamente: a <span class="term-hl">Política Fiscal é ALTAMENTE EFICAZ</span> (o banco central precisa expandir a oferta de moeda para impedir a valorização do câmbio, acomodando a expansão fiscal), enquanto a <span class="term-hl">Política Monetária é INEFICAZ</span> (o banco central perde autonomia monetária para defender a paridade cambial).</li>
            <li><span class="term-hl">Trilema de Mundell (Trindade Impossível):</span> É impossível para um país manter simultaneamente: (1) <span class="term-hl">livre mobilidade de capitais</span>, (2) <span class="term-hl">taxa de câmbio fixa</span> e (3) <span class="term-hl">política monetária autônoma</span>. O Brasil escolheu livre mobilidade de capitais + política monetária autônoma (regime de metas de inflação), abrindo mão do câmbio fixo (adotando câmbio flutuante).</li>
          </ul>
        `
      }
    ],
    svgDiagramTitle: 'Matriz Mundell-Fleming (Economia Aberta com Livre Mobilidade de Capitais) & PIB',
    svgDiagram: `
      <svg viewBox="0 0 840 220" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e] p-2">
        <text x="420" y="24" text-anchor="middle" fill="#feefb8" font-size="13" font-weight="800">EFICÁCIA DAS POLÍTICAS MACROECONÔMICAS (MUNDELL-FLEMING • MOBILIDADE PERFEITA)</text>
        <rect x="20" y="42" width="265" height="162" rx="10" fill="#2f201f" stroke="#feefb8" stroke-width="1.6" />
        <text x="152" y="64" text-anchor="middle" fill="#feefb8" font-size="11.5" font-weight="800">CÂMBIO FLUTUANTE (BRASIL)</text>
        <line x1="34" y1="74" x2="270" y2="74" stroke="#feefb8" stroke-opacity="0.25" />
        <text x="36" y="98" fill="#c4dae8" font-size="10.5" font-weight="800">• Política Monetária: EFICAZ</text>
        <text x="36" y="113" fill="#fffdf7" font-size="10" font-weight="600">Expansão reduz juros → câmbio</text>
        <text x="36" y="126" fill="#fffdf7" font-size="10" font-weight="600">desvaloriza → Exportações (X-M) ↑.</text>
        <text x="36" y="152" fill="#feefb8" font-size="10.5" font-weight="800">• Política Fiscal: INEFICAZ</text>
        <text x="36" y="167" fill="#fffdf7" font-size="10" font-weight="600">Gasto ↑ → juros ↑ → câmbio aprecia</text>
        <text x="36" y="180" fill="#fffdf7" font-size="10" font-weight="600">→ Exportações Líquidas caem.</text>
        <rect x="300" y="42" width="255" height="162" rx="10" fill="#2f201f" stroke="#c4dae8" stroke-width="1.6" />
        <text x="427" y="64" text-anchor="middle" fill="#c4dae8" font-size="11.5" font-weight="800">CÂMBIO FIXO</text>
        <line x1="314" y1="74" x2="540" y2="74" stroke="#c4dae8" stroke-opacity="0.25" />
        <text x="316" y="98" fill="#feefb8" font-size="10.5" font-weight="800">• Política Fiscal: EFICAZ</text>
        <text x="316" y="113" fill="#fffdf7" font-size="10" font-weight="600">BCB compra divisas para segurar o</text>
        <text x="316" y="126" fill="#fffdf7" font-size="10" font-weight="600">câmbio e expande oferta monetária.</text>
        <text x="316" y="152" fill="#c4dae8" font-size="10.5" font-weight="800">• Política Monetária: INEFICAZ</text>
        <text x="316" y="167" fill="#fffdf7" font-size="10" font-weight="600">Perda de autonomia monetária.</text>
        <rect x="570" y="42" width="250" height="162" rx="10" fill="#2f201f" stroke="#feefb8" stroke-width="1.6" />
        <text x="695" y="64" text-anchor="middle" fill="#feefb8" font-size="11.5" font-weight="800">CONTAS EXTERNAS &amp; PHILLIPS</text>
        <line x1="584" y1="74" x2="806" y2="74" stroke="#feefb8" stroke-opacity="0.25" />
        <text x="586" y="96" fill="#fffdf7" font-size="10" font-weight="600">• <tspan font-weight="800" fill="#c4dae8">PIB = C + I + G + (X - M)</tspan></text>
        <text x="586" y="117" fill="#fffdf7" font-size="10" font-weight="600">• <tspan font-weight="800" fill="#c4dae8">PNB = PIB - RLEE</tspan></text>
        <text x="586" y="138" fill="#fffdf7" font-size="10" font-weight="600">• <tspan font-weight="800" fill="#feefb8">Curva de Phillips LP:</tspan> Vertical na</text>
        <text x="594" y="152" fill="#fffdf7" font-size="10" font-weight="600">taxa natural de desemprego (NAIRU).</text>
        <text x="586" y="177" fill="#c4dae8" font-size="9.5" font-weight="700">Sem trade-off inflação/desemprego no LP.</text>
      </svg>
    `,
    fgvTraps: [
      'No Balanço de Pagamentos do Brasil (metodologia BPM6 do FMI adotada pelo BCB), um sinal POSITIVO na Conta Financeira representa aumento líquido de passivos (entrada líquida de capital estrangeiro no país) ou redução líquida de ativos externos.',
      'Na Curva de Phillips aceleracionista, no CURTO PRAZO existe relação inversa entre inflação não esperada e desemprego; porém, no LONGO PRAZO, quando as expectativas se ajustam (π = πᵉ), a Curva de Phillips é VERTICAL sobre a taxa natural de desemprego (NAIRU), pois políticas monetárias expansionistas geram apenas mais inflação sem reduzir o desemprego.',
      'Na Contabilidade Nacional, a compra de um imóvel usado ou de ações na bolsa de valores NÃO entra no cálculo do PIB do ano corrente (apenas a comissão de corretagem do serviço prestado no ano entra no PIB).'
    ],
    quiz: [
      {
        question: '(Estilo FGV) Considere uma pequena economia aberta com perfeita mobilidade internacional de capitais operando sob regime de taxa de câmbio flutuante, conforme o modelo Mundell-Fleming (IS-LM-BP). Caso o Banco Central execute uma política monetária expansionista, o efeito esperado no curto prazo será:',
        options: [
          'Apreciação da moeda nacional, queda das exportações líquidas e ineficácia sobre o nível de produto.',
          'Depreciação da moeda nacional, estímulo às exportações líquidas e elevação do nível de produto de equilíbrio.',
          'Elevação permanente da taxa de juros doméstica acima da taxa internacional.',
          'Perda total de reservas internacionais sem alteração na taxa de câmbio.'
        ],
        correctIndex: 1,
        explanation: 'Correta: B. Sob câmbio flutuante e perfeita mobilidade de capitais, a expansão monetária pressiona os juros domésticos para baixo, provocando saída de capitais e depreciação cambial. A moeda mais depreciada torna os produtos nacionais mais competitivos, elevando as exportações líquidas (X - M) e deslocando a curva IS para a direita (alta eficácia da política monetária).'
      },
      {
        question: '(Estilo FGV) Em determinado ano, um país registrou Produto Interno Bruto (PIB) de R$ 10 trilhões. Sabendo que as remessas de lucros, dividendos e juros enviadas ao exterior superaram em R$ 300 bilhões as rendas recebidas do exterior (Renda Líquida Enviada ao Exterior positiva de R$ 300 bilhões), o Produto Nacional Bruto (PNB) desse país foi de:',
        options: ['R$ 10,3 trilhões.', 'R$ 9,7 trilhões.', 'R$ 10,0 trilhões.', 'R$ 9,4 trilhões.'],
        correctIndex: 1,
        explanation: 'Correta: B. Pela identidade macroeconômica, PNB = PIB - RLEE. Como o país enviou liquidamente R$ 300 bilhões (0,3 trilhão) para não residentes no exterior, PNB = 10,0 - 0,3 = R$ 9,7 trilhões.'
      }
    ]
  },
  {
    id: 'bcb-esp3-politica-monetaria',
    group: 'especificos',
    stepNumber: 'E3',
    moduleTitle: 'Módulo II • Específico 03',
    shortTitle: 'Política Monetária',
    subtitle: 'COPOM, Taxa SELIC, Meios de Pagamento (M1-M4), Multiplicador e Metas',
    discipline: 'Economia Monetária e Bancária',
    level: 'Conhecimentos Específicos (Auditor)',
    estimatedTime: '65 min de leitura ativa',
    fgvWeight: 'Altíssima incidência (Meios de Pagamento, Base Monetária, COPOM e Regra de Taylor)',
    intro: `
      <p class="leading-relaxed text-[#432f2e]/90">
        A <span class="term-hl">Economia Monetária</span> detalha como o Banco Central cria, controla e transmite a liquidez para toda a economia. Este módulo é indispensável para entender o funcionamento do <span class="term-hl">Regime de Metas para a Inflação</span>, as reuniões do <span class="term-hl">COPOM</span>, a distinção entre <span class="term-hl">SELIC Meta e SELIC Over</span>, a <span class="term-hl">Base Monetária (B)</span>, o <span class="term-hl">Multiplicador Monetário (m)</span> e os agregados monetários <span class="term-hl">M1, M2, M3 e M4</span>.
      </p>
    `,
    sections: [
      {
        id: 'e3-sec1',
        heading: '1. Base Monetária, Multiplicador Bancário e Agregados Monetários (M1 a M4)',
        body: `
          <ul class="space-y-2 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">Base Monetária (B = PMPP + R):</span> É o passivo monetário do Banco Central (moeda primária), composta pelo <span class="term-hl">Papel-Moeda em Poder do Público (PMPP)</span> somado às <span class="term-hl">Reservas Bancárias (R)</span> (encaixes compulsórios e voluntários dos bancos comerciais depositados no BCB + moeda em caixa dos bancos).</li>
            <li><span class="term-hl">Meios de Pagamento Restritos (M1 = PMPP + DV):</span> Soma do <span class="term-hl">Papel-Moeda em Poder do Público (PMPP)</span> com os <span class="term-hl">Depósitos à Vista (DV)</span> nos bancos comerciais (liquidez imediata, sem remuneração de juros).</li>
            <li><span class="term-hl">Multiplicador Monetário (m = M1 / B):</span> Expressa quantas unidades de M1 são geradas para cada real de Base Monetária emitida pelo BCB. Sua fórmula clássica é: <span class="term-hl">m = 1 / [c + r · (1 - c)]</span>, onde <em>c = PMPP / M1</em> (preferência do público por papel-moeda) e <em>r = R / DV</em> (taxa de reservas bancárias). Se o BCB <span class="term-hl">aumenta o depósito compulsório (r)</span>, o multiplicador <em>m</em> diminui e a oferta monetária M1 contrai.</li>
            <li><span class="term-hl">Agregados Monetários Amplos (Critério BCB):</span> <span class="term-hl">M1</span> = PMPP + Depósitos à Vista; <span class="term-hl">M2</span> = M1 + Depósitos Especiais Remunerados + Depósitos de Poupança + Títulos emitidos por instituições depositárias (CDB, LCI, LCA); <span class="term-hl">M3</span> = M2 + Quotas de Fundos de Renda Fixa + Operações Compromissadas registradas no Selic; e <span class="term-hl">M4</span> = M3 + Títulos Públicos de alta liquidez (LFT, LTN, NTN).</li>
          </ul>
        `
      },
      {
        id: 'e3-sec2',
        heading: '2. Regime de Metas para a Inflação, COPOM e Canais de Transmissão',
        body: `
          <ul class="space-y-2 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">Governança das Metas de Inflação (Decreto nº 3.088/1999 e atualizações):</span> O <span class="term-hl">CMN</span> define o índice oficial (<span class="term-hl">IPCA</span> calculado pelo IBGE), a <span class="term-hl">meta central</span> e o <span class="term-hl">intervalo de tolerância</span> (atualmente ±1,5 ponto percentual sob regime de meta contínua). Caso a inflação acumulada em 12 meses ultrapasse o limite superior ou inferior por 6 meses consecutivos, o Presidente do BCB deve divulgar <span class="term-hl">Carta Aberta ao Ministro da Fazenda</span> explicando as causas do descumprimento, as providências adotadas e o prazo estimado para retorno à meta.</li>
            <li><span class="term-hl">COPOM (Comitê de Política Monetária):</span> Órgão colegiado formado pelo Presidente e pelos 8 Diretores do BCB que se reúne ordinariamente <span class="term-hl">8 vezes por ano</span> (a cada cerca de 45 dias, em dois dias: terça e quarta-feira) para definir a <span class="term-hl">Meta para a Taxa SELIC</span> e divulgar o eventual viés. A mesa de operações do BCB atua diariamente no mercado aberto (<span class="term-hl">operações compromissadas</span> com títulos públicos federais) para manter a <span class="term-hl">Taxa SELIC Over</span> (taxa efetiva média dos financiamentos diários lastreados em títulos públicos no sistema SELIC) alinhada à meta definida pelo COPOM.</li>
            <li><span class="term-hl">Canais de Transmissão da Política Monetária:</span> A variação da taxa SELIC afeta a inflação e o produto por meio de 5 canais principais: (1) <span class="term-hl">Canal da Taxa de Juros</span> (custo do crédito para consumo e investimento); (2) <span class="term-hl">Canal da Taxa de Câmbio</span> (juros maiores atraem capital e apreciam o Real, barateando importados); (3) <span class="term-hl">Canal do Crédito</span> (seleção adversa e oferta bancária); (4) <span class="term-hl">Canal do Preço dos Ativos / Riqueza</span>; e (5) <span class="term-hl">Canal das Expectativas</span> (ancoragem das projeções do Boletim Focus).</li>
          </ul>
        `
      }
    ],
    svgDiagramTitle: 'Criação de Moeda (Base Monetária → M1-M4) e Mecanismo do COPOM',
    svgDiagram: `
      <svg viewBox="0 0 840 220" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e] p-2">
        <text x="420" y="24" text-anchor="middle" fill="#feefb8" font-size="13" font-weight="800">MECANISMO MONETÁRIO: BASE MONETÁRIA, AGREGADOS (M1-M4) &amp; COPOM</text>
        <rect x="20" y="42" width="240" height="162" rx="10" fill="#2f201f" stroke="#feefb8" stroke-width="1.6" />
        <text x="140" y="64" text-anchor="middle" fill="#feefb8" font-size="11.5" font-weight="800">BASE MONETÁRIA (B)</text>
        <line x1="34" y1="74" x2="246" y2="74" stroke="#feefb8" stroke-opacity="0.25" />
        <text x="36" y="96" fill="#c4dae8" font-size="10.5" font-weight="800">B = PMPP + Reservas Bancárias</text>
        <text x="36" y="117" fill="#fffdf7" font-size="10" font-weight="600">• Passivo monetário do BCB.</text>
        <text x="36" y="137" fill="#fffdf7" font-size="10" font-weight="600">• Multiplicador: m = M1 / B</text>
        <text x="36" y="158" fill="#feefb8" font-size="10" font-weight="800">m = 1 / [c + r · (1 - c)]</text>
        <text x="36" y="182" fill="#e5dcc5" font-size="9.5">Compulsório (r) ↑ → Multiplicador (m) ↓</text>
        <rect x="276" y="42" width="280" height="162" rx="10" fill="#2f201f" stroke="#c4dae8" stroke-width="1.6" />
        <text x="416" y="64" text-anchor="middle" fill="#c4dae8" font-size="11.5" font-weight="800">AGREGADOS MONETÁRIOS (BCB)</text>
        <line x1="290" y1="74" x2="542" y2="74" stroke="#c4dae8" stroke-opacity="0.25" />
        <text x="292" y="96" fill="#feefb8" font-size="10.5" font-weight="800">M1:</text>
        <text x="320" y="96" fill="#fffdf7" font-size="10" font-weight="600">PMPP + Depósitos à Vista (liquidez total).</text>
        <text x="292" y="118" fill="#feefb8" font-size="10.5" font-weight="800">M2:</text>
        <text x="320" y="118" fill="#fffdf7" font-size="10" font-weight="600">M1 + Poupança + Títulos Bancários (CDB/LCI).</text>
        <text x="292" y="140" fill="#feefb8" font-size="10.5" font-weight="800">M3:</text>
        <text x="320" y="140" fill="#fffdf7" font-size="10" font-weight="600">M2 + Fundos Renda Fixa + Compromissadas.</text>
        <text x="292" y="162" fill="#feefb8" font-size="10.5" font-weight="800">M4:</text>
        <text x="320" y="162" fill="#fffdf7" font-size="10" font-weight="600">M3 + Títulos Públicos Federais (Selic).</text>
        <text x="292" y="185" fill="#c4dae8" font-size="9.5" font-weight="700">Liquidez decrescente de M1 para M4.</text>
        <rect x="572" y="42" width="248" height="162" rx="10" fill="#2f201f" stroke="#feefb8" stroke-width="1.6" />
        <text x="696" y="64" text-anchor="middle" fill="#feefb8" font-size="11.5" font-weight="800">COPOM &amp; METAS DE INFLAÇÃO</text>
        <line x1="586" y1="74" x2="806" y2="74" stroke="#feefb8" stroke-opacity="0.25" />
        <text x="588" y="96" fill="#fffdf7" font-size="10" font-weight="600">• <tspan font-weight="800" fill="#c4dae8">CMN:</tspan> Fixa meta e banda do IPCA.</text>
        <text x="588" y="117" fill="#fffdf7" font-size="10" font-weight="600">• <tspan font-weight="800" fill="#c4dae8">COPOM:</tspan> 8 reuniões/ano; fixa Selic.</text>
        <text x="588" y="138" fill="#fffdf7" font-size="10" font-weight="600">• <tspan font-weight="800" fill="#feefb8">Regra de Taylor:</tspan> Selic responde ao</text>
        <text x="596" y="152" fill="#fffdf7" font-size="10" font-weight="600">desvio da inflação e hiato do produto.</text>
        <text x="588" y="177" fill="#c4dae8" font-size="9.5" font-weight="700">Defasagem da pol. monetária: 6 a 18 meses.</text>
      </svg>
    `,
    fgvTraps: [
      'Se um cliente saca R$ 1.000,00 de sua conta corrente (Depósito à Vista) e guarda em espécie no bolso (PMPP), o que acontece imediatamente com M1 e com a Base Monetária (B)? NADA! Ambos permanecem inalterados no primeiro instante (apenas houve troca dentro de M1 entre DV e PMPP), mas como o público reteve mais moeda em espécie (aumentou c), o multiplicador monetário diminui nos ciclos seguintes.',
      'O CMN define a meta de inflação (o "alvo"), enquanto o COPOM (órgão interno do BCB) decide o instrumento (a Meta para a Taxa SELIC) para atingir aquela meta (independência de instrumentos, não de metas).',
      'Pelo Princípio de Taylor, para estabilizar a inflação, quando a inflação esperada sobe 1 ponto percentual, o Banco Central deve elevar a taxa nominal de juros (SELIC) em MAIS de 1 ponto percentual, de modo a elevar a taxa REAL de juros.'
    ],
    quiz: [
      {
        question: '(Estilo FGV) Considere uma economia em que o público mantém 20% dos meios de pagamento em papel-moeda (c = 0,20) e os bancos comerciais mantêm reservas totais correspondentes a 25% dos depósitos à vista (r = 0,25). Nessa economia, o valor do multiplicador monetário (m = M1 / B) é igual a:',
        options: ['2,0.', '2,5.', '4,0.', '5,0.'],
        correctIndex: 1,
        explanation: 'Correta: B. Pela fórmula do multiplicador monetário m = 1 / [c + r · (1 - c)], substituímos c = 0,20 e r = 0,25: m = 1 / [0,20 + 0,25 · (1 - 0,20)] = 1 / [0,20 + 0,25 · 0,80] = 1 / [0,20 + 0,20] = 1 / 0,40 = 2,5.'
      },
      {
        question: '(Estilo FGV) No âmbito do Regime de Metas para a Inflação vigente no Brasil, caso a inflação acumulada medida pelo IPCA descumpra os limites do intervalo de tolerância estabelecidos pelo Conselho Monetário Nacional (CMN), cabe ao Presidente do Banco Central do Brasil:',
        options: [
          'Alterar unilateralmente a meta de inflação para o exercício seguinte.',
          'Divulgar carta aberta ao Ministro da Fazenda contendo a descrição detalhada das causas do descumprimento, as providências para assegurar o retorno da inflação aos limites estabelecidos e o prazo no qual se espera que as providências produzam efeito.',
          'Solicitar ao Senado Federal a suspensão imediata da autonomia operacional da autarquia.',
          'Substituir o IPCA pelo IGP-M como índice oficial de referência da política monetária.'
        ],
        correctIndex: 1,
        explanation: 'Correta: B. Conforme o regime legal das metas de inflação no Brasil, o descumprimento da meta exige transparência e prestação de contas mediante Carta Aberta do Presidente do BCB ao Ministro da Fazenda explicando causas, medidas corretivas e prazo de convergência.'
      }
    ]
  },
  {
    id: 'bcb-esp4-financas-mercados',
    group: 'especificos',
    stepNumber: 'E4',
    moduleTitle: 'Módulo II • Específico 04',
    shortTitle: 'Finanças & Capitais',
    subtitle: 'Títulos Públicos (LFT, LTN, NTN-B), Risco/Retorno, CAPM e Derivativos',
    discipline: 'Finanças e Mercado de Capitais',
    level: 'Conhecimentos Específicos (Auditor)',
    estimatedTime: '65 min de leitura ativa',
    fgvWeight: 'Altíssima incidência (Marcação a Mercado, Títulos do Tesouro, CAPM e Opções/Futuros)',
    intro: `
      <p class="leading-relaxed text-[#432f2e]/90">
        A estabilidade do sistema financeiro exige profundo conhecimento sobre precificação de ativos, gestão de riscos e funcionamento dos mercados monetário, de crédito, de capitais e de câmbio. A banca FGV cobra recorrentemente as características dos <span class="term-hl">Títulos Públicos Federais</span>, a relação inversa entre <span class="term-hl">taxa de juros e preço de títulos prefixados (Marcação a Mercado e Duration)</span>, a teoria de carteiras de <span class="term-hl">Markowitz e o modelo CAPM</span>, além dos instrumentos <span class="term-hl">Derivativos (Termo, Futuro, Opções e Swap)</span> e os acordos de <span class="term-hl">Basileia III</span>.
      </p>
    `,
    sections: [
      {
        id: 'e4-sec1',
        heading: '1. Títulos Públicos Federais e Marcação a Mercado (Risco de Taxa de Juros)',
        body: `
          <ul class="space-y-2 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">LTN (Tesouro Prefixado):</span> Título prefixado sem pagamento de cupons semestrais (zero-cupom); seu valor de face no vencimento é R$ 1.000,00 e é negociado com deságio. Possui <span class="term-hl">risco de taxa de juros</span> na marcação a mercado: se os juros de mercado sobem, o preço unitário (PU) da LTN cai; se os juros caem, o preço sobe.</li>
            <li><span class="term-hl">LFT (Tesouro Selic):</span> Título pós-fixado cuja rentabilidade acompanha a variação diária da Taxa SELIC. Possui <span class="term-hl">duration próxima de zero</span> e baixíssima volatilidade na marcação a mercado, sendo o ativo livre de risco de referência para liquidez diária.</li>
            <li><span class="term-hl">NTN-B Principal e NTN-B (Tesouro IPCA+):</span> Títulos híbridos que pagam uma taxa de juros real prefixada mais a variação do IPCA (a NTN-B paga cupons semestrais de juros; a NTN-B Principal paga tudo no vencimento).</li>
            <li><span class="term-hl">NTN-F (Tesouro Prefixado com Juros Semestrais):</span> Título prefixado com pagamento de cupons semestrais de juros.</li>
          </ul>
        `
      },
      {
        id: 'e4-sec2',
        heading: '2. Modelo CAPM, Derivativos (Hedge/Especulação) e Basileia III',
        body: `
          <ul class="space-y-2 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">Teoria de Carteiras e CAPM:</span> A diversificação elimina o <span class="term-hl">risco não sistemático (diversificável / específico)</span>, mas não elimina o <span class="term-hl">risco sistemático (de mercado)</span>, medido pelo coeficiente <span class="term-hl">Beta (β)</span>. Pela equação do CAPM: <span class="term-hl">E(Rᵢ) = Rf + βᵢ · [E(Rm) - Rf]</span> (Retorno Esperado = Taxa Livre de Risco + Beta × Prêmio de Risco de Mercado). Um ativo defensivo tem β &lt; 1; um ativo agressivo tem β &gt; 1.</li>
            <li><span class="term-hl">Mercados Derivativos:</span> (1) <span class="term-hl">Mercado a Termo</span> (negociado em balcão, contratos não padronizados, liquidação financeira ou física apenas no vencimento); (2) <span class="term-hl">Mercado Futuro</span> (negociado em bolsa/B3, contratos padronizados, exige margem de garantia e possui <span class="term-hl">ajuste diário</span> de perdas e ganhos); (3) <span class="term-hl">Opções</span> (o titular paga um prêmio e adquire o <span class="term-hl">direito</span>, mas não a obrigação, de comprar [<span class="term-hl">Call</span>] ou vender [<span class="term-hl">Put</span>] um ativo a preço de exercício predeterminado; o lançador recebe o prêmio e assume a <span class="term-hl">obrigação</span> caso exercido); e (4) <span class="term-hl">Swap</span> (troca de fluxos financeiros ou indexadores entre duas partes, como trocar dívida em dólar por CDI).</li>
            <li><span class="term-hl">Acordos de Basileia III (Regulação Prudencial):</span> Exigem que os bancos mantenham capital regulatório (Patrimônio de Referência) proporcional aos seus ativos ponderados pelo risco (RWA) para cobrir <span class="term-hl">risco de crédito, risco de mercado e risco operacional</span>, além de colchões de conservação de capital e índices de liquidez (LCR e NSFR).</li>
          </ul>
        `
      }
    ],
    svgDiagramTitle: 'Guia Rápido: Títulos Públicos Federais, CAPM e Mercados Derivativos',
    svgDiagram: `
      <svg viewBox="0 0 840 220" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e] p-2">
        <text x="420" y="24" text-anchor="middle" fill="#feefb8" font-size="13" font-weight="800">PRECIFICAÇÃO DE ATIVOS: TÍTULOS PÚBLICOS, CAPM &amp; DERIVATIVOS</text>
        <rect x="20" y="42" width="265" height="162" rx="10" fill="#2f201f" stroke="#feefb8" stroke-width="1.6" />
        <text x="152" y="64" text-anchor="middle" fill="#feefb8" font-size="11.5" font-weight="800">TÍTULOS PÚBLICOS FEDERAIS</text>
        <line x1="34" y1="74" x2="270" y2="74" stroke="#feefb8" stroke-opacity="0.25" />
        <text x="36" y="96" fill="#c4dae8" font-size="10.5" font-weight="800">• LFT:</text>
        <text x="72" y="96" fill="#fffdf7" font-size="10" font-weight="600">Pós-fixada (Selic) • Baixa vol.</text>
        <text x="36" y="118" fill="#c4dae8" font-size="10.5" font-weight="800">• LTN:</text>
        <text x="72" y="118" fill="#fffdf7" font-size="10" font-weight="600">Prefixada sem cupom (zero-cupom).</text>
        <text x="36" y="140" fill="#c4dae8" font-size="10.5" font-weight="800">• NTN-F:</text>
        <text x="82" y="140" fill="#fffdf7" font-size="10" font-weight="600">Prefixada com cupom semestral.</text>
        <text x="36" y="162" fill="#c4dae8" font-size="10.5" font-weight="800">• NTN-B:</text>
        <text x="84" y="162" fill="#fffdf7" font-size="10" font-weight="600">IPCA + Juros reais semestrais.</text>
        <text x="36" y="185" fill="#feefb8" font-size="9.5" font-weight="700">Juros de mercado ↑ → PU Prefixado ↓</text>
        <rect x="300" y="42" width="255" height="162" rx="10" fill="#2f201f" stroke="#c4dae8" stroke-width="1.6" />
        <text x="427" y="64" text-anchor="middle" fill="#c4dae8" font-size="11.5" font-weight="800">MODELO CAPM &amp; RISCO</text>
        <line x1="314" y1="74" x2="540" y2="74" stroke="#c4dae8" stroke-opacity="0.25" />
        <text x="316" y="96" fill="#feefb8" font-size="10.5" font-weight="800">E(Rᵢ) = Rf + βᵢ · [E(Rm) - Rf]</text>
        <text x="316" y="118" fill="#fffdf7" font-size="10" font-weight="600">• <tspan font-weight="800" fill="#c4dae8">Risco Sistemático (β):</tspan> Não é</text>
        <text x="324" y="132" fill="#fffdf7" font-size="10" font-weight="600">eliminado pela diversificação.</text>
        <text x="316" y="154" fill="#fffdf7" font-size="10" font-weight="600">• <tspan font-weight="800" fill="#c4dae8">Risco Específico:</tspan> Eliminado</text>
        <text x="324" y="168" fill="#fffdf7" font-size="10" font-weight="600">diversificando ativos na carteira.</text>
        <rect x="570" y="42" width="250" height="162" rx="10" fill="#2f201f" stroke="#feefb8" stroke-width="1.6" />
        <text x="695" y="64" text-anchor="middle" fill="#feefb8" font-size="11.5" font-weight="800">DERIVATIVOS (B3 / BALCÃO)</text>
        <line x1="584" y1="74" x2="806" y2="74" stroke="#feefb8" stroke-opacity="0.25" />
        <text x="586" y="96" fill="#fffdf7" font-size="10" font-weight="600">• <tspan font-weight="800" fill="#c4dae8">Futuro:</tspan> Padronizado + Ajuste Diário.</text>
        <text x="586" y="117" fill="#fffdf7" font-size="10" font-weight="600">• <tspan font-weight="800" fill="#c4dae8">Termo:</tspan> Balcão, liquida no vencimento.</text>
        <text x="586" y="138" fill="#fffdf7" font-size="10" font-weight="600">• <tspan font-weight="800" fill="#feefb8">Opção Call:</tspan> Direito de comprar.</text>
        <text x="586" y="159" fill="#fffdf7" font-size="10" font-weight="600">• <tspan font-weight="800" fill="#feefb8">Opção Put:</tspan> Direito de vender.</text>
        <text x="586" y="180" fill="#fffdf7" font-size="10" font-weight="600">• <tspan font-weight="800" fill="#c4dae8">Swap:</tspan> Troca de fluxos/indexadores.</text>
      </svg>
    `,
    fgvTraps: [
      'Em Opções, o TITULAR (comprador da opção) paga o prêmio e tem o DIREITO (nunca a obrigação!), limitando sua perda máxima ao valor do prêmio pago. Já o LANÇADOR (vendedor da opção) recebe o prêmio e assume a OBRIGAÇÃO de comprar ou vender caso o titular exerça a opção.',
      'Se um exportador brasileiro deseja proteger-se (fazer hedge) contra uma QUEDA do dólar no futuro, ele deve assumir posição VENDIDA em contrato futuro de dólar ou comprar uma OPÇÃO DE VENDA (Put) de dólar.',
      'Quanto maior a Duration (prazo médio ponderado dos fluxos) de um título de renda fixa prefixado, MAIOR será a sensibilidade (volatilidade) do seu preço diante de variações na taxa de juros de mercado.'
    ],
    quiz: [
      {
        question: '(Estilo FGV) Determinada ação negociada na B3 apresenta coeficiente Beta (β) igual a 1,4. Sabendo que a taxa livre de risco (Rf) é de 10% ao ano e o retorno esperado da carteira de mercado E(Rm) é de 15% ao ano, o retorno esperado dessa ação segundo o modelo CAPM é:',
        options: ['15,0% ao ano.', '17,0% ao ano.', '21,0% ao ano.', '24,0% ao ano.'],
        correctIndex: 1,
        explanation: 'Correta: B. Pela fórmula do CAPM: E(Ri) = Rf + β · [E(Rm) - Rf]. Substituindo os valores: E(Ri) = 10% + 1,4 · (15% - 10%) = 10% + 1,4 · 5% = 10% + 7% = 17,0% ao ano.'
      },
      {
        question: '(Estilo FGV) Uma empresa brasileira possui receita integralmente em reais, mas contraiu um empréstimo em dólar norte-americano com vencimento em 12 meses. Temendo uma forte valorização do dólar frente ao real até o vencimento da dívida, a diretoria financeira decide realizar uma operação de hedge utilizando opções cambiais. A operação adequada para proteger a empresa contra a alta do dólar consiste em:',
        options: [
          'Comprar uma opção de compra (Call) de dólar.',
          'Vender (lançar) uma opção de compra (Call) de dólar.',
          'Comprar uma opção de venda (Put) de dólar.',
          'Assumir posição vendida em contrato futuro de dólar.'
        ],
        correctIndex: 0,
        explanation: 'Correta: A. Como a empresa tem uma dívida em dólar e teme a ALTA da moeda estrangeira, ela precisa garantir o direito de comprar dólares a um preço máximo prefixado. Para isso, deve comprar uma opção de compra (Call) de dólar.'
      }
    ]
  },
  {
    id: 'bcb-esp5-contab-cosif',
    group: 'especificos',
    stepNumber: 'E5',
    moduleTitle: 'Módulo II • Específico 05',
    shortTitle: 'Contabilidade & COSIF',
    subtitle: 'Contabilidade Geral, CPCs e Contabilidade de Instituições Financeiras (COSIF)',
    discipline: 'Contabilidade Geral e COSIF',
    level: 'Conhecimentos Específicos (Auditor)',
    estimatedTime: '65 min de leitura ativa',
    fgvWeight: 'Alta incidência (Balanço Bancário, Operações de Crédito e Padrão COSIF)',
    intro: `
      <p class="leading-relaxed text-[#432f2e]/90">
        Para fiscalizar e supervisionar as instituições financeiras, o Auditor do Banco Central domina tanto a <span class="term-hl">Contabilidade Societária (Lei nº 6.404/1976 e CPCs)</span> quanto o <span class="term-hl">Padrão Contábil das Instituições Reguladas pelo Banco Central do Brasil (COSIF - Resolução CMN nº 4.858/2020)</span>. A principal diferença estrutural é que o balanço de um banco apresenta as contas em <span class="term-hl">ordem decrescente de liquidez</span>, refletindo a intermediação financeira como atividade principal.
      </p>
    `,
    sections: [
      {
        id: 'e5-sec1',
        heading: '1. Estrutura Patrimonial Geral e Particularidades do Balanço Bancário (COSIF)',
        body: `
          <ul class="space-y-2 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">Equação Patrimonial e Partidas Dobradas:</span> <span class="term-hl">Ativo = Passivo + Patrimônio Líquido</span>, sob o <span class="term-hl">Regime de Competência</span> (receitas e despesas são reconhecidas quando incorridas, independentemente do trânsito financeiro).</li>
            <li><span class="term-hl">Inversão Lógica no Balanço de um Banco:</span> Em uma instituição financeira, os <span class="term-hl">empréstimos e financiamentos concedidos aos clientes (Operações de Crédito)</span> são bens/direitos a receber, portanto pertencem ao <span class="term-hl">ATIVO</span> do banco! Já os <span class="term-hl">depósitos captados dos clientes (Depósitos à Vista, Poupança e CDBs)</span> são dívidas do banco perante os depositantes, portanto pertencem ao <span class="term-hl">PASSIVO EXIGÍVEL</span> do banco!</li>
            <li><span class="term-hl">Estrutura de Contas do COSIF:</span> O elenco de contas do COSIF organiza-se em grupos numerados: <span class="term-hl">1 - Ativo Circulante e Realizável a Longo Prazo</span>; <span class="term-hl">2 - Ativo Permanente</span>; <span class="term-hl">3 - Compensação Ativa</span>; <span class="term-hl">4 - Passivo Circulante e Exigível a Longo Prazo</span>; <span class="term-hl">6 - Patrimônio Líquido</span>; <span class="term-hl">7 - Contas de Resultado Credoras (Receitas)</span>; <span class="term-hl">8 - Contas de Resultado Devedoras (Despesas)</span>; e <span class="term-hl">9 - Compensação Passiva</span>.</li>
          </ul>
        `
      },
      {
        id: 'e5-sec2',
        heading: '2. Instrumentos Financeiros (CPC 48 / IFRS 9) e Perda Esperada',
        body: `
          <ul class="space-y-2 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">Classificação de Ativos Financeiros (CPC 48):</span> Conforme o modelo de negócios da entidade e as características dos fluxos de caixa contratuais (SPPI - somente principal e juros), os ativos financeiros mensuram-se a: (1) <span class="term-hl">Custo Amortizado</span> (mantidos para receber fluxos contratuais); (2) <span class="term-hl">Valor Justo por meio de Outros Resultados Abrangentes - VJORA</span> (mantidos tanto para receber fluxos contratuais quanto para venda, com variação no PL); ou (3) <span class="term-hl">Valor Justo por meio do Resultado - VJR</span> (negociação ativa, com variação diretamente na DRE).</li>
            <li><span class="term-hl">Provisão para Perdas de Crédito Esperadas (Resolução CMN nº 4.966/2021):</span> Em alinhamento ao IFRS 9, as instituições financeiras constituem provisão com base na <span class="term-hl">perda esperada</span> (e não apenas perda incorrida), classificando as operações em 3 estágios de risco de crédito desde a concessão.</li>
          </ul>
        `
      }
    ],
    svgDiagramTitle: 'Anatomia do Balanço Bancário (COSIF) & Classificação de Ativos Financeiros',
    svgDiagram: `
      <svg viewBox="0 0 840 215" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e] p-2">
        <text x="420" y="24" text-anchor="middle" fill="#feefb8" font-size="13" font-weight="800">BALANÇO PATRIMONIAL BANCÁRIO (PADRÃO COSIF) &amp; INSTRUMENTOS FINANCEIROS</text>
        <rect x="20" y="42" width="265" height="156" rx="10" fill="#2f201f" stroke="#c4dae8" stroke-width="1.6" />
        <text x="152" y="64" text-anchor="middle" fill="#c4dae8" font-size="11.5" font-weight="800">ATIVO DO BANCO (APLICAÇÕES)</text>
        <line x1="34" y1="74" x2="270" y2="74" stroke="#c4dae8" stroke-opacity="0.25" />
        <text x="36" y="96" fill="#fffdf7" font-size="10" font-weight="600">• Disponibilidades e Reservas no BCB.</text>
        <text x="36" y="116" fill="#fffdf7" font-size="10" font-weight="600">• Títulos e Valores Mobiliários (TVM).</text>
        <text x="36" y="136" fill="#feefb8" font-size="10" font-weight="800">• Operações de Crédito (Empréstimos).</text>
        <text x="36" y="156" fill="#fffdf7" font-size="10" font-weight="600">• (-) Provisão p/ Perdas Esperadas.</text>
        <text x="36" y="180" fill="#c4dae8" font-size="9.5" font-weight="700">Ordem decrescente de liquidez.</text>
        <rect x="300" y="42" width="255" height="156" rx="10" fill="#2f201f" stroke="#feefb8" stroke-width="1.6" />
        <text x="427" y="64" text-anchor="middle" fill="#feefb8" font-size="11.5" font-weight="800">PASSIVO &amp; PL (ORIGENS)</text>
        <line x1="314" y1="74" x2="540" y2="74" stroke="#feefb8" stroke-opacity="0.25" />
        <text x="316" y="96" fill="#feefb8" font-size="10" font-weight="800">• Depósitos (À Vista, Poupança, CDB).</text>
        <text x="316" y="116" fill="#fffdf7" font-size="10" font-weight="600">• Captações no Mercado Aberto.</text>
        <text x="316" y="136" fill="#fffdf7" font-size="10" font-weight="600">• Obrigações por Empréstimos/Repasses.</text>
        <text x="316" y="158" fill="#c4dae8" font-size="10" font-weight="800">• Patrimônio Líquido (Capital + Reservas).</text>
        <rect x="570" y="42" width="250" height="156" rx="10" fill="#2f201f" stroke="#c4dae8" stroke-width="1.6" />
        <text x="695" y="64" text-anchor="middle" fill="#c4dae8" font-size="11.5" font-weight="800">CPC 48 / RES. CMN 4.966</text>
        <line x1="584" y1="74" x2="806" y2="74" stroke="#c4dae8" stroke-opacity="0.25" />
        <text x="586" y="96" fill="#fffdf7" font-size="10" font-weight="600">• <tspan font-weight="800" fill="#feefb8">Custo Amortizado:</tspan> Receber fluxos.</text>
        <text x="586" y="118" fill="#fffdf7" font-size="10" font-weight="600">• <tspan font-weight="800" fill="#feefb8">VJORA:</tspan> Receber ou vender (varia PL).</text>
        <text x="586" y="140" fill="#fffdf7" font-size="10" font-weight="600">• <tspan font-weight="800" fill="#feefb8">VJR:</tspan> Negociação (varia DRE).</text>
        <text x="586" y="168" fill="#c4dae8" font-size="9.5" font-weight="700">Spread Bancário = Juros Ativos - Juros Passivos</text>
      </svg>
    `,
    fgvTraps: [
      'Nunca confunda a ótica do cliente com a ótica do banco: para você (cliente), seu saldo em conta corrente ou CDB é um ATIVO; para o BANCO, o seu depósito é uma obrigação a devolver quando você sacar, logo é um PASSIVO!',
      'No COSIF, a receita de juros ganha pelo banco em um empréstimo concedido é reconhecida pro rata temporis pelo REGIME DE COMPETÊNCIA (mesmo antes de o cliente pagar a parcela), enquanto a operação estiver adimplente.',
      'Descontos financeiros concedidos são Despesas Financeiras na DRE; descontos incondicionais (comerciais) destacados na nota fiscal são Deduções da Receita Bruta.'
    ],
    quiz: [
      {
        question: '(Estilo FGV) Na escrituração contábil de um banco múltiplo estruturada segundo o Padrão Contábil das Instituições Reguladas pelo Banco Central do Brasil (COSIF), os depósitos à vista captados de correntistas e as operações de crédito concedidas a mutuários são classificados, respectivamente, no:',
        options: [
          'Ativo Circulante e Passivo Circulante.',
          'Passivo Circulante e Ativo Circulante/Realizável a Longo Prazo.',
          'Patrimônio Líquido e Ativo Permanente.',
          'Passivo Circulante e Patrimônio Líquido.'
        ],
        correctIndex: 1,
        explanation: 'Correta: B. Sob a ótica da instituição financeira, os depósitos à vista captados dos clientes representam obrigações exigíveis imediata ou a curto prazo (Passivo Circulante), enquanto os empréstimos concedidos (operações de crédito) representam direitos a receber (Ativo).'
      },
      {
        question: '(Estilo FGV) De acordo com o CPC 48 (Instrumentos Financeiros), um título de dívida adquirido por uma instituição financeira dentro de um modelo de negócios cujo objetivo seja tanto o recebimento dos fluxos de caixa contratuais (principal e juros) quanto a venda do ativo financeiro deverá ser mensurado a:',
        options: [
          'Custo histórico corrigido pela inflação.',
          'Valor Justo por meio de Outros Resultados Abrangentes (VJORA).',
          'Custo Amortizado, sem reconhecimento de variações de valor justo.',
          'Valor realizável líquido exclusivo no Patrimônio Líquido.'
        ],
        correctIndex: 1,
        explanation: 'Correta: B. Pelo CPC 48, ativos financeiros mantidos em modelo de negócios misto (receber fluxos contratuais de principal e juros E vender) são mensurados a Valor Justo por meio de Outros Resultados Abrangentes (VJORA).'
      }
    ]
  },
  {
    id: 'bcb-esp6-tecnico-gestao',
    group: 'especificos',
    stepNumber: 'E6',
    moduleTitle: 'Módulo II • Específico 06',
    shortTitle: 'Gestão & Técnico BCB',
    subtitle: 'Administração Pública, Gestão de Processos/Projetos, Arquivologia e Ética',
    discipline: 'Conhecimentos Específicos • Técnico BCB',
    level: 'Núcleo Específico (Técnico do BCB)',
    estimatedTime: '60 min de leitura ativa',
    fgvWeight: 'Altíssima incidência para o cargo de Técnico do Banco Central (Administração, BSC, PDCA e Arquivo)',
    intro: `
      <p class="leading-relaxed text-[#432f2e]/90">
        Este módulo consolida as disciplinas específicas exigidas para o cargo de <span class="term-hl">Técnico do Banco Central do Brasil</span> (e também cobradas na parte de gestão pública para Auditor): <span class="term-hl">Administração Geral e Pública</span> (evolução dos modelos patrimonialista, burocrático e gerencial; governança e accountability), <span class="term-hl">Planejamento Estratégico, Gestão de Processos (BPM) e Projetos (PMBOK)</span>, <span class="term-hl">Gestão de Pessoas e Atendimento ao Cidadão</span>, <span class="term-hl">Noções de Arquivologia (Teoria das Três Idades)</span> e <span class="term-hl">Ética no Serviço Público (Decreto nº 1.171/1994 e Código de Conduta do BCB)</span>.
      </p>
    `,
    sections: [
      {
        id: 'e6-sec1',
        heading: '1. Administração Pública, Planejamento (SWOT/BSC) e Gestão de Processos (PDCA)',
        body: `
          <ul class="space-y-2 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">Modelos de Administração Pública:</span> <span class="term-hl">Patrimonialista</span> (confusão entre o público e o privado); <span class="term-hl">Burocrática</span> (foco no controle rígido <em>a priori</em> dos processos, hierarquia e formalismo); e <span class="term-hl">Gerencial</span> (foco no cidadão-usuário, descentralização e <span class="term-hl">controle a posteriori dos resultados</span>).</li>
            <li><span class="term-hl">Ferramentas Estratégicas:</span> Na <span class="term-hl">Matriz SWOT (FOFA)</span>, Forças e Fraquezas são variáveis <span class="term-hl">internas</span> controláveis pela organização; Oportunidades e Ameaças são variáveis <span class="term-hl">externas</span> não controláveis. No <span class="term-hl">Balanced Scorecard (BSC)</span>, avalia-se o desempenho sob 4 perspectivas: <span class="term-hl">Financeira, Clientes, Processos Internos e Aprendizado e Crescimento</span>. No <span class="term-hl">Ciclo PDCA</span>, executa-se melhoria contínua em 4 fases: <em>Plan</em> (planejar), <em>Do</em> (executar), <em>Check</em> (verificar) e <em>Act</em> (agir corretivamente/padronizar).</li>
            <li><span class="term-hl">Eficiência vs. Eficácia vs. Efetividade (3 Es):</span> <span class="term-hl">Eficiência</span> refere-se ao uso econômico dos meios/recursos (fazer certo as coisas, menor custo); <span class="term-hl">Eficácia</span> refere-se ao alcance das metas/objetivos previstos; e <span class="term-hl">Efetividade</span> mede o impacto social duradouro transformador na sociedade.</li>
          </ul>
        `
      },
      {
        id: 'e6-sec2',
        heading: '2. Arquivologia (Teoria das Três Idades), Redação Oficial e Ética Pública',
        body: `
          <ul class="space-y-2 text-[#432f2e]/90 list-disc list-inside">
            <li><span class="term-hl">Ciclo Vital dos Documentos (Teoria das Três Idades):</span> (1) <span class="term-hl">Arquivo Corrente (1ª Idade)</span>: documentos em curso ou consultados frequentemente, mantidos junto ao setor produtor; (2) <span class="term-hl">Arquivo Intermediário (2ª Idade)</span>: documentos que perderam o uso administrativo frequente, mas aguardam cumprimento de prazos legais/prescricionais antes da destinação final; e (3) <span class="term-hl">Arquivo Permanente (3ª Idade)</span>: documentos de valor <span class="term-hl">histórico, probatório ou informativo</span> que devem ser <span class="term-hl">definitivamente preservados (jamais podem ser eliminados!)</span>.</li>
            <li><span class="term-hl">Manual de Redação da Presidência da República (Padrão Ofício):</span> A comunicação oficial exige impessoalidade, clareza, concisão, formalidade e uniformidade. Os fechos oficiais foram reduzidos a apenas dois: <span class="term-hl">"Respeitosamente,"</span> (para autoridades superiores, inclusive o Presidente da República) e <span class="term-hl">"Atenciosamente,"</span> (para autoridades de mesma hierarquia ou hierarquia inferior).</li>
            <li><span class="term-hl">Ética no Serviço Público (Decreto nº 1.171/1994):</span> O servidor público não pode jamais desprezar o elemento ético de sua conduta, devendo decidir não somente entre o legal e o ilegal, o justo e o injusto, o conveniente e o inconveniente, mas principalmente entre o <span class="term-hl">honesto e o desonesto</span>. A Comissão de Ética aplica exclusivamente a penalidade de <span class="term-hl">Censura</span> (fundamentada em parecer assinado por todos os integrantes com ciência do faltoso).</li>
          </ul>
        `
      }
    ],
    svgDiagramTitle: 'Ciclo Vital dos Documentos (3 Idades), Ferramentas de Gestão e Padrão Ofício',
    svgDiagram: `
      <svg viewBox="0 0 840 215" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e] p-2">
        <text x="420" y="24" text-anchor="middle" fill="#feefb8" font-size="13" font-weight="800">GESTÃO PÚBLICA, ARQUIVOLOGIA (3 IDADES) &amp; ÉTICA (DEC. 1.171/1994)</text>
        <rect x="20" y="42" width="265" height="156" rx="10" fill="#2f201f" stroke="#feefb8" stroke-width="1.6" />
        <text x="152" y="64" text-anchor="middle" fill="#feefb8" font-size="11.5" font-weight="800">GESTÃO &amp; INDICADORES (3 Es)</text>
        <line x1="34" y1="74" x2="270" y2="74" stroke="#feefb8" stroke-opacity="0.25" />
        <text x="36" y="96" fill="#fffdf7" font-size="10" font-weight="600">• <tspan font-weight="800" fill="#c4dae8">Eficiência:</tspan> Meios/recursos (fazer certo).</text>
        <text x="36" y="117" fill="#fffdf7" font-size="10" font-weight="600">• <tspan font-weight="800" fill="#c4dae8">Eficácia:</tspan> Alcance de metas/resultados.</text>
        <text x="36" y="138" fill="#fffdf7" font-size="10" font-weight="600">• <tspan font-weight="800" fill="#c4dae8">Efetividade:</tspan> Impacto real na sociedade.</text>
        <text x="36" y="164" fill="#feefb8" font-size="10" font-weight="800">SWOT: Forças/Fraquezas = Internas.</text>
        <rect x="300" y="42" width="255" height="156" rx="10" fill="#2f201f" stroke="#c4dae8" stroke-width="1.6" />
        <text x="427" y="64" text-anchor="middle" fill="#c4dae8" font-size="11.5" font-weight="800">ARQUIVOLOGIA (3 IDADES)</text>
        <line x1="314" y1="74" x2="540" y2="74" stroke="#c4dae8" stroke-opacity="0.25" />
        <text x="316" y="96" fill="#fffdf7" font-size="10" font-weight="600">• <tspan font-weight="800" fill="#feefb8">1ª Corrente:</tspan> Uso frequente (setor).</text>
        <text x="316" y="117" fill="#fffdf7" font-size="10" font-weight="600">• <tspan font-weight="800" fill="#feefb8">2ª Intermediária:</tspan> Aguarda prazo legal.</text>
        <text x="316" y="138" fill="#fffdf7" font-size="10" font-weight="600">• <tspan font-weight="800" fill="#feefb8">3ª Permanente:</tspan> Valor histórico</text>
        <text x="324" y="152" fill="#c4dae8" font-size="10" font-weight="800">(Inalienável e imprescritível).</text>
        <rect x="570" y="42" width="250" height="156" rx="10" fill="#2f201f" stroke="#feefb8" stroke-width="1.6" />
        <text x="695" y="64" text-anchor="middle" fill="#feefb8" font-size="11.5" font-weight="800">REDAÇÃO OFICIAL &amp; ÉTICA</text>
        <line x1="584" y1="74" x2="806" y2="74" stroke="#feefb8" stroke-opacity="0.25" />
        <text x="586" y="96" fill="#fffdf7" font-size="10" font-weight="600">• <tspan font-weight="800" fill="#c4dae8">Fechos:</tspan> Respeitosamente (superior)</text>
        <text x="594" y="110" fill="#fffdf7" font-size="10" font-weight="600">e Atenciosamente (mesma/inferior).</text>
        <text x="586" y="135" fill="#fffdf7" font-size="10" font-weight="600">• <tspan font-weight="800" fill="#feefb8">Comissão de Ética:</tspan> Aplica apenas</text>
        <text x="594" y="149" fill="#fffdf7" font-size="10" font-weight="600">pena de CENSURA (Dec. 1.171/94).</text>
      </svg>
    `,
    fgvTraps: [
      'Em Arquivologia, a passagem de documentos do arquivo corrente para o arquivo intermediário chama-se TRANSFERÊNCIA. Já a passagem de documentos do arquivo corrente ou intermediário para o arquivo permanente chama-se RECOLHIMENTO!',
      'Na Redação Oficial, o vocativo para o Presidente da República, Presidente do Congresso Nacional e Presidente do Supremo Tribunal Federal é "Excelentíssimo Senhor [Cargo],". Para as demais autoridades tratadas por Vossa Excelência (como Ministros de Estado e Presidente do BCB), usa-se "Senhor [Cargo],".',
      'Deixar o cidadão esperando em longa fila sem justificativa ou procrastinar o andamento de processo administrativo constitui não apenas falha operacional, mas grave dano moral e infração ética expressamente prevista no Decreto nº 1.171/1994.'
    ],
    quiz: [
      {
        question: '(Estilo FGV) Determinado departamento do Banco Central concluiu o trâmite administrativo de processos licitatórios já auditados, os quais perderam o uso frequente no setor, mas precisam ser guardados por mais 5 anos para eventual fiscalização do Tribunal de Contas da União antes de sua eliminação definitiva. De acordo com a Teoria das Três Idades da Arquivologia, a remessa desses documentos para guarda temporária denomina-se:',
        options: [
          'Recolhimento para o arquivo permanente.',
          'Transferência para o arquivo intermediário.',
          'Expurgo documental imediato.',
          'Classificação por assunto no protocolo corrente.'
        ],
        correctIndex: 1,
        explanation: 'Correta: B. A passagem de documentos do arquivo corrente (1ª idade) para o arquivo intermediário (2ª idade), onde aguardam o cumprimento de prazos prescricionais ou precaucionais, denomina-se TRANSFERÊNCIA. O recolhimento ocorre apenas quando o documento possui valor histórico/probatório definitivo e vai para o arquivo permanente.'
      },
      {
        question: '(Estilo FGV) Nos termos do Código de Ética Profissional do Servidor Público Civil do Poder Executivo Federal (Decreto nº 1.171/1994), a pena aplicável ao servidor público pela Comissão de Ética é exclusivamente a de:',
        options: [
          'Advertência verbal reservada.',
          'Suspensão de até 30 dias sem remuneração.',
          'Censura, fundamentada em parecer assinado por todos os seus integrantes com ciência do faltoso.',
          'Demissão por improbidade administrativa.'
        ],
        correctIndex: 2,
        explanation: 'Correta: C. Conforme o inciso XXII do Anexo ao Decreto nº 1.171/1994, a pena aplicável ao servidor público pela Comissão de Ética é a de CENSURA, e sua fundamentação constará do respectivo parecer, assinado por todos os seus integrantes, com ciência do faltoso.'
      }
    ]
  }
];

/* ============================================================================
   MOTOR DE VOZ DA PROFESSORA (WEB SPEECH API - PT-BR NATURAL + CONCURSOS)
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

  const priorityHints = [
    "francisca",
    "thalita",
    "natural",
    "online",
    "google português",
    "luciana",
    "vitória",
    "camila"
  ];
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
    // Termos jurídicos e econômicos de concursos
    .replace(/\barts?\.\s*/gi, "artigo ")
    .replace(/§\s*1º/g, "parágrafo primeiro")
    .replace(/§\s*2º/g, "parágrafo segundo")
    .replace(/§\s*3º/g, "parágrafo terceiro")
    .replace(/§\s*/g, "parágrafo ")
    .replace(/\bLC\s+nº\s*/gi, "Lei Complementar número ")
    .replace(/\bLei\s+nº\s*/gi, "Lei número ")
    .replace(/\bDecreto\s+nº\s*/gi, "Decreto número ")
    .replace(/\bResolução\s+CMN\s+nº\s*/gi, "Resolução do Cê Eme Ene número ")
    .replace(/\bCF\/88\b/gi, "Constituição Federal de mil novecentos e oitenta e oito")
    .replace(/\bCF\b/g, "Constituição Federal")
    .replace(/\bBCB\b/g, "Banco Central")
    .replace(/\bCMN\b/g, "Cê Eme Ene")
    .replace(/\bCOPOM\b/g, "Copom")
    .replace(/\bSELIC\b/g, "Selic")
    .replace(/\bIPCA\b/g, "Í Pê Cê Á")
    .replace(/\bCVM\b/g, "Cê Vê Eme")
    .replace(/\bSFN\b/g, "Sistema Financeiro Nacional")
    .replace(/\bFGV\b/g, "Éfe Gê Vê")
    .replace(/\bPIB\b/g, "Pib")
    .replace(/\bPNB\b/g, "Pê Ene Bê")
    .replace(/\bVPL\b/g, "Vê Pê Ele")
    .replace(/\bTIR\b/g, "Tir")
    .replace(/\bCOSIF\b/g, "Cosif")
    .replace(/\bex\.?:\s*/gi, "por exemplo: ")
    .replace(/\bvs\.\s*/gi, "versus ")
    .replace(/⇒|→/g, ", gerando ")
    .replace(/≠/g, " diferente de ")
    .replace(/≈/g, " aproximadamente ")
    .replace(/≤/g, " menor ou igual a ")
    .replace(/≥/g, " maior ou igual a ")
    .replace(/·/g, " vezes ")
    .replace(/÷/g, " dividido por ")
    .replace(/[•✦★]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function buildTeacherSpeechText(topic) {
  if (typeof AUDIO_SCRIPTS !== "undefined" && AUDIO_SCRIPTS[topic.id]) {
    return cleanTextForSpeech(AUDIO_SCRIPTS[topic.id]);
  }
  if (topic.audioScript) {
    return cleanTextForSpeech(topic.audioScript);
  }

  const parts = [];
  parts.push(`Vamos estudar agora ${cleanTextForSpeech(topic.shortTitle)}: ${cleanTextForSpeech(topic.subtitle)}.`);
  parts.push(cleanTextForSpeech(topic.intro));

  if (Array.isArray(topic.sections)) {
    topic.sections.forEach((sec) => {
      const headingClean = cleanTextForSpeech(sec.heading).replace(/^\d+[\.\)]\s*/, "");
      parts.push(`Sobre ${headingClean}: ${cleanTextForSpeech(sec.body)}`);
    });
  }

  if (Array.isArray(topic.fgvTraps) && topic.fgvTraps.length > 0) {
    parts.push("Atenção às pegadinhas da banca Éfe Gê Vê:");
    topic.fgvTraps.forEach((trap) => {
      parts.push(cleanTextForSpeech(trap));
    });
  }

  parts.push("Bons estudos! Agora você já pode resolver as questões comentadas logo abaixo.");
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

  utterance.onerror = () => {
    stopTeacherSpeech();
  };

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
  const fullText = buildTeacherSpeechText(topic);
  speechChunks = splitSpeechIntoChunks(fullText);
  speechChunkIndex = 0;
  isSpeaking = true;
  isSpeechPaused = false;
  updateAudioBarUI();
  speakNextChunk();
}

function stopTeacherSpeech() {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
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
let currentView = 'home'; // 'home' (Guia Inicial) ou 'study' (Módulos)
let activeGroup = 'basicos'; // 'basicos' (Módulo I) ou 'especificos' (Módulo II)
let activeTopicId = STUDY_TOPICS[0].id;
let completedIds = [];
let quizAnswers = {};
let toastTimer = null;

const STORAGE_KEY = 'bcb_fgv_completed_modules_v1';

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        completedIds = parsed;
      }
    }
  } catch (e) {
    completedIds = [];
  }
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(completedIds));
  } catch (e) {
    // Ignora erro de armazenamento em modo restrito
  }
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
    if (groupTopics.length > 0) {
      activeTopicId = groupTopics[0].id;
    }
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

  const basicosList = getTopicsByGroup('basicos');
  const espList = getTopicsByGroup('especificos');
  const basicosDone = basicosList.filter(t => completedIds.includes(t.id)).length;
  const espDone = espList.filter(t => completedIds.includes(t.id)).length;

  document.getElementById('badge-basicos').textContent = `${basicosDone}/${basicosList.length}`;
  document.getElementById('badge-especificos').textContent = `${espDone}/${espList.length}`;

  const tabGuia = document.getElementById('tab-guia');
  const tabBasicos = document.getElementById('tab-basicos');
  const tabEsp = document.getElementById('tab-especificos');

  const inactiveClass = 'flex-1 sm:flex-initial px-3.5 py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-2 text-[#feefb8]/85 hover:text-[#feefb8] hover:bg-[#432f2e]';

  tabGuia.className = inactiveClass;
  tabBasicos.className = inactiveClass;
  tabEsp.className = inactiveClass;

  if (currentView === 'home') {
    tabGuia.className = 'flex-1 sm:flex-initial px-3.5 py-2 rounded-lg text-xs font-extrabold transition-all flex items-center justify-center gap-1.5 bg-[#feefb8] text-[#432f2e] shadow-sm';
  } else if (activeGroup === 'basicos') {
    tabBasicos.className = 'flex-1 sm:flex-initial px-3.5 py-2 rounded-lg text-xs font-extrabold transition-all flex items-center justify-center gap-2 bg-[#c4dae8] text-[#432f2e] shadow-sm';
    document.getElementById('timeline-heading').textContent = 'Módulo I: Conhecimentos Básicos (5 Módulos Integrados • Banca FGV)';
  } else {
    tabEsp.className = 'flex-1 sm:flex-initial px-3.5 py-2 rounded-lg text-xs font-extrabold transition-all flex items-center justify-center gap-2 bg-[#feefb8] text-[#432f2e] shadow-sm';
    document.getElementById('timeline-heading').textContent = 'Módulo II: Conhecimentos Específicos (6 Módulos Integrados • Auditor e Técnico BCB)';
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
  let xPositions = [];

  if (activeGroup === 'basicos') {
    blocksBg.innerHTML = `
      <rect x="10" y="10" width="445" height="192" rx="14" fill="#fffdf7" stroke="#432f2e" stroke-opacity="0.22" stroke-width="1.5" />
      <text x="26" y="33" fill="#432f2e" font-size="10.5" font-weight="800" letter-spacing="1">EIXO 1 • LINGUAGENS E MÉTODOS QUANTITATIVOS</text>
      <rect x="467" y="10" width="445" height="192" rx="14" fill="#fffdf7" stroke="#432f2e" stroke-opacity="0.22" stroke-width="1.5" />
      <text x="483" y="33" fill="#432f2e" font-size="10.5" font-weight="800" letter-spacing="1">EIXO 2 • DIREITO PÚBLICO E SISTEMA FINANCEIRO (SFN)</text>
      <rect x="924" y="10" width="226" height="192" rx="14" fill="#fffdf7" stroke="#432f2e" stroke-opacity="0.22" stroke-width="1.5" />
      <text x="940" y="33" fill="#432f2e" font-size="10.5" font-weight="800" letter-spacing="1">EIXO 3 • DADOS &amp; IA</text>
    `;
    xPositions = [125, 340, 580, 795, 1037];
    trackBg.setAttribute('x1', '125');
    trackBg.setAttribute('x2', '1037');
    trackFg.setAttribute('x1', '125');
    trackFg.setAttribute('x2', '1037');
  } else {
    blocksBg.innerHTML = `
      <rect x="10" y="10" width="372" height="192" rx="14" fill="#fffdf7" stroke="#432f2e" stroke-opacity="0.22" stroke-width="1.5" />
      <text x="26" y="33" fill="#432f2e" font-size="10.5" font-weight="800" letter-spacing="1">BLOCO A • MICRO E MACROECONOMIA (AUDITOR)</text>
      <rect x="394" y="10" width="372" height="192" rx="14" fill="#fffdf7" stroke="#432f2e" stroke-opacity="0.22" stroke-width="1.5" />
      <text x="410" y="33" fill="#432f2e" font-size="10.5" font-weight="800" letter-spacing="1">BLOCO B • POLÍTICA MONETÁRIA E CAPITAIS (AUDITOR)</text>
      <rect x="778" y="10" width="372" height="192" rx="14" fill="#fffdf7" stroke="#432f2e" stroke-opacity="0.22" stroke-width="1.5" />
      <text x="794" y="33" fill="#432f2e" font-size="10.5" font-weight="800" letter-spacing="1">BLOCO C • COSIF (AUDITOR) &amp; GESTÃO (TÉCNICO BCB)</text>
    `;
    xPositions = [104, 288, 488, 672, 872, 1056];
    trackBg.setAttribute('x1', '104');
    trackBg.setAttribute('x2', '1056');
    trackFg.setAttribute('x1', '104');
    trackFg.setAttribute('x2', '1056');
  }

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
      fillCol = '#432f2e';
      strokeCol = '#feefb8';
      textCol = '#feefb8';
      badgeText = '✓';
    } else if (isCompleted) {
      fillCol = '#c4dae8';
      strokeCol = '#432f2e';
      textCol = '#432f2e';
      badgeText = '✓';
    } else if (isSelected) {
      fillCol = '#432f2e';
      strokeCol = '#feefb8';
      textCol = '#feefb8';
    }

    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    g.setAttribute('class', 'svg-node');
    g.setAttribute('tabindex', '0');
    g.setAttribute('role', 'button');
    g.setAttribute('aria-label', `Abrir módulo ${topic.stepNumber}: ${topic.shortTitle}`);

    if (isSelected) {
      const pulseRing = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      pulseRing.setAttribute('cx', x);
      pulseRing.setAttribute('cy', y);
      pulseRing.setAttribute('r', '28');
      pulseRing.setAttribute('fill', '#feefb8');
      pulseRing.setAttribute('stroke', '#432f2e');
      pulseRing.setAttribute('stroke-width', '2');
      g.appendChild(pulseRing);
    }

    const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    circle.setAttribute('cx', x);
    circle.setAttribute('cy', y);
    circle.setAttribute('r', '21');
    circle.setAttribute('fill', fillCol);
    circle.setAttribute('stroke', strokeCol);
    circle.setAttribute('stroke-width', isSelected ? '2.5' : '2');
    g.appendChild(circle);

    const numText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    numText.setAttribute('x', x);
    numText.setAttribute('y', y + 5);
    numText.setAttribute('text-anchor', 'middle');
    numText.setAttribute('fill', textCol);
    numText.setAttribute('font-size', '13.5');
    numText.setAttribute('font-weight', '800');
    numText.textContent = badgeText;
    g.appendChild(numText);

    const titleText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    titleText.setAttribute('x', x);
    titleText.setAttribute('y', y + 41);
    titleText.setAttribute('text-anchor', 'middle');
    titleText.setAttribute('fill', '#432f2e');
    titleText.setAttribute('font-size', '11.5');
    titleText.setAttribute('font-weight', isSelected ? '800' : '700');
    titleText.textContent = topic.shortTitle;
    g.appendChild(titleText);

    const subText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    subText.setAttribute('x', x);
    subText.setAttribute('y', y + 57);
    subText.setAttribute('text-anchor', 'middle');
    subText.setAttribute('fill', '#432f2e');
    subText.setAttribute('fill-opacity', '0.75');
    subText.setAttribute('font-size', '9.5');
    subText.setAttribute('font-weight', '600');
    subText.textContent = topic.discipline;
    g.appendChild(subText);

    const statusText = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    statusText.setAttribute('x', x);
    statusText.setAttribute('y', y + 73);
    statusText.setAttribute('text-anchor', 'middle');
    statusText.setAttribute('fill', isCompleted ? '#1e5b43' : (isSelected ? '#432f2e' : '#6b5856'));
    statusText.setAttribute('font-size', '9');
    statusText.setAttribute('font-weight', '800');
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
        <span class="w-2 h-6 rounded-full ${topic.group === 'basicos' ? 'bg-[#c4dae8] border border-[#432f2e]/40' : 'bg-[#feefb8] border border-[#432f2e]/40'} inline-block shrink-0"></span>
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
        <div class="space-y-2.5">
          ${optionsHTML}
        </div>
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
    <!-- Barra de Áudio da Professora -->
    ${buildAudioTeacherBarHtml()}

    <!-- Cartão Principal do Módulo (Full-Width) -->
    <div class="bg-gradient-to-br from-[#fffdf7] to-[#eef5f9] border-2 border-[#c4dae8] rounded-2xl p-5 sm:p-7 shadow-md">
      <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div class="space-y-2">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="px-2.5 py-1 rounded-lg ${topic.group === 'basicos' ? 'bg-[#c4dae8] text-[#432f2e]' : 'bg-[#feefb8] border border-[#432f2e]/25 text-[#432f2e]'} text-xs font-extrabold">
              ${topic.moduleTitle.toUpperCase()}
            </span>
            <span class="px-2.5 py-1 rounded-lg bg-[#432f2e] text-[#feefb8] text-xs font-bold">
              ${topic.discipline}
            </span>
            <span class="px-2.5 py-1 rounded-lg bg-[#fcfaf2] border border-[#432f2e]/20 text-[#432f2e] text-xs font-bold">
              ⏱ ${topic.estimatedTime}
            </span>
          </div>
          <h2 class="text-xl sm:text-2xl font-extrabold text-[#432f2e] tracking-tight">${topic.shortTitle}: ${topic.subtitle}</h2>
          <p class="text-xs sm:text-sm font-semibold text-[#432f2e]/85"><strong class="font-extrabold text-[#432f2e]">Incidência na Banca FGV:</strong> ${topic.fgvWeight}</p>
        </div>

        <div class="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onclick="toggleTopicComplete('${topic.id}')"
            class="w-full sm:w-auto px-5 py-3 rounded-xl font-extrabold text-sm flex items-center justify-center gap-2 transition-all shadow-md ${
              isCompleted
                ? 'bg-[#c4dae8] text-[#432f2e] border-2 border-[#432f2e]'
                : 'bg-[#432f2e] hover:bg-[#573e3d] text-[#feefb8]'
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

    <div class="space-y-5">
      ${sectionsHTML}
    </div>

    <div class="bg-[#fffdf7] border-2 border-[#432f2e]/15 rounded-2xl p-5 sm:p-6 shadow-sm">
      <div class="flex items-center justify-between gap-2 mb-3">
        <h3 class="text-sm sm:text-base font-extrabold text-[#432f2e] flex items-center gap-2">
          <svg class="w-5 h-5 text-[#432f2e] shrink-0" fill="none" stroke="currentColor" stroke-width="2.3" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" />
          </svg>
          <span>${topic.svgDiagramTitle}</span>
        </h3>
      </div>
      <div class="w-full overflow-x-auto">
        <div class="min-w-[660px]">
          ${topic.svgDiagram}
        </div>
      </div>
    </div>

    <div class="bg-[#fffdf7] border-2 border-[#432f2e]/20 rounded-2xl p-5 sm:p-6 shadow-sm">
      <h3 class="text-base sm:text-lg font-extrabold text-[#432f2e] mb-3 flex items-center gap-2">
        <svg class="w-5 h-5 text-[#432f2e] shrink-0" fill="none" stroke="currentColor" stroke-width="2.4" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
        <span>O que a FGV mais cobra (Pegadinhas e Súmulas)</span>
      </h3>
      <ul class="space-y-3">
        ${trapsHTML}
      </ul>
    </div>

    <div class="bg-[#fffdf7] border-2 border-[#c4dae8] rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
      <div>
        <h3 class="text-base sm:text-lg font-extrabold text-[#432f2e] flex items-center gap-2">
          <span class="w-3 h-3 rounded-full bg-[#432f2e]"></span>
          <span>Treino de Prova: Estudos de Caso Comentados (Padrão FGV)</span>
        </h3>
        <p class="text-xs font-semibold text-[#432f2e]/75 mt-0.5">Selecione uma alternativa para conferir o gabarito e o raciocínio do examinador.</p>
      </div>
      <div class="space-y-4">
        ${quizHTML}
      </div>
    </div>

    <div class="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
      <button
        type="button"
        onclick="navigateTopic(-1)"
        ${indexInGroup === 0 ? 'disabled' : ''}
        class="w-full sm:w-auto px-5 py-3 rounded-xl border-2 border-[#432f2e]/25 bg-[#fffdf7] text-[#432f2e] text-sm font-extrabold hover:bg-[#c4dae8]/50 disabled:opacity-40 disabled:pointer-events-none transition-all"
      >
        ← Módulo Anterior
      </button>

      <span class="text-xs text-[#432f2e] font-mono font-bold">
        ${activeGroup === 'basicos' ? 'Módulo I (Básicos)' : 'Módulo II (Específicos)'} • Etapa ${indexInGroup + 1} de ${groupTopics.length}
      </span>

      <button
        type="button"
        onclick="navigateTopic(1)"
        ${indexInGroup === groupTopics.length - 1 ? 'disabled' : ''}
        class="w-full sm:w-auto px-5 py-3 rounded-xl bg-[#432f2e] text-[#feefb8] text-sm font-extrabold hover:bg-[#573e3d] disabled:opacity-40 disabled:pointer-events-none transition-all"
      >
        Próximo Módulo →
      </button>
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

      if (fullText.includes(q)) {
        matches.push(topic);
      }
    });

    if (matches.length === 0) {
      resultsBox.innerHTML = `<div class="p-3 text-xs font-semibold text-[#432f2e]/75">Nenhum conceito encontrado para "${input.value}".</div>`;
    } else {
      resultsBox.innerHTML = matches.map(m => `
        <button
          type="button"
          onclick="selectSearchedTopic('${m.id}', '${m.group}')"
          class="w-full text-left px-3.5 py-2.5 hover:bg-[#feefb8] border-b border-[#432f2e]/15 last:border-b-0 transition-colors"
        >
          <div class="text-[11px] font-extrabold text-[#432f2e]">
            ${m.moduleTitle} • ${m.discipline}
          </div>
          <div class="text-xs font-extrabold text-[#432f2e]">${m.shortTitle}</div>
          <div class="text-[11px] font-medium text-[#432f2e]/75 truncate">${m.subtitle}</div>
        </button>
      `).join('');
    }
    resultsBox.classList.remove('hidden');
  });

  document.addEventListener('click', (e) => {
    if (!input.contains(e.target) && !resultsBox.contains(e.target)) {
      resultsBox.classList.add('hidden');
    }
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
  const key = `${topicId}-${qIdx}`;
  quizAnswers[key] = optIdx;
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

// Inicialização
loadProgress();
setupSearch();
renderAll();
// Checklist Completo do Edital (Banco Central - Auditor e Técnico)
const EDITAL_CHECKLIST_DATA = [
  {
    id: 'chk-portugues',
    title: 'Língua Portuguesa (Banca FGV)',
    tag: 'Básico',
    topics: [
      'Compreensão e interpretação de textos de gêneros variados',
      'Tipologia textual (narração, descrição, dissertação expositiva e argumentativa, injunção)',
      'Ortografia oficial e acentuação gráfica',
      'Emprego das classes de palavras (substantivo, adjetivo, pronome, verbo, advérbio, preposição e conjunção)',
      'Semântica e valor lógico dos conectivos (causa, concessão, consequência, condição, proporção)',
      'Coesão referencial (anáfora, catáfora) e sequencial',
      'Concordância verbal e nominal',
      'Regência verbal e nominal',
      'Emprego do sinal indicativo de crase',
      'Pontuação e seus efeitos de sentido',
      'Reescrita de frases e parágrafos (manutenção de correção e sentido original)'
    ]
  },
  {
    id: 'chk-ingles',
    title: 'Língua Inglesa (Leitura Técnica e Financeira)',
    tag: 'Básico',
    topics: [
      'Compreensão e inferência de textos econômicos e financeiros',
      'Vocabulário de bancos centrais (hawkish, dovish, QE, core inflation, yield curve)',
      'Falsos cognatos e palavras polissêmicas',
      'Linking words (contraste, concessão, causa, conclusão)',
      'Modal verbs e grau de certeza nas afirmações'
    ]
  },
  {
    id: 'chk-rlm-est-matfin',
    title: 'Raciocínio Lógico, Estatística e Matemática Financeira',
    tag: 'Básico',
    topics: [
      'Lógica proposicional: tabelas-verdade, negações e equivalências',
      'Quantificadores lógicos e lógica de argumentação',
      'Análise combinatória (arranjo, permutação e combinação)',
      'Probabilidade e probabilidade condicional',
      'Estatística descritiva (média, mediana, moda, variância, desvio-padrão e CV)',
      'Distribuições de probabilidade (Binomial e Normal padrão)',
      'Correlação linear de Pearson e regressão linear simples',
      'Juros simples e compostos e taxas equivalentes',
      'Taxas nominal, efetiva e real (Equação de Fisher)',
      'Sistemas de amortização (SAC e Tabela Price)',
      'Valor Presente Líquido (VPL) e Taxa Interna de Retorno (TIR)'
    ]
  },
  {
    id: 'chk-direito',
    title: 'Direito Constitucional e Administrativo',
    tag: 'Básico',
    topics: [
      'Direitos e garantias fundamentais e remédios constitucionais (art. 5º, CF)',
      'Organização político-administrativa e competências da União (arts. 21 a 24, CF)',
      'Ordem Econômica e Financeira (arts. 170 a 192, CF)',
      'Banco Central na Constituição e vedações (art. 164, CF)',
      'Princípios da Administração Pública (LIMPE)',
      'Organização Administrativa e Autarquia de Natureza Especial',
      'Atos administrativos (requisitos, atributos, anulação e revogação)',
      'Poderes administrativos (normativo, hierárquico, disciplinar e de polícia)',
      'Licitações e contratos administrativos (Lei nº 14.133/2021)',
      'Agentes públicos (Lei nº 8.112/1990) e Improbidade Administrativa (Lei nº 8.429/1992)'
    ]
  },
  {
    id: 'chk-sfn',
    title: 'Sistema Financeiro Nacional (SFN) e Autonomia do BCB',
    tag: 'Básico',
    topics: [
      'Estrutura do SFN: órgãos normativos, supervisoras e operadores',
      'Competências do CMN, BCB, CVM, CNSP, SUSEP, CNPC e PREVIC',
      'Lei nº 4.595/1964 (Sistema Financeiro Nacional)',
      'Lei Complementar nº 179/2021 (Autonomia, objetivos e mandatos do BCB)',
      'Agenda BC#: Pix, Open Finance e Drex (Real Digital)'
    ]
  },
  {
    id: 'chk-dados',
    title: 'Ciência de Dados, SQL, Python e IA',
    tag: 'Básico',
    topics: [
      'Bancos de dados relacionais, chaves (PK/FK) e integridade referencial',
      'Consultas SQL (SELECT, FROM, JOIN, WHERE, GROUP BY, HAVING, ORDER BY)',
      'OLTP vs. OLAP, Data Warehouse e Esquema Estrela (Star Schema)',
      'Python para análise de dados (Pandas DataFrames, Series, NumPy)',
      'Machine Learning supervisionado vs. não supervisionado e overfitting',
      'IA Generativa, LLMs, RAG e segurança da informação (tríade CID e assinatura digital)'
    ]
  },
  {
    id: 'chk-economia',
    title: 'Economia (Micro, Macro e Política Monetária)',
    tag: 'Específico • Auditor',
    topics: [
      'Microeconomia: oferta, demanda, deslocamentos e equilíbrio',
      'Elasticidades (preço, renda e cruzada) e classificação dos bens (normal, inferior, Giffen)',
      'Estruturas de mercado (concorrência perfeita, monopólio, oligopólio e Teoria dos Jogos)',
      'Contas Nacionais: óticas do PIB, PNB e Balanço de Pagamentos (BPM6)',
      'Multiplicador keynesiano e modelo IS-LM',
      'Modelo Mundell-Fleming (câmbio flutuante vs. câmbio fixo) e Trindade Impossível',
      'Curva de Phillips de curto e longo prazo',
      'Base Monetária, Multiplicador Monetário e Agregados (M1, M2, M3 e M4)',
      'Regime de Metas para a Inflação, COPOM, Taxa SELIC e canais de transmissão'
    ]
  },
  {
    id: 'chk-financas-cosif',
    title: 'Finanças, Mercado de Capitais e Contabilidade (COSIF)',
    tag: 'Específico • Auditor',
    topics: [
      'Títulos Públicos Federais (LFT, LTN, NTN-F, NTN-B) e marcação a mercado',
      'Teoria de carteiras, risco sistemático vs. específico e modelo CAPM',
      'Mercados derivativos (Termo, Futuro, Opções Call/Put e Swap)',
      'Acordos de Basileia III e regulação prudencial',
      'Contabilidade Geral: partidas dobradas, regime de competência, BP e DRE',
      'Padrão COSIF (balanço bancário, operações de crédito e depósitos)',
      'Instrumentos financeiros (CPC 48: custo amortizado, VJORA e VJR)'
    ]
  },
  {
    id: 'chk-tecnico',
    title: 'Gestão Pública, Arquivologia, Redação Oficial e Ética',
    tag: 'Específico • Técnico BCB',
    topics: [
      'Modelos de Administração Pública (patrimonialista, burocrático e gerencial)',
      'Planejamento estratégico (SWOT, BSC) e Ciclo PDCA',
      'Indicadores de desempenho (Eficiência, Eficácia e Efetividade)',
      'Arquivologia: Teoria das Três Idades (corrente, intermediário e permanente)',
      'Redação Oficial (Manual da Presidência: pronomes e fechos)',
      'Ética no serviço público (Decreto nº 1.171/1994)'
    ]
  }
];

const CHECKLIST_STORAGE_KEY = 'bcb_edital_checklist_v1';
let checkedTopics = {};
let openChecklistGroups = { 'chk-portugues': true }; // Começa com a 1ª aberta

function loadChecklistState() {
  try {
    const raw = localStorage.getItem(CHECKLIST_STORAGE_KEY);
    if (raw) checkedTopics = JSON.parse(raw) || {};
  } catch (e) {
    checkedTopics = {};
  }
}

function saveChecklistState() {
  try {
    localStorage.setItem(CHECKLIST_STORAGE_KEY, JSON.stringify(checkedTopics));
  } catch (e) {}
}

window.toggleChecklistGroup = function (groupId) {
  openChecklistGroups[groupId] = !openChecklistGroups[groupId];
  renderEditalChecklist();
};

window.toggleAllChecklistAccordions = function (openState) {
  EDITAL_CHECKLIST_DATA.forEach(group => {
    openChecklistGroups[group.id] = openState;
  });
  renderEditalChecklist();
};

window.toggleChecklistItem = function (itemKey) {
  checkedTopics[itemKey] = !checkedTopics[itemKey];
  saveChecklistState();
  renderEditalChecklist();
};

function renderEditalChecklist() {
  const container = document.getElementById('edital-checklist-container');
  const badge = document.getElementById('checklist-global-badge');
  const bar = document.getElementById('checklist-global-bar');
  if (!container) return;

  let totalItems = 0;
  let totalDone = 0;

  const html = EDITAL_CHECKLIST_DATA.map(group => {
    const isOpen = !!openChecklistGroups[group.id];
    const groupTotal = group.topics.length;
    let groupDone = 0;

    const itemsHTML = group.topics.map((topic, idx) => {
      const key = `${group.id}-${idx}`;
      const isDone = !!checkedTopics[key];
      if (isDone) groupDone++;
      return `
        <label class="checklist-item ${isDone ? 'is-done' : ''}">
          <input type="checkbox" ${isDone ? 'checked' : ''} onchange="toggleChecklistItem('${key}')" />
          <span class="text-xs sm:text-sm font-semibold text-[#432f2e] leading-snug">${topic}</span>
        </label>
      `;
    }).join('');

    totalItems += groupTotal;
    totalDone += groupDone;
    const pct = Math.round((groupDone / groupTotal) * 100);

    return `
      <div class="checklist-group ${isOpen ? 'is-open' : ''}">
        <button type="button" class="checklist-header" onclick="toggleChecklistGroup('${group.id}')">
          <div class="flex items-center gap-2.5 flex-wrap">
            <span class="text-sm sm:text-[15px] font-extrabold text-[#432f2e]">${group.title}</span>
            <span class="px-2 py-0.5 rounded-md bg-[#c4dae8] text-[#432f2e] text-[10px] font-extrabold uppercase">${group.tag}</span>
          </div>
          <div class="flex items-center gap-2.5 shrink-0">
            <span class="font-mono text-xs font-extrabold text-[#432f2e]">${groupDone}/${groupTotal} (${pct}%)</span>
            <svg class="checklist-chevron w-4 h-4 text-[#432f2e]" fill="none" stroke="currentColor" stroke-width="2.6" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </button>
        <div class="checklist-body">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-1.5">
            ${itemsHTML}
          </div>
        </div>
      </div>
    `;
  }).join('');

  container.innerHTML = html;

  const globalPct = totalItems > 0 ? Math.round((totalDone / totalItems) * 100) : 0;
  if (badge) badge.textContent = `${totalDone}/${totalItems} tópicos (${globalPct}%)`;
  if (bar) bar.style.width = `${globalPct}%`;
}

// Chame estas duas linhas no final do seu app.js, junto com loadProgress() e renderAll():
loadChecklistState();
renderEditalChecklist();