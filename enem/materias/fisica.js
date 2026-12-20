/* ============================================================================
   MATÉRIA: Física
   Para adicionar novos tópicos, basta inserir blocos { ... } em topics: [ ]
   ============================================================================ */
STUDY_DATA.push({
  id: "fisica",
  name: "Física",
  icon: "🚀",
  accent: "#3B73D1",
  accentBg: "#E3EEFF",
  topics: [
    {
      id: "fis-basica",
      title: "Física Básica",
      mindmap: {
        rootTitle: "Física Básica",
        rootSub: "Grandezas, Potência de 10, Conversões e Trigonometria — A base matemática indispensável para resolver qualquer questão de Física no ENEM",
        nodes: [
          {
            title: "Grandezas Físicas & Proporcionalidade",
            tone: "tone-lilac",
            fullWidth: true,
            items: [
              "<strong>Grandeza Escalar:</strong> Fica perfeitamente definida apenas com <span class='term-hl'>valor numérico</span> + <span class='term-hl'>unidade</span> (ex.: massa, tempo, temperatura, energia, distância).",
              "<strong>Grandeza Vetorial:</strong> Exige <span class='term-hl'>valor numérico</span> + <span class='term-hl'>unidade</span> + <span class='term-hl'>orientação</span> (direção e sentido) (ex.: força, velocidade, aceleração, deslocamento).",
              "<strong>Análise de Proporção nas Fórmulas:</strong><br>• <strong><em>Diretamente proporcional:</em></strong> Grandezas no mesmo nível (ambas no numerador). <p>Ex.: em <span class='term-hl'>F = m · a</span>, dobrando <em>a</em> (com <em>m</em> fixo), dobra <em>F</em>.</p><br>• <strong><em>Inversamente proporcional:</em></strong> Uma no numerador e outra no denominador. Ex.: em <span class='term-hl'>v = ΔS / Δt</span>, dobrando Δt (com ΔS fixo), <em>v</em> cai pela metade.<br>• <em>Atenção aos expoentes:</em> Na Lei da Gravitação <br>F = G · m₁ · m₂ / d², F é <span class='term-hl'>inversamente proporcional</span> ao quadrado da distância (d²). Se <em>d</em> triplica, F fica <strong>9 vezes menor</strong>."
            ]
          },
          {
            title: "Potência de 10 & Ordem de Grandeza (OG)",
            tone: "tone-amber",
            fullWidth: true,
            items: [
              "<strong>Operações com Potência de 10:</strong><br>• <em>Multiplicação:</em> 10<sup>a</sup> · 10<sup>b</sup> = 10<sup>a+b</sup> (conserva a base e <strong>soma</strong> os expoentes).<br>• <em>Divisão:</em> 10<sup>a</sup> ÷ 10<sup>b</sup> = 10<sup>a-b</sup> (conserva a base e <strong>subtrai</strong> os expoentes).<br>• <em>Potenciação:</em> (10<sup>a</sup>)<sup>n</sup> = 10<sup>a·n</sup> (conserva a base e <strong>multiplica</strong> os expoentes).<br>• <em>Soma/Subtração:</em> SÓ pode fazer se os expoentes forem <strong>iguais</strong>. <br>Ex.: 3 · 10<sup>4</sup> + 2,5 · 10<sup>5</sup>.<br>Iguala os expoentes em 10<sup>5</sup>: 3 · 10<sup>4</sup> = 0,3 · 10<sup>5</sup> (andando 1 casa para a esquerda, soma 1 no expoente);<br>Realiza a soma: 0,3 + 2,5 = <strong>2,8 · 10<sup>5</sup></strong>.",
              "<strong>Ordem de Grandeza (OG):</strong> Potência de 10 mais próxima do valor em notação científica (N · 10ˣ, com 1 ≤ N &lt; 10)."
            ],
            formula: "<strong>Ponto de corte exponencial: √10 ≈ 3,16</strong><br>Se N &lt; 3,16 ⇒ OG = 10ˣ (mantém o expoente)<br>Se N ≥ 3,16 ⇒ OG = 10ˣ⁺¹ (soma 1 ao expoente; cuidado: -8 + 1 = -7)"
          },
          {
            title: "Sistema Internacional (SI) & Prefixos Métricos",
            tone: "tone-indigo",
            fullWidth: true,
            items: [
              "<strong>Unidades Fundamentais do SI (Mecânica):</strong> Comprimento: <strong><span class='term-hl'>metro (m)</span></strong> | Massa: <strong><span class='term-hl'>quilograma (kg)</span></strong> | Tempo: <strong><span class='term-hl'>segundo (s)</span></strong>."
            ],
            table: [
              ["Prefixo", "Símbolo", "Fator", "Prefixo", "Símbolo", "Fator"],
              ["giga", "G", "10⁹", "deci", "d", "10⁻¹"],
              ["mega", "M", "10⁶", "centi", "c", "10⁻²"],
              ["kilo", "k", "10³", "mili", "m", "10⁻³"],
              ["hecto", "h", "10²", "micro", "μ", "10⁻⁶"],
              ["deca", "da", "10¹", "nano", "n", "10⁻⁹"]
            ]
          },
          {
            title: "Conversões de Unidades (Tempo, Velocidade e Volume)",
            tone: "tone-emerald",
            fullWidth: true,
            items: [
              "<strong>Escalas Métricas:</strong><br>• <em>Comprimento (m):</em> cada casa anda × 10 (direita) ou ÷ 10 (esquerda).<br>• <em>Área (m²):</em> cada casa anda × 100 (direita) ou ÷ 100 (esquerda).<br>• <em>Volume (m³):</em> cada casa anda × 1.000 (direita) ou ÷ 1.000 (esquerda)."
            ],
            formula: "<strong>Atalhos Essenciais de Física:</strong><br>Tempo: 1 h = 60 min = 3.600 s | 1 min = 60 s<br>Velocidade: km/h —(÷ 3,6)→ m/s | m/s —(× 3,6)→ km/h<br>Capacidade: 1 m³ = 1.000 L | 1 dm³ = 1 L | 1 cm³ = 1 mL"
          },
          {
            title: "Triângulo Retângulo & Trigonometria na Física",
            tone: "tone-pink",
            fullWidth: true,
            items: [
              "<strong>Teorema de Pitágoras:</strong> Fundamental para somar vetores perpendiculares (ex.: deslocamentos Norte-Leste ou forças a 90°).<br>• <em><strong>a² = b² + c²</strong></em> (a = hipotenusa, oposta ao ângulo de 90°; b, c = catetos).<br>• <em><span class='term-hl'>Triângulo Pitagórico</span> Clássico (3, 4, 5):</em> Catetos 3 e 4 ⇒ Hipotenusa = 5 (vale para múltiplos: 6, 8, 10 / 9, 12, 15).",
              "<strong>Relações Trigonométricas (SOH-CAH-TOA):</strong> Muito usadas na decomposição de forças (Plano Inclinado) e lançamento oblíquo.<br>• <strong>sen(α)</strong> = Cateto Oposto / Hipotenusa<br>• <strong>cos(α)</strong> = Cateto Adjacente / Hipotenusa<br>• <strong>tg(α)</strong> = Cateto Oposto / Cateto Adjacente"
            ],
            formula: "<strong>Ângulos Notáveis:</strong><br>30°: sen = 1/2 | cos = √3/2 | tg = √3/3<br>45°: sen = √2/2 | cos = √2/2 | tg = 1<br>60°: sen = √3/2 | cos = 1/2 | tg = √3"
          }
        ]
      },
      practice: [
        {
          question: "O coração humano bate, em média, 70 vezes por minuto. Considerando que uma pessoa viva 80 anos (com 1 ano ≈ 365 dias), qual é a Ordem de Grandeza do número total de batimentos cardíacos dessa pessoa ao longo de toda a sua vida?<br>a) 10⁷ | b) 10⁸ | c) 10⁹ | d) 10¹⁰ | e) 10¹¹",
          answer: "c) 10⁹",
          steps: "<strong>1. Converter 80 anos para minutos:</strong><br>1 ano = 365 dias · 24 h · 60 min = 525.600 min<br>80 anos = 80 · 525.600 min = 42.048.000 min ≈ 4,2 · 10⁷ min<br><br><strong>2. Multiplicar pelos batimentos por minuto (70 bat/min):</strong><br>Total = 70 · (4,2 · 10⁷) = 294 · 10⁷ batimentos<br><br><strong>3. Escrever em Notação Científica (1 ≤ N &lt; 10):</strong><br>294 · 10⁷ = 2,94 · 10⁹ batimentos<br><br><strong>4. Determinar a Ordem de Grandeza (comparar N = 2,94 com √10 ≈ 3,16):</strong><br>Como 2,94 &lt; 3,16, mantemos o expoente 9 ⇒ OG = 10⁹<br><br><strong>Gabarito: C</strong>"
        },
        {
          question: "Para arrastar uma caixa pesada sobre um piso horizontal sem levantá-la, um trabalhador puxa uma corda inclinada de 30° em relação à horizontal, aplicando uma força de intensidade F = 200 N. Sabendo que sen(30°) = 0,50 e cos(30°) ≈ 0,87, qual é a intensidade da componente horizontal da força (Fx), responsável por puxar a caixa para a frente?<br>a) 100 N | b) 140 N | c) 174 N | d) 200 N | e) 230 N",
          answer: "c) 174 N",
          steps: "<strong>1. Identificar o triângulo retângulo formado pela força F (hipotenusa):</strong><br>• A componente horizontal (Fx) está 'colada' (adjacente) ao ângulo de 30°.<br>• A componente vertical (Fy) está oposta ao ângulo de 30°.<br><br><strong>2. Aplicar a relação do cosseno:</strong><br>cos(30°) = Cateto Adjacente / Hipotenusa = Fx / F<br><br><strong>3. Substituir os valores e calcular Fx:</strong><br>0,87 = Fx / 200<br>Fx = 200 · 0,87 = 174 N<br><br><strong>Gabarito: C</strong>"
        },
        {
          question: "Pela Segunda Lei de Newton, a força resultante (F) que atua sobre um corpo é dada por F = m · a, e pela Lei da Gravitação Universal, a atração gravitacional entre dois planetas é dada por Fg = G · M · m / d². Se a massa de um planeta (M) for dobrada e a distância (d) entre eles também for dobrada, o que acontece com a força gravitacional (Fg)?<br>a) Fica 4 vezes maior | b) Fica 2 vezes maior | c) Permanece igual | d) Cai pela metade | e) Fica 4 vezes menor",
          answer: "d) Cai pela metade",
          steps: "<strong>1. Analisar a fórmula Fg = (G · M · m) / d²:</strong><br>• M está no numerador (expoente 1) ⇒ dobrar M multiplica Fg por 2.<br>• d está no denominador ao quadrado (d²) ⇒ dobrar d divide Fg por 2² = 4.<br><br><strong>2. Combinar os dois fatores na nova força (Fg'):</strong><br>Fg' = (2 / 2²) · Fg = (2 / 4) · Fg = (1 / 2) · Fg<br><br><strong>Conclusão:</strong> A força gravitacional cai pela metade.<br><strong>Gabarito: D</strong>"
        }
      ],
      flashcards: [
        {
          front: "Qual é a diferença fundamental entre uma grandeza escalar e uma grandeza vetorial?",
          highlight: "Orientação (direção e sentido)",
          explanation: "Grandezas escalares (massa, tempo) precisam só de valor e unidade; vetoriais (força, velocidade) exigem também direção e sentido."
        },
        {
          front: "Na Ordem de Grandeza de N · 10ˣ, qual é o número de corte que define se somamos +1 ao expoente x?",
          highlight: "√10 ≈ 3,16",
          explanation: "Se N < 3,16, mantém 10ˣ. Se N ≥ 3,16, soma 1 ao expoente (10ˣ⁺¹)."
        },
        {
          front: "Como somar ou subtrair dois números escritos em potência de 10 com expoentes diferentes (ex.: 4 · 10⁵ + 90 · 10³)?",
          highlight: "Igualar os expoentes primeiro",
          explanation: "Transforme 90 · 10³ em 0,9 · 10⁵ para depois somar os coeficientes: (4 + 0,9) · 10⁵ = 4,9 · 10⁵."
        },
        {
          front: "Quais potências de 10 representam os prefixos mili (m), micro (μ) e nano (n)?",
          highlight: "m = 10⁻³ | μ = 10⁻⁶ | n = 10⁻⁹",
          explanation: "Muito comuns em questões de corrente elétrica (mA), cargas elétricas (μC) e ondas (nm)."
        },
        {
          front: "Como converter rapidamente uma velocidade de km/h para m/s (unidade oficial do SI)?",
          highlight: "Dividir por 3,6",
          explanation: "Exemplo: 72 km/h ÷ 3,6 = 20 m/s. Para voltar de m/s para km/h, multiplique por 3,6."
        },
        {
          front: "Em uma fórmula como Ec = m · v² / 2, o que acontece com a energia cinética (Ec) se a velocidade (v) triplicar?",
          highlight: "Fica 9 vezes maior (3²)",
          explanation: "Como v está elevado ao quadrado, qualquer fator aplicado a v afeta Ec ao quadrado."
        },
        {
          front: "Sem fazer conta de raiz, qual é a hipotenusa de um triângulo retângulo de catetos 6 m e 8 m?",
          highlight: "10 m",
          explanation: "É o triângulo pitagórico clássico (3, 4, 5) multiplicado por 2 (6, 8, 10)."
        },
        {
          front: "Em um triângulo retângulo, como calcular o seno e o cosseno de um ângulo α?",
          highlight: "sen(α) = Oposto / Hipotenusa e cos(α) = Adjacente / Hipotenusa",
          explanation: "Dica: o cosseno está colado no ângulo."
        }
      ],
      fillblanks: [
        {
          type: "Conversão de Unidades (Velocidade no SI)",
          template: "Um carro trafega a 108 km/h em uma rodovia. Para converter essa velocidade para a unidade oficial do Sistema Internacional (m/s), devemos ___ por 3,6, obtendo ___.",
          answers: ["dividir", "30 m/s"],
          distractors: ["multiplicar", "388,8 m/s", "3 m/s"],
          explanation: "De km/h para m/s dividimos sempre por 3,6: 108 ÷ 3,6 = 30 m/s."
        },
        {
          type: "Ordem de Grandeza (Notação Científica)",
          template: "A massa de uma gota d'água é 0,00005 kg, que em notação científica vale 5 · 10⁻⁵ kg. Como o fator 5 é ___, somamos 1 ao expoente (-5 + 1) e obtemos Ordem de Grandeza igual a ___.",
          answers: ["≥ 3,16", "10⁻⁴ kg"],
          distractors: ["< 3,16", "10⁻⁶ kg", "10⁻⁵ kg"],
          explanation: "Como 5 ≥ 3,16, somamos +1 ao expoente negativo (-5 + 1 = -4), resultando em OG = 10⁻⁴ kg."
        },
        {
          type: "Proporcionalidade (Leitura de Fórmulas)",
          template: "Na fórmula da intensidade do campo elétrico E = k · Q / d², se a distância d entre a carga e o ponto analisado dobrar, a intensidade do campo E ficará ___ vezes ___.",
          answers: ["4", "menor"],
          distractors: ["2", "maior", "igual"],
          explanation: "Como d está no denominador elevado ao quadrado (d²), dobrar a distância divide E por 2² = 4."
        },
        {
          type: "Prefixos do SI (Submúltiplos)",
          template: "Um capacitor possui capacitância de 20 μF (microfarads). Substituindo o prefixo micro (μ) pela sua potência de 10 correspondente e ajustando para notação científica, temos 20 · ___ F, que equivale a ___.",
          answers: ["10⁻⁶", "2 · 10⁻⁵ F"],
          distractors: ["10⁻³", "10⁻⁹", "2 · 10⁻⁷ F"],
          explanation: "Micro (μ) equivale a 10⁻⁶. Assim, 20 · 10⁻⁶ F = 2 · 10¹ · 10⁻⁶ F = 2 · 10⁻⁵ F."
        },
        {
          type: "Triângulo Retângulo (Vetores Perpendiculares)",
          template: "Um barco navega 9 km para o Norte e, em seguida, 12 km para o Leste. Como essas direções formam um ângulo de 90°, o deslocamento resultante é a hipotenusa de um triângulo múltiplo do clássico (3, 4, 5) e vale ___, enquanto a distância total percorrida foi de ___.",
          answers: ["15 km", "21 km"],
          distractors: ["10 km", "108 km", "3 km"],
          explanation: "O triângulo (9, 12, 15) é o (3, 4, 5) multiplicado por 3 (deslocamento = 15 km); já a distância total é a soma 9 + 12 = 21 km."
        },
        {
          type: "Trigonometria (Decomposição de Forças)",
          template: "Ao decompor um vetor velocidade v que forma um ângulo θ com a horizontal, a componente horizontal vx está adjacente ao ângulo e é calculada por v · ___, enquanto a componente vertical vy é calculada por v · ___.",
          answers: ["cos(θ)", "sen(θ)"],
          distractors: ["tg(θ)", "1 / cos(θ)", "1 / sen(θ)"],
          explanation: "A componente colada (adjacente) ao ângulo usa cosseno (vx = v · cos θ), e a oposta usa seno (vy = v · sen θ)."
        }
      ]
    },
    {
      id: "fis-fundamentos",
      title: "Cinemática - parte 1",
      mindmap: {
        rootTitle: "CINEMÁTICA: CONCEITOS INICIAIS, OG E SI",
        rootSub: "Estudo dos movimentos sem analisar suas causas",
        nodes: [
          {
            title: "Notação Científica",
            tone: "tone-lilac",
            items: [
              "Escrita padronizada para números muito grandes ou pequenos.",
              "O fator <strong>N</strong> deve sempre estar entre 1 e 9,99... (1 ≤ N &lt; 10)."
            ],
            formula: "N · 10ˣ   (onde 1 ≤ N < 10 e x ∈ ℤ)"
          },
          {
            title: "Ordem de Grandeza (OG)",
            tone: "tone-amber",
            items: [
              "Potência de 10 mais próxima do valor real (corte exponencial: √10 ≈ <strong>3,16</strong>).",
              "Se <strong><span class='term-hl'>N &lt; 3,16</span></strong> → OG = <strong>10ˣ</strong> (mantém expoente).",
              "Se <strong><span class='term-hl'>N ≥ 3,16</span></strong> → OG = <strong>10ˣ⁺¹</strong> (soma 1 ao expoente; cuidado com negativos: -8 + 1 = -7)."
            ]
          },
          {
            title: "Sistema Internacional (SI)",
            tone: "tone-indigo",
            table: [
              ["Grandeza", "Unidade SI", "Símbolo"],
              ["Comprimento", "Metro", "m"],
              ["Tempo", "Segundo", "s"],
              ["Massa", "Quilograma", "kg"],
              ["Velocidade", "Metro por segundo", "m/s"]
            ]
          },
          {
            title: "Referencial & Corpo",
            tone: "tone-pink",
            items: [
              "<strong>Referencial:</strong> Ponto adotado para definir repouso ou movimento.",
              "<strong>Ponto Material:</strong> Dimensões desprezíveis frente ao trajeto (carro na rodovia).",
              "<strong>Corpo Extenso:</strong> Dimensões importam (trem atravessando ponte)."
            ]
          },
          {
            title: "ΔS vs. Distância (d)",
            tone: "tone-emerald",
            fullWidth: true,
            items: [
              "<strong>Deslocamento (ΔS = S_final - S_inicial):</strong> Variação entre fim e início (volta completa na pista → ΔS = 0).",
              "<strong>Distância (d):</strong> Tudo que o móvel efetivamente percorreu."
            ]
          }
        ]
      },
      practice: [
        {
          question: "Um vírus tem diâmetro médio de 0,000000085 m. Qual é sua Ordem de Grandeza (OG) em metros?",
          answer: "10⁻⁷ m",
          steps: "1) Passe para notação científica: 0,000000085 = 8,5 · 10⁻⁸ m. 2) Compare N com 3,16: como 8,5 ≥ 3,16, somamos +1 ao expoente: -8 + 1 = -7. Logo, OG = 10⁻⁷ m."
        },
        {
          question: "Um corredor completa 2 voltas e meia em uma pista circular de 400 m. Qual foi a distância percorrida (d)?",
          answer: "d = 1.000 m",
          steps: "Cada volta mede 400 m: 2,5 × 400 m = 1.000 m. (Atenção: se o exercício pedisse o deslocamento escalar ΔS após 2 voltas inteiras, seria 0 m, pois voltaria à posição inicial.)"
        }
      ],
      flashcards: [
        {
          front: "Na notação científica N · 10ˣ, qual intervalo numérico o fator N deve obedecer?",
          highlight: "1 ≤ N < 10",
          explanation: "N deve ser maior ou igual a 1 e estritamente menor que 10 antes de comparar com 3,16."
        },
        {
          front: "Qual é o número de corte para determinar a Ordem de Grandeza (OG) e como aplicá-lo?",
          highlight: "3,16 (√10)",
          explanation: "Se N < 3,16, a OG é 10ˣ. Se N ≥ 3,16, a OG é 10ˣ⁺¹."
        },
        {
          front: "Qual é a Ordem de Grandeza de 8,5 · 10⁻⁸ m?",
          highlight: "10⁻⁷ m",
          explanation: "Como 8,5 ≥ 3,16, somamos 1 ao expoente: -8 + 1 = -7."
        },
        {
          front: "Quais são as unidades fundamentais do SI para comprimento, tempo e massa?",
          highlight: "Metro (m), Segundo (s) e Quilograma (kg)",
          explanation: "Sempre converta km, minutos/horas e gramas para essas unidades antes de usar fórmulas padrão."
        },
        {
          front: "Qual a diferença entre Ponto Material e Corpo Extenso?",
          highlight: "Desprezibilidade das dimensões",
          explanation: "Ponto material tem dimensões desprezíveis no fenômeno; corpo extenso tem dimensões relevantes (ex.: baliza)."
        },
        {
          front: "Um atleta dá 3 voltas completas em uma pista circular de 400 m. Qual o ΔS e qual a distância d?",
          highlight: "ΔS = 0 m  |  d = 1.200 m",
          explanation: "Como voltou ao ponto de partida, S_final = S_inicial (ΔS = 0), mas percorreu 3 × 400 m = 1.200 m."
        }
      ],
      fillblanks: [
        {
          type: "Cálculo passo a passo",
          template: "Para 8,5 · 10⁻⁸ m: como 8,5 é ___, somamos 1 ao expoente (-8 + 1) e obtemos OG = ___.",
          answers: ["≥ 3,16", "10⁻⁷ m"],
          distractors: ["< 3,16", "10⁻⁸ m", "10⁻⁹ m"],
          explanation: "Como 8,5 ≥ 3,16 (√10), somamos 1 ao expoente negativo: -8 + 1 = -7 → OG = 10⁻⁷ m."
        },
        {
          type: "Cálculo passo a passo",
          template: "Um atleta dá 3 voltas completas numa pista circular de 400 m: seu deslocamento ΔS vale ___ e a distância percorrida vale ___.",
          answers: ["0 m", "1.200 m"],
          distractors: ["400 m", "800 m", "1.600 m"],
          explanation: "Ao completar voltas e retornar ao início, ΔS = 0 m; já a distância total percorrida é 3 × 400 m = 1.200 m."
        },
        {
          type: "Sistema Internacional",
          template: "No Sistema Internacional (SI), comprimento é medido em ___, tempo em ___ e massa em ___.",
          answers: ["metro (m)", "segundo (s)", "quilograma (kg)"],
          distractors: ["quilômetro (km)", "grama (g)", "hora (h)"],
          explanation: "As unidades padrão do SI para comprimento, tempo e massa são m, s e kg, respectivamente."
        }
      ]
    },
    {
      id: "fis-vm",
      title: "Cinemática - parte 2 (Vm)",
      mindmap: {
        rootTitle: "VELOCIDADE ESCALAR MÉDIA (Vm)",
        rootSub: "Razão entre o deslocamento escalar e o intervalo de tempo",
        nodes: [
          {
            title: "Definição Matemática",
            tone: "tone-lilac",
            items: [
              "Indica quão rápido a posição varia em média no intervalo Δt.",
              "Atenção: usa o <strong>ΔS</strong> (deslocamento), e não necessariamente a distância total."
            ],
            formula: "Vm = ΔS / Δt   (onde ΔS = S - S₀ e Δt = t - t₀)"
          },
          {
            title: "Conversão Obrigatória",
            tone: "tone-amber",
            items: [
              "<strong>km/h → m/s:</strong> Divide por <strong>3,6</strong>.",
              "<strong>m/s → km/h:</strong> Multiplica por <strong>3,6</strong>.",
              "Exemplos: 36 km/h = 10 m/s | 72 km/h = 20 m/s | 108 km/h = 30 m/s."
            ],
            diagramKey: "fis-conversao"
          },
          {
            title: "Pegadinha: Ida e Volta",
            tone: "tone-pink",
            items: [
              "Nunca faça média aritmética simples (V₁ + V₂)/2.",
              "Calcule o tempo de ida (t₁ = d/V₁) e de volta (t₂ = d/V₂) e divida 2d por (t₁ + t₂)."
            ],
            formula: "Atalho (distâncias iguais): Vm = (2 · V₁ · V₂) / (V₁ + V₂)"
          },
          {
            title: "Trechos com Paradas",
            tone: "tone-indigo",
            items: [
              "O tempo em que o veículo fica parado (abastecendo/descansando) <strong>entra</strong> no Δt total.",
              "Δt_total = t_viagem + t_parado."
            ]
          }
        ]
      },
      practice: [
        {
          question: "Um carro faz um trajeto de ida a 90 km/h e volta pelo mesmo caminho a 60 km/h. Qual é a velocidade média no percurso total?",
          answer: "Vm = 72 km/h",
          steps: "Não faça (90+60)/2. Como as distâncias de ida e volta são iguais, use a média harmônica: Vm = (2 · 90 · 60) / (90 + 60) = 10.800 / 150 = 72 km/h."
        },
        {
          question: "Um ônibus percorre 240 km em 3 horas, mas fica mais 1 hora parado no meio do caminho para refeição. Qual foi sua Vm total?",
          answer: "Vm = 60 km/h",
          steps: "O tempo parado entra no intervalo total: Δt = 3 h + 1 h = 4 h. Logo, Vm = ΔS / Δt = 240 / 4 = 60 km/h."
        }
      ],
      flashcards: [
        {
          front: "Como converter uma velocidade de km/h para m/s e vice-versa?",
          highlight: "km/h → m/s (÷ 3,6)  |  m/s → km/h (× 3,6)",
          explanation: "Pois 1 km = 1.000 m e 1 h = 3.600 s (3.600 ÷ 1.000 = 3,6)."
        },
        {
          front: "Quanto vale 72 km/h em metros por segundo (m/s)?",
          highlight: "20 m/s",
          explanation: "72 ÷ 3,6 = 20 m/s."
        },
        {
          front: "Um carro vai de A até B a 90 km/h e volta de B até A a 60 km/h. Qual a Vm no percurso todo?",
          highlight: "72 km/h",
          explanation: "Média harmônica: Vm = (2 × 90 × 60) / (90 + 60) = 10.800 / 150 = 72 km/h."
        },
        {
          front: "Em uma viagem de 3 horas, o motorista fica 1 hora parado almoçando. Esse tempo parado entra na Vm?",
          highlight: "Sim, entra no Δt total",
          explanation: "A velocidade média considera o intervalo de tempo total decorrido entre o início e o fim da viagem."
        },
        {
          front: "Se um ciclista mantém Vm = 10 m/s durante 40 segundos, qual distância ele percorre em km?",
          highlight: "0,4 km",
          explanation: "ΔS = 10 × 40 = 400 m. Dividindo por 1.000, temos 0,4 km."
        }
      ],
      fillblanks: [
        {
          type: "Cálculo passo a passo",
          template: "Para converter 72 km/h em m/s, dividimos por ___: 72 ÷ 3,6 = ___.",
          answers: ["3,6", "20 m/s"],
          distractors: ["10", "25 m/s", "259,2 m/s"],
          explanation: "De km/h para m/s dividimos sempre por 3,6: 72 ÷ 3,6 = 20 m/s."
        },
        {
          type: "Cálculo passo a passo",
          template: "Ida a 90 km/h e volta a 60 km/h: Vm = (2 · 90 · 60) / (90 + 60) = ___ / ___ = 72 km/h.",
          answers: ["10.800", "150"],
          distractors: ["5.400", "75", "30"],
          explanation: "Na média harmônica para distâncias iguais: 2 × 90 × 60 = 10.800 e 90 + 60 = 150 → 10.800 ÷ 150 = 72 km/h."
        },
        {
          type: "Cálculo passo a passo",
          template: "Um ciclista a Vm = 10 m/s durante 40 s percorre ΔS = 10 · 40 = ___, o que equivale a ___.",
          answers: ["400 m", "0,4 km"],
          distractors: ["40 m", "4 km", "4.000 m"],
          explanation: "ΔS = 10 × 40 = 400 m. Como 1 km = 1.000 m, 400 ÷ 1.000 = 0,4 km."
        }
      ],
      vestibular: [
        {
          statement: "Em uma viagem retilínea descrita por um gráfico v × t, um carro mantém 20 km/h por 2 horas, permanece parado (0 km/h) por 1 hora para um lanche e segue a 10 km/h por mais 2 horas. A velocidade média nas primeiras 5 horas é:",
          options: [
            "10 km/h.",
            "12 km/h.",
            "15 km/h.",
            "30 km/h.",
            "60 km/h."
          ],
          correctIndex: 1,
          explanation: "A área sob o gráfico dá <span class='term-hl'>ΔS = (20 × 2) + (0 × 1) + (10 × 2) = 60 km</span>. Dividindo pelo tempo total (<span class='term-hl'>5 h</span>), <span class='term-hl'>Vm = 60 / 5 = 12 km/h</span>."
        }
      ]
    },
    {
      id: "fis-mu",
      title: "Cinemática - parte 3 (MU)",
      mindmap: {
        rootTitle: "MOVIMENTO UNIFORME (MU)",
        rootSub: "Velocidade escalar constante e ≠ 0 • Aceleração nula (a = 0)",
        nodes: [
          {
            title: "Função Horária (\"Sorvete\")",
            tone: "tone-lilac",
            items: [
              "<strong>S:</strong> Posição final | <strong>S₀:</strong> Posição inicial.",
              "<strong>v:</strong> Velocidade constante | <strong>t:</strong> Instante de tempo.",
              "<strong>Encontro de móveis:</strong> Iguale as funções (SA = SB)."
            ],
            formula: "S = S₀ + v · t"
          },
          {
            title: "Classificação do Movimento",
            tone: "tone-amber",
            items: [
              "<strong>Progressivo (v &gt; 0):</strong> Anda a favor da orientação positiva (S aumenta).",
              "<strong>Retrógrado (v &lt; 0):</strong> Anda contra a orientação positiva (S diminui)."
            ]
          },
          {
            title: "Velocidade Relativa, Ultrapassagem e Travessia",
            tone: "tone-indigo",
            fullWidth: true,
            items: [
              "<strong>Sentidos opostos:</strong> Vrel = Va + Vb (soma).",
              "<strong>Mesmo sentido:</strong> Vrel = |Va - Vb| (subtrai).",
              "<strong>Encontro:</strong> t = ΔSinicial / Vrel.",
              "<strong>Corpos extensos / Ponte:</strong> <span class='term-hl'>ΔS_total = L1 + L2</span> (ou L_trem + L_ponte); na travessia de ponte por um veículo, <span class='term-hl'>L1 + L2 = v · t</span>."
            ]
          },
          {
            title: "Os 4 Gráficos do Movimento Uniforme",
            tone: "tone-emerald",
            fullWidth: true,
            items: [
              "<strong>S × t:</strong> Reta inclinada (<span class='term-hl'>v = tg θ</span>, com sinal negativo se decrescente). Trechos horizontais indicam <span class='term-hl'>repouso</span>; retorno à origem zera ΔS, não a distância.",
              "<strong>v × t:</strong> Reta horizontal (área sob a reta = deslocamento ΔS). Com inversão de sinal, a <strong>distância</strong> soma módulos e o <strong>deslocamento</strong> soma com sinal."
            ],
            hasMuGraphs: true
          }
        ]
      },
      practice: [
        {
          question: "Dois carros partem simultaneamente em sentidos opostos, separados por 240 km, com velocidades constantes de 70 km/h e 50 km/h. Após quanto tempo se encontram?",
          answer: "t = 2 horas",
          steps: "1) Sentidos opostos → soma as velocidades: V_rel = 70 + 50 = 120 km/h. 2) Divide a distância inicial pela velocidade relativa: t = 240 / 120 = 2 horas."
        },
        {
          question: "Um móvel segue a função S = 20 - 5t (SI). Classifique o movimento e calcule em qual instante ele passa pela origem (S = 0).",
          answer: "Movimento Retrógrado; t = 4 s",
          steps: "Como v = -5 m/s (negativa), o movimento é retrógrado. Para passar pela origem, fazemos S = 0 → 0 = 20 - 5t → 5t = 20 → t = 4 segundos."
        }
      ],
      flashcards: [
        {
          front: "Qual é a principal característica da velocidade e da aceleração no Movimento Uniforme (MU)?",
          highlight: "Velocidade constante (≠ 0) e aceleração nula (a = 0)",
          explanation: "O móvel percorre distâncias iguais em intervalos de tempo iguais."
        },
        {
          front: "Qual é a diferença entre Movimento Progressivo e Movimento Retrógrado?",
          highlight: "Progressivo (v > 0) vs. Retrógrado (v < 0)",
          explanation: "No progressivo o móvel avança na trajetória; no retrógrado retorna contra a orientação."
        },
        {
          front: "Qual equação determina a posição de um móvel no MU em qualquer instante t?",
          highlight: "S = S₀ + v · t",
          explanation: "Conhecida como função horária da posição (\"Sorvete\")."
        },
        {
          front: "Dois carros estão a 240 km um do outro e partem em sentidos opostos a 70 km/h e 50 km/h. Em quanto tempo se encontram?",
          highlight: "2 horas",
          explanation: "Sentidos opostos → soma velocidades: V_rel = 70 + 50 = 120 km/h. Tempo = 240 / 120 = 2 h."
        },
        {
          front: "Como é o formato do gráfico Posição × Tempo (S × t) no Movimento Uniforme?",
          highlight: "Reta inclinada (v = tg θ)",
          explanation: "Crescente se v > 0 (progressivo) e decrescente se v < 0 (retrógrado); trechos horizontais indicam repouso."
        },
        {
          front: "O que representa numericamente a ÁREA abaixo da linha no gráfico Velocidade × Tempo (v × t)?",
          highlight: "Deslocamento escalar (ΔS)",
          explanation: "Como o gráfico v × t é um retângulo, Área = base (Δt) × altura (v) = ΔS."
        }
      ],
      fillblanks: [
        {
          type: "Fórmula",
          template: "A função horária da posição no MU é S = ___ + ___ · t, com aceleração igual a ___.",
          answers: ["S₀", "v", "0"],
          distractors: ["a", "t²", "Δt"],
          explanation: "No Movimento Uniforme, a velocidade é constante (a = 0) e a posição segue a função S = S₀ + v · t."
        },
        {
          type: "Cálculo passo a passo",
          template: "Dois carros em sentidos opostos a 70 km/h e 50 km/h têm V_rel = ___. Separados por 240 km, encontram-se em t = 240 / 120 = ___.",
          answers: ["120 km/h", "2 h"],
          distractors: ["20 km/h", "12 h", "4 h"],
          explanation: "Em sentidos opostos somamos as velocidades (70 + 50 = 120 km/h) e dividimos a distância inicial por V_rel: 240 ÷ 120 = 2 h."
        },
        {
          type: "Leitura de gráfico",
          template: "No gráfico v × t do MU, a reta é horizontal e a ___ sob a reta representa o ___.",
          answers: ["área", "deslocamento (ΔS)"],
          distractors: ["inclinação", "aceleração (a)", "tempo inicial"],
          explanation: "A área do retângulo formado sob a reta v × t corresponde a base (Δt) × altura (v) = deslocamento (ΔS)."
        },
        {
          type: "Ultrapassagem",
          template: "Na ultrapassagem de corpos extensos, o deslocamento relativo total é ___ e, no mesmo sentido, usa-se v_rel = ___.",
          answers: ["L1 + L2", "|v1 - v2|"],
          distractors: ["L1 - L2", "v1 + v2", "L1 · L2"],
          explanation: "É preciso somar os comprimentos para que o corpo termine a ultrapassagem."
        }
      ],
      vestibular: [
        {
          statement: "Em um gráfico de posição por tempo (S × t) de um movimento retilíneo e uniforme, a reta é decrescente e forma ângulo de 45° com a horizontal no sentido do decréscimo, enquanto em outro trecho o gráfico de um trem apresenta dois patamares horizontais (de 1 h a 2 h e de 4 h a 5 h) antes de retornar à origem em 8 h. Sobre a leitura desses gráficos, é correto afirmar que:",
          options: [
            "a inclinação negativa indica movimento retrógrado, e os patamares horizontais indicam intervalos em repouso.",
            "a inclinação negativa indica aceleração constante positiva, e o trem para em quatro estações distintas.",
            "a tangente do ângulo de 45° vale zero, indicando ausência de deslocamento em todo o trajeto.",
            "o retorno à posição inicial em 8 h significa que a distância total percorrida foi nula.",
            "em trechos horizontais de S × t, a velocidade escalar é máxima e constante."
          ],
          correctIndex: 0,
          explanation: "No gráfico <span class='term-hl'>S × t</span>, a inclinação dá a velocidade (<span class='term-hl'>v = tg θ</span>); trechos horizontais representam <span class='term-hl'>repouso</span>, e o retorno à origem zera <span class='term-hl'>ΔS</span>, não a distância."
        },
        {
          statement: "Uma moto desloca-se em estrada retilínea segundo um gráfico v × t com velocidade de +10 m/s de 0 a 30 s e de -5 m/s de 30 s a 70 s. Ao final dos 70 s, a distância percorrida e o deslocamento escalar valem, respectivamente:",
          options: [
            "300 m e 500 m.",
            "500 m e 100 m.",
            "100 m e 500 m.",
            "300 m e 100 m.",
            "500 m e 500 m."
          ],
          correctIndex: 1,
          explanation: "No primeiro trecho, <span class='term-hl'>ΔS1 = 10 × 30 = 300 m</span>; no segundo, <span class='term-hl'>ΔS2 = -5 × 40 = -200 m</span>. A distância soma módulos (<span class='term-hl'>300 + 200 = 500 m</span>) e o deslocamento soma sinais (<span class='term-hl'>300 - 200 = 100 m</span>)."
        },
        {
          statement: "Uma corveta de 100 m (20 m/s) ultrapassa uma fragata de 130 m (10 m/s) no mesmo sentido, e em outro cenário duas carretas de 25 m cruzam-se em sentidos opostos a 36 km/h e 54 km/h. Para o caso das embarcações no mesmo sentido, o intervalo de tempo da ultrapassagem completa é:",
          options: [
            "6,5 s.",
            "8,0 s.",
            "13,0 s.",
            "23,0 s.",
            "30,0 s."
          ],
          correctIndex: 3,
          explanation: "O percurso relativo é <span class='term-hl'>ΔS = 100 + 130 = 230 m</span> e a velocidade relativa no mesmo sentido é <span class='term-hl'>v_rel = 20 - 10 = 10 m/s</span>, logo <span class='term-hl'>t = 230 / 10 = 23,0 s</span>."
        },
        {
          statement: "Um trem de carga de 120 m trafega a 50 km/h e leva 15 s para atravessar completamente uma ponte. Considerando a conversão para o SI (50 km/h ≈ 13,89 m/s), o comprimento aproximado da ponte é:",
          options: [
            "100,0 m.",
            "88,5 m.",
            "80,0 m.",
            "75,5 m.",
            "70,0 m."
          ],
          correctIndex: 1,
          explanation: "Na travessia completa, <span class='term-hl'>L_trem + L_ponte = v · t</span>. Com <span class='term-hl'>v = 50 / 3,6 m/s</span>, <span class='term-hl'>(50 / 3,6) × 15 ≈ 208,3 m</span>; subtraindo <span class='term-hl'>120 m</span>, obtém-se cerca de <span class='term-hl'>88,5 m</span>."
        }
      ]
    },
    {
      id: "fis-cinematica-muv-graficos",
      title: "Cinemática - parte 4 (MUV)",
      mindmap: {
        rootTitle: "Cinemática: MUV, Queda Livre & Gráficos",
        rootSub: "Aceleração constante, funções horárias, Torricelli, movimentos verticais, Relação de Galileu e leitura de gráficos no ENEM",
        nodes: [
          {
            title: "MUV: Aceleração & Classificação do Movimento",
            tone: "tone-lilac",
            items: [
              "<strong>Movimento Uniformemente Variado (MUV):</strong> A velocidade <span class='term-hl'>varia</span> de maneira uniforme porque a <strong><span class='term-hl'>aceleração (a)</span> é constante</strong> e diferente de zero. Unidade no SI: <strong>m/s²</strong>.",
              "<strong>Aceleração Escalar Média:</strong> <strong>a = Δv / Δt</strong> (lembre-se: Δ sempre indica <em>final − inicial</em>).",
              "<strong>Progressivo vs. Retrógrado (olhe o sinal de v):</strong><br>• <em>Progressivo <span class='term-hl'>(v &gt; 0)</span>:</em> a favor da trajetória.<br>• <em>Retrógrado <span class='term-hl'>(v &lt; 0)</span>:</em> contra a trajetória.",
              "<strong>Acelerado vs. Retardado (compare os sinais de v e a):</strong><br>• <strong>Acelerado</strong> (ganha velocidade em módulo): <em>v</em> e <em>a</em> têm o <strong>mesmo sinal</strong> (<strong>v</strong> &gt; 0, <strong>a</strong> &gt; 0 ou <strong>v</strong> &lt; 0, <strong>a</strong> &lt; 0).<br>• <strong>Retardado</strong> (freia / perde velocidade): <em>v</em> e <em>a</em> têm <strong>sinais opostos</strong> (<strong>v</strong> &gt; 0, <strong>a</strong> &lt; 0 ou <strong>v</strong> &lt; 0, <strong>a</strong> &gt; 0)."
            ]
          },
          {
            title: "Equações do MUV & Atalho da Velocidade Média",
            tone: "tone-amber",
            items: [
              "<strong>Equação Horária da Velocidade:</strong> <strong><span class='term-hl'>v = v₀ + a · t</span></strong> (função do 1º grau no tempo).",
              "<strong>Função Horária do Espaço ('Sorvetão'):</strong> <strong><span class='term-hl'>S = S₀ + v₀ · t + (a · t²) / 2</span></strong> (função do 2º grau — origina-se da área do trapézio no gráfico v × t).",
              "<strong>Equação de Torricelli:</strong> <strong><span class='term-hl'>v² = v₀² + 2 · a · ΔS</span></strong>.<br>• <em>Macete:</em> use quando a questão <strong>não informa ou não pede o tempo.</strong>",
              "<strong>Velocidade Média no MUV:</strong> Além de <em><span class='term-hl'>vₘ = ΔS / Δt</span></em> (que vale sempre), <strong>exclusivamente no MUV</strong> podemos usar a média aritmética: <strong><span class='term-hl'>vₘ = (v + v₀) / 2</span></strong>."
            ],
            formula: "v = v₀ + a·t  |  S = S₀ + v₀·t + (a·t²)/2  |  v² = v₀² + 2·a·ΔS"
          },
          {
            title: "Queda Livre, Relação de Galileu & Lançamento Vertical",
            tone: "tone-emerald",
            fullWidth: true,
            items: [
              "<strong>Queda Livre:</strong> Corpo abandonado do repouso (<strong>v₀ = 0</strong>) sem resistência do ar, sujeito apenas à gravidade (<strong>g ≈ 10 m/s²</strong>). <span class='term-hl'>Fórmula direta da altura: <strong>h = (g · t²) / 2</strong></span>.<br>• <em>Curiosidade ENEM:</em> Um paraquedista com paraquedas aberto <strong>não</strong> está em queda livre, pois a resistência do ar o faz atingir velocidade constante.",
              "<strong>Relação de Galileu (atalho):</strong> Quando um corpo parte do <strong><span class='term-hl'>repouso</span></strong> (v₀ = 0) com <strong><span class='term-hl'>aceleração constante</span></strong>, as distâncias percorridas em intervalos de tempo iguais crescem na sequência dos <strong><span class='term-hl'>números ímpares</span></strong>: <strong>x, 3x, 5x, 7x...</strong> (com g = 10 m/s², a cada segundo cai <em>5 m, 15 m, 25 m, 35 m...</em>).",
              "<strong>Lançamento Vertical para Cima:</strong> Parte com <strong>v₀ &gt; 0</strong> e sofre gravidade contrária (a = −g). No ponto mais alto, a velocidade se anula (<strong>v = 0</strong>).<br>• <span class='term-hl'>Tempo de subida: <strong>tₛ = v₀ / g</strong></span> | <span class='term-hl'>Altura máxima: <strong>Hₘₐₓ = v₀² / (2g)</strong></span>.",
              "<strong>Lançamento Vertical para Baixo:</strong> Parte com v₀ &gt; 0 a favor da gravidade (a = +g); aplicam-se normalmente as fórmulas do MUV."
            ]
          },
          {
            title: "Leitura de Gráficos: MU × MUV (Campeão no ENEM)",
            tone: "tone-indigo",
            fullWidth: true,
            table: [
              ["Gráfico", "No MU (v constante, a = 0)", "No MUV (a constante ≠ 0)"],
              ["<strong>Espaço × Tempo (S × t)</strong>", "<strong>Reta inclinada</strong> (crescente se v &gt; 0; decrescente se v &lt; 0). Cruza o eixo t na origem S = 0.", "<strong>Parábola</strong> (concavidade para cima se a &gt; 0; para baixo se a &lt; 0). O <strong>vértice</strong> indica inversão do movimento (v = 0)."],
              ["<strong>Velocidade × Tempo (v × t)</strong>", "<strong>Reta horizontal</strong> paralela ao eixo t (acima se v &gt; 0; abaixo se v &lt; 0).", "<strong>Reta inclinada</strong> (tg θ = a). Quando a reta cruza o eixo t (v = 0), ocorre a <strong>inversão do sentido</strong> do movimento."]
            ],
            formula: "<strong>Propriedade de Ouro (MU e MUV):</strong> A <strong>ÁREA</strong> sob o gráfico <strong>v × t</strong> é numericamente igual ao deslocamento <strong>ΔS</strong>."
          },
          {
            title: "Esquema Visual: Gráficos do MU e do MUV",
            tone: "tone-indigo",
            fullWidth: true,
            items: [
              "<div style='text-align:center; padding:8px 0;'><svg viewBox='0 0 660 185' style='width:100%; max-width:640px; height:auto; font-family:sans-serif;'><rect x='5' y='5' width='155' height='175' rx='10' fill='#F7F4FC' stroke='#D8CCF0'/><text x='82' y='24' text-anchor='middle' font-size='11.5' font-weight='bold' fill='#3B2E5A'>MU: S × t</text><line x1='30' y1='130' x2='142' y2='130' stroke='#555' stroke-width='1.5'/><line x1='30' y1='130' x2='30' y2='42' stroke='#555' stroke-width='1.5'/><line x1='30' y1='112' x2='130' y2='52' stroke='#2E7D5B' stroke-width='2.5'/><text x='128' y='48' font-size='10' font-weight='bold' fill='#2E7D5B'>v&gt;0</text><text x='82' y='152' text-anchor='middle' font-size='10.5' fill='#444'>Reta inclinada</text><text x='82' y='167' text-anchor='middle' font-size='10' fill='#666'>(Função 1º grau)</text><rect x='170' y='5' width='155' height='175' rx='10' fill='#F7F4FC' stroke='#D8CCF0'/><text x='247' y='24' text-anchor='middle' font-size='11.5' font-weight='bold' fill='#3B2E5A'>MU: v × t</text><line x1='195' y1='130' x2='307' y2='130' stroke='#555' stroke-width='1.5'/><line x1='195' y1='130' x2='195' y2='42' stroke='#555' stroke-width='1.5'/><rect x='196' y='72' width='95' height='57' fill='#D5ECD4' fill-opacity='0.6'/><line x1='195' y1='72' x2='295' y2='72' stroke='#2E7D5B' stroke-width='2.5'/><text x='244' y='105' text-anchor='middle' font-size='10.5' font-weight='bold' fill='#1F573B'>Área = ΔS</text><text x='247' y='152' text-anchor='middle' font-size='10.5' fill='#444'>Reta horizontal</text><text x='247' y='167' text-anchor='middle' font-size='10' fill='#666'>(v constante)</text><rect x='335' y='5' width='155' height='175' rx='10' fill='#FFF9EE' stroke='#F0DFB8'/><text x='412' y='24' text-anchor='middle' font-size='11.5' font-weight='bold' fill='#6B440B'>MUV: S × t</text><line x1='360' y1='130' x2='472' y2='130' stroke='#555' stroke-width='1.5'/><line x1='360' y1='130' x2='360' y2='42' stroke='#555' stroke-width='1.5'/><path d='M368,120 Q416,38 464,120' fill='none' stroke='#C94A4A' stroke-width='2.5'/><circle cx='416' cy='79' r='3.5' fill='#333'/><text x='416' y='69' text-anchor='middle' font-size='9.5' font-weight='bold' fill='#333'>v = 0</text><text x='412' y='152' text-anchor='middle' font-size='10.5' fill='#444'>Parábola (2º grau)</text><text x='412' y='167' text-anchor='middle' font-size='10' fill='#666'>Vértice = inversão</text><rect x='500' y='5' width='155' height='175' rx='10' fill='#FFF9EE' stroke='#F0DFB8'/><text x='577' y='24' text-anchor='middle' font-size='11.5' font-weight='bold' fill='#6B440B'>MUV: v × t</text><line x1='525' y1='96' x2='637' y2='96' stroke='#555' stroke-width='1.5'/><line x1='525' y1='132' x2='525' y2='42' stroke='#555' stroke-width='1.5'/><line x1='525' y1='52' x2='625' y2='128' stroke='#7E5AA6' stroke-width='2.5'/><circle cx='583' cy='96' r='3.5' fill='#C94A4A'/><text x='595' y='88' font-size='9.5' font-weight='bold' fill='#C94A4A'>Inversão</text><text x='577' y='152' text-anchor='middle' font-size='10.5' fill='#444'>Reta inclinada</text><text x='577' y='167' text-anchor='middle' font-size='10' fill='#666'>Área = ΔS | tgθ = a</text></svg></div>"
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo ENEM — Torricelli) Um automóvel trafega a 72 km/h em uma rodovia quando o motorista avista um obstáculo e aciona os freios, imprimindo uma desaceleração constante de módulo 4 m/s² até parar completamente. Qual é a distância percorrida pelo veículo durante a frenagem?<br>a) 25 m | b) 40 m | c) 50 m | d) 80 m | e) 100 m",
          answer: "c) 50 m",
          steps: "<strong>1. Converter a velocidade para o SI (÷ 3,6):</strong><br>v₀ = 72 km/h ÷ 3,6 = 20 m/s. Como o carro para, v = 0 e a = −4 m/s².<br><br><strong>2. Aplicar Torricelli (o tempo não foi dado):</strong><br>v² = v₀² + 2 · a · ΔS<br>0² = 20² + 2 · (−4) · ΔS<br>0 = 400 − 8 · ΔS ⇒ 8 · ΔS = 400 ⇒ ΔS = <strong>50 m</strong>.<br><br><strong>Gabarito: C</strong>"
        },
        {
          question: "(Estilo ENEM — Lançamento Vertical) Uma bola é lançada verticalmente para cima a partir do solo com velocidade inicial de 30 m/s. Desprezando a resistência do ar e adotando g = 10 m/s², qual é o tempo de subida e a altura máxima atingida pela bola?<br>a) 2 s e 20 m | b) 3 s e 45 m | c) 3 s e 90 m | d) 6 s e 45 m | e) 6 s e 90 m",
          answer: "b) 3 s e 45 m",
          steps: "<strong>1. Calcular o tempo de subida (v = 0 no topo):</strong><br>tₛ = v₀ / g = 30 / 10 = <strong>3 s</strong>.<br><br><strong>2. Calcular a altura máxima:</strong><br>Hₘₐₓ = v₀² / (2g) = 30² / (2 · 10) = 900 / 20 = <strong>45 m</strong>.<br><br><strong>Gabarito: B</strong>"
        },
        {
          question: "(Estilo ENEM — Relação de Galileu) Uma pedra é abandonada do repouso em queda livre (g = 10 m/s²) a partir do alto de um prédio. Sabendo que no 1º segundo de queda ela percorre 5 metros, qual distância ela percorre EXCLUSIVAMENTE durante o 3º segundo de queda?<br>a) 10 m | b) 15 m | c) 20 m | d) 25 m | e) 45 m",
          answer: "d) 25 m",
          steps: "<strong>1. Aplicar a Relação de Galileu (números ímpares: x, 3x, 5x...):</strong><br>• 1º segundo: x = 5 m.<br>• 2º segundo: 3x = 3 · 5 = 15 m.<br>• 3º segundo: 5x = 5 · 5 = <strong>25 m</strong>.<br><br><strong>Gabarito: D</strong>"
        }
      ],
      flashcards: [
        {
          front: "Quando um movimento no MUV é classificado como 'acelerado' e quando é 'retardado'?",
          highlight: "Acelerado = v e a têm o mesmo sinal; Retardado = v e a têm sinais contrários",
          explanation: "Atenção: se v < 0 e a < 0, o movimento é retrógrado e ACELERADO (o módulo da velocidade está aumentando)."
        },
        {
          front: "Qual é a fórmula da Equação de Torricelli e qual é a dica para saber quando usá-la?",
          highlight: "v² = v₀² + 2·a·ΔS — use quando a questão NÃO der nem pedir o tempo (t)",
          explanation: "Ela elimina a variável tempo combinando a função da velocidade com a do espaço."
        },
        {
          front: "Em qual tipo de movimento é permitido calcular a velocidade média pela média aritmética (v + v₀) / 2?",
          highlight: "Exclusivamente no MUV (aceleração constante)",
          explanation: "Já a fórmula geral vₘ = ΔS / Δt pode ser usada em qualquer movimento."
        },
        {
          front: "Por que um paraquedista descendo com o paraquedas aberto NÃO está em queda livre?",
          highlight: "Porque há resistência do ar (atrito), fazendo-o atingir velocidade constante",
          explanation: "Queda livre exige ausência de atrito, atuando apenas a aceleração da gravidade (g)."
        },
        {
          front: "O que diz a Relação de Galileu para um corpo que parte do repouso com aceleração constante?",
          highlight: "Em intervalos de tempo iguais, as distâncias percorridas seguem os números ímpares (x, 3x, 5x, 7x...)",
          explanation: "Na queda livre com g = 10 m/s², o corpo cai 5 m no 1º s, 15 m no 2º s, 25 m no 3º s e assim por diante."
        },
        {
          front: "No gráfico Velocidade × Tempo (v × t), o que representam a ÁREA sob a curva e o ponto onde a reta cruza o eixo t?",
          highlight: "Área = deslocamento (ΔS); cruzamento no eixo t (v = 0) = inversão do movimento",
          explanation: "Além disso, no MUV, a inclinação da reta (tg θ) corresponde numericamente à aceleração (a)."
        }
      ],
      fillblanks: [
        {
          type: "Equação de Torricelli",
          template: "Quando um problema de MUV não informa o ___, devemos utilizar a Equação de ___, dada por v² = v₀² + 2·a·ΔS.",
          answers: ["tempo", "Torricelli"],
          distractors: ["espaço", "Galileu", "Sorvetão"],
          explanation: "Torricelli relaciona velocidade, aceleração e deslocamento sem depender do tempo."
        },
        {
          type: "Classificação do MUV",
          template: "Um veículo que se desloca no sentido contrário à trajetória (v < 0) enquanto freia (a > 0) realiza um movimento ___ e ___.",
          answers: ["retrógrado", "retardado"],
          distractors: ["progressivo", "acelerado", "uniforme"],
          explanation: "v < 0 indica movimento retrógrado; v e a com sinais opostos indicam movimento retardado."
        },
        {
          type: "Lançamento Vertical para Cima",
          template: "Ao lançar um objeto verticalmente para cima com velocidade inicial v₀, no ponto mais alto sua velocidade é ___, o tempo de subida vale v₀ / g e a altura máxima é dada por ___.",
          answers: ["zero", "v₀² / (2g)"],
          distractors: ["máxima", "g·t² / 2", "v₀ · g"],
          explanation: "No ponto de altura máxima ocorre a inversão do movimento (v = 0), e por Torricelli obtemos Hₘₐₓ = v₀² / (2g)."
        },
        {
          type: "Gráficos da Cinemática",
          template: "No MUV, o gráfico Espaço × Tempo (S × t) é uma ___ cujo vértice indica v = 0; já no gráfico Velocidade × Tempo (v × t), a ___ sob a linha equivale ao deslocamento ΔS.",
          answers: ["parábola", "área"],
          distractors: ["reta horizontal", "altura", "origem"],
          explanation: "Como o espaço varia com t² no MUV, S × t é uma parábola; e a área sob v × t sempre dá ΔS."
        }
      ]
    },
    {
      id: "fis-lancamentos-horizontal-obliquo",
      title: "Lançamentos Horizontal e Oblíquo",
      mindmap: {
        rootTitle: "Lançamentos Horizontal e Oblíquo",
        rootSub: "Princípio da independência dos movimentos (Galileu), decomposição vetorial e alcance",
        nodes: [
          {
            title: "1. Independência dos Movimentos",
            tone: "tone-lilac",
            items: [
              "<strong>Princípio de Galileu:</strong> Desprezando a resistência do ar, um lançamento bidimensional é a soma de dois movimentos independentes que ocorrem no <span class='term-hl'>mesmo tempo (t)</span>.",
              "<strong>Eixo Horizontal (x):</strong> É sempre <span class='term-hl'>MU</span> (velocidade horizontal <span class='term-hl'>vx</span> constante). Fórmula: <span class='term-hl'>x = vx · t</span>.",
              "<strong>Eixo Vertical (y):</strong> É sempre <span class='term-hl'>MUV</span> sob ação exclusiva da gravidade <span class='term-hl'>g</span>."
            ]
          },
          {
            title: "2. Lançamento Horizontal",
            tone: "tone-emerald",
            items: [
              "<strong>Velocidade inicial:</strong> No instante inicial, toda a velocidade está no eixo x (<span class='term-hl'>vx = v0</span>) e a velocidade vertical inicial é nula (<span class='term-hl'>v0y = 0</span>).",
              "<strong>Tempo de queda (eixo y):</strong> Depende apenas da altura h: <span class='term-hl'>h = (g · t²) / 2</span>.",
              "<strong>Alcance horizontal (eixo x):</strong> <span class='term-hl'>A = v0 · t_queda</span>."
            ]
          },
          {
            title: "3. Lançamento Oblíquo (Ângulo θ)",
            tone: "tone-indigo",
            fullWidth: true,
            items: [
              "<strong>Decomposição da velocidade inicial v0:</strong> <span class='term-hl'>vx = v0 · cos(θ)</span> (constante em todo o trajeto) e <span class='term-hl'>v0y = v0 · sen(θ)</span> (varia devido à gravidade).",
              "<strong>Ponto mais alto (altura máxima):</strong> A velocidade vertical se anula (<span class='term-hl'>vy = 0</span>), mas a velocidade total não é zero, pois permanece <span class='term-hl'>v = vx</span>.",
              "<strong>Fórmulas de bolso (mesmo nível):</strong> Tempo de subida <span class='term-hl'>ts = v0y / g</span>; tempo total <span class='term-hl'>ttotal = 2 · ts</span>; altura máxima <span class='term-hl'>Hmax = v0y² / (2g)</span>; alcance máximo ocorre para <span class='term-hl'>θ = 45°</span>."
            ]
          }
        ]
      },
      practice: [
        {
          question: "Uma esfera rola em uma mesa horizontal de altura 5 m e abandona a borda com velocidade de 4 m/s (adote g = 10 m/s²). Qual o tempo de queda e a distância horizontal atingida?",
          answer: "t = 1 s e alcance = 4 m.",
          steps: "Eixo y: h = g·t² / 2 → 5 = 10·t² / 2 → t² = 1 → t = 1 s. Eixo x: A = v0 · t = 4 · 1 = 4 m."
        }
      ],
      flashcards: [
        {
          front: "No ponto mais alto da trajetória de um lançamento oblíquo (sem atrito do ar), a velocidade do projétil é zero?",
          highlight: "Não. Apenas vy = 0; a componente horizontal vx continua igual a v0·cos(θ).",
          explanation: "Se a velocidade total fosse zero, o projétil cairia verticalmente em vez de seguir em parábola."
        },
        {
          front: "Para uma mesma velocidade inicial v0 (sem resistência do ar), qual ângulo de lançamento gera o maior alcance horizontal?",
          highlight: "θ = 45°",
          explanation: "Ângulos complementares (como 30° e 60°) produzem o mesmo alcance horizontal."
        }
      ],
      fillblanks: [
        {
          type: "Lançamento Oblíquo",
          template: "No lançamento oblíquo sem resistência do ar, o movimento horizontal é ___ (vx constante) e o movimento vertical é ___ (sob ação da gravidade).",
          answers: ["MU", "MUV"],
          distractors: ["MCU", "estático", "acelerado no eixo x"],
          explanation: "A gravidade atua exclusivamente na vertical, deixando a velocidade horizontal inalterada."
        }
      ],
      vestibular: [
        {
          statement: "Em uma demonstração escolar, um projétil é lançado obliquamente a partir do solo plano com velocidade inicial v0 = 20 m/s, formando ângulo de 30° com a horizontal. Desprezando a resistência do ar e adotando g = 10 m/s² e sen(30°) = 0,5, a altura máxima atingida pelo projétil é de:",
          options: [
            "2,5 m.",
            "5,0 m.",
            "10,0 m.",
            "15,0 m.",
            "20,0 m."
          ],
          correctIndex: 1,
          explanation: "Primeiro calcula-se a componente vertical: <span class='term-hl'>v0y = v0 · sen(30°) = 20 · 0,5 = 10 m/s</span>. Na altura máxima, <span class='term-hl'>Hmax = v0y² / (2g) = 10² / (2 · 10) = 100 / 20 = 5,0 m</span>."
        }
      ]
    }
  ]
});