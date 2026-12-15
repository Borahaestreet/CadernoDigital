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
              "<strong>Hierarquia:</strong> ℕ (Naturais: 0, 1, 2...) ⊂ ℤ (Inteiros: negativos e positivos) ⊂ ℚ (Racionais: frações a/b com b ≠ 0, decimais exatos e dízimas) ⊂ ℝ (Reais: ℚ ∪ 𝕀).",
              "<strong>Irracionais (𝕀):</strong> Decimais infinitos e não periódicos (ex.: π ≈ 3,14, √2 ≈ 1,41). Não viram fração.",
              "<strong>Fração Geratriz (Dízimas):</strong><br>• Dízima Simples: 0,555... = 5 / 9 (um 9 por algarismo do período)<br>• Dízima Composta: 0,2555... = (25 - 2) / 90 = 23 / 90<br><em>Regra:</em> (parte não periódica + período) - (parte não periódica) sobre um 9 por algarismo periódico + um 0 por intruso."
            ],
            formula: "∈: pertence | ⊂: está contido | ⊃: contém | ∩: interseção |<br>∪: união | ∅: vazio"
          },
          {
            title: "Divisibilidade, Primos, MMC e MDC",
            tone: "tone-amber",
            items: [
              "<strong>P/ agilizar:</strong><br>• Por 3 ou 9: Soma dos algarismos divisível por 3 ou 9.<br>• Por 4: Dois últimos algarismos divisíveis por 4.<br>• Por 6: Divisível por 2 e por 3 ao mesmo tempo.",
              "<strong>Fatoração Prima:</strong><br>Todo número composto se escreve como produto de primos (ex.: 120 = 2³ · 3 · 5).",
              "<strong>MMC:</strong> Fatora tudo até chegar a 1 e multiplica todos os primos.",
              "<strong>MDC:</strong> Fatora e multiplica apenas os números que fatoraram a fileira inteira."
            ]
          },
          {
            title: "Potenciação, Radiciação & Notação Científica",
            tone: "tone-pink",
            items: [
              "<strong>Propriedades de Potência &amp; Raiz:</strong><br>• aᵐ · aⁿ = aᵐ⁺ⁿ | aᵐ ÷ aⁿ = aᵐ⁻ⁿ | (aᵐ)ⁿ = aᵐ·ⁿ<br>• Expoente negativo: a⁻ⁿ = (1 / a)ⁿ<br>• Expoente fração: a^(m/n) = ⁿ√(aᵐ)<br>• Cuidado na raiz: √(a²) = |a| (ex.: √49 = 7, sempre positivo).",
              "<strong>Notação Científica:</strong> N · 10ˣ, onde 1 ≤ N &lt; 10 e x ∈ ℤ.<br>• <em>Vírgula anda para a esquerda:</em> expoente <strong>aumenta</strong> (4.500 = 4,5 · 10³).<br>• <em>Vírgula anda para a direita:</em> expoente <strong>diminui</strong> (0,0045 = 4,5 · 10⁻³)."
            ]
          },
          {
            title: "Sistema Métrico & Conversões <u>(Campeão no ENEM!)</u>",
            tone: "tone-emerald",
            fullWidth: true,
            table: [
              ["Grandeza", "Escala de Conversão", "Passo entre casas"],
              ["Comprimento", "km – hm – dam – <strong>m</strong> – dm – cm – mm", "× 10 (direita) / ÷ 10 (esquerda)"],
              ["Área", "km² – hm² – dam² – <strong>m²</strong> – dm² – cm² – mm²", "× 100 (direita) / ÷ 100 (esquerda)"],
              ["Volume", "km³ – hm³ – dam³ – <strong>m³</strong> – dm³ – cm³ – mm³", "× 1.000 (direita) / ÷ 1.000 (esquerda)"],
              ["Capacidade", "kL – hL – daL – <strong>L</strong> – dL – cL – mL", "× 10 (direita) / ÷ 10 (esquerda)"]
            ],
            formula: "<strong>Volume ↔ Capacidade:</strong><br>1 cm³ = 1 mL | 1 dm³ = 1 L | 1 m³ = 1.000 L"
          },
          {
            title: "Razão, Proporção, Escala e Regra de Três",
            tone: "tone-indigo",
            items: [
              "<strong>Escala Cartográfica:</strong> Sempre na mesma unidade (geralmente cm). Para <strong>ÁREA</strong>, eleve a escala linear ao quadrado: (d / D)² = Área_desenho / Área_real.",
              "<strong>Regra de Três (Simples e Composta):</strong><br>• <em>Diretamente Proporcional:</em> As duas grandezas crescem ou diminuem juntas (multiplica cruzado).<br>• <em>Inversamente Proporcional:</em> Enquanto uma sobe, a outra desce — ex.: velocidade e tempo, operários e dias (multiplica em linha reta)."
            ],
            formula: "Escala = Medida no Desenho (d) / Medida Real (D)"
          },
          {
            title: "Porcentagem & Fator de Multiplicação",
            tone: "tone-amber",
            items: [
              "<strong>Cálculo Rápido:</strong> p% de V = (p / 100) · V.",
              "<strong>Fator de Atualização (Aumentos e Descontos Sucessivos):</strong><br>• Aumento de i%: Multiplique por (1 + i) → Ex.: +20% = × 1,20.<br>• Desconto de i%: Multiplique por (1 - i) → Ex.: -15% = × 0,85."
            ],
            formula: "Exemplo prático (+30%, depois -10% e -20%):<br>Fator final = 1,30 · 0,90 · 0,80 = 0,936 ⇒ Desconto final de 6,4%"
          },
          {
            title: "Produtos Notáveis, Fatoração e Equações",
            tone: "tone-lilac",
            items: [
              "<strong>Produtos Notáveis:</strong><br>• (a + b)² = a² + 2ab + b²<br>• (a - b)² = a² - 2ab + b²<br>• (a + b)(a - b) = a² - b² <em>(Diferença de quadrados)</em>",
              "<strong>Equação do 2º Grau (ax² + bx + c = 0):</strong><br>• <em>Bhaskara:</em> Δ = b² - 4ac e x = (-b ± √Δ) / (2a)<br>• <em>Soma e Produto:</em> S = x₁ + x₂ = -b / a e P = x₁ · x₂ = c / a"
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
              "<strong>Elemento × Conjunto:</strong> Usa-se <strong>∈</strong> (pertence) e <strong>∉</strong> (não pertence). Ex.: 3 ∈ {1, 2, 3}.",
              "<strong>Conjunto × Conjunto:</strong> Usa-se <strong>⊂</strong> (está contido), <strong>⊄</strong> (não está contido) e <strong>⊃</strong> (contém). Ex.: {1, 2} ⊂ {1, 2, 3}.",
              "<strong>Conjuntos Especiais:</strong> <em>Vazio</em> (∅ ou { }, sem elementos — está contido em qualquer conjunto), <em>Unitário</em> (1 elemento) e <em>Universo</em> (U, reúne todos os elementos do problema)."
            ]
          },
          {
            title: "Operações com Conjuntos",
            tone: "tone-indigo",
            fullWidth: true,
            table: [
              ["Operação", "Símbolo", "Significado", "Palavra-chave no ENEM"],
              ["<strong>União</strong>", "A ∪ B", "Junta todos os elementos de A e de B (sem repetir).", "<em>'ou'</em> / <em>'pelo menos um'</em>"],
              ["<strong>Interseção</strong>", "A ∩ B", "Apenas os elementos comuns aos dois conjuntos.", "<em>'e'</em> / <em>'ambos'</em> / <em>'ao mesmo tempo'</em>"],
              ["<strong>Diferença</strong>", "A - B", "Elementos que estão em A, mas NÃO estão em B.", "<em>'apenas A'</em> / <em>'somente A'</em>"],
              ["<strong>Complementar</strong>", "Aᶜ ou Ā", "Tudo o que falta em A para completar o Universo U.", "<em>'não gosta de A'</em> / <em>'nenhum'</em>"]
            ]
          },
          {
            title: "Resolução com Diagramas de Venn (Regra de Ouro)",
            tone: "tone-emerald",
            items: [
              "<strong>1º Passo:</strong> Comece SEMPRE preenchendo pela <strong>interseção central</strong> (quem pertence a todos os conjuntos ao mesmo tempo).",
              "<strong>2º Passo:</strong> Subtraia a interseção ao preencher as regiões exclusivas (<em>'apenas A'</em> e <em>'apenas B'</em>).",
              "<strong>3º Passo:</strong> Não esqueça de somar quem está <strong>fora dos círculos</strong> (<em>'nenhum dos dois'</em>) para fechar o total do Universo."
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
              "<strong>Frações Equivalentes:</strong> Representam a <strong>mesma parte do todo</strong> (ex.: <strong>1/2 = 2/4 = 3/6</strong> — todas representam a metade do círculo). Para encontrar, basta multiplicar (ou dividir) o numerador e o denominador pelo mesmo número.",
              "<strong>Comparar Duas Frações:</strong> É determinar se elas são iguais ou, caso sejam diferentes, ver qual é maior (&gt;):<br>• <em>Denominadores iguais:</em> basta ver qual numerador é maior (ex.: <strong>3/5 &gt; 2/5</strong>).<br>• <em>Denominadores diferentes:</em> deve-se fatorar os denominadores primeiro para encontrar o <strong>MMC</strong>. Ao encontrar o MMC, divida-o pelo denominador original para descobrir qual múltiplo foi usado e multiplique o numerador por esse mesmo valor (ex.: entre 5/6 e 7/8, o MMC é 24 ⇒ <strong>21/24 &gt; 20/24</strong>, logo 7/8 &gt; 5/6)."
            ]
          },
          {
            title: "2. Adição e Subtração de Frações",
            tone: "tone-amber",
            items: [
              "<strong>Denominadores Iguais:</strong> Como o denominador é o mesmo, é só conservar a base e fazer a operação na ordem com os numeradores.<br>• <em>Exemplo:</em> <strong>3/5 - 6/5 + 12/5 = 9/5</strong>.",
              "<strong>Denominadores Diferentes:</strong> É só fazer o <strong>MMC</strong> entre os denominadores (atenção aos sinais e sempre tente reduzir/simplificar o resultado!).<br>• <em>Exemplo:</em> 2/15 + 5/3 - 13/5 = (2 + 25 - 39) / 15 = -12/15 (dividindo por 3) = <strong>-4/5</strong>.<br>• <em>Dica com denominadores primos entre si:</em> o MMC é a multiplicação direta deles (ex.: em 2/3 + 3/5 + 4/7, MMC = 3 · 5 · 7 = 105 ⇒ (70 + 63 + 60) / 105 = <strong>193/105</strong>)."
            ]
          },
          {
            title: "3. Número Misto (Parte Inteira + Fração)",
            tone: "tone-emerald",
            items: [
              "<strong>O que é:</strong> É a junção de uma parte inteira com uma fração própria.",
              "<strong>Como transformar em fração imprópria:</strong> Multiplique o denominador pelo número inteiro e some (ou subtraia) o numerador, mantendo o denominador original:<br>• <strong>2 ½</strong> = 2 + 1/2 = (2 · 2 + 1) / 2 = <strong>5/2</strong>.<br>• <strong>5 + 3/7</strong> = (7 · 5 + 3) / 7 = <strong>38/7</strong>.<br>• <strong>8 - 3/4</strong> = (4 · 8 - 3) / 4 = <strong>29/4</strong>."
            ]
          },
          {
            title: "4. Multiplicação e Divisão de Frações",
            tone: "tone-pink",
            items: [
              "<strong>Multiplicação:</strong> Multiplica-se numerador com numerador e denominador com denominador. <strong>Dica:</strong> você pode <em>'cortar'</em> (simplificar) os múltiplos de cima com os de baixo antes de multiplicar!<br>• <em>Exemplo A:</em> 3/5 · 7/2 = <strong>21/10</strong>.<br>• <em>Exemplo B:</em> 2/5 · 5/3 · 9/4 = 90/60 (÷ 30) = <strong>3/2</strong> (ou cortando 5 com 5, 9 com 3 e 2 com 4).",
              "<strong>Divisão:</strong> Mantém a primeira fração (numerador) e <strong>multiplica pelo inverso</strong> da segunda fração (denominador).<br>• <em>Exemplo:</em> (3/5) ÷ (7/2) = 3/5 · 2/7 = <strong>6/35</strong>.",
              "<strong>Atenção (Inverso ≠ Oposto):</strong><br>• <em>Inverso de 3:</em> <strong>1/3</strong> (inverte numerador e denominador).<br>• <em>Oposto de 3:</em> <strong>-3</strong> (troca o sinal)."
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
              "<strong>Definição (aᵐ):</strong> Multiplicação da base <em>a</em> por ela mesma <em>m</em> vezes (ex.: <strong>3⁴ = 3 · 3 · 3 · 3 = 81</strong>).",
              "<strong>Base Negativa COM Parênteses:</strong> O sinal faz parte da base e também é elevado ao expoente.<br>• <em>Expoente PAR → resultado POSITIVO:</em> <strong>(-3)² = (-3) · (-3) = +9</strong>.<br>• <em>Expoente ÍMPAR → resultado NEGATIVO:</em> <strong>(-3)³ = (-3) · (-3) · (-3) = 9 · (-3) = -27</strong>.",
              "<strong>Base Negativa SEM Parênteses (Pegadinha!):</strong> Se não tem parênteses, <strong>preserva-se o sinal</strong> fora da potência: <strong>-3² = -(3)² = -9</strong> (só o 3 está ao quadrado!).",
              "<strong>Casos Especiais:</strong><br>• Expoente 1: <strong>a¹ = a</strong> (ex.: 7¹ = 7).<br>• Expoente 0: <strong>a⁰ = 1</strong>, desde que <strong>a ≠ 0</strong> (ex.: (-5)⁰ = 1 e -5⁰ = -1)."
            ]
          },
          {
            title: "2. Propriedades das Potências (Ida e Volta!)",
            tone: "tone-indigo",
            fullWidth: true,
            items: [
              "<strong>Dica de Ouro para o ENEM:</strong> Saiba usar todas as propriedades tanto na <strong>ida</strong> (para simplificar expressões) quanto na <strong>volta</strong> (para abrir expoentes em equações exponenciais e contagem de algarismos)."
            ],
            table: [
              ["Propriedade", "Fórmula (Ida e Volta)", "Como Funciona na Prática"],
              ["<strong>1. Produto de mesma base</strong>", "aᵐ · aⁿ = aᵐ⁺ⁿ<br><em>Volta:</em> aˣ⁺ʸ = aˣ · aʸ", "Conserva a base e <strong>soma</strong> os expoentes.<br>Ex.: 2³ · 2⁴ = 2³⁺⁴ = 2⁷ = 128."],
              ["<strong>2. Divisão de mesma base</strong>", "aᵐ ÷ aⁿ = aᵐ⁻ⁿ<br><em>Volta:</em> aˣ⁻ʸ = aˣ / aʸ", "Conserva a base e <strong>subtrai</strong> os expoentes (cuidado com o sinal do de baixo!).<br>Ex.: 5⁶ ÷ 5² = 5⁶⁻² = 5⁴ | a³ ÷ a⁻² = a³⁻⁽⁻²⁾ = a⁵."],
              ["<strong>3. Potência de potência</strong>", "(aᵐ)ⁿ = aᵐ·ⁿ", "Conserva a base e <strong>multiplica</strong> os expoentes.<br>Ex.: (2³)² = 2³·² = 2⁶ = 64. <em>(Atenção: (2³)² = 2⁶ ≠ 2^(3²) = 2⁹!)</em>"],
              ["<strong>4. Potência de produto ou quociente</strong>", "(a · b)ⁿ = aⁿ · bⁿ<br>(a / b)ⁿ = aⁿ / bⁿ", "Distribui o expoente para todos os fatores internos.<br>Ex.: (2 · 5)³ = 2³ · 5³ | (3 / 4)² = 3² / 4² = 9 / 16."],
              ["<strong>5. Expoente negativo (Inteiro)</strong>", "a⁻ⁿ = 1 / aⁿ", "Inverte a base e troca o sinal do expoente para positivo.<br>Ex.: 2⁻³ = 1 / 2³ = 1 / 8."],
              ["<strong>6. Expoente negativo (Fração)</strong>", "(a / b)⁻ⁿ = (b / a)ⁿ", "Basta <strong>inverter a fração</strong> e deixar o expoente <strong>n positivo</strong>!<br>Ex.: (2 / 3)⁻² = (3 / 2)² = 9 / 4."],
              ["<strong>7. Expoente fracionário</strong>", "a^(x / y) = ʸ√(aˣ)", "Transforma potência em raiz: quem está <strong>em cima (x)</strong> vai para dentro; quem está <strong>embaixo (y)</strong> vira o índice da raiz.<br>Ex.: 8^(2/3) = ³√(8²) = ³√64 = 4."]
            ]
          },
          {
            title: "3. Exemplos Comentados do Resumo (Simplificação)",
            tone: "tone-emerald",
            items: [
              "<strong>Exemplo A (Potência de produto + divisão de mesma base):</strong><br>(a² · b³)⁵ / [ (a²)³ · b⁸ ] = (a¹⁰ · b¹⁵) / (a⁶ · b⁸) = a¹⁰⁻⁶ · b¹⁵⁻⁸ = <strong>a⁴ · b⁷</strong>.",
              "<strong>Exemplo B (Expoentes algébricos):</strong><br>[ a^(2(n+1)) · a^(3-n) ] / a^(1+n) = (a^(2n+2) · a^(3-n)) / a^(1+n) = a^(n+5) / a^(1+n) = a^((n+5)-(1+n)) = a^(n+5-1-n) = <strong>a⁴</strong>."
            ]
          },
          {
            title: "4. Estratégias Clássicas de Prova (Comparação e Potência de 10)",
            tone: "tone-amber",
            items: [
              "<strong>Comparar Potências Grandes (Igualar Expoentes):</strong><br>Para saber se <strong>4³⁰⁰⁰ &lt; 3⁴⁰⁰⁰</strong>, reescreva ambos com o mesmo expoente 1.000 usando potência de potência:<br>• 4³⁰⁰⁰ = (4³)¹⁰⁰⁰ = <strong>64¹⁰⁰⁰</strong><br>• 3⁴⁰⁰⁰ = (3⁴)¹⁰⁰⁰ = <strong>81¹⁰⁰⁰</strong><br>Como 64 &lt; 81, a desigualdade 4³⁰⁰⁰ &lt; 3⁴⁰⁰⁰ é <strong>VERDADEIRA</strong>!",
              "<strong>Formar Potências de 10 (5 · 2 = 10):</strong><br>Sempre que aparecerem fatores de <strong>5</strong> e <strong>2</strong> (ou 4, 8, 16...), junte pares com o mesmo expoente para formar 10ⁿ e contar zeros/algarismos facilmente!"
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
              "<strong>Definição:</strong> Cada termo, a partir do 2º, é obtido <strong>somando</strong> uma constante chamada <strong>razão (r)</strong> ao termo anterior (r = a₂ - a₁).",
              "<strong>Classificação:</strong> <em>Crescente</em> (r &gt; 0), <em>Decrescente</em> (r &lt; 0) ou <em>Constante</em> (r = 0).",
              "<strong>Propriedade de Ouro (Termo Médio):</strong> Qualquer termo é a <strong>média aritmética</strong> dos seus vizinhos equidistantes: aₙ = (aₙ₋₁ + aₙ₊₁) / 2. Além disso, a soma dos termos equidistantes dos extremos é constante!"
            ],
            formula: "Termo Geral: aₙ = a₁ + (n - 1) · r<br>Soma dos n termos: Sₙ = (a₁ + aₙ) · n / 2"
          },
          {
            title: "Progressão Geométrica (PG) — Crescimento Exponencial",
            tone: "tone-pink",
            items: [
              "<strong>Definição:</strong> Cada termo, a partir do 2º, é obtido <strong>multiplicando</strong> o termo anterior por uma constante chamada <strong>razão (q)</strong> (q = a₂ / a₁).",
              "<strong>Propriedade de Ouro (Termo Médio):</strong> O quadrado de um termo é o produto dos vizinhos: (aₙ)² = aₙ₋₁ · aₙ₊₁.",
              "<strong>Soma Infinita (PG Convergente):</strong> Quando <strong>-1 &lt; q &lt; 1</strong> (ex.: q = 1/2), os termos vão diminuindo até tender a zero e a soma infinita converge para um valor finito!"
            ],
            formula: "Termo Geral: aₙ = a₁ · qⁿ⁻¹<br>Soma Finita (q ≠ 1): Sₙ = a₁ · (qⁿ - 1) / (q - 1)<br>Soma Infinita (|q| &lt; 1): S∞ = a₁ / (1 - q)"
          },
          {
            title: "PA × PG no ENEM (Como Identificar na Hora)",
            tone: "tone-indigo",
            fullWidth: true,
            table: [
              ["Característica", "Progressão Aritmética (PA)", "Progressão Geométrica (PG)"],
              ["<strong>Padrão no texto</strong>", "<em>'aumenta R$ 50 por mês'</em>, <em>'soma 4 cadeiras por fileira'</em>.", "<em>'dobra a cada hora'</em>, <em>'cai pela metade'</em>, <em>'cresce 10% ao ano'</em>."],
              ["<strong>Relação com Funções</strong>", "Comporta-se como uma <strong>Função do 1º Grau</strong> (reta).", "Comporta-se como uma <strong>Função Exponencial</strong> (curva)."],
              ["<strong>Aplicação Financeira</strong>", "<strong>Juros Simples</strong> (cresce um valor fixo).", "<strong>Juros Compostos</strong> (fator multiplicativo (1 + i)ᵗ)."]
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
              "<strong>Fundamentos:</strong> Soma dos ângulos internos = <strong>180°</strong>. Condição de existência: qualquer lado é menor que a soma dos outros dois.",
              "<strong>Triângulo Retângulo (Ângulo de 90°):</strong><br>• <em>Pitágoras:</em> a² = b² + c² (clássicos: <strong>3–4–5</strong> e <strong>5–12–13</strong>).<br>• <em>Relações Métricas:</em> h² = m · n | b² = a · m | c² = a · n | a · h = b · c.<br>• <em>Trigonometria (SOH-CAH-TOA):</em> sen = Oposto/Hip | cos = Adjacente/Hip | tg = Oposto/Adjacente.",
              "<strong>Triângulo Equilátero (3 lados = L, ângulos = 60°):</strong><br>• Altura: <strong>h = L√3 / 2</strong> | Área: <strong>A = L²√3 / 4</strong>."
            ],
            formula: "Área Geral do Triângulo: A = (b · h) / 2  |  Com ângulo α: A = (a · b · sen α) / 2"
          },
          {
            title: "Quadriláteros & Hexágono Regular (Tabela de Áreas)",
            tone: "tone-emerald",
            fullWidth: true,
            table: [
              ["Figura", "Características Principais", "Fórmula da Área"],
              ["<strong>Retângulo</strong>", "4 ângulos de 90°; lados opostos iguais.", "A = b · h"],
              ["<strong>Quadrado</strong>", "4 lados iguais (L) e 4 ângulos de 90°; diagonal d = L√2.", "A = L²"],
              ["<strong>Paralelogramo</strong>", "Lados opostos paralelos e iguais.", "A = b · h"],
              ["<strong>Losango</strong>", "4 lados iguais; diagonais perpendiculares (D e d).", "A = (D · d) / 2"],
              ["<strong>Trapézio</strong>", "1 par de lados paralelos: Base maior (B) e menor (b).", "A = (B + b) · h / 2"],
              ["<strong>Hexágono Regular</strong>", "Formado exatamente por <strong>6 triângulos equiláteros</strong>!", "A = 6 · (L²√3 / 4) = 3L²√3 / 2"]
            ]
          },
          {
            title: "Circunferência, Círculo, Arco e Setor Circular",
            tone: "tone-amber",
            items: [
              "<strong>Comprimento da Circunferência (Borda):</strong> <strong>C = 2 · π · R</strong> (lembre-se: diâmetro D = 2R).",
              "<strong>Área do Círculo (Interior):</strong> <strong>A = π · R²</strong>.",
              "<strong>Arco & Setor Circular (Regra de Três com 360°!):</strong><br>• Comprimento do arco de ângulo α: <strong>L_arco = (α / 360°) · 2πR</strong>.<br>• Área do setor circular ('fatia de pizza'): <strong>A_setor = (α / 360°) · πR²</strong>."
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
              "<strong>Relação de Euler (Poliedros Convexos):</strong> <strong>V + F = A + 2</strong> (Vértices + Faces = Arestas + 2). Contagem de arestas: cada aresta pertence a 2 faces ⇒ 2A = soma dos lados de todas as faces.",
              "<strong>Os 5 Poliedros Regulares (Sólidos de Platão):</strong> Todas as faces são polígonos regulares idênticos — <em>Tetraedro</em> (4 triângulos), <em>Hexaedro/Cubo</em> (6 quadrados), <em>Octaedro</em> (8 triângulos), <em>Dodecaedro</em> (12 pentágonos) e <em>Icosaedro</em> (20 triângulos)."
            ]
          },
          {
            title: "Fórmulas de Volume & Área dos Sólidos (Campeão no ENEM!)",
            tone: "tone-indigo",
            fullWidth: true,
            items: [
              "<strong>Macete Geral de Volumes:</strong> Sólidos 'retos' (duas bases iguais: Prismas e Cilindros) ⇒ <strong>V = A_base · h</strong>. Sólidos 'com ponta' (Pirâmides e Cones) ⇒ <strong>V = (A_base · h) / 3</strong>!"
            ],
            table: [
              ["Sólido", "Volume (V)", "Área Total / Detalhe Importante"],
              ["<strong>Cubo</strong> (aresta a)", "V = a³", "A_total = 6a² | Diagonal do cubo: D = a√3"],
              ["<strong>Paralelepípedo</strong> (a, b, c)", "V = a · b · c", "A_total = 2(ab + ac + bc) | Diagonal: D = √(a² + b² + c²)"],
              ["<strong>Prisma Qualquer</strong>", "V = A_base · h", "A_total = 2·A_base + A_lateral"],
              ["<strong>Cilindro</strong> (raio R, altura h)", "V = π · R² · h", "A_lateral = 2πRh (retângulo planificado!) | A_total = 2πR² + 2πRh"],
              ["<strong>Pirâmide</strong>", "V = (A_base · h) / 3", "Atenção ao apótema da pirâmide (g): g² = h² + a_base²"],
              ["<strong>Cone</strong> (raio R, altura h)", "V = (π · R² · h) / 3", "Geratriz (g): g² = h² + R² | A_lateral = π·R·g"],
              ["<strong>Esfera</strong> (raio R)", "V = (4/3) · π · R³", "Área da superfície esférica: A = 4 · π · R²"]
            ]
          },
          {
            title: "Planificação de Sólidos & Projeção Ortogonal (Clássicos do ENEM!)",
            tone: "tone-pink",
            items: [
              "<strong>Planificação de Sólidos:</strong> É 'abrir' o sólido 3D em uma folha plana.<br>• <em>Cilindro:</em> 1 retângulo (largura = 2πR) + 2 círculos.<br>• <em>Cone:</em> 1 setor circular (raio = geratriz g) + 1 círculo.<br>• <em>Cubo:</em> 6 quadrados (faces opostas nunca dividem aresta!).",
              "<strong>Projeção Ortogonal:</strong> É a <strong>'sombra' exata</strong> de um objeto ou trajetória projetada a <strong>90°</strong> sobre um plano (como o chão ou uma parede).<br>• Movimento <em>vertical</em> (subir/descer) projetado no chão vira apenas um <strong>ponto</strong>!<br>• Movimento <em>circular horizontal</em> projetado no chão vira uma circunferência; projetado na parede lateral vira um <strong>segmento de reta</strong>."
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
              ["<strong>Média Aritmética Simples</strong>", "Soma todos os valores e divide pela quantidade (n).", "É muito sensível a valores extremos (um único valor altíssimo puxa a média para cima)."],
              ["<strong>Média Ponderada</strong>", "Multiplica cada valor pelo seu <strong>peso</strong> e divide pela <strong>soma dos pesos</strong>.", "Cuidado: nunca divida pela quantidade de itens — divida sempre pela soma dos pesos!"],
              ["<strong>Mediana (Md)</strong>", "<strong>1º:</strong> Coloque os dados em ordem (rol)!<br>• <em>n ímpar:</em> termo exato do meio.<br>• <em>n par:</em> média dos dois termos centrais.", "<strong>Erro nº 1:</strong> tentar achar a mediana sem ordenar os dados antes!"],
              ["<strong>Moda (Mo)</strong>", "Valor que aparece com <strong>maior frequência</strong> (o que mais se repete).", "Em tabelas/gráficos de frequência, olhe qual valor tem a barra mais alta (não confunda o valor com a frequência!)."]
            ]
          },
          {
            title: "Noção de Dispersão (Regularidade dos Dados)",
            tone: "tone-lilac",
            items: [
              "<strong>Variância e Desvio Padrão (DP):</strong> Medem o quanto os dados estão <strong>espalhados</strong> em torno da média.",
              "<strong>Leitura Rápida no ENEM:</strong><br>• <strong>Menor Desvio Padrão</strong> ⇒ dados mais próximos da média (equipe/máquina <strong>mais regular, homogênea e confiável</strong>).<br>• <strong>Maior Desvio Padrão</strong> ⇒ dados muito distantes da média (<strong>irregular / heterogênea</strong>)."
            ]
          },
          {
            title: "Interpretação de Gráficos (Checklist Anti-Erro)",
            tone: "tone-amber",
            items: [
              "<strong>1. Leia Título, Eixos e Unidades:</strong> Confira se o eixo está em <em>milhares</em>, <em>milhões</em>, <em>%</em> ou valores absolutos.",
              "<strong>2. Atenção à Escala dos Eixos:</strong> Verifique se o eixo Y começa no 0 ou se há cortes que exageram visualmente pequenas diferenças.",
              "<strong>3. Gráficos de Setores (Pizza):</strong> Relacionam porcentagem com ângulo central — lembre-se de que <strong>100% = 360°</strong> (logo, 1% = 3,6°).",
              "<strong>4. Taxa vs. Quantidade:</strong> Uma queda na <em>taxa de crescimento</em> positiva não significa que o total diminuiu — significa apenas que cresceu mais devagar!"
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
