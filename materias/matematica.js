/* ============================================================================
   MATÉRIA: Matemática
   Para adicionar novos tópicos, basta inserir blocos { ... } em topics: [ ]
   ============================================================================ */
STUDY_DATA.push({
  id: "matematica",
  name: "Matemática",
  icon: "📐",
  accent: "#B84A4A",
  accentBg: "#F8DEDE",
  topics: [
    {
      id: "mat-basica",
      title: "Resumo Rápido",
      mindmap: {
        rootTitle: "Conceitos Iniciais Essenciais",
        rootSub: "Fundamentos, Proporção e Equações → Ferramentas essenciais para interpretação, cálculo rápido e resolução de problemas do ENEM",
        nodes: [
          {
            title: "Conjuntos Numéricos e Dízimas",
            tone: "tone-lilac",
            items: [
              "<strong>Hierarquia:</strong> <span class=\"term-hl\">ℕ</span> (Naturais: 0, 1, 2...) ⊂ <span class=\"term-hl\">ℤ</span> (Inteiros: negativos e positivos) ⊂ <span class=\"term-hl\">ℚ</span> (Racionais: frações <span class=\"term-hl\">a/b</span> com <span class=\"term-hl\">b ≠ 0</span>, decimais exatos e dízimas) ⊂ <span class=\"term-hl\">ℝ</span> (Reais: ℚ ∪ 𝕀).",
              "<strong>Irracionais (<span class=\"term-hl\">𝕀</span>):</strong> Decimais infinitos e não periódicos (ex.: <span class=\"term-hl\">π ≈ 3,14</span>, <span class=\"term-hl\">√2 ≈ 1,41</span>). Não viram fração.",
              "<strong>Fração Geratriz (Dízimas):</strong><br>• <strong>Dízima Simples:</strong> 0,555... = <span class=\"term-hl\">5 / 9</span> (um 9 por algarismo do período)<br>• <strong>Dízima Composta:</strong> 0,2555... = <span class=\"term-hl\">(25 - 2) / 90</span> = 23 / 90<br><em>Regra:</em> (parte não periódica + período) - (parte não periódica) sobre um <span class=\"term-hl\">9</span> por algarismo periódico + um <span class=\"term-hl\">0</span> por intruso."
            ],
            formula: "∈: pertence | ⊂: está contido | ⊃: contém | ∩: interseção |<br>∪: união | ∅: vazio"
          },
          {
            title: "Divisibilidade, Primos, MMC e MDC",
            tone: "tone-amber",
            items: [
              "<strong>Critérios p/ agilizar:</strong><br>• <strong>Por 3 ou 9:</strong> Soma dos algarismos divisível por 3 ou 9.<br>• <strong>Por 4:</strong> Dois últimos algarismos divisíveis por 4.<br>• <strong>Por 6:</strong> Divisível por 2 e por 3 ao mesmo tempo.",
              "<strong>Fatoração Prima:</strong> Todo número composto se escreve como produto de <span class=\"term-hl\">números primos</span> (ex.: 120 = <span class=\"term-hl\">2³ · 3 · 5</span>).",
              "<strong>MMC (Mínimo Múltiplo Comum):</strong> Fatora tudo até chegar a 1 e multiplica <span class=\"term-hl\">todos os primos</span>.",
              "<strong>MDC (Máximo Divisor Comum):</strong> Fatora e multiplica <span class=\"term-hl\">apenas os comuns</span> que dividiram a fileira inteira."
            ]
          },
          {
            title: "Potenciação, Radiciação & Notação Científica",
            tone: "tone-pink",
            items: [
              "<strong>Propriedades de Potência &amp; Raiz:</strong><br>• <span class=\"term-hl\">aᵐ · aⁿ = aᵐ⁺ⁿ</span> | <span class=\"term-hl\">aᵐ ÷ aⁿ = aᵐ⁻ⁿ</span> | <span class=\"term-hl\">(aᵐ)ⁿ = aᵐ·ⁿ</span><br>• <strong>Expoente negativo:</strong> <span class=\"term-hl\">a⁻ⁿ = (1 / a)ⁿ</span><br>• <strong>Expoente fração:</strong> <span class=\"term-hl\">a^(m/n) = ⁿ√(aᵐ)</span><br>• <strong>Cuidado na raiz:</strong> <span class=\"term-hl\">√(a²) = |a|</span> (ex.: √49 = 7, sempre positivo).",
              "<strong>Notação Científica (<span class=\"term-hl\">N · 10ˣ</span>):</strong> Onde <span class=\"term-hl\">1 ≤ N &lt; 10</span> e <span class=\"term-hl\">x ∈ ℤ</span>.<br>• <em>Vírgula anda para a esquerda:</em> expoente <span class=\"term-hl\">aumenta</span> (4.500 = 4,5 · 10³).<br>• <em>Vírgula anda para a direita:</em> expoente <span class=\"term-hl\">diminui</span> (0,0045 = 4,5 · 10⁻³)."
            ]
          },
          {
            title: "Sistema Métrico & Conversões <u>(Campeão no ENEM!)</u>",
            tone: "tone-emerald",
            fullWidth: true,
            table: [
              ["Grandeza", "Escala de Conversão", "Passo entre casas"],
              ["<strong>Comprimento</strong>", "km – hm – dam – <span class=\"term-hl\">m</span> – dm – cm – mm", "× 10 (direita) / ÷ 10 (esquerda)"],
              ["<strong>Área</strong>", "km² – hm² – dam² – <span class=\"term-hl\">m²</span> – dm² – cm² – mm²", "× 100 (direita) / ÷ 100 (esquerda)"],
              ["<strong>Volume</strong>", "km³ – hm³ – dam³ – <span class=\"term-hl\">m³</span> – dm³ – cm³ – mm³", "× 1.000 (direita) / ÷ 1.000 (esquerda)"],
              ["<strong>Capacidade</strong>", "kL – hL – daL – <span class=\"term-hl\">L</span> – dL – cL – mL", "× 10 (direita) / ÷ 10 (esquerda)"]
            ],
            formula: "<strong>Volume ↔ Capacidade:</strong><br>1 cm³ = 1 mL | 1 dm³ = 1 L | 1 m³ = 1.000 L"
          },
          {
            title: "Razão, Proporção, Escala e Regra de Três",
            tone: "tone-indigo",
            items: [
              "<strong>Escala Cartográfica (<span class=\"term-hl\">E = d / D</span>):</strong> Sempre na mesma unidade (geralmente cm). Para <strong>ÁREA</strong>, eleve a escala linear ao quadrado: <span class=\"term-hl\">(d / D)² = Área_desenho / Área_real</span>.",
              "<strong>Regra de Três (Simples e Composta):</strong><br>• <strong>Diretamente Proporcional:</strong> As duas grandezas crescem ou diminuem juntas (<span class=\"term-hl\">multiplica cruzado</span>).<br>• <strong>Inversamente Proporcional:</strong> Enquanto uma sobe, a outra desce — ex.: velocidade e tempo, operários e dias (<span class=\"term-hl\">multiplica em linha reta</span>)."
            ],
            formula: "Escala = Medida no Desenho (d) / Medida Real (D)"
          },
          {
            title: "Porcentagem & Fator de Multiplicação",
            tone: "tone-amber",
            items: [
              "<strong>Cálculo Rápido:</strong> <span class=\"term-hl\">p% de V</span> = (p / 100) · V.",
              "<strong>Fator de Atualização (Aumentos e Descontos Sucessivos):</strong><br>• <strong>Aumento de i%:</strong> Multiplique por <span class=\"term-hl\">(1 + i)</span> → Ex.: +20% = <span class=\"term-hl\">× 1,20</span>.<br>• <strong>Desconto de i%:</strong> Multiplique por <span class=\"term-hl\">(1 - i)</span> → Ex.: -15% = <span class=\"term-hl\">× 0,85</span>."
            ],
            formula: "Exemplo prático (+30%, depois -10% e -20%):<br>Fator final = 1,30 · 0,90 · 0,80 = 0,936 ⇒ Desconto final de 6,4%"
          },
          {
            title: "Produtos Notáveis, Fatoração e Equações",
            tone: "tone-lilac",
            items: [
              "<strong>Produtos Notáveis:</strong><br>• <span class=\"term-hl\">(a + b)² = a² + 2ab + b²</span><br>• <span class=\"term-hl\">(a - b)² = a² - 2ab + b²</span><br>• <span class=\"term-hl\">(a + b)(a - b) = a² - b²</span> <em>(Diferença de quadrados)</em>",
              "<strong>Equação do 2º Grau (<span class=\"term-hl\">ax² + bx + c = 0</span>):</strong><br>• <strong>Bhaskara:</strong> <span class=\"term-hl\">Δ = b² - 4ac</span> e <span class=\"term-hl\">x = (-b ± √Δ) / (2a)</span><br>• <strong>Soma e Produto:</strong> <span class=\"term-hl\">S = x₁ + x₂ = -b / a</span> e <span class=\"term-hl\">P = x₁ · x₂ = c / a</span>"
            ]
          }
        ]
      },
      practice: [
        {
          question: "Uma cooperativa láctea destinou 4 m³ de leite, do total produzido, para análise em um laboratório da região, separados igualmente em 4.000 embalagens de mesma capacidade. Qual o volume de leite, em mililitro, contido em cada embalagem?<br>a) 0,1 | b) 1,0 | c) 10,0 | d) 100,0 | e) 1.000,0",
          answer: "e) 1.000,0 mL",
          steps: "<strong>1. Converter m³ para litros (L):</strong><br>Como 1 m³ = 1.000 L ⇒ 4 m³ = 4 · 1.000 L = 4.000 L.<br><br><strong>2. Dividir pelas 4.000 embalagens:</strong><br>Volume por embalagem = 4.000 L ÷ 4.000 = 1 L.<br><br><strong>3. Converter litros (L) para mililitros (mL):</strong><br>1 L = 1.000 mL.<br><br><strong>Gabarito: E</strong>"
        },
        {
          question: "Um maratonista americano conseguiu correr dez vezes mais que os 42 km de uma maratona tradicional. Um professor de Educação Física desenhou na lousa uma pista reta de 60 centímetros para representar o percurso referido. Qual seria a escala entre a pista feita pelo professor e a percorrida pelo atleta?<br>a) 1:700 | b) 1:7.000 | c) 1:70.000 | d) 1:700.000 | e) 1:7.000.000",
          answer: "d) 1:700.000",
          steps: "<strong>1. Calcular a distância real (D) em quilômetros:</strong><br>D = 10 · 42 km = 420 km.<br><br><strong>2. Igualar as unidades (converter km para cm multiplicando por 100.000):</strong><br>D = 420 km = 42.000.000 cm.<br><br><strong>3. Montar a razão da escala (d / D) e simplificar:</strong><br>Escala = 60 cm / 42.000.000 cm = 6 / 4.200.000 = 1 / 700.000.<br><br><strong>Gabarito: D</strong>"
        },
        {
          question: "Um fazendeiro doa uma área retangular de lados a e b para seu filho (100% cultivada). De acordo com a lei, deve-se ter uma reserva legal de 20% de sua área total (ou seja, a área cultivada deve corresponder a 80% do novo terreno total). Para cumprir a lei, o pai acrescenta uma faixa de largura x metros contornando dois lados adjacentes do terreno, formando um novo retângulo de lados (a + x) e (b + x). O dobro da largura x da faixa é:<br>a) 10%(a + b)² | b) 10%(a × b)² | c) √(a + b) - (a + b) | d) √[(a + b)² + ab] - (a + b) | e) √[(a + b)² + ab] + (a + b)",
          answer: "d) √[(a + b)² + ab] - (a + b)",
          steps: "<strong>1. Relacionar as áreas (cultivada = 80% da área total nova):</strong><br>a · b = 0,8 · (a + x)(b + x)<br><br><strong>2. Isolar o produto (a + x)(b + x), lembrando que 0,8 = 4/5:</strong><br>(a + x)(b + x) = (5/4)ab<br><br><strong>3. Desenvolver e montar a equação do 2º grau na incógnita x:</strong><br>ab + ax + bx + x² = (5/4)ab<br>x² + (a + b)x + ab - (5/4)ab = 0<br>x² + (a + b)x - (ab / 4) = 0<br><br><strong>4. Aplicar Bhaskara (considerando x > 0):</strong><br>Δ = (a + b)² - 4 · 1 · (-ab / 4) = (a + b)² + ab<br>x = [ -(a + b) + √((a + b)² + ab) ] / 2<br><br><strong>5. Calcular o dobro da largura (2x):</strong><br>2x = √[(a + b)² + ab] - (a + b)<br><br><strong>Gabarito: D</strong>"
        }
      ],
      flashcards: [
        {
          front: "Como calcular o MDC (Máximo Divisor Comum) pela fatoração simultânea e quando usá-lo?",
          highlight: "Multiplicar apenas os fatores primos comuns",
          explanation: "Use quando o problema pedir para dividir em partes iguais do maior tamanho possível, sem sobras."
        },
        {
          front: "Como calcular o MMC (Mínimo Múltiplo Comum) e qual palavra-chave o identifica nos problemas?",
          highlight: "Multiplicar todos os fatores primos até chegar a 1",
          explanation: "Identifique pela ideia de encontro simultâneo ou ciclos que voltam a acontecer juntos."
        },
        {
          front: "Como transformar uma dízima periódica simples (ex.: 0,232323...) em fração?",
          highlight: "Período sobre um 9 para cada algarismo do período",
          explanation: "Para 0,232323..., o período tem 2 algarismos, logo a fração é 23/99."
        },
        {
          front: "Na notação científica N · 10ˣ, o que acontece com o expoente x ao deslocar a vírgula para a direita?",
          highlight: "O expoente x diminui",
          explanation: "Lembre-se: 1 ≤ N < 10. Exemplo: 0,0000085 = 8,5 · 10⁻⁶ (andou 6 casas para a direita)."
        },
        {
          front: "Qual é a relação direta entre volume (m³ e dm³) e capacidade (Litros)?",
          highlight: "1 m³ = 1.000 L e 1 dm³ = 1 L",
          explanation: "Além disso, lembre-se de que 1 cm³ = 1 mL (muito cobrado em questões de reservatórios e embalagens)."
        },
        {
          front: "Como calcular a Escala e qual o cuidado obrigatório se a questão envolver área?",
          highlight: "Escala = Desenho / Real (mesma unidade)",
          explanation: "Para área, eleve a escala linear ao quadrado: (d / D)² = Área_desenho / Área_real."
        },
        {
          front: "Um produto sofreu um aumento de 20% e, depois, um desconto de 20%. Ele voltou ao preço original?",
          highlight: "Não! Teve desconto final de 4%",
          explanation: "Multiplique os fatores: 1,20 · 0,80 = 0,96 (o que representa 96% do valor inicial)."
        },
        {
          front: "Quais são as fórmulas de Soma (S) e Produto (P) das raízes de ax² + bx + c = 0?",
          highlight: "S = -b / a e P = c / a",
          explanation: "Atalho rápido para achar raízes inteiras sem precisar calcular o Δ de Bhaskara."
        }
      ],
      fillblanks: [
        {
          type: "Cálculo passo a passo (Notação Científica)",
          template: "Para escrever 0,000042 em notação científica, deslocamos a vírgula 5 casas para a ___, obtendo o número 4,2 · ___.",
          answers: ["direita", "10⁻⁵"],
          distractors: ["esquerda", "10⁵", "10⁻⁴"],
          explanation: "Ao deslocar a vírgula 5 casas para a direita, o expoente diminui 5 unidades: 0,000042 = 4,2 · 10⁻⁵."
        },
        {
          type: "Conversão de Unidades (Volume e Capacidade)",
          template: "Um reservatório com volume de 2,5 m³ comporta exatamente ___ litros de água, pois cada 1 m³ equivale a ___.",
          answers: ["2.500", "1.000 L"],
          distractors: ["250", "25.000", "100 L"],
          explanation: "Como 1 m³ = 1.000 L, multiplicamos 2,5 por 1.000, obtendo 2.500 litros."
        },
        {
          type: "Regra de Três (Grandezas Proporcionais)",
          template: "Se dobrarmos o número de máquinas iguais trabalhando no mesmo ritmo, o tempo para produzir um lote de peças cairá pela metade, pois essas grandezas são ___ proporcionais e, na montagem da conta, multiplicamos ___.",
          answers: ["inversamente", "em linha reta"],
          distractors: ["diretamente", "cruzado", "apenas os numeradores"],
          explanation: "Quando uma grandeza aumenta e a outra diminui na mesma proporção, elas são inversamente proporcionais (multiplica-se em linha reta)."
        },
        {
          type: "Porcentagem Rápida (Fator de Multiplicação)",
          template: "Para calcular o preço final de um produto de R$ 200,00 após um desconto de 15%, basta multiplicar o valor inicial pelo fator ___, resultando em ___.",
          answers: ["0,85", "R$ 170,00"],
          distractors: ["1,15", "0,15", "R$ 185,00"],
          explanation: "Desconto de 15% equivale ao fator (1 - 0,15) = 0,85; assim, 200 × 0,85 = R$ 170,00."
        },
        {
          type: "Escala Cartográfica (Razão Linear)",
          template: "Em um mapa de escala 1:500.000, cada 1 cm no desenho corresponde a 500.000 cm na realidade, o que equivale a ___ em metros ou ___ em quilômetros.",
          answers: ["5.000 m", "5 km"],
          distractors: ["50.000 m", "50 km", "0,5 km"],
          explanation: "Dividindo 500.000 cm por 100 temos 5.000 m; dividindo por 1.000 chegamos a 5 km."
        },
        {
          type: "Álgebra & Equações (Produtos Notáveis e 2º Grau)",
          template: "Na equação x² - 7x + 12 = 0, usando as relações de Girard, sabemos que a soma das raízes vale ___ e o produto delas vale ___.",
          answers: ["7", "12"],
          distractors: ["-7", "-12", "5"],
          explanation: "Soma S = -b / a = -(-7) / 1 = 7 e Produto P = c / a = 12 / 1 = 12 (as raízes são 3 e 4)."
        }
      ]
    },
    {
      id: "mat-conjuntos",
      title: "Teoria dos Conjuntos e Diagramas de Venn",
      mindmap: {
        rootTitle: "Teoria dos Conjuntos",
        rootSub: "Operações, Diagramas de Venn e contagem de elementos em pesquisas — base para interpretação de problemas no ENEM",
        nodes: [
          {
            title: "Representação & Relações Básicas",
            tone: "tone-lilac",
            items: [
              "<strong>Elemento × Conjunto:</strong> Usa-se <span class=\"term-hl\">∈</span> (pertence) e <span class=\"term-hl\">∉</span> (não pertence). Ex.: 3 ∈ {1, 2, 3}.",
              "<strong>Conjunto × Conjunto:</strong> Usa-se <span class=\"term-hl\">⊂</span> (está contido), <span class=\"term-hl\">⊄</span> (não está contido) e <span class=\"term-hl\">⊃</span> (contém). Ex.: {1, 2} ⊂ {1, 2, 3}.",
              "<strong>Conjuntos Especiais:</strong> <strong>Vazio</strong> (<span class=\"term-hl\">∅</span> ou { }, sem elementos — está contido em qualquer conjunto), <strong>Unitário</strong> (1 elemento) e <strong>Universo</strong> (<span class=\"term-hl\">U</span>, reúne todos os elementos do problema)."
            ]
          },
          {
            title: "Operações com Conjuntos",
            tone: "tone-indigo",
            fullWidth: true,
            table: [
              ["Operação", "Símbolo", "Significado", "Palavra-chave no ENEM"],
              ["<strong>União</strong>", "<span class=\"term-hl\">A ∪ B</span>", "Junta todos os elementos de <span class=\"term-hl\">A</span> e de <span class=\"term-hl\">B</span> (sem repetir).", "<em>'ou'</em> / <em>'pelo menos um'</em>"],
              ["<strong>Interseção</strong>", "<span class=\"term-hl\">A ∩ B</span>", "Apenas os elementos comuns aos dois conjuntos.", "<em>'e'</em> / <em>'ambos'</em> / <em>'ao mesmo tempo'</em>"],
              ["<strong>Diferença</strong>", "<span class=\"term-hl\">A - B</span>", "Elementos que estão em <span class=\"term-hl\">A</span>, mas NÃO estão em <span class=\"term-hl\">B</span>.", "<em>'apenas A'</em> / <em>'somente A'</em>"],
              ["<strong>Complementar</strong>", "<span class=\"term-hl\">Aᶜ ou Ā</span>", "Tudo o que falta em <span class=\"term-hl\">A</span> para completar o Universo <span class=\"term-hl\">U</span>.", "<em>'não gosta de A'</em> / <em>'nenhum'</em>"]
            ]
          },
          {
            title: "Resolução com Diagramas de Venn (Regra de Ouro)",
            tone: "tone-emerald",
            items: [
              "<strong>1º Passo:</strong> Comece SEMPRE preenchendo pela <span class=\"term-hl\">interseção central</span> (quem pertence a todos os conjuntos ao mesmo tempo).",
              "<strong>2º Passo:</strong> Subtraia a interseção ao preencher as <span class=\"term-hl\">regiões exclusivas</span> (<em>'apenas A'</em> e <em>'apenas B'</em>).",
              "<strong>3º Passo:</strong> Não esqueça de somar quem está <span class=\"term-hl\">fora dos círculos</span> (<em>'nenhum dos dois'</em>) para fechar o total do Universo <span class=\"term-hl\">U</span>."
            ],
            formula: "Fórmula da União (2 conjuntos):<br>n(A ∪ B) = n(A) + n(B) - n(A ∩ B)"
          }
        ]
      },
      practice: [
        {
          question: "(Estilo ENEM) Em uma escola com 100 estudantes, realizou-se uma pesquisa sobre preferência entre Física e Química. Constatou-se que 60 gostam de Física, 50 gostam de Química e 20 gostam de ambas as disciplinas. Quantos estudantes NÃO gostam de nenhuma das duas disciplinas?<br>a) 5 | b) 10 | c) 15 | d) 20 | e) 30",
          answer: "b) 10 estudantes",
          steps: "<strong>1. Calcular quantos gostam de pelo menos uma (União):</strong><br>n(F ∪ Q) = n(F) + n(Q) - n(F ∩ Q)<br>n(F ∪ Q) = 60 + 50 - 20 = 90 estudantes.<br><br><strong>2. Subtrair do total da escola (100):</strong><br>Nenhuma = 100 - 90 = <strong>10 estudantes</strong>.<br><br><strong>Gabarito: B</strong>"
        },
        {
          question: "(Estilo ENEM) Uma loja entrevistou 200 clientes sobre o consumo dos produtos A e B. Sabe-se que 120 compram o produto A, 90 compram o produto B e 30 não compram nenhum dos dois. Quantos clientes compram APENAS o produto A?<br>a) 40 | b) 50 | c) 80 | d) 90 | e) 120",
          answer: "c) 80 clientes",
          steps: "<strong>1. Descobrir quem compra pelo menos um produto:</strong><br>n(A ∪ B) = 200 - 30 = 170 clientes.<br><br><strong>2. Achar a interseção (compram ambos, x):</strong><br>170 = 120 + 90 - x ⇒ x = 210 - 170 = 40 clientes.<br><br><strong>3. Calcular APENAS A (subtrair a interseção):</strong><br>Apenas A = 120 - 40 = <strong>80 clientes</strong>.<br><br><strong>Gabarito: C</strong>"
        }
      ],
      flashcards: [
        {
          front: "Por qual região devemos sempre começar a preencher um Diagrama de Venn em problemas de pesquisa?",
          highlight: "Pela interseção central (elementos comuns a todos os conjuntos)",
          explanation: "Começar pelo centro evita contar a mesma pessoa duas vezes e facilita encontrar os valores exclusivos por subtração."
        },
        {
          front: "Qual é a fórmula do número de elementos da união de dois conjuntos A e B?",
          highlight: "n(A ∪ B) = n(A) + n(B) - n(A ∩ B)",
          explanation: "Subtraímos a interseção uma vez porque ela foi somada em dobro (dentro de A e dentro de B)."
        },
        {
          front: "Qual é a diferença prática entre dizer 'gosta de A' e dizer 'gosta APENAS de A'?",
          highlight: "'Gosta de A' inclui a interseção; 'Apenas A' corresponde à diferença (A - B)",
          explanation: "Essa distinção é a principal pegadinha do ENEM em questões de Diagramas de Venn."
        },
        {
          front: "Quando usar o símbolo ∈ (pertence) e quando usar ⊂ (está contido)?",
          highlight: "∈ liga elemento a conjunto; ⊂ liga conjunto a conjunto",
          explanation: "Exemplo: 5 ∈ {5, 6}, mas {5} ⊂ {5, 6}."
        }
      ],
      fillblanks: [
        {
          type: "Diagramas de Venn",
          template: "Ao resolver um problema de pesquisa com dois conjuntos A e B, devemos começar preenchendo a ___, que corresponde à operação ___, associada à palavra 'ambos'.",
          answers: ["interseção", "A ∩ B"],
          distractors: ["união", "A ∪ B", "diferença"],
          explanation: "A interseção (A ∩ B) reúne os elementos simultâneos aos dois conjuntos."
        },
        {
          type: "Número de Elementos da União",
          template: "Se 40 pessoas praticam natação, 35 praticam corrida e 15 praticam ambas, o total de pessoas que praticam pelo menos um desses esportes é ___ (calculado por 40 + 35 ___ 15).",
          answers: ["60", "-"],
          distractors: ["75", "90", "+"],
          explanation: "Pela fórmula da união: n(N ∪ C) = 40 + 35 - 15 = 60 pessoas."
        }
      ]
    },
    {
      id: "mat-fracoes",
      title: "Frações",
      mindmap: {
        rootTitle: "Frações",
        rootSub: "Frações equivalentes, comparação, número misto e as quatro operações básicas com frações",
        nodes: [
          {
            title: "1. Frações Equivalentes e Comparação",
            tone: "tone-lilac",
            items: [
              "<strong>Frações Equivalentes:</strong> Representam a <span class=\"term-hl\">mesma parte do todo</span> (ex.: <strong>1/2 = 2/4 = 3/6</strong> — todas representam a metade do círculo). Para encontrar, basta multiplicar (ou dividir) o <span class=\"term-hl\">numerador</span> e o <span class=\"term-hl\">denominador</span> pelo mesmo número.",
              "<strong>Comparar Duas Frações:</strong> É determinar se elas são iguais ou, caso sejam diferentes, ver qual é maior (&gt;):<br>• <strong>Denominadores iguais:</strong> basta ver qual <span class=\"term-hl\">numerador</span> é maior (ex.: <strong>3/5 &gt; 2/5</strong>).<br>• <strong>Denominadores diferentes:</strong> deve-se fatorar os denominadores primeiro para encontrar o <span class=\"term-hl\">MMC</span>. Ao encontrar o MMC, divida-o pelo denominador original para descobrir qual múltiplo foi usado e multiplique o numerador por esse mesmo valor (ex.: entre 5/6 e 7/8, o MMC é 24 ⇒ <strong>21/24 &gt; 20/24</strong>, logo <span class=\"term-hl\">7/8 &gt; 5/6</span>)."
            ]
          },
          {
            title: "2. Adição e Subtração de Frações",
            tone: "tone-amber",
            items: [
              "<strong>Denominadores Iguais:</strong> Como o denominador é o mesmo, é só <span class=\"term-hl\">conservar a base</span> e fazer a operação na ordem com os numeradores.<br>• <em>Exemplo:</em> <strong>3/5 - 6/5 + 12/5 = 9/5</strong>.",
              "<strong>Denominadores Diferentes:</strong> É só fazer o <span class=\"term-hl\">MMC</span> entre os denominadores (atenção aos sinais e sempre tente <span class=\"term-hl\">reduzir/simplificar</span> o resultado!).<br>• <em>Exemplo:</em> 2/15 + 5/3 - 13/5 = (2 + 25 - 39) / 15 = -12/15 (dividindo por 3) = <strong>-4/5</strong>.<br>• <strong>Dica com denominadores primos entre si:</strong> o MMC é a multiplicação direta deles (ex.: em 2/3 + 3/5 + 4/7, MMC = 3 · 5 · 7 = 105 ⇒ (70 + 63 + 60) / 105 = <strong>193/105</strong>)."
            ]
          },
          {
            title: "3. Número Misto (Parte Inteira + Fração)",
            tone: "tone-emerald",
            items: [
              "<strong>O que é:</strong> É a junção de uma <span class=\"term-hl\">parte inteira</span> com uma <span class=\"term-hl\">fração própria</span>.",
              "<strong>Como transformar em fração imprópria:</strong> Multiplique o <span class=\"term-hl\">denominador</span> pelo número inteiro e some (ou subtraia) o <span class=\"term-hl\">numerador</span>, mantendo o denominador original:<br>• <strong>2 ½</strong> = 2 + 1/2 = (2 · 2 + 1) / 2 = <span class=\"term-hl\">5/2</span>.<br>• <strong>5 + 3/7</strong> = (7 · 5 + 3) / 7 = <span class=\"term-hl\">38/7</span>.<br>• <strong>8 - 3/4</strong> = (4 · 8 - 3) / 4 = <span class=\"term-hl\">29/4</span>."
            ]
          },
          {
            title: "4. Multiplicação e Divisão de Frações",
            tone: "tone-pink",
            items: [
              "<strong>Multiplicação:</strong> Multiplica-se <span class=\"term-hl\">numerador com numerador</span> e <span class=\"term-hl\">denominador com denominador</span>. <strong>Dica:</strong> você pode <em>'cortar'</em> (simplificar) os múltiplos de cima com os de baixo antes de multiplicar!<br>• <em>Exemplo A:</em> 3/5 · 7/2 = <strong>21/10</strong>.<br>• <em>Exemplo B:</em> 2/5 · 5/3 · 9/4 = 90/60 (÷ 30) = <strong>3/2</strong> (ou cortando 5 com 5, 9 com 3 e 2 com 4).",
              "<strong>Divisão:</strong> Mantém a primeira fração (numerador) e <span class=\"term-hl\">multiplica pelo inverso</span> da segunda fração (denominador).<br>• <em>Exemplo:</em> (3/5) ÷ (7/2) = 3/5 · 2/7 = <strong>6/35</strong>.",
              "<strong>Atenção (<span class=\"term-hl\">Inverso ≠ Oposto</span>):</strong><br>• <strong>Inverso de 3:</strong> <span class=\"term-hl\">1/3</span> (inverte numerador e denominador).<br>• <strong>Oposto de 3:</strong> <span class=\"term-hl\">-3</span> (troca o sinal)."
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Do Resumo — Comparação de Frações) Compare as frações <strong>5/6</strong> e <strong>7/8</strong> e determine qual delas é a maior:<br>a) 5/6 é maior, pois 6 é menor que 8.<br>b) 7/8 é maior, pois equivale a 21/24 enquanto 5/6 equivale a 20/24.<br>c) São frações equivalentes.<br>d) 5/6 é maior, pois equivale a 22/24.",
          answer: "b) 7/8 é maior, pois equivale a 21/24 enquanto 5/6 equivale a 20/24.",
          steps: "<strong>1. Fatorar os denominadores diferentes (6 e 8) para achar o MMC:</strong><br>MMC(6, 8) = 24.<br><br><strong>2. Dividir o MMC pelo denominador original e multiplicar o numerador:</strong><br>• Para 5/6: 24 ÷ 6 = 4 ⇒ 5 · 4 = 20 ⇒ <strong>20/24</strong>.<br>• Para 7/8: 24 ÷ 8 = 3 ⇒ 7 · 3 = 21 ⇒ <strong>21/24</strong>.<br><br><strong>3. Comparar os numeradores:</strong><br>Como 21/24 &gt; 20/24, concluímos que <strong>7/8 &gt; 5/6</strong>.<br><br><strong>Gabarito: B</strong>"
        },
        {
          question: "(Do Resumo — Adição, Subtração e Simplificação) Calcule e simplifique ao máximo a expressão:<br><strong>2/15 + 5/3 - 13/5</strong><br>a) -12/15 | b) -4/5 | c) 4/5 | d) -6/15 | e) 14/5",
          answer: "b) -4/5",
          steps: "<strong>1. Encontrar o MMC entre 15, 3 e 5:</strong><br>MMC(15, 3, 5) = 15.<br><br><strong>2. Ajustar os numeradores e operar mantendo os sinais:</strong><br>• 15 ÷ 15 = 1 ⇒ 1 · 2 = 2<br>• 15 ÷ 3 = 5 ⇒ 5 · 5 = 25<br>• 15 ÷ 5 = 3 ⇒ 3 · 13 = 39<br>Conta: (2 + 25 - 39) / 15 = -12 / 15.<br><br><strong>3. Reduzir a fração dividindo numerador e denominador por 3:</strong><br>-12 ÷ 3 = -4 e 15 ÷ 3 = 5 ⇒ <strong>-4/5</strong>.<br><br><strong>Gabarito: B</strong>"
        },
        {
          question: "(Do Resumo — Multiplicação com Cancelamento e Divisão) Resolva as duas operações: I) <strong>(2/5) · (5/3) · (9/4)</strong> e II) <strong>(3/5) ÷ (7/2)</strong>.<br>a) 3/2 e 21/10 | b) 3/2 e 6/35 | c) 2/3 e 6/35 | d) 9/6 e 35/6",
          answer: "b) 3/2 e 6/35",
          steps: "<strong>1. Resolver I cortando os múltiplos:</strong><br>• Corta 5 com 5 (sobra 1).<br>• Simplifica 9 e 3 por 3 (sobra 3 no numerador).<br>• Simplifica 2 e 4 por 2 (sobra 2 no denominador).<br>Resultado I = <strong>3/2</strong>.<br><br><strong>2. Resolver II (mantém a primeira e multiplica pelo inverso da segunda):</strong><br>(3/5) · (2/7) = (3 · 2) / (5 · 7) = <strong>6/35</strong>.<br><br><strong>Gabarito: B</strong>"
        }
      ],
      flashcards: [
        {
          front: "O que são frações equivalentes e como encontrá-las?",
          highlight: "Frações que representam a mesma parte do todo; basta multiplicar ou dividir numerador e denominador pelo mesmo número",
          explanation: "Exemplo: 1/2, 2/4 e 3/6 são equivalentes porque todas representam exatamente a metade."
        },
        {
          front: "Como comparar duas frações com denominadores diferentes (ex.: 5/6 e 7/8)?",
          highlight: "Fatore os denominadores para achar o MMC, divida pelo denominador antigo e multiplique o resultado pelo numerador",
          explanation: "Com o mesmo denominador (24), basta comparar os numeradores: 21/24 > 20/24, logo 7/8 > 5/6."
        },
        {
          front: "Como transformar um número misto (ex.: 2 ½) ou uma soma inteira (ex.: 5 + 3/7) em uma única fração?",
          highlight: "Multiplique o denominador pela parte inteira e some (ou subtraia) o numerador",
          explanation: "Exemplo: em 2 ½, fazemos (2 · 2 + 1) / 2 = 5/2; em 8 - 3/4, fazemos (4 · 8 - 3) / 4 = 29/4."
        },
        {
          front: "Qual é a regra para dividir uma fração por outra?",
          highlight: "Mantém a primeira fração (numerador) e multiplica pelo inverso da segunda (denominador)",
          explanation: "Exemplo: (3/5) ÷ (7/2) = (3/5) · (2/7) = 6/35."
        },
        {
          front: "Qual é a diferença entre o INVERSO e o OPOSTO de um número (ex.: 3)?",
          highlight: "Inverso de 3 = 1/3  |  Oposto de 3 = -3",
          explanation: "O inverso troca numerador e denominador de lugar; o oposto (ou simétrico) apenas troca o sinal."
        }
      ],
      fillblanks: [
        {
          type: "Comparação de Frações (MMC)",
          template: "Ao encontrar o MMC entre denominadores diferentes, devemos ___ o MMC pelo denominador original e depois ___ o numerador pelo mesmo múltiplo encontrado.",
          answers: ["dividir", "multiplicar"],
          distractors: ["somar", "subtrair", "inverter"],
          explanation: "Divide-se o MMC pelo denominador antigo para achar o fator de ajuste e multiplica-se o numerador por esse fator."
        },
        {
          type: "Número Misto",
          template: "Transformando o número misto 2 ½ em fração imprópria obtemos ___; já calculando 8 - 3/4 obtemos ___.",
          answers: ["5/2", "29/4"],
          distractors: ["3/2", "35/4", "5/4"],
          explanation: "2 ½ = (2·2 + 1)/2 = 5/2; e 8 - 3/4 = (4·8 - 3)/4 = 29/4."
        },
        {
          type: "Divisão, Inverso e Oposto",
          template: "Na divisão de frações, mantemos a primeira fração e multiplicamos pelo ___ da segunda; lembre-se de que o inverso de 3 é ___, enquanto seu oposto é -3.",
          answers: ["inverso", "1/3"],
          distractors: ["oposto", "-1/3", "3/1"],
          explanation: "Dividir por uma fração equivale a multiplicar pelo seu inverso (troca de numerador por denominador)."
        }
      ]
    },
    {
      id: "mat-potenciacao",
      title: "Potenciação e Propriedades das Potências",
      mindmap: {
        rootTitle: "Potenciação (aᵐ)",
        rootSub: "Definição, regra dos sinais com e sem parênteses, expoentes especiais e todas as propriedades operatórias",
        nodes: [
          {
            title: "1. Definição & Atenção aos Sinais (+ / -)",
            tone: "tone-pink",
            items: [
              "<strong>Definição (<span class=\"term-hl\">aᵐ</span>):</strong> Multiplicação da base <span class=\"term-hl\">a</span> por ela mesma <span class=\"term-hl\">m</span> vezes (ex.: <strong>3⁴ = 3 · 3 · 3 · 3 = 81</strong>).",
              "<strong>Base Negativa COM Parênteses:</strong> O sinal faz parte da base e também é elevado ao expoente.<br>• <strong>Expoente PAR → resultado POSITIVO:</strong> <span class=\"term-hl\">(-3)²</span> = (-3) · (-3) = <strong>+9</strong>.<br>• <strong>Expoente ÍMPAR → resultado NEGATIVO:</strong> <span class=\"term-hl\">(-3)³</span> = (-3) · (-3) · (-3) = 9 · (-3) = <strong>-27</strong>.",
              "<strong>Base Negativa SEM Parênteses (Pegadinha!):</strong> Se não tem parênteses, <span class=\"term-hl\">preserva-se o sinal</span> fora da potência: <span class=\"term-hl\">-3² = -(3)² = -9</span> (só o 3 está ao quadrado!).",
              "<strong>Casos Especiais:</strong><br>• <strong>Expoente 1:</strong> <span class=\"term-hl\">a¹ = a</span> (ex.: 7¹ = 7).<br>• <strong>Expoente 0:</strong> <span class=\"term-hl\">a⁰ = 1</span>, desde que <span class=\"term-hl\">a ≠ 0</span> (ex.: (-5)⁰ = 1 e -5⁰ = -1)."
            ]
          },
          {
            title: "2. Propriedades das Potências (Ida e Volta!)",
            tone: "tone-indigo",
            fullWidth: true,
            items: [
              "<strong>Dica de Ouro para o ENEM:</strong> Saiba usar todas as propriedades tanto na <span class=\"term-hl\">ida</span> (para simplificar expressões) quanto na <span class=\"term-hl\">volta</span> (para abrir expoentes em equações exponenciais e contagem de algarismos)."
            ],
            table: [
              ["Propriedade", "Fórmula (Ida e Volta)", "Como Funciona na Prática"],
              ["<strong>1. Produto de mesma base</strong>", "<span class=\"term-hl\">aᵐ · aⁿ = aᵐ⁺ⁿ</span><br><em>Volta:</em> <span class=\"term-hl\">aˣ⁺ʸ = aˣ · aʸ</span>", "Conserva a base <span class=\"term-hl\">a</span> e <strong>soma</strong> os expoentes.<br>Ex.: 2³ · 2⁴ = 2³⁺⁴ = 2⁷ = 128."],
              ["<strong>2. Divisão de mesma base</strong>", "<span class=\"term-hl\">aᵐ ÷ aⁿ = aᵐ⁻ⁿ</span><br><em>Volta:</em> <span class=\"term-hl\">aˣ⁻ʸ = aˣ / aʸ</span>", "Conserva a base <span class=\"term-hl\">a</span> e <strong>subtrai</strong> os expoentes (cuidado com o sinal do de baixo!).<br>Ex.: 5⁶ ÷ 5² = 5⁶⁻² = 5⁴ | a³ ÷ a⁻² = a³⁻⁽⁻²⁾ = a⁵."],
              ["<strong>3. Potência de potência</strong>", "<span class=\"term-hl\">(aᵐ)ⁿ = aᵐ·ⁿ</span>", "Conserva a base <span class=\"term-hl\">a</span> e <strong>multiplica</strong> os expoentes.<br>Ex.: (2³)² = 2³·² = 2⁶ = 64. <em>(Atenção: (2³)² = 2⁶ ≠ 2^(3²) = 2⁹!)</em>"],
              ["<strong>4. Potência de produto ou quociente</strong>", "<span class=\"term-hl\">(a · b)ⁿ = aⁿ · bⁿ</span><br><span class=\"term-hl\">(a / b)ⁿ = aⁿ / bⁿ</span>", "Distribui o expoente <span class=\"term-hl\">n</span> para todos os fatores internos.<br>Ex.: (2 · 5)³ = 2³ · 5³ | (3 / 4)² = 3² / 4² = 9 / 16."],
              ["<strong>5. Expoente negativo (Inteiro)</strong>", "<span class=\"term-hl\">a⁻ⁿ = 1 / aⁿ</span>", "Inverte a base <span class=\"term-hl\">a</span> e troca o sinal do expoente para positivo.<br>Ex.: 2⁻³ = 1 / 2³ = 1 / 8."],
              ["<strong>6. Expoente negativo (Fração)</strong>", "<span class=\"term-hl\">(a / b)⁻ⁿ = (b / a)ⁿ</span>", "Basta <strong>inverter a fração</strong> e deixar o expoente <span class=\"term-hl\">n</span> positivo!<br>Ex.: (2 / 3)⁻² = (3 / 2)² = 9 / 4."],
              ["<strong>7. Expoente fracionário</strong>", "<span class=\"term-hl\">a^(x / y) = ʸ√(aˣ)</span>", "Transforma potência em raiz: quem está <strong>em cima (<span class=\"term-hl\">x</span>)</strong> vai para dentro; quem está <strong>embaixo (<span class=\"term-hl\">y</span>)</strong> vira o índice da raiz.<br>Ex.: 8^(2/3) = ³√(8²) = ³√64 = 4."]
            ]
          },
          {
            title: "3. Exemplos Comentados do Resumo (Simplificação)",
            tone: "tone-emerald",
            items: [
              "<strong>Exemplo A (Potência de produto + divisão de mesma base):</strong><br>(a² · b³)⁵ / [ (a²)³ · b⁸ ] = (a¹⁰ · b¹⁵) / (a⁶ · b⁸) = a¹⁰⁻⁶ · b¹⁵⁻⁸ = <span class=\"term-hl\">a⁴ · b⁷</span>.",
              "<strong>Exemplo B (Expoentes algébricos):</strong><br>[ a^(2(n+1)) · a^(3-n) ] / a^(1+n) = (a^(2n+2) · a^(3-n)) / a^(1+n) = a^(n+5) / a^(1+n) = a^((n+5)-(1+n)) = a^(n+5-1-n) = <span class=\"term-hl\">a⁴</span>."
            ]
          },
          {
            title: "4. Estratégias Clássicas de Prova (Comparação e Potência de 10)",
            tone: "tone-amber",
            items: [
              "<strong>Comparar Potências Grandes (Igualar Expoentes):</strong><br>Para saber se <strong>4³⁰⁰⁰ &lt; 3⁴⁰⁰⁰</strong>, reescreva ambos com o mesmo expoente <span class=\"term-hl\">1.000</span> usando potência de potência:<br>• 4³⁰⁰⁰ = (4³)¹⁰⁰⁰ = <span class=\"term-hl\">64¹⁰⁰⁰</span><br>• 3⁴⁰⁰⁰ = (3⁴)¹⁰⁰⁰ = <span class=\"term-hl\">81¹⁰⁰⁰</span><br>Como 64 &lt; 81, a desigualdade 4³⁰⁰⁰ &lt; 3⁴⁰⁰⁰ é <strong>VERDADEIRA</strong>!",
              "<strong>Formar Potências de 10 (<span class=\"term-hl\">5 · 2 = 10</span>):</strong><br>Sempre que aparecerem fatores de <span class=\"term-hl\">5</span> e <span class=\"term-hl\">2</span> (ou 4, 8, 16...), junte pares com o mesmo expoente para formar <span class=\"term-hl\">10ⁿ</span> e contar zeros/algarismos facilmente!"
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Do Resumo — Simplificação Algébrica) Simplifique a expressão:<br><strong>[ a^(2(n+1)) · a^(3-n) ] / a^(1+n)</strong><br>a) a² | b) a⁴ | c) a^(2n) | d) a^(n+4) | e) a⁶",
          answer: "b) a⁴",
          steps: "<strong>1. Aplicar a distributiva no primeiro expoente:</strong><br>2(n + 1) = 2n + 2 ⇒ numerador fica: a^(2n+2) · a^(3-n).<br><br><strong>2. Multiplicação de mesma base no numerador (soma os expoentes):</strong><br>(2n + 2) + (3 - n) = n + 5 ⇒ temos a^(n+5) / a^(1+n).<br><br><strong>3. Divisão de mesma base (subtrai o expoente de baixo):</strong><br>a^((n+5) - (1+n)) = a^(n + 5 - 1 - n) = <strong>a⁴</strong>.<br><br><strong>Gabarito: B</strong>"
        },
        {
          question: "(Do Resumo — Contagem de Algarismos) Quantos algarismos possui o número resultante da expressão <strong>5⁸ · 4³</strong>?<br>a) 6 algarismos | b) 7 algarismos | c) 8 algarismos | d) 9 algarismos | e) 11 algarismos",
          answer: "c) 8 algarismos",
          steps: "<strong>1. Fatorar a base 4 para obter base 2:</strong><br>5⁸ · (2²)³ = 5⁸ · 2⁶.<br><br><strong>2. Separar 5⁸ para igualar o expoente 6 do fator 2⁶:</strong><br>5⁸ = 5² · 5⁶ ⇒ 5² · (5⁶ · 2⁶).<br><br><strong>3. Agrupar (5 · 2)⁶ = 10⁶:</strong><br>5² · (5 · 2)⁶ = 25 · 10⁶ = 25.000.000.<br><br><strong>4. Contar os algarismos:</strong><br>2 algarismos do 25 + 6 zeros = <strong>8 algarismos</strong>.<br><br><strong>Gabarito: C</strong>"
        },
        {
          question: "(Do Resumo — Verdadeiro ou Falso) Julgue as duas afirmações a seguir:<br>I. 4³⁰⁰⁰ &lt; 3⁴⁰⁰⁰<br>II. (-2³)² = (-2²)³<br>Assinale a alternativa correta:<br>a) I é verdadeira e II é verdadeira.<br>b) I é verdadeira e II é falsa.<br>c) I é falsa e II é verdadeira.<br>d) I é falsa e II é falsa.",
          answer: "b) I é verdadeira e II é falsa.",
          steps: "<strong>1. Analisar a afirmação I:</strong><br>Igualando os expoentes em 1.000: 4³⁰⁰⁰ = (4³)¹⁰⁰⁰ = 64¹⁰⁰⁰ e 3⁴⁰⁰⁰ = (3⁴)¹⁰⁰⁰ = 81¹⁰⁰⁰. Como 64 &lt; 81, a afirmação I é <strong>VERDADEIRA</strong>.<br><br><strong>2. Analisar a afirmação II (cuidado com parênteses!):</strong><br>• Lado esquerdo: (-2³)² = (-8)² = <strong>+64</strong> (expoente par fora dos parênteses).<br>• Lado direito: (-2²)³ = (-4)³ = <strong>-64</strong> (base negativa e expoente ímpar).<br>• Como +64 ≠ -64, a afirmação II é <strong>FALSA</strong>.<br><br><strong>Gabarito: B</strong>"
        },
        {
          question: "(Estilo ENEM — Expoente Negativo e Fracionário) Calcule o valor numérico da expressão:<br><strong>(2 / 3)⁻² + 27^(2/3) - (-2)⁴</strong><br>a) -27/4 | b) -19/4 | c) 19/4 | d) 27/4 | e) 45/4",
          answer: "b) -19/4",
          steps: "<strong>1. Resolver cada termo separadamente:</strong><br>• (2 / 3)⁻²: inverte a fração e deixa o expoente positivo ⇒ (3 / 2)² = <strong>9 / 4</strong>.<br>• 27^(2/3): transforma em raiz ⇒ ³√(27²) = (³√27)² = 3² = <strong>9</strong>.<br>• (-2)⁴: base negativa com expoente par ⇒ <strong>+16</strong> (mas há um sinal de menos na frente: - 16).<br><br><strong>2. Somar os resultados:</strong><br>(9 / 4) + 9 - 16 = (9 / 4) - 7 = (9 - 28) / 4 = <strong>-19 / 4</strong>.<br><br><strong>Gabarito: B</strong>"
        }
      ],
      flashcards: [
        {
          front: "Qual é a diferença entre (-3)² e -3²?",
          highlight: "(-3)² = +9  |  -3² = -9",
          explanation: "Com parênteses, o sinal negativo faz parte da base e fica positivo no expoente par. Sem parênteses, preserva-se o sinal negativo fora da potência."
        },
        {
          front: "Na multiplicação e na divisão de potências de mesma base, o que fazemos com os expoentes?",
          highlight: "Multiplicação = soma (aᵐ · aⁿ = aᵐ⁺ⁿ)  |  Divisão = subtrai (aᵐ ÷ aⁿ = aᵐ⁻ⁿ)",
          explanation: "Lembre-se de sempre conservar a base e, na divisão, respeitar a regra de sinais ao subtrair o expoente de baixo."
        },
        {
          front: "Como resolver uma fração elevada a um expoente negativo, como (a / b)⁻ⁿ?",
          highlight: "Inverte a fração e deixa o expoente positivo: (b / a)ⁿ",
          explanation: "Exemplo: (2 / 5)⁻² = (5 / 2)² = 25 / 4."
        },
        {
          front: "Como transformar uma potência de expoente fracionário a^(x/y) em raiz?",
          highlight: "a^(x/y) = ʸ√(aˣ)",
          explanation: "O numerador (x) continua como expoente dentro da raiz e o denominador (y) torna-se o índice da raiz."
        },
        {
          front: "Qual é a diferença entre (2³)² e 2^(3²)?",
          highlight: "(2³)² = 2⁶ = 64  |  2^(3²) = 2⁹ = 512",
          explanation: "Com parênteses aplicamos potência de potência (multiplica os expoentes: 3 · 2 = 6); sem parênteses resolvemos primeiro a potência de cima (3² = 9)."
        },
        {
          front: "Como comparar duas potências grandes com bases e expoentes diferentes, como 4³⁰⁰⁰ e 3⁴⁰⁰⁰?",
          highlight: "Iguale os expoentes usando potência de potência: (4³)¹⁰⁰⁰ = 64¹⁰⁰⁰ e (3⁴)¹⁰⁰⁰ = 81¹⁰⁰⁰",
          explanation: "Com o mesmo expoente (1.000), basta comparar as bases: como 64 < 81, concluímos que 4³⁰⁰⁰ < 3⁴⁰⁰⁰."
        }
      ],
      fillblanks: [
        {
          type: "Regra dos Sinais (Parênteses)",
          template: "Na potência (-5)², o resultado vale ___ porque o expoente é par e está fora dos parênteses; já em -5², o resultado vale ___ porque, sem parênteses, preserva-se o sinal.",
          answers: ["25", "-25"],
          distractors: ["-10", "10", "1"],
          explanation: "(-5)² = (-5)·(-5) = +25; já -5² = -(5·5) = -25."
        },
        {
          type: "Expoente Negativo em Fração",
          template: "Para calcular (3 / 4)⁻², basta ___ a fração e deixar o expoente positivo, obtendo (4 / 3)², que resulta em ___.",
          answers: ["inverter", "16 / 9"],
          distractors: ["manter", "-9 / 16", "9 / 16"],
          explanation: "Ao inverter a base fracionária (3/4 → 4/3), o expoente -2 torna-se +2: 4² / 3² = 16/9."
        },
        {
          type: "Potência de Potência e Divisão",
          template: "Simplificando a expressão (x³)⁴ ÷ x⁵, primeiro multiplicamos os expoentes no primeiro termo obtendo x¹², e depois ___ os expoentes na divisão, chegando a ___.",
          answers: ["subtraímos", "x⁷"],
          distractors: ["somamos", "x¹⁷", "x²"],
          explanation: "Potência de potência: (x³)⁴ = x³·⁴ = x¹². Divisão de mesma base: x¹² ÷ x⁵ = x¹²⁻⁵ = x⁷."
        },
        {
          type: "Expoente Fracionário",
          template: "A potência 16^(3/4) equivale à raiz ___, cujo valor numérico final é ___.",
          answers: ["⁴√(16³)", "8"],
          distractors: ["³√(16⁴)", "12", "64"],
          explanation: "O denominador 4 vira índice da raiz e o numerador 3 vira expoente: ⁴√(16³) = (⁴√16)³ = 2³ = 8."
        }
      ]
    },
    {
      id: "mat-progressoes",
      title: "Progressões: PA e PG",
      mindmap: {
        rootTitle: "Progressões (PA e PG)",
        rootSub: "Sequências numéricas lineares (soma constante) e exponenciais (multiplicação constante) — essenciais para juros, crescimento e padrões no ENEM",
        nodes: [
          {
            title: "Progressão Aritmética (PA) — Crescimento Linear",
            tone: "tone-amber",
            items: [
              "<strong>Definição:</strong> Cada termo, a partir do 2º, é obtido <strong>somando</strong> uma constante chamada <span class=\"term-hl\">razão (r)</span> ao termo anterior (<span class=\"term-hl\">r = a₂ - a₁</span>).",
              "<strong>Classificação:</strong> <strong>Crescente</strong> (<span class=\"term-hl\">r &gt; 0</span>), <strong>Decrescente</strong> (<span class=\"term-hl\">r &lt; 0</span>) ou <strong>Constante</strong> (<span class=\"term-hl\">r = 0</span>).",
              "<strong>Propriedade de Ouro (Termo Médio):</strong> Qualquer termo <span class=\"term-hl\">aₙ</span> é a <strong>média aritmética</strong> dos seus vizinhos equidistantes: <span class=\"term-hl\">aₙ = (aₙ₋₁ + aₙ₊₁) / 2</span>. Além disso, a soma dos termos equidistantes dos extremos é constante!"
            ],
            formula: "Termo Geral: aₙ = a₁ + (n - 1) · r<br>Soma dos n termos: Sₙ = (a₁ + aₙ) · n / 2"
          },
          {
            title: "Progressão Geométrica (PG) — Crescimento Exponencial",
            tone: "tone-pink",
            items: [
              "<strong>Definição:</strong> Cada termo, a partir do 2º, é obtido <strong>multiplicando</strong> o termo anterior por uma constante chamada <span class=\"term-hl\">razão (q)</span> (<span class=\"term-hl\">q = a₂ / a₁</span>).",
              "<strong>Propriedade de Ouro (Termo Médio):</strong> O quadrado de um termo <span class=\"term-hl\">aₙ</span> é o produto dos vizinhos: <span class=\"term-hl\">(aₙ)² = aₙ₋₁ · aₙ₊₁</span>.",
              "<strong>Soma Infinita (PG Convergente):</strong> Quando <span class=\"term-hl\">-1 &lt; q &lt; 1</span> (ex.: <span class=\"term-hl\">q = 1/2</span>), os termos vão diminuindo até tender a zero e a soma infinita converge para um valor finito!"
            ],
            formula: "Termo Geral: aₙ = a₁ · qⁿ⁻¹<br>Soma Finita (q ≠ 1): Sₙ = a₁ · (qⁿ - 1) / (q - 1)<br>Soma Infinita (|q| &lt; 1): S∞ = a₁ / (1 - q)"
          },
          {
            title: "PA × PG no ENEM (Como Identificar na Hora)",
            tone: "tone-indigo",
            fullWidth: true,
            table: [
              ["Característica", "Progressão Aritmética (<span class=\"term-hl\">PA</span>)", "Progressão Geométrica (<span class=\"term-hl\">PG</span>)"],
              ["<strong>Padrão no texto</strong>", "<em>'aumenta R$ 50 por mês'</em>, <em>'soma 4 cadeiras por fileira'</em>.", "<em>'dobra a cada hora'</em>, <em>'cai pela metade'</em>, <em>'cresce 10% ao ano'</em>."],
              ["<strong>Relação com Funções</strong>", "Comporta-se como uma <span class=\"term-hl\">Função do 1º Grau</span> (reta).", "Comporta-se como uma <span class=\"term-hl\">Função Exponencial</span> (curva)."],
              ["<strong>Aplicação Financeira</strong>", "<span class=\"term-hl\">Juros Simples</span> (cresce um valor fixo).", "<span class=\"term-hl\">Juros Compostos</span> (fator multiplicativo <span class=\"term-hl\">(1 + i)ᵗ</span>)."]
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo ENEM) Para se preparar para uma corrida, um atleta planeja correr 2 km no 1º dia e aumentar exatamente 0,5 km a cada dia seguinte, durante 13 dias. Quantos quilômetros ele correrá no 13º dia e qual será a distância total acumulada nos 13 dias?<br>a) 7,5 km e 58 km | b) 8 km e 65 km | c) 8,5 km e 68 km | d) 9 km e 71,5 km | e) 10 km e 78 km",
          answer: "b) 8 km e 65 km",
          steps: "<strong>1. Identificar a PA:</strong><br>a₁ = 2 km, r = 0,5 km, n = 13.<br><br><strong>2. Calcular o 13º termo (a₁₃):</strong><br>a₁₃ = a₁ + (13 - 1) · r = 2 + 12 · 0,5 = 2 + 6 = <strong>8 km</strong>.<br><br><strong>3. Calcular a Soma dos 13 dias (S₁₃):</strong><br>S₁₃ = (a₁ + a₁₃) · 13 / 2 = (2 + 8) · 13 / 2 = 10 · 13 / 2 = <strong>65 km</strong>.<br><br><strong>Gabarito: B</strong>"
        },
        {
          question: "(Estilo ENEM) Em um laboratório, uma cultura inicia com 500 bactérias e, sob condições ideais, sua população dobra a cada hora. Mantendo esse ritmo, qual será o número de bactérias exatamente 6 horas após o início da observação?<br>a) 3.000 | b) 6.000 | c) 16.000 | d) 32.000 | e) 64.000",
          answer: "d) 32.000 bactérias",
          steps: "<strong>1. Identificar a PG:</strong><br>Valor inicial (t = 0): 500 bactérias. Razão: q = 2 (dobra a cada hora).<br><br><strong>2. Aplicar a multiplicação por 6 horas completas:</strong><br>N(6) = 500 · 2⁶ = 500 · 64 = <strong>32.000 bactérias</strong>.<br><em>(Cuidado: t = 0 já tem 500; após 1h multiplica por 2¹, logo após 6h multiplica por 2⁶).</em><br><br><strong>Gabarito: D</strong>"
        }
      ],
      flashcards: [
        {
          front: "Qual é a fórmula do Termo Geral e da Soma dos Termos de uma PA?",
          highlight: "aₙ = a₁ + (n - 1)·r  |  Sₙ = (a₁ + aₙ)·n / 2",
          explanation: "Na PA, a diferença entre termos consecutivos é sempre constante (razão r)."
        },
        {
          front: "Como encontrar rapidamente o termo do meio de 3 termos consecutivos de uma PA (ex.: 10, x, 24)?",
          highlight: "Tirando a média aritmética dos vizinhos: x = (10 + 24) / 2 = 17",
          explanation: "Essa propriedade economiza muito tempo em questões de PA sem precisar montar sistemas."
        },
        {
          front: "Qual é a fórmula do Termo Geral de uma PG e quando podemos usar a Soma Infinita?",
          highlight: "aₙ = a₁ · qⁿ⁻¹  |  S∞ = a₁ / (1 - q), válida apenas se -1 < q < 1",
          explanation: "Exemplo de soma infinita: 1 + 1/2 + 1/4 + 1/8 + ... = 1 / (1 - 1/2) = 2."
        },
        {
          front: "Qual progressão modela os Juros Simples e qual modela os Juros Compostos?",
          highlight: "Juros Simples = PA (soma fixa); Juros Compostos = PG (multiplicação por fator fixo)",
          explanation: "Um aumento sucessivo de 10% ao mês equivale a multiplicar por q = 1,10 a cada mês (PG)."
        }
      ],
      fillblanks: [
        {
          type: "Progressão Aritmética (PA)",
          template: "Em uma PA de primeiro termo 5 e razão 3, o 10º termo vale ___ (calculado por 5 + 9 · 3), e a soma dos 10 primeiros termos vale ___.",
          answers: ["32", "185"],
          distractors: ["35", "160", "370"],
          explanation: "a₁₀ = 5 + 9·3 = 32. Soma: S₁₀ = (5 + 32)·10 / 2 = 37 · 5 = 185."
        },
        {
          type: "Progressão Geométrica (PG Infinita)",
          template: "Na PG infinita (8, 4, 2, 1, ...), a razão q vale ___; como |q| < 1, a soma de todos os seus infinitos termos converge para ___.",
          answers: ["1/2", "16"],
          distractors: ["2", "12", "32"],
          explanation: "q = 4/8 = 1/2. S∞ = a₁ / (1 - q) = 8 / (1 - 1/2) = 8 / (1/2) = 16."
        }
      ]
    },
    {
      id: "mat-geometria-plana",
      title: "Geometria Plana: Triângulos, Quadriláteros e Círculos",
      mindmap: {
        rootTitle: "Geometria Plana (ENEM)",
        rootSub: "Triângulos, relações métricas e trigonométricas, áreas de polígonos, hexágono regular e circunferência — presença certa todo ano",
        nodes: [
          {
            title: "Triângulos: Propriedades, Retângulo & Equilátero",
            tone: "tone-lilac",
            items: [
              "<strong>Fundamentos:</strong> Soma dos ângulos internos = <span class=\"term-hl\">180°</span>. Condição de existência: qualquer lado é menor que a soma dos outros dois.",
              "<strong>Triângulo Retângulo (Ângulo de 90°):</strong><br>• <strong>Pitágoras:</strong> <span class=\"term-hl\">a² = b² + c²</span> (clássicos: <span class=\"term-hl\">3–4–5</span> e <span class=\"term-hl\">5–12–13</span>).<br>• <strong>Relações Métricas:</strong> <span class=\"term-hl\">h² = m · n</span> | <span class=\"term-hl\">b² = a · m</span> | <span class=\"term-hl\">c² = a · n</span> | <span class=\"term-hl\">a · h = b · c</span>.<br>• <strong>Trigonometria (SOH-CAH-TOA):</strong> <span class=\"term-hl\">sen</span> = Oposto/Hip | <span class=\"term-hl\">cos</span> = Adjacente/Hip | <span class=\"term-hl\">tg</span> = Oposto/Adjacente.",
              "<strong>Triângulo Equilátero (3 lados = <span class=\"term-hl\">L</span>, ângulos = 60°):</strong><br>• <strong>Altura:</strong> <span class=\"term-hl\">h = L√3 / 2</span> | <strong>Área:</strong> <span class=\"term-hl\">A = L²√3 / 4</span>."
            ],
            formula: "Área Geral do Triângulo: A = (b · h) / 2  |  Com ângulo α: A = (a · b · sen α) / 2"
          },
          {
            title: "Quadriláteros & Hexágono Regular (Tabela de Áreas)",
            tone: "tone-emerald",
            fullWidth: true,
            table: [
              ["Figura", "Características Principais", "Fórmula da Área"],
              ["<strong>Retângulo</strong>", "4 ângulos de 90°; lados opostos iguais (<span class=\"term-hl\">b</span> e <span class=\"term-hl\">h</span>).", "<span class=\"term-hl\">A = b · h</span>"],
              ["<strong>Quadrado</strong>", "4 lados iguais (<span class=\"term-hl\">L</span>) e 4 ângulos de 90°; diagonal <span class=\"term-hl\">d = L√2</span>.", "<span class=\"term-hl\">A = L²</span>"],
              ["<strong>Paralelogramo</strong>", "Lados opostos paralelos e iguais.", "<span class=\"term-hl\">A = b · h</span>"],
              ["<strong>Losango</strong>", "4 lados iguais; diagonais perpendiculares (<span class=\"term-hl\">D</span> e <span class=\"term-hl\">d</span>).", "<span class=\"term-hl\">A = (D · d) / 2</span>"],
              ["<strong>Trapézio</strong>", "1 par de lados paralelos: Base maior (<span class=\"term-hl\">B</span>) e menor (<span class=\"term-hl\">b</span>).", "<span class=\"term-hl\">A = (B + b) · h / 2</span>"],
              ["<strong>Hexágono Regular</strong>", "Formado exatamente por <span class=\"term-hl\">6 triângulos equiláteros</span>!", "<span class=\"term-hl\">A = 6 · (L²√3 / 4) = 3L²√3 / 2</span>"]
            ]
          },
          {
            title: "Circunferência, Círculo, Arco e Setor Circular",
            tone: "tone-amber",
            items: [
              "<strong>Comprimento da Circunferência (Borda):</strong> <span class=\"term-hl\">C = 2 · π · R</span> (lembre-se: diâmetro <span class=\"term-hl\">D = 2R</span>).",
              "<strong>Área do Círculo (Interior):</strong> <span class=\"term-hl\">A = π · R²</span>.",
              "<strong>Arco &amp; Setor Circular (Regra de Três com <span class=\"term-hl\">360°</span>!):</strong><br>• <strong>Comprimento do arco</strong> de ângulo <span class=\"term-hl\">α</span>: <span class=\"term-hl\">L_arco = (α / 360°) · 2πR</span>.<br>• <strong>Área do setor circular</strong> ('fatia de pizza'): <span class=\"term-hl\">A_setor = (α / 360°) · πR²</span>."
            ],
            formula: "Dica ENEM: Se a questão não der o valor de π, deixe indicado; se der (3 ou 3,14), substitua só no final!"
          }
        ]
      },
      practice: [
        {
          question: "(Estilo ENEM) Uma praça será revestida com um piso em formato de hexágono regular cujo lado mede 4 metros. Considerando √3 ≈ 1,7, qual é a área total desse piso?<br>a) 13,6 m² | b) 27,2 m² | c) 40,8 m² | d) 48,0 m² | e) 81,6 m²",
          answer: "c) 40,8 m²",
          steps: "<strong>1. Lembrar que o hexágono regular equivale a 6 triângulos equiláteros:</strong><br>A = 6 · (L²√3 / 4)<br><br><strong>2. Substituir L = 4 m:</strong><br>A = 6 · (16 · √3 / 4) = 6 · 4√3 = 24√3 m².<br><br><strong>3. Usar √3 ≈ 1,7:</strong><br>A ≈ 24 · 1,7 = <strong>40,8 m²</strong>.<br><br><strong>Gabarito: C</strong>"
        },
        {
          question: "(Estilo ENEM) Uma pizzaria vende uma pizza circular de 40 cm de diâmetro dividida em 8 fatias idênticas (setores circulares de 45°). Adotando π = 3, qual é a área ocupada por 1 única fatia?<br>a) 75 cm² | b) 100 cm² | c) 150 cm² | d) 300 cm² | e) 600 cm²",
          answer: "c) 150 cm²",
          steps: "<strong>1. Atenção ao raio (pegadinha clássica!):</strong><br>Diâmetro = 40 cm ⇒ Raio R = 20 cm.<br><br><strong>2. Calcular a área total da pizza:</strong><br>A_total = π · R² = 3 · 20² = 3 · 400 = 1.200 cm².<br><br><strong>3. Dividir pelas 8 fatias iguais (ou usar 45°/360° = 1/8):</strong><br>A_fatia = 1.200 ÷ 8 = <strong>150 cm²</strong>.<br><br><strong>Gabarito: C</strong>"
        }
      ],
      flashcards: [
        {
          front: "Quais são as fórmulas da altura (h) e da área (A) de um triângulo equilátero de lado L?",
          highlight: "h = L√3 / 2  |  A = L²√3 / 4",
          explanation: "Decorar essas duas fórmulas economiza muito tempo no ENEM — inclusive para calcular a área do hexágono regular (6 vezes maior)."
        },
        {
          front: "Como calcular a área de um Trapézio e de um Losango?",
          highlight: "Trapézio: (B + b)·h / 2  |  Losango: (D · d) / 2",
          explanation: "No trapézio, somamos as bases (maior + menor); no losango, multiplicamos as duas diagonais e dividimos por 2."
        },
        {
          front: "Qual é a diferença entre o Comprimento da circunferência e a Área do círculo?",
          highlight: "Comprimento (borda) = 2πR  |  Área (superfície) = πR²",
          explanation: "Dica: comprimento é linear (R¹); área é superfície (R²)."
        },
        {
          front: "Como calcular a área de um setor circular ('fatia de pizza') de ângulo α sem decorar fórmula?",
          highlight: "Por regra de três: 360° está para πR², assim como α está para A_setor",
          explanation: "Resulta diretamente em A_setor = (α / 360°) · πR²."
        }
      ],
      fillblanks: [
        {
          type: "Hexágono Regular",
          template: "Um hexágono regular de lado L pode ser decomposto em exatamente ___ triângulos equiláteros idênticos, tendo área total igual a 6 · ___.",
          answers: ["6", "L²√3 / 4"],
          distractors: ["4", "8", "L√3 / 2"],
          explanation: "Cada um dos 6 triângulos equiláteros tem área L²√3 / 4."
        },
        {
          type: "Circunferência e Círculo",
          template: "Uma praça circular com diâmetro de 20 m possui raio igual a ___; usando π = 3, seu contorno mede ___ e sua área interna vale 300 m².",
          answers: ["10 m", "60 m"],
          distractors: ["20 m", "120 m", "30 m"],
          explanation: "Raio = 20 / 2 = 10 m. Comprimento C = 2 · π · R = 2 · 3 · 10 = 60 m."
        }
      ]
    },
    {
      id: "mat-geometria-espacial",
      title: "Geometria Espacial, Planificação e Projeção Ortogonal",
      mindmap: {
        rootTitle: "Geometria Espacial (3D)",
        rootSub: "Volumes, áreas, poliedros regulares, planificação de sólidos e projeção ortogonal — um dos temas que mais pontuam na TRI do ENEM",
        nodes: [
          {
            title: "Poliedros Regulares & Relação de Euler",
            tone: "tone-lilac",
            items: [
              "<strong>Relação de Euler (Poliedros Convexos):</strong> <span class=\"term-hl\">V + F = A + 2</span> (Vértices + Faces = Arestas + 2). Contagem de arestas: cada aresta pertence a 2 faces ⇒ <span class=\"term-hl\">2A = soma dos lados</span> de todas as faces.",
              "<strong>Os 5 Poliedros Regulares (Sólidos de Platão):</strong> Todas as faces são polígonos regulares idênticos — <strong>Tetraedro</strong> (4 triângulos), <strong>Hexaedro/Cubo</strong> (6 quadrados), <strong>Octaedro</strong> (8 triângulos), <strong>Dodecaedro</strong> (12 pentágonos) e <strong>Icosaedro</strong> (20 triângulos)."
            ]
          },
          {
            title: "Fórmulas de Volume & Área dos Sólidos (Campeão no ENEM!)",
            tone: "tone-indigo",
            fullWidth: true,
            items: [
              "<strong>Macete Geral de Volumes:</strong> Sólidos 'retos' (duas bases iguais: Prismas e Cilindros) ⇒ <span class=\"term-hl\">V = A_base · h</span>. Sólidos 'com ponta' (Pirâmides e Cones) ⇒ <span class=\"term-hl\">V = (A_base · h) / 3</span>!"
            ],
            table: [
              ["Sólido", "Volume (V)", "Área Total / Detalhe Importante"],
              ["<strong>Cubo</strong> (aresta <span class=\"term-hl\">a</span>)", "<span class=\"term-hl\">V = a³</span>", "A_total = <span class=\"term-hl\">6a²</span> | Diagonal do cubo: <span class=\"term-hl\">D = a√3</span>"],
              ["<strong>Paralelepípedo</strong> (<span class=\"term-hl\">a, b, c</span>)", "<span class=\"term-hl\">V = a · b · c</span>", "A_total = <span class=\"term-hl\">2(ab + ac + bc)</span> | Diagonal: <span class=\"term-hl\">D = √(a² + b² + c²)</span>"],
              ["<strong>Prisma Qualquer</strong>", "<span class=\"term-hl\">V = A_base · h</span>", "A_total = 2·A_base + A_lateral"],
              ["<strong>Cilindro</strong> (raio <span class=\"term-hl\">R</span>, altura <span class=\"term-hl\">h</span>)", "<span class=\"term-hl\">V = π · R² · h</span>", "A_lateral = <span class=\"term-hl\">2πRh</span> (retângulo planificado!) | A_total = 2πR² + 2πRh"],
              ["<strong>Pirâmide</strong>", "<span class=\"term-hl\">V = (A_base · h) / 3</span>", "Atenção ao apótema da pirâmide (<span class=\"term-hl\">g</span>): <span class=\"term-hl\">g² = h² + a_base²</span>"],
              ["<strong>Cone</strong> (raio <span class=\"term-hl\">R</span>, altura <span class=\"term-hl\">h</span>)", "<span class=\"term-hl\">V = (π · R² · h) / 3</span>", "Geratriz (<span class=\"term-hl\">g</span>): <span class=\"term-hl\">g² = h² + R²</span> | A_lateral = <span class=\"term-hl\">π·R·g</span>"],
              ["<strong>Esfera</strong> (raio <span class=\"term-hl\">R</span>)", "<span class=\"term-hl\">V = (4/3) · π · R³</span>", "Área da superfície esférica: <span class=\"term-hl\">A = 4 · π · R²</span>"]
            ]
          },
          {
            title: "Planificação de Sólidos & Projeção Ortogonal (Clássicos do ENEM!)",
            tone: "tone-pink",
            items: [
              "<strong>Planificação de Sólidos:</strong> É 'abrir' o sólido 3D em uma folha plana.<br>• <strong>Cilindro:</strong> 1 retângulo (largura = <span class=\"term-hl\">2πR</span>) + 2 círculos.<br>• <strong>Cone:</strong> 1 setor circular (raio = geratriz <span class=\"term-hl\">g</span>) + 1 círculo.<br>• <strong>Cubo:</strong> 6 quadrados (faces opostas nunca dividem aresta!).",
              "<strong>Projeção Ortogonal:</strong> É a <span class=\"term-hl\">'sombra' exata</span> de um objeto ou trajetória projetada a <span class=\"term-hl\">90°</span> sobre um plano (como o chão ou uma parede).<br>• Movimento <strong>vertical</strong> (subir/descer) projetado no chão vira apenas um <span class=\"term-hl\">ponto</span>!<br>• Movimento <strong>circular horizontal</strong> projetado no chão vira uma <span class=\"term-hl\">circunferência</span>; projetado na parede lateral vira um <span class=\"term-hl\">segmento de reta</span>."
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo ENEM) Uma caixa-d'água cilíndrica possui raio interno da base igual a 2 m e altura de 5 m. Utilizando π = 3, qual é a capacidade máxima desse reservatório, em litros?<br>a) 6.000 L | b) 20.000 L | c) 30.000 L | d) 60.000 L | e) 120.000 L",
          answer: "d) 60.000 L",
          steps: "<strong>1. Calcular o volume do cilindro em m³:</strong><br>V = π · R² · h = 3 · 2² · 5 = 3 · 4 · 5 = 60 m³.<br><br><strong>2. Converter m³ para litros (1 m³ = 1.000 L):</strong><br>Capacidade = 60 · 1.000 = <strong>60.000 L</strong>.<br><br><strong>Gabarito: D</strong>"
        },
        {
          question: "(Estilo ENEM) Um restaurante serve sucos em dois modelos de copo que possuem exatamente o mesmo raio de base e a mesma altura: um em formato de cilindro e outro em formato de cone. Se o copo cilíndrico comporta 600 mL, qual é a capacidade do copo cônico?<br>a) 150 mL | b) 200 mL | c) 300 mL | d) 400 mL | e) 450 mL",
          answer: "b) 200 mL",
          steps: "<strong>1. Comparar as fórmulas de volume:</strong><br>V_cilindro = π · R² · h<br>V_cone = (π · R² · h) / 3 = V_cilindro / 3.<br><br><strong>2. Calcular o volume do cone:</strong><br>V_cone = 600 mL ÷ 3 = <strong>200 mL</strong>.<br><br><strong>Gabarito: B</strong>"
        }
      ],
      flashcards: [
        {
          front: "Qual é a diferença entre o volume de sólidos retos (prismas/cilindros) e sólidos com ponta (pirâmides/cones)?",
          highlight: "Retos = A_base · h  |  Com ponta = (A_base · h) / 3",
          explanation: "Quando têm mesma base e mesma altura, cabem exatamente 3 cones dentro de 1 cilindro (ou 3 pirâmides dentro de 1 prisma)."
        },
        {
          front: "Quais são as fórmulas do Volume e da Área da superfície de uma Esfera de raio R?",
          highlight: "V = (4/3)·π·R³  |  A = 4·π·R²",
          explanation: "Dica: volume é cúbico (R³ e divide por 3); área é quadrática (R²)."
        },
        {
          front: "Qual é a Relação de Euler para poliedros convexos?",
          highlight: "V + F = A + 2 (Vértices + Faces = Arestas + 2)",
          explanation: "Macete famoso: 'Vamos Fazer Amor a 2'."
        },
        {
          front: "Na Projeção Ortogonal no chão, o que acontece com um deslocamento perfeitamente vertical (para cima ou para baixo)?",
          highlight: "É projetado como um único ponto fixo",
          explanation: "Como a projeção cai a 90° no chão, toda a reta vertical projeta-se exatamente sobre o mesmo ponto."
        }
      ],
      fillblanks: [
        {
          type: "Volumes de Sólidos",
          template: "O volume de um cilindro é dado por π·R²·h, enquanto o volume de um cone de mesma base e altura equivale a ___ desse valor; já o volume de uma esfera é dado por ___.",
          answers: ["1/3", "(4/3)·π·R³"],
          distractors: ["1/2", "4·π·R²", "2·π·R·h"],
          explanation: "Cones e pirâmides dividem o volume do sólido reto por 3; a esfera tem volume (4/3)πR³."
        },
        {
          type: "Planificação e Projeção Ortogonal",
          template: "Ao planificar a superfície lateral de um cilindro, obtemos um ___; já na projeção ortogonal sobre o piso, um trajeto puramente vertical gera apenas um ___.",
          answers: ["retângulo", "ponto"],
          distractors: ["setor circular", "triângulo", "círculo"],
          explanation: "A lateral do cilindro abre-se em um retângulo de lados 2πR e h; retas perpendiculares ao plano projetam-se como um ponto."
        }
      ]
    },
    {
      id: "mat-estatistica",
      title: "Estatística: Tendência Central e Interpretação de Gráficos",
      mindmap: {
        rootTitle: "Estatística no ENEM",
        rootSub: "Média, Mediana, Moda, noção de dispersão e leitura estratégica de gráficos — tema presente em quase todas as provas do ENEM",
        nodes: [
          {
            title: "Medidas de Tendência Central (Média, Mediana e Moda)",
            tone: "tone-emerald",
            fullWidth: true,
            table: [
              ["Medida", "Como Calcular", "Pegadinha Clássica no ENEM"],
              ["<strong>Média Aritmética Simples</strong>", "Soma todos os valores e divide pela <span class=\"term-hl\">quantidade (n)</span>.", "É muito sensível a valores extremos (um único valor altíssimo puxa a média para cima)."],
              ["<strong>Média Ponderada</strong>", "Multiplica cada valor pelo seu <strong>peso</strong> e divide pela <span class=\"term-hl\">soma dos pesos</span>.", "Cuidado: nunca divida pela quantidade de itens — divida sempre pela soma dos pesos!"],
              ["<strong>Mediana (<span class=\"term-hl\">Md</span>)</strong>", "<strong>1º:</strong> Coloque os dados em <span class=\"term-hl\">ordem (rol)</span>!<br>• <strong>n ímpar:</strong> termo exato do meio.<br>• <strong>n par:</strong> média dos dois termos centrais.", "<strong>Erro nº 1:</strong> tentar achar a mediana sem ordenar os dados antes!"],
              ["<strong>Moda (<span class=\"term-hl\">Mo</span>)</strong>", "Valor que aparece com <span class=\"term-hl\">maior frequência</span> (o que mais se repete).", "Em tabelas/gráficos de frequência, olhe qual valor tem a barra mais alta (não confunda o valor com a frequência!)."]
            ]
          },
          {
            title: "Noção de Dispersão (Regularidade dos Dados)",
            tone: "tone-lilac",
            items: [
              "<strong>Variância e Desvio Padrão (<span class=\"term-hl\">DP</span>):</strong> Medem o quanto os dados estão <span class=\"term-hl\">espalhados</span> em torno da média.",
              "<strong>Leitura Rápida no ENEM:</strong><br>• <span class=\"term-hl\">Menor Desvio Padrão</span> ⇒ dados mais próximos da média (equipe/máquina <strong>mais regular, homogênea e confiável</strong>).<br>• <span class=\"term-hl\">Maior Desvio Padrão</span> ⇒ dados muito distantes da média (<strong>irregular / heterogênea</strong>)."
            ]
          },
          {
            title: "Interpretação de Gráficos (Checklist Anti-Erro)",
            tone: "tone-amber",
            items: [
              "<strong>1. Leia Título, Eixos e Unidades:</strong> Confira se o eixo está em <span class=\"term-hl\">milhares</span>, <span class=\"term-hl\">milhões</span>, <span class=\"term-hl\">%</span> ou valores absolutos.",
              "<strong>2. Atenção à Escala dos Eixos:</strong> Verifique se o eixo Y começa no <span class=\"term-hl\">0</span> ou se há cortes que exageram visualmente pequenas diferenças.",
              "<strong>3. Gráficos de Setores (Pizza):</strong> Relacionam porcentagem com ângulo central — lembre-se de que <span class=\"term-hl\">100% = 360°</span> (logo, <span class=\"term-hl\">1% = 3,6°</span>).",
              "<strong>4. Taxa vs. Quantidade:</strong> Uma queda na <span class=\"term-hl\">taxa de crescimento</span> positiva não significa que o total diminuiu — significa apenas que cresceu mais devagar!"
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo ENEM) Um estudante obteve as seguintes notas em 6 simulados de Matemática: 640, 720, 680, 700, 680 e 760. Qual é a mediana dessas notas?<br>a) 680 | b) 690 | c) 695 | d) 700 | e) 710",
          answer: "b) 690",
          steps: "<strong>1. Organizar as notas em ordem crescente (rol):</strong><br>640, 680, <strong>680</strong>, <strong>700</strong>, 720, 760.<br><br><strong>2. Como há 6 valores (quantidade par), fazer a média dos dois termos centrais (3º e 4º):</strong><br>Md = (680 + 700) / 2 = 1.380 / 2 = <strong>690</strong>.<br><br><strong>Gabarito: B</strong>"
        },
        {
          question: "(Estilo ENEM) Em um processo seletivo, a nota final é calculada por média ponderada com os seguintes pesos: Português (peso 2), Matemática (peso 3) e Redação (peso 5). Um candidato tirou 8,0 em Português, 7,0 em Matemática e 9,0 em Redação. Qual foi sua nota final?<br>a) 8,0 | b) 8,1 | c) 8,2 | d) 8,4 | e) 8,5",
          answer: "c) 8,2",
          steps: "<strong>1. Multiplicar cada nota pelo seu peso e somar:</strong><br>(8,0 · 2) + (7,0 · 3) + (9,0 · 5) = 16 + 21 + 45 = 82.<br><br><strong>2. Dividir pela soma dos pesos (2 + 3 + 5 = 10):</strong><br>Média = 82 ÷ 10 = <strong>8,2</strong>.<br><br><strong>Gabarito: C</strong>"
        }
      ],
      flashcards: [
        {
          front: "Qual é o primeiro passo obrigatório antes de calcular a Mediana de um conjunto de dados?",
          highlight: "Ordenar todos os valores (em ordem crescente ou decrescente)",
          explanation: "Se a quantidade for ímpar, a mediana é o valor central; se for par, é a média aritmética dos dois valores centrais."
        },
        {
          front: "Na Média Ponderada, por qual número devemos dividir a soma dos produtos?",
          highlight: "Pela soma dos pesos (e não pela quantidade de provas/itens)",
          explanation: "Exemplo: pesos 2, 3 e 5 ⇒ divide por 2 + 3 + 5 = 10."
        },
        {
          front: "O que significa dizer que um conjunto de dados possui Desvio Padrão baixo?",
          highlight: "Os valores são mais regulares e homogêneos (próximos da média)",
          explanation: "No ENEM, quando um problema pede o atleta mais regular ou a máquina mais precisa, escolha quem tem o menor desvio padrão."
        },
        {
          front: "Em um gráfico de setores (pizza), quantos graus correspondem a 25% do total?",
          highlight: "90° (pois 25% de 360° = 360° ÷ 4 = 90°)",
          explanation: "Cada 1% no gráfico de pizza equivale a 3,6° (360° ÷ 100)."
        }
      ],
      fillblanks: [
        {
          type: "Tendência Central",
          template: "Em um conjunto de dados, o valor que mais se repete é chamado de ___; já o valor central após ordenar os dados em rol é chamado de ___.",
          answers: ["moda", "mediana"],
          distractors: ["média", "variância", "desvio padrão"],
          explanation: "Moda = maior frequência; Mediana = posição central no rol ordenado."
        },
        {
          type: "Dispersão (Regularidade)",
          template: "Entre duas equipes com a mesma média de pontuação, aquela que apresenta o ___ desvio padrão é considerada a mais ___ e regular.",
          answers: ["menor", "homogênea"],
          distractors: ["maior", "heterogênea", "dispersa"],
          explanation: "Quanto menor o desvio padrão, menos os resultados oscilam em torno da média."
        }
      ]
    }
  ]
});
