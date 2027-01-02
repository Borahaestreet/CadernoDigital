/* ============================================================================
   CADERNO DIGITAL - BANCO CENTRAL DO BRASIL (BCB 2026 • BANCA FGV)
   Arquivo: app.js (Conteúdo fiel às apostilas anexadas, mantendo o design)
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
    subtitle: 'Compreensão e Interpretação • Tipologia e Gêneros • Ortografia • Coesão e Coerência • Morfossintaxe • Reescrita de Frases',
    discipline: 'Língua Portuguesa (Padrão FGV)',
    level: 'Conhecimentos Gerais',
    estimatedTime: '65 min de leitura ativa',
    fgvWeight: 'Diferente de bancas que cobram apenas a regra gramatical seca, a Fundação Getulio Vargas (FGV) é famosa por cobrar semântica, lógica textual e interpretação refinada dentro das questões de gramática.',
    intro: `
      <p class="leading-relaxed text-[#432f2e]/90">
        CONCURSO BANCO CENTRAL DO BRASIL (BCB 2026) — TÉCNICO (SUPORTE TÉCNICO ADMINISTRATIVO). <span class="term-hl">Foco da Banca (FGV):</span> Ela costuma pedir que você avalie a alteração de sentido ao trocar um conectivo, a diferença de significado causada pela mudança de posição de um adjetivo ou de uma vírgula, e o uso preciso de tempos verbais. Fique atenta aos quadros de Ponto de Atenção (FGV).
      </p>
    `,
    sections: [
      {
        id: 'b1-sec1',
        heading: '1. Compreensão e Interpretação de Textos e Tipologia Textual',
        body: `
          <p class="text-[#432f2e]/90">A FGV cobra muito a diferença entre o que o texto diz literalmente (compreensão) e o que se pode deduzir logicamente a partir dele (interpretação).</p>
          <div class="overflow-x-auto rounded-xl border border-[#432f2e]/20">
            <table class="w-full text-left border-collapse text-xs sm:text-sm">
              <thead><tr class="bg-[#432f2e] text-[#feefb8]"><th class="p-3">Conceito</th><th class="p-3">Definição e Como a FGV Cobra</th></tr></thead>
              <tbody class="divide-y divide-[#432f2e]/15 text-[#432f2e]">
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">Compreensão</td><td class="p-3">Informações explícitas no texto. Expressões-chave no enunciado: "Segundo o texto...", "O autor afirma que...", "Depreende-se literalmente...".</td></tr>
                <tr class="bg-[#f7f2e4]"><td class="p-3 font-extrabold">Interpretação</td><td class="p-3">Conclusões lógicas que vão além da superfície do texto, mas sem inventar fatos. Expressões-chave: "Infere-se do texto...", "Conclui-se que...", "O texto permite deduzir...".</td></tr>
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">Extrapolação</td><td class="p-3">Erro clássico em alternativas erradas: afirma algo que pode até ser verdade no mundo real, mas não está sustentado pelo texto.</td></tr>
                <tr class="bg-[#f7f2e4]"><td class="p-3 font-extrabold">Redução / Contradição</td><td class="p-3">A alternativa restringe demais a ideia do texto (ex.: troca "alguns" por "todos") ou diz o oposto do que o autor defendeu.</td></tr>
              </tbody>
            </table>
          </div>
          <p class="text-[#432f2e]/90 font-bold mt-2">Tipos Textuais (Predominância)</p>
          <ul class="space-y-1.5 text-[#432f2e]/90 list-disc list-inside">
            <li>Narrativo: Sequência de ações no tempo e no espaço, com personagens e narrador (verbos no pretérito perfeito e imperfeito).</li>
            <li>Descritivo: Retrato de pessoas, objetos, lugares ou sensações (predomínio de adjetivos e verbos de estado no presente ou pretérito imperfeito).</li>
            <li>Dissertativo-Expositivo: Apresenta informações, conceitos e explicações de forma neutra e objetiva.</li>
            <li>Dissertativo-Argumentativo: Defende um ponto de vista (tese) com argumentos e provas para convencer o leitor.</li>
            <li>Injuntivo: Dá ordens, instruções ou conselhos (manuais, receitas, leis; verbos no imperativo ou infinitivo).</li>
          </ul>
        `
      },
      {
        id: 'b1-sec2',
        heading: '2. Coesão Textual e Conectores (Relações Lógico-Semânticas)',
        body: `
          <p class="text-[#432f2e]/90">A coesão pode ser referencial (retomada de termos por pronomes, sinônimos ou elipse) ou sequencial (ligação lógica entre frases e parágrafos por meio de conjunções e preposições).</p>
          <div class="overflow-x-auto rounded-xl border border-[#432f2e]/20">
            <table class="w-full text-left border-collapse text-xs sm:text-sm">
              <thead><tr class="bg-[#432f2e] text-[#feefb8]"><th class="p-3">Relação Lógica</th><th class="p-3">Principais Conectores</th><th class="p-3">Exemplo / Dica FGV</th></tr></thead>
              <tbody class="divide-y divide-[#432f2e]/15 text-[#432f2e]">
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">Adversidade / Oposição</td><td class="p-3">Mas, porém, contudo, todavia, entretanto, no entanto.</td><td class="p-3">Ligam ideias opostas, dando ênfase à segunda ideia.</td></tr>
                <tr class="bg-[#f7f2e4]"><td class="p-3 font-extrabold">Concessão</td><td class="p-3">Embora, ainda que, mesmo que, apesar de, conquanto, posto que.</td><td class="p-3">Admitem uma objeção, mas não impedem a ação principal (dão ênfase à oração principal).</td></tr>
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">Causa</td><td class="p-3">Porque, visto que, já que, uma vez que, como (no início da frase).</td><td class="p-3">Indica o motivo/origem do fato.</td></tr>
                <tr class="bg-[#f7f2e4]"><td class="p-3 font-extrabold">Consequência</td><td class="p-3">De modo que, de forma que, tanto que, tamanho... que.</td><td class="p-3">Indica o resultado/efeito da causa.</td></tr>
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">Condição</td><td class="p-3">Se, caso, desde que, contanto que, a menos que.</td><td class="p-3">Impõe uma hipótese necessária para algo ocorrer.</td></tr>
                <tr class="bg-[#f7f2e4]"><td class="p-3 font-extrabold">Finalidade</td><td class="p-3">Para que, a fim de que, com o intuito de.</td><td class="p-3">Indica o objetivo da ação.</td></tr>
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">Proporção</td><td class="p-3">À medida que, à proporção que, quanto mais... mais.</td><td class="p-3">Fatos simultâneos que aumentam ou diminuem juntos.</td></tr>
                <tr class="bg-[#f7f2e4]"><td class="p-3 font-extrabold">Conformidade</td><td class="p-3">Conforme, segundo, consoante, de acordo com.</td><td class="p-3">Indica acordo ou referência a uma regra/autor.</td></tr>
              </tbody>
            </table>
          </div>
          <p class="text-[#432f2e]/90 font-bold mt-2">Uso de "Onde" x "Em que" x "Aonde"</p>
          <ul class="space-y-1 text-[#432f2e]/90 list-disc list-inside">
            <li>Onde: Apenas para lugar físico estático ("A agência onde trabalho").</li>
            <li>Aonde: Apenas para lugar físico com ideia de movimento/destino — verbo que pede preposição a ("A cidade aonde fui").</li>
            <li>Em que / No qual: Para situações abstratas, tempo, documentos ou ideias ("O momento em que vivemos", "O edital em que consta a regra").</li>
          </ul>
        `
      },
      {
        id: 'b1-sec3',
        heading: '3. Ortografia Oficial e Emprego de Tempos e Modos Verbais',
        body: `
          <ul class="space-y-1.5 text-[#432f2e]/90 list-disc list-inside">
            <li>Presente do Indicativo: Fato atual, verdade universal ou ação habitual.</li>
            <li>Pretérito Perfeito: Ação concluída no passado ("Ele entregou o relatório ontem").</li>
            <li>Pretérito Imperfeito: Ação contínua, inacabada ou habitual no passado ("Ele estudava todas as manhãs").</li>
            <li>Pretérito Mais-que-perfeito: Passado anterior a outro passado ("Quando cheguei, ele já saíra / tinha saído").</li>
            <li>Futuro do Pretérito: Ação futura em relação a um passado ou hipótese dependente de condição ("Se estudasse mais, passaria").</li>
            <li>Modo Subjuntivo: Expressa dúvida, hipótese, desejo ou possibilidade ("Talvez ele venha" / "Se ele viesse").</li>
            <li>Correlação Verbal: A FGV cobra se os tempos verbais combinam logicamente: Se eu tivesse tempo, faria o curso. (Pretérito Imperfeito do Subjuntivo + Futuro do Pretérito). Quando eu tiver tempo, farei o curso. (Futuro do Subjuntivo + Futuro do Presente).</li>
          </ul>
        `
      },
      {
        id: 'b1-sec4',
        heading: '4. Morfossintaxe: Classes de Palavras, Pontuação e Colocação Pronominal',
        body: `
          <p class="text-[#432f2e]/90 font-bold">A. Classes de Palavras e Semântica</p>
          <ul class="space-y-1.5 text-[#432f2e]/90 list-disc list-inside">
            <li>Posição do Adjetivo: A FGV adora perguntar quando a troca de posição do adjetivo altera o sentido: "Funcionário grande" (estatura física) ≠ "Grande funcionário" (excelente, admirável); "Homem pobre" (sem dinheiro) ≠ "Pobre homem" (coitado, digno de pena).</li>
            <li>Termo "QUE": Pronome relativo (pode ser trocado por o qual/a qual) ou Conjunção integrante (introduz oração que pode ser trocada por "ISSO").</li>
            <li>Termo "SE": Partícula apassivadora (com verbo transitivo direto → permite voz passiva: "Vendem-se casas" = Casas são vendidas) ou Índice de indeterminação do sujeito (com verbo transitivo indireto, intransitivo ou de ligação: verbo fica sempre no singular: "Precisa-se de técnicos").</li>
          </ul>
          <p class="text-[#432f2e]/90 font-bold mt-2">B. Pontuação (Vírgula)</p>
          <ul class="space-y-1.5 text-[#432f2e]/90 list-disc list-inside">
            <li>Regra de Ouro: Não se separa com vírgula única o sujeito do verbo nem o verbo do complemento.</li>
            <li>Oração Adjetiva Restritiva (sem vírgula): Limita o sentido. "Os servidores que fizeram greve tiveram desconto." (Apenas os que fizeram greve).</li>
            <li>Oração Adjetiva Explicativa (com vírgulas): Generaliza e explica. "Os servidores, que fizeram greve, tiveram desconto." (Todos os servidores fizeram greve e todos tiveram desconto).</li>
          </ul>
          <p class="text-[#432f2e]/90 font-bold mt-2">C. Concordância Verbal e Nominal</p>
          <ul class="space-y-1.5 text-[#432f2e]/90 list-disc list-inside">
            <li>Verbos Impessoais (sempre no singular): Haver no sentido de existir, ocorrer ou tempo decorrido ("Havia muitos candidatos na sala"; "Faz dois anos") e Fazer indicando tempo decorrido ou fenômeno natural.</li>
            <li>Verbo "Existir": É pessoal e concorda normalmente com o sujeito ("Existiam muitos candidatos").</li>
            <li>Expressões Partitivas: "A maioria dos candidatos aprovou / aprovaram" (ambas aceitas).</li>
          </ul>
          <p class="text-[#432f2e]/90 font-bold mt-2">D. Regência Verbal e Emprego da Crase</p>
          <div class="overflow-x-auto rounded-xl border border-[#432f2e]/20">
            <table class="w-full text-left border-collapse text-xs sm:text-sm">
              <thead><tr class="bg-[#432f2e] text-[#feefb8]"><th class="p-3">Verbo</th><th class="p-3">Regência e Sentido</th></tr></thead>
              <tbody class="divide-y divide-[#432f2e]/15 text-[#432f2e]">
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">Assistir</td><td class="p-3">Ver/presenciar: Transitivo indireto (pede a): "Assistir ao filme". Ajudar: Transitivo direto: "Assistir o paciente".</td></tr>
                <tr class="bg-[#f7f2e4]"><td class="p-3 font-extrabold">Aspirar</td><td class="p-3">Desejar: Transitivo indireto (pede a): "Aspirar ao cargo". Respirar: Transitivo direto: "Aspirar o pó".</td></tr>
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">Visar</td><td class="p-3">Objetivar/ter em vista: Transitivo indireto (pede a): "Visar à aprovação". Mirar/rubricar: Transitivo direto.</td></tr>
                <tr class="bg-[#f7f2e4]"><td class="p-3 font-extrabold">Obedecer / Desobedecer</td><td class="p-3">Sempre transitivo indireto (pede a): "Obedecer às regras".</td></tr>
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">Preferir</td><td class="p-3">Prefere-se algo a outra coisa (não use "do que" nem "mais").</td></tr>
              </tbody>
            </table>
          </div>
          <ul class="mt-2 space-y-1.5 text-[#432f2e]/90 list-disc list-inside">
            <li>Crase obrigatória: Antes de palavras femininas determinadas que aceitem artigo, em locuções adverbiais/prepositivas/conjuntivas femininas (às vezes, à medida que, à noite) e na indicação de horas exatas (às 8h).</li>
            <li>Crase proibida: Antes de verbos, palavras masculinas, pronomes indefinidos/pessoais/tratamento (exceto senhora/senhorita), e em "a" no singular antes de palavra no plural ("a pessoas").</li>
            <li>Crase facultativa: Antes de pronomes possessivos femininos no singular ("à minha mãe" / "a minha mãe"), nomes próprios femininos e após a preposição "até" ("até a praia" / "até à praia").</li>
          </ul>
          <p class="text-[#432f2e]/90 font-bold mt-2">E. Colocação Pronominal (Próclise, Mesóclise e Ênclise)</p>
          <ul class="space-y-1.5 text-[#432f2e]/90 list-disc list-inside">
            <li>Próclise (antes do verbo): Obrigatória diante de palavras atrativas: negação (não, nunca), advérbios sem vírgula (já, sempre), pronomes relativos/indefinidos/demonstrativos (que, tudo, alguém) e conjunções subordinativas (embora, quando, se).</li>
            <li>Ênclise (depois do verbo): Regra geral quando não há fator atrativo, e obrigatória no início de frase ou após vírgula/pausa.</li>
            <li>Proibições absolutas: Nunca inicie frase com pronome oblíquo ("Me dê" está errado) e nunca use ênclise em verbos no futuro ou no particípio.</li>
          </ul>
        `
      },
      {
        id: 'b1-sec5',
        heading: '5. Reescrita de Frases e Parágrafos',
        body: `
          <p class="text-[#432f2e]/90">Para acertar questões de reescrita na FGV, faça sempre um duplo checklist na alternativa:</p>
          <ul class="space-y-1.5 text-[#432f2e]/90 list-disc list-inside">
            <li>1. Correção gramatical: A nova frase respeita pontuação, crase, regência, concordância e colocação pronominal?</li>
            <li>2. Manutenção do sentido original: O sentido lógico (causa, oposição, tempo, ênfase) continuou exatamente igual? (Ex.: trocar "embora" por "mas" exige inverter a posição das orações para manter o sentido).</li>
          </ul>
        `
      }
    ],
    svgDiagramTitle: 'Ponto de Atenção (FGV) • Língua Portuguesa',
    svgDiagram: `<svg viewBox="0 0 840 110" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e]"><text x="420" y="48" text-anchor="middle" fill="#feefb8" font-size="13" font-weight="800">A FGV adora misturar ironia, ambiguidade e sentido figurado.</text><text x="420" y="76" text-anchor="middle" fill="#c4dae8" font-size="12" font-weight="700">"posto que" = concessão ("embora") • "à medida que" = proporção • "na medida em que" = causa</text></svg>`,
    fgvTraps: [
      'Ponto de Atenção (FGV): A FGV adora misturar ironia, ambiguidade e sentido figurado. Se uma alternativa parecer "óbvia demais", releia o trecho para checar se o autor não está usando uma metáfora, uma metonímia ou ironizando a opinião de terceiros.',
      'Ponto de Atenção (FGV): Cuidado com o conector "posto que" (na norma culta exigida pela FGV, ele tem valor concessivo, equivalente a "embora", e não causal). Também não confunda "à medida que" (proporção) com "na medida em que" (causa = "visto que").'
    ],
    quiz: [
      { question: '1. (Interpretação / Sentido) Assinale a alternativa em que a troca de posição do adjetivo sublinhado altera o sentido da expressão.', options: ['A) Uma excelente profissional / Uma profissional excelente.', 'B) Um velho amigo / Um amigo velho.', 'C) Uma decisão urgente / Uma urgente decisão.', 'D) Um documento oficial / Um oficial documento.'], correctIndex: 1, explanation: '1. B. "Velho amigo" significa amigo de longa data (amizade antiga); "amigo velho" refere-se à idade avançada da pessoa.' },
      { question: '2. (Conectores) Na frase "O edital foi publicado; todavia, o prazo de inscrições ainda não foi aberto", o conector sublinhado pode ser substituído, sem alteração de sentido nem de correção gramatical, por:', options: ['A) porquanto.', 'B) conquanto.', 'C) entretanto.', 'D) portanto.'], correctIndex: 2, explanation: '2. C. "Todavia" é conjunção adversativa (oposição), equivalente a "entretanto". (Porquanto = causa; conquanto = concessão; portanto/por conseguinte = conclusão).' },
      { question: '3. (Concordância / Regência) Assinale a frase inteiramente correta segundo a norma culta.', options: ['A) Haviam muitos candidatos aguardando à abertura dos portões.', 'B) Fazem dois anos que ele aspira o cargo de técnico.', 'C) Prefiro estudar teoria do que resolver questões antigas.', 'D) Obedecer às normas do edital é indispensável à aprovação.'], correctIndex: 3, explanation: '3. D. "Obedecer" exige a preposição "a" (obedecer às normas) e "indispensável" também (indispensável à aprovação). Erros das demais: A) Havia (impessoal) e a abertura; B) Faz dois anos e aspira ao cargo; C) Prefiro estudar teoria a resolver; E) Devem existir soluções.' },
      { question: '4. (Crase / Uso do "onde") Assinale a opção em que o uso dos termos destacados está adequado.', options: ['A) A prova onde houve mais erros foi a de matemática.', 'B) Refiro-me à pessoas que estudam diariamente.', 'C) Dirigi-me à sala aonde seriam aplicadas as provas.', 'D) O momento em que vivemos exige dedicação à leitura.'], correctIndex: 3, explanation: '4. D. "Momento em que" (não se usa onde para tempo) e crase obrigatória antes de "leitura" (termo feminino determinado). Erros: A) em que; B) a pessoas (singular antes de plural); C) onde (verbo ser não indica destino); E) sem crase antes de pronome pessoal (a ela).' },
      { question: '5. (Colocação Pronominal e Pontuação) Indique a alternativa correta quanto à colocação pronominal e ao emprego da vírgula.', options: ['A) Me informaram que, o resultado sairá amanhã.', 'B) Não se deve deixar a revisão para a última hora.', 'C) Os candidatos, que chegaram atrasados perderam a prova.', 'D) Embora esforçasse-se muito, não atingiu a nota mínima.'], correctIndex: 1, explanation: '5. B. A palavra negativa "Não" atrai o pronome "se" para antes do verbo (próclise obrigatória). Erros: A) Início com pronome oblíquo e vírgula entre conjunção e sujeito; C) Vírgula única separando oração adjetiva; D) Conjunção subordinativa "Embora" exige próclise (se esforçasse); E) Vírgula deve vir antes de "porém" e também depois.' }
    ]
  },
  {
    id: 'bcb-b2-tecnologia',
    group: 'basicos',
    stepNumber: 'B2',
    moduleTitle: 'Módulo I • Geral 02',
    shortTitle: 'Letramento em Tecnologia',
    subtitle: 'Banco de Dados • SQL e NoSQL • Segurança da Informação • LGPD • Inteligência Artificial e LLMs',
    discipline: 'Letramento em Tecnologia (Padrão FGV)',
    level: 'Conhecimentos Gerais',
    estimatedTime: '60 min de leitura ativa',
    fgvWeight: 'Esta matéria vale 10 pontos em Conhecimentos Gerais (mesmo peso de Língua Portuguesa!).',
    intro: `
      <p class="leading-relaxed text-[#432f2e]/90">
        CONCURSO BANCO CENTRAL DO BRASIL (BCB 2026) — TÉCNICO (SUPORTE TÉCNICO ADMINISTRATIVO). <span class="term-hl">Foco da Banca (FGV):</span> A FGV costuma cobrar conceitos aplicados a situações reais do ambiente corporativo e público: diferenciar chave primária de estrangeira, comandos básicos de SQL, os pilares da Tríade CID, tipos de ataques cibernéticos (phishing, ransomware) e as limitações práticas da IA Generativa (alucinações e vieses algorítmicos).
      </p>
    `,
    sections: [
      {
        id: 'b2-sec1',
        heading: '1. Noções Básicas de Banco de Dados',
        body: `
          <p class="text-[#432f2e]/90">Um Banco de Dados (BD) é uma coleção organizada de dados inter-relacionados. O SGBD (Sistema Gerenciador de Banco de Dados) é o software responsável por criar, gerenciar, consultar, proteger e garantir a integridade desses dados (ex.: PostgreSQL, MySQL, Oracle, SQL Server).</p>
          <ul class="space-y-1.5 text-[#432f2e]/90 list-disc list-inside">
            <li>Tabela (Entidade/Relação): Estrutura que armazena os dados sobre um assunto (ex.: tabela Servidores).</li>
            <li>Registro (Linha / Tupla): Cada entrada individual na tabela (ex.: os dados de um único servidor).</li>
            <li>Campo (Coluna / Atributo): Cada característica específica armazenada (ex.: CPF, Nome, Cargo).</li>
            <li>Cardinalidade: Define a quantidade de associações entre entidades: 1:1 (um para um), 1:N (um para muitos) e N:N (muitos para muitos).</li>
          </ul>
          <div class="overflow-x-auto rounded-xl border border-[#432f2e]/20 mt-3">
            <table class="w-full text-left border-collapse text-xs sm:text-sm">
              <thead><tr class="bg-[#432f2e] text-[#feefb8]"><th class="p-3">Conceito-Chave</th><th class="p-3">Definição e Regra para a Prova</th></tr></thead>
              <tbody class="divide-y divide-[#432f2e]/15 text-[#432f2e]">
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">Chave Primária (PK)</td><td class="p-3">Identifica de forma única cada registro em uma tabela. Não pode se repetir nem aceitar valor nulo (NOT NULL). Ex.: CPF ou Matrícula.</td></tr>
                <tr class="bg-[#f7f2e4]"><td class="p-3 font-extrabold">Chave Estrangeira (FK)</td><td class="p-3">Coluna em uma tabela que faz referência à chave primária de outra tabela, criando o relacionamento entre elas. Pode se repetir e aceitar valor nulo.</td></tr>
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">Integridade Referencial</td><td class="p-3">Garante que uma chave estrangeira aponte sempre para um registro existente na tabela de origem (impede registros "órfãos").</td></tr>
                <tr class="bg-[#f7f2e4]"><td class="p-3 font-extrabold">Normalização</td><td class="p-3">Técnica de organizar tabelas para reduzir a redundância (repetição desnecessária) e evitar anomalias de inserção, atualização e exclusão.</td></tr>
              </tbody>
            </table>
          </div>
          <p class="text-[#432f2e]/90 font-bold mt-3">B. Linguagem SQL (Operações Básicas - CRUD)</p>
          <ul class="space-y-1.5 text-[#432f2e]/90 list-disc list-inside">
            <li>SELECT: Consulta (leitura) de dados nas tabelas (ex.: SELECT nome FROM servidores WHERE setor = 'TI';).</li>
            <li>INSERT: Inclusão de novos registros em uma tabela.</li>
            <li>UPDATE: Atualização de registros existentes (sempre com cuidado na cláusula WHERE!).</li>
            <li>DELETE: Exclusão de registros de uma tabela.</li>
          </ul>
          <p class="text-[#432f2e]/90 font-bold mt-3">C. Bancos Relacionais (SQL) vs. Não Relacionais (NoSQL)</p>
          <div class="overflow-x-auto rounded-xl border border-[#432f2e]/20">
            <table class="w-full text-left border-collapse text-xs sm:text-sm">
              <thead><tr class="bg-[#432f2e] text-[#feefb8]"><th class="p-3">Critério</th><th class="p-3">Relacional (SQL)</th><th class="p-3">Não Relacional (NoSQL)</th></tr></thead>
              <tbody class="divide-y divide-[#432f2e]/15 text-[#432f2e]">
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">Estrutura</td><td class="p-3">Tabelas rígidas com linhas e colunas (esquema fixo).</td><td class="p-3">Flexível: documentos (JSON), chave-valor, colunas largas ou grafos.</td></tr>
                <tr class="bg-[#f7f2e4]"><td class="p-3 font-extrabold">Escalabilidade</td><td class="p-3">Principalmente vertical (mais CPU/RAM no mesmo servidor).</td><td class="p-3">Principalmente horizontal (vários servidores em cluster).</td></tr>
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">Uso Típico</td><td class="p-3">Sistemas bancários, financeiros e transações estruturadas (foco em consistência).</td><td class="p-3">Big Data, redes sociais, grandes volumes de dados não estruturados.</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: 'b2-sec2',
        heading: '2. Segurança da Informação e LGPD',
        body: `
          <p class="text-[#432f2e]/90">A segurança da informação busca proteger os ativos informacionais contra acessos indevidos, alterações não autorizadas e indisponibilidade.</p>
          <ul class="space-y-1.5 text-[#432f2e]/90 list-disc list-inside">
            <li>Confidencialidade: Garante que a informação seja acessada apenas por pessoas autorizadas (ex.: criptografia, senhas).</li>
            <li>Integridade: Garante que a informação não foi alterada ou destruída de forma indevida (ex.: hash, assinatura digital).</li>
            <li>Disponibilidade: Garante que a informação esteja acessível sempre que o usuário autorizado precisar (ex.: backup, redundância).</li>
            <li>Autenticação vs. Autorização: Autenticação prova quem você é (senha, biometria, MFA/múltiplo fator). Autorização define o que você pode fazer (permissões e privilégios).</li>
          </ul>
          <div class="overflow-x-auto rounded-xl border border-[#432f2e]/20 mt-3">
            <table class="w-full text-left border-collapse text-xs sm:text-sm">
              <thead><tr class="bg-[#432f2e] text-[#feefb8]"><th class="p-3">Ameaça / Recurso</th><th class="p-3">Como Funciona na Prática</th></tr></thead>
              <tbody class="divide-y divide-[#432f2e]/15 text-[#432f2e]">
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">Malware</td><td class="p-3">Termo genérico para qualquer software malicioso (vírus, worm, cavalo de troia/trojan, spyware).</td></tr>
                <tr class="bg-[#f7f2e4]"><td class="p-3 font-extrabold">Ransomware</td><td class="p-3">Malware que sequestra e criptografa os dados da vítima, exigindo pagamento de resgate para liberá-los.</td></tr>
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">Phishing / Engenharia Social</td><td class="p-3">Manipulação psicológica (e-mails, SMS, ligações falsas) para enganar o usuário e fazê-lo entregar senhas, dados ou clicar em links maliciosos.</td></tr>
                <tr class="bg-[#f7f2e4]"><td class="p-3 font-extrabold">Firewall vs. Antivírus</td><td class="p-3">O firewall controla/filtra o tráfego de rede (porta de entrada). O antivírus detecta, bloqueia e remove códigos maliciosos no dispositivo.</td></tr>
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">Criptografia e Backup</td><td class="p-3">Criptografia codifica dados para garantir confidencialidade. Backup (cópia de segurança) garante disponibilidade e recuperação após falhas ou ataques.</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: 'b2-sec3',
        heading: '3. Inteligência Artificial (IA) e Modelos Generativos',
        body: `
          <ul class="space-y-1.5 text-[#432f2e]/90 list-disc list-inside">
            <li>Hierarquia da IA: IA é o campo amplo de sistemas que simulam inteligência humana → Machine Learning (Aprendizado de Máquina) é o subcampo em que sistemas aprendem padrões a partir de dados → Deep Learning (Aprendizado Profundo) é o subcampo de ML baseado em redes neurais artificiais com várias camadas.</li>
          </ul>
          <div class="overflow-x-auto rounded-xl border border-[#432f2e]/20 mt-3">
            <table class="w-full text-left border-collapse text-xs sm:text-sm">
              <thead><tr class="bg-[#432f2e] text-[#feefb8]"><th class="p-3">Tipo de Aprendizado</th><th class="p-3">Definição e Exemplo Prático</th></tr></thead>
              <tbody class="divide-y divide-[#432f2e]/15 text-[#432f2e]">
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">Supervisionado</td><td class="p-3">Treinado com dados rotulados (entrada + resposta correta). Ex.: classificação de e-mails como spam ou não spam; previsão de inadimplência.</td></tr>
                <tr class="bg-[#f7f2e4]"><td class="p-3 font-extrabold">Não Supervisionado</td><td class="p-3">Treinado com dados não rotulados; o modelo busca padrões e agrupamentos (clustering) sozinho. Ex.: segmentação de clientes.</td></tr>
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">Por Reforço</td><td class="p-3">Aprende por tentativa e erro em um ambiente, recebendo recompensas ou penalidades. Ex.: IA jogando xadrez ou dirigindo veículos autônomos.</td></tr>
              </tbody>
            </table>
          </div>
          <p class="text-[#432f2e]/90 font-bold mt-3">A. Dados de Treinamento, Validação e Teste</p>
          <ul class="space-y-1 text-[#432f2e]/90 list-disc list-inside">
            <li>Treinamento: Conjunto usado para o modelo aprender os padrões.</li>
            <li>Validação: Usado para ajustar hiperparâmetros e evitar overfitting (quando o modelo "decora" os dados de treino e vai mal em dados novos).</li>
            <li>Teste: Conjunto inédito usado no final para medir o desempenho real do modelo.</li>
          </ul>
          <p class="text-[#432f2e]/90 font-bold mt-3">B. IA Generativa, LLMs e Limitações</p>
          <ul class="space-y-1 text-[#432f2e]/90 list-disc list-inside">
            <li>IA Generativa e LLMs: Modelos de Linguagem de Grande Escala (Large Language Models) capazes de gerar texto, código e imagens a partir de instruções chamadas prompts.</li>
            <li>Alucinações: Quando a IA gera informações falsas, inventadas ou incorretas, mas com aparência convincente e fluente.</li>
            <li>Vieses Algorítmicos: Preconceitos ou distorções herdados dos dados históricos usados no treinamento, podendo gerar decisões injustas ou discriminatórias.</li>
            <li>Ética e Supervisão Humana: Toda saída gerada por IA em órgãos públicos exige avaliação crítica, validação e supervisão humana, além de respeito à privacidade e proteção de dados sigilosos.</li>
          </ul>
        `
      }
    ],
    svgDiagramTitle: 'Ponto de Atenção (FGV) • Segurança e LGPD',
    svgDiagram: `<svg viewBox="0 0 840 110" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e]"><text x="420" y="48" text-anchor="middle" fill="#feefb8" font-size="13" font-weight="800">Autenticidade ≠ Integridade ≠ Confidencialidade</text><text x="420" y="76" text-anchor="middle" fill="#c4dae8" font-size="12" font-weight="700">LGPD (Lei nº 13.709/2018): finalidade, adequação, necessidade, transparência e segurança</text></svg>`,
    fgvTraps: [
      'Ponto de Atenção (FGV): Nunca confunda Autenticidade (certeza da origem/autoria) com Integridade (certeza de que não houve alteração) nem com Confidencialidade (sigilo). E lembre-se: na LGPD (Lei nº 13.709/2018), os princípios básicos exigem finalidade, adequação, necessidade (minimização), transparência e segurança no tratamento de dados pessoais.'
    ],
    quiz: [
      { question: '1. (Banco de Dados) Em um banco de dados relacional do Banco Central, a tabela Servidores possui a coluna CPF (única e obrigatória) e a coluna Cod_Departamento (que referencia a tabela Departamentos). Essas duas colunas representam, respectivamente:', options: ['A) Chave estrangeira e chave primária.', 'B) Chave primária e chave estrangeira.', 'C) Chave composta e índice único.', 'D) Atributo multivalorado e chave candidata.'], correctIndex: 1, explanation: '1. B. A coluna que identifica unicamente cada registro na própria tabela (CPF) é a chave primária (PK); a coluna que referencia a chave primária de outra tabela (Cod_Departamento) é a chave estrangeira (FK).' },
      { question: '2. (SQL) Um técnico precisa consultar apenas os nomes dos funcionários lotados no setor \'Auditoria\' em uma tabela chamada Funcionarios. O comando SQL adequado para essa tarefa é:', options: ['A) INSERT nome FROM Funcionarios WHERE setor = \'Auditoria\';', 'B) UPDATE nome IN Funcionarios WHEN setor = \'Auditoria\';', 'C) SELECT nome FROM Funcionarios WHERE setor = \'Auditoria\';', 'D) DELETE nome FROM Funcionarios WHERE setor = \'Auditoria\';'], correctIndex: 2, explanation: '2. C. O comando SELECT é utilizado para consulta/leitura de dados; FROM indica a tabela e WHERE aplica o filtro desejado.' },
      { question: '3. (Segurança da Informação) Um ataque cibernético atingiu os computadores de uma instituição, criptografou todos os arquivos e exibiu uma mensagem na tela exigindo o pagamento em criptomoedas para fornecer a chave de recuperação. Esse tipo de malware é conhecido como:', options: ['A) Phishing.', 'B) Spyware.', 'C) Firewall.', 'D) Ransomware.'], correctIndex: 3, explanation: '3. D. Ransomware é o tipo de malware que sequestra dados por meio de criptografia e cobra resgate (ransom) para devolvê-los.' },
      { question: '4. (Inteligência Artificial) Um modelo de Aprendizado de Máquina é treinado com um grande volume de dados históricos de transações bancárias já marcadas como "legítimas" ou "fraudulentas" para aprender a classificar novas transações. Essa abordagem caracteriza o aprendizado:', options: ['A) não supervisionado.', 'B) por reforço.', 'C) supervisionado.', 'D) generativo puro.'], correctIndex: 2, explanation: '4. C. Como os dados de treinamento possuem rótulos prévios ("legítimas" ou "fraudulentas"), trata-se de aprendizado supervisionado.' },
      { question: '5. (IA Generativa) Ao solicitar a uma ferramenta de IA generativa baseada em LLM um resumo de normas jurídicas, o sistema inventou um número de lei e uma súmula inexistentes, redigindo-os com tom formal e convincente. Esse fenômeno é denominado:', options: ['A) engenharia social.', 'B) alucinação.', 'C) integridade referencial.', 'D) autenticação multifator.'], correctIndex: 1, explanation: '5. B. Quando um LLM gera respostas falsas ou inventadas com aparência plausível, ocorre uma alucinação, motivo pelo qual a supervisão humana é indispensável.' }
    ]
  },
  {
    id: 'bcb-b3-rlm',
    group: 'basicos',
    stepNumber: 'B3',
    moduleTitle: 'Módulo I • Geral 03',
    shortTitle: 'Raciocínio Lógico Matemático',
    subtitle: 'Lógica Proposicional • Equivalências e Negações • Argumentação • Combinatória e Probabilidade • Estatística • Matemática Financeira',
    discipline: 'Raciocínio Lógico Matemático (Padrão FGV)',
    level: 'Conhecimentos Gerais',
    estimatedTime: '65 min de leitura ativa',
    fgvWeight: 'No edital do BCB 2026, esta disciplina traz 6 questões em Conhecimentos Gerais, mas com um programa extenso que mistura lógica pura com Matemática Financeira pesada.',
    intro: `
      <p class="leading-relaxed text-[#432f2e]/90">
        CONCURSO BANCO CENTRAL DO BRASIL (BCB 2026) — TÉCNICO (SUPORTE TÉCNICO ADMINISTRATIVO). A FGV gosta de cobrar problemas contextualizados em tabelas, situações de análise de investimentos e equivalências lógicas disfarçadas em frases do cotidiano. Fique atenta aos quadros de <span class="term-hl">Ponto de Atenção (FGV)</span>.
      </p>
    `,
    sections: [
      {
        id: 'b3-sec1',
        heading: '1. Lógica Proposicional, Conectivos e Tabelas-Verdade',
        body: `
          <p class="text-[#432f2e]/90">Uma proposição lógica é uma frase declarativa à qual se pode atribuir um valor lógico único: Verdadeiro (V) ou Falso (F). Não são proposições: frases exclamativas, interrogativas, imperativas (ordens) e sentenças abertas (como x + 2 = 5 sem definir x).</p>
          <div class="overflow-x-auto rounded-xl border border-[#432f2e]/20">
            <table class="w-full text-left border-collapse text-xs sm:text-sm">
              <thead><tr class="bg-[#432f2e] text-[#feefb8]"><th class="p-3">Conectivo</th><th class="p-3">Nome / Símbolo</th><th class="p-3">Regra de Ouro da Tabela-Verdade</th></tr></thead>
              <tbody class="divide-y divide-[#432f2e]/15 text-[#432f2e]">
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">não p</td><td class="p-3">Negação (-p ou ~p)</td><td class="p-3">Inverte o valor lógico (V vira F; F vira V).</td></tr>
                <tr class="bg-[#f7f2e4]"><td class="p-3 font-extrabold">p e q</td><td class="p-3">Conjunção (p ∧ q)</td><td class="p-3">Só é V quando ambas forem V.</td></tr>
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">p ou q</td><td class="p-3">Disjunção inclusiva (p ∨ q)</td><td class="p-3">Só é F quando ambas forem F.</td></tr>
                <tr class="bg-[#f7f2e4]"><td class="p-3 font-extrabold">ou p, ou q</td><td class="p-3">Disjunção exclusiva (p ⊻ q)</td><td class="p-3">Só é V quando os valores forem diferentes (uma V e outra F).</td></tr>
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">se p, então q</td><td class="p-3">Condicional (p → q)</td><td class="p-3">Só é F no caso V → F (a famosa Vera Fischer).</td></tr>
                <tr class="bg-[#f7f2e4]"><td class="p-3 font-extrabold">p se e somente se q</td><td class="p-3">Bicondicional (p ↔ q)</td><td class="p-3">Só é V quando os valores forem iguais (V e V, ou F e F).</td></tr>
              </tbody>
            </table>
          </div>
          <p class="text-[#432f2e]/90 mt-2">Classificação das Tabelas-Verdade: Tautologia (todos os resultados finais são V); Contradição (todos os resultados finais são F); Contingência (mistura de resultados V e F).</p>
        `
      },
      {
        id: 'b3-sec2',
        heading: '2. Equivalências e Negações Lógicas (O que a FGV mais ama)',
        body: `
          <div class="overflow-x-auto rounded-xl border border-[#432f2e]/20">
            <table class="w-full text-left border-collapse text-xs sm:text-sm">
              <thead><tr class="bg-[#432f2e] text-[#feefb8]"><th class="p-3">Proposição Original</th><th class="p-3">Negação Lógica</th><th class="p-3">Equivalência Lógica</th></tr></thead>
              <tbody class="divide-y divide-[#432f2e]/15 text-[#432f2e]">
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">p ∧ q (e)</td><td class="p-3">¬p ∨ ¬q (Lei de De Morgan: troca e por ou e nega tudo)</td><td class="p-3">q ∧ p</td></tr>
                <tr class="bg-[#f7f2e4]"><td class="p-3 font-extrabold">p ∨ q (ou)</td><td class="p-3">¬p ∧ ¬q (Lei de De Morgan: troca ou por e e nega tudo)</td><td class="p-3">q ∨ p</td></tr>
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">(Se... então) p → q</td><td class="p-3">p ∧ ¬q (Mnemônico MA-NÉ: MAntém a primeira E NEga a segunda)</td><td class="p-3">1. Contrapositiva: ¬q → ¬p; 2. Disjunção: ¬p ∨ q</td></tr>
                <tr class="bg-[#f7f2e4]"><td class="p-3 font-extrabold">Todo A é B</td><td class="p-3">Algum / Existe / Pelo menos um A que não é B</td><td class="p-3">Nenhum A é não-B</td></tr>
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">Nenhum A é B</td><td class="p-3">Algum / Existe / Pelo menos um A que é B</td><td class="p-3">Todo A é não-B</td></tr>
                <tr class="bg-[#f7f2e4]"><td class="p-3 font-extrabold">Algum A é B</td><td class="p-3">Nenhum A é B</td><td class="p-3">Existe pelo menos um A que é B</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: 'b3-sec3',
        heading: '3. Lógica de Argumentação, Combinatória, Probabilidade e Estatística',
        body: `
          <ul class="space-y-1.5 text-[#432f2e]/90 list-disc list-inside">
            <li>Argumentação: Comece pelas premissas simples ou conjunções ("e"); use diagramas lógicos para Todo, Algum e Nenhum. Sequências: PA, PG, Fibonacci, alfabeto ou ciclos.</li>
            <li>Princípio Multiplicativo: n1 × n2 × n3... • Permutação Simples: Pn = n! • Permutação com Repetição: n! / (a! × b!).</li>
            <li>Arranjo (ordem importa): n! / (n - p)! • Combinação (ordem não importa): n! / [p! × (n - p)!].</li>
            <li>Probabilidade: P(A) = Casos Favoráveis / Casos Possíveis; P(A ∪ B) = P(A) + P(B) - P(A ∩ B); P(A|B) = P(A ∩ B) / P(B).</li>
            <li>Conjuntos e Estatística: n(A ∪ B) = n(A) + n(B) - n(A ∩ B). Média aritmética, moda, mediana (rol ordenado) e medidas de dispersão (amplitude, variância, desvio padrão).</li>
          </ul>
        `
      },
      {
        id: 'b3-sec4',
        heading: '4. Matemática Financeira (Diferencial do Edital BCB 2026)',
        body: `
          <div class="overflow-x-auto rounded-xl border border-[#432f2e]/20">
            <table class="w-full text-left border-collapse text-xs sm:text-sm">
              <thead><tr class="bg-[#432f2e] text-[#feefb8]"><th class="p-3">Regime / Conceito</th><th class="p-3">Fórmulas Essenciais</th><th class="p-3">Observação de Prova</th></tr></thead>
              <tbody class="divide-y divide-[#432f2e]/15 text-[#432f2e]">
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">Juros Simples</td><td class="p-3">J = C × i × t • M = C(1 + i × t)</td><td class="p-3">Crescimento linear. Taxas proporcionais são equivalentes (ex.: 1% a.m. = 12% a.a.).</td></tr>
                <tr class="bg-[#f7f2e4]"><td class="p-3 font-extrabold">Juros Compostos</td><td class="p-3">M = C(1 + i)^t • J = M - C</td><td class="p-3">Crescimento exponencial. Taxa equivalente: (1 + i_ano) = (1 + i_mês)^12.</td></tr>
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">Taxa Real vs. Aparente</td><td class="p-3">(1 + i_aparente) = (1 + i_real)(1 + i_inflação)</td><td class="p-3">Nunca apenas subtraia a inflação da taxa nominal/aparente.</td></tr>
                <tr class="bg-[#f7f2e4]"><td class="p-3 font-extrabold">Desconto Comercial (por fora)</td><td class="p-3">Dc = N × i × t • Ac = N(1 - i × t)</td><td class="p-3">Incide sobre o Valor Nominal (N) (valor futuro).</td></tr>
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">Desconto Racional (por dentro)</td><td class="p-3">N = Ar(1 + i × t) • Dr = N - Ar</td><td class="p-3">Incide sobre o Valor Atual (Ar). É o juro simples "ao contrário".</td></tr>
              </tbody>
            </table>
          </div>
          <ul class="mt-3 space-y-1.5 text-[#432f2e]/90 list-disc list-inside">
            <li>SAC (Sistema de Amortização Constante): Amortização (A) é fixa (A = Saldo Devedor Inicial / n). Juros, parcelas e saldo devedor decrescem em Progressão Aritmética (PA).</li>
            <li>Tabela Price (Sistema Francês): Prestações (PMT) são fixas e iguais. A parcela de juros cai e a parcela de amortização sobe ao longo do tempo.</li>
            <li>SAM (Sistema de Amortização Misto): Cada parcela é a média aritmética das parcelas correspondentes do SAC e da Tabela Price.</li>
            <li>VPL (Valor Presente Líquido): Soma dos fluxos de caixa futuros trazidos a valor presente menos o investimento inicial. Projeto viável quando VPL &gt; 0.</li>
            <li>TIR (Taxa Interna de Retorno): É a taxa de desconto que zera o VPL (VPL = 0). Projeto viável quando TIR &gt; TMA (Taxa Mínima de Atratividade).</li>
            <li>Payback Simples / Descontado: Tempo necessário para recuperar o capital investido (o descontado considera o valor do dinheiro no tempo).</li>
          </ul>
        `
      }
    ],
    svgDiagramTitle: 'Ponto de Atenção (FGV) • Lógica e Descontos',
    svgDiagram: `<svg viewBox="0 0 840 110" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e]"><text x="420" y="48" text-anchor="middle" fill="#feefb8" font-size="13" font-weight="800">A negação de "Todo" nunca é "Nenhum". Negar "Se p, então q" = p ∧ ¬q.</text><text x="420" y="76" text-anchor="middle" fill="#c4dae8" font-size="12" font-weight="700">Desconto comercial (por fora) &gt; Desconto racional (por dentro) para N &gt; A</text></svg>`,
    fgvTraps: [
      'Ponto de Atenção (FGV): A negação de "Todo" nunca é "Nenhum". E a negação de "Se p, então q" nunca usa outro "Se... então". Ela sempre vira uma frase com o conectivo "E" (mantém a primeira e nega a segunda).',
      'Ponto de Atenção (FGV): O desconto comercial (por fora) é sempre maior que o desconto racional (por dentro) para uma mesma taxa e prazo positivos, pois incide sobre um valor maior (N > A).'
    ],
    quiz: [
      { question: '1. (Negação Lógica) A negação lógica da proposição "Se o dólar subir, então a inflação aumentará" é:', options: ['A) Se o dólar não subir, então a inflação não aumentará.', 'B) O dólar não sobe e a inflação não aumentará.', 'C) O dólar sobe e a inflação não aumentará.', 'D) Se a inflação aumentar, então o dólar subiu.'], correctIndex: 2, explanation: '1. C. Negação da condicional (p → q) regra do MA-NÉ (p ∧ ¬q). Mantém a primeira ("O dólar sobe") E nega a segunda ("a inflação não aumentará").' },
      { question: '2. (Equivalência Lógica) Uma proposição logicamente equivalente a "Se estudo todos os dias, então sou aprovado" é:', options: ['A) Se não sou aprovado, então não estudo todos os dias.', 'B) Se sou aprovado, então estudo todos os dias.', 'C) Estudo todos os dias e sou aprovado.', 'D) Não estudo todos os dias e sou aprovado.'], correctIndex: 0, explanation: '2. A. Trata-se da equivalência contrapositiva (¬q → ¬p): inverte as duas partes e nega ambas.' },
      { question: '3. (Combinatória) O Banco Central precisa formar uma comissão de 3 técnicos escolhidos entre 6 candidatos disponíveis, sem distinção de cargos dentro da comissão. O número total de comissões diferentes que podem ser formadas é:', options: ['A) 18.', 'B) 20.', 'C) 60.', 'D) 120.'], correctIndex: 1, explanation: '3. B. Como não há distinção de cargos, a ordem não importa: usa-se Combinação: C(6,3) = (6 × 5 × 4) / (3 × 2 × 1) = 120 / 6 = 20.' },
      { question: '4. (Matemática Financeira - Juros e Taxa Real) Uma aplicação financeira rendeu taxa aparente de 21% em um ano, período no qual a inflação foi de 10%. A taxa real de juros dessa aplicação no período foi de:', options: ['A) 9,0%.', 'B) 10,0%.', 'C) 11,0%.', 'D) 11,5%.'], correctIndex: 1, explanation: '4. B. Fórmula da taxa real: (1 + i_real) = (1 + 0,21) / (1 + 0,10) = 1,21 / 1,10 = 1,10 → i_real = 0,10 = 10%.' },
      { question: '5. (Sistemas de Amortização) Em um financiamento de R$ 120.000,00 contratado pelo Sistema de Amortização Constante (SAC) em 12 parcelas mensais, com taxa de juros de 1% ao mês, o valor da primeira prestação será:', options: ['A) R$ 10.000,00.', 'B) R$ 10.100,00.', 'C) R$ 11.200,00.', 'D) R$ 11.800,00.'], correctIndex: 2, explanation: '5. C. No SAC, a amortização mensal fixa é 120.000 / 12 = R$ 10.000,00. Os juros do 1º mês incidem sobre o saldo total: 1% de 120.000 = R$ 1.200,00. Logo, a 1ª prestação é 10.000 + 1.200 = R$ 11.200,00.' }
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
    subtitle: 'Atos Administrativos • Requisitos e Atributos • Invalidação • Lei nº 8.112/1990',
    discipline: 'Direito Administrativo (Padrão FGV)',
    level: 'Conhecimentos Específicos (Peso 1,2)',
    estimatedTime: '60 min de leitura ativa',
    fgvWeight: 'Em Noções de Direito Administrativo (integrado a Constitucional, somando 10 questões de peso 1,2), a FGV adora casos hipotéticos práticos envolvendo servidores públicos!',
    intro: `<p class="leading-relaxed text-[#432f2e]/90">CONCURSO BANCO CENTRAL DO BRASIL (BCB 2026) — CONHECIMENTOS ESPECÍFICOS (PESO 1,2). Domine a diferença entre <span class="term-hl">anulação e revogação</span>, os vícios de cada requisito do ato administrativo (CO-FI-FO-M-OB), as formas de provimento e vacância da Lei nº 8.112/1990 e os prazos de posse, exercício e licenças.</p>`,
    sections: [
      {
        id: 'e1-sec1',
        heading: '1. Atos Administrativos: Conceito, Requisitos e Atributos',
        body: `
          <p class="text-[#432f2e]/90">O ato administrativo é a manifestação unilateral de vontade da Administração Pública (ou de quem lhe faça as vezes) que, agindo nessa qualidade, tem por fim imediato adquirir, resguardar, transferir, modificar, extinguir e declarar direitos, ou impor obrigações aos administrados ou a si própria.</p>
          <div class="overflow-x-auto rounded-xl border border-[#432f2e]/20">
            <table class="w-full text-left border-collapse text-xs sm:text-sm">
              <thead><tr class="bg-[#432f2e] text-[#feefb8]"><th class="p-3">Requisito</th><th class="p-3">Natureza</th><th class="p-3">Conceito e Regra Essencial para a Prova</th></tr></thead>
              <tbody class="divide-y divide-[#432f2e]/15 text-[#432f2e]">
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">Competência</td><td class="p-3">Vinculado</td><td class="p-3">Poder legal atribuído ao agente para praticar o ato. É irrenunciável, mas pode ser delegada ou avocada nos limites da lei. Vício: excesso de poder (sanável se não for exclusiva).</td></tr>
                <tr class="bg-[#f7f2e4]"><td class="p-3 font-extrabold">Finalidade</td><td class="p-3">Vinculado</td><td class="p-3">Objetivo de interesse público a que o ato se destina. Vício: desvio de finalidade / abuso de poder (insanável).</td></tr>
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">Forma</td><td class="p-3">Vinculado</td><td class="p-3">Modo de exteriorização do ato (em regra, escrita). Vício: sanável se a forma não for essencial à validade do ato.</td></tr>
                <tr class="bg-[#f7f2e4]"><td class="p-3 font-extrabold">Motivo</td><td class="p-3">Vinculado ou Discricionário</td><td class="p-3">Pressuposto de fato e de direito que autoriza ou exige a prática do ato. Teoria dos Motivos Determinantes: se o motivo for declarado, o ato fica vinculado à sua veracidade.</td></tr>
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">Objeto</td><td class="p-3">Vinculado ou Discricionário</td><td class="p-3">Conteúdo material do ato, ou seja, o efeito jurídico imediato que ele produz (ex.: a demissão, a nomeação, a concessão de licença).</td></tr>
              </tbody>
            </table>
          </div>
          <ul class="mt-3 space-y-1.5 text-[#432f2e]/90 list-disc list-inside">
            <li>Presunção de legitimidade e veracidade: Todo ato presume-se conforme a lei e verdadeiro até prova em contrário (presunção relativa / juris tantum). Inverte o ônus da prova para o administrado.</li>
            <li>Autoexecutoriedade: A Administração executa diretamente suas decisões sem depender de autorização prévia do Judiciário (não está presente em todos os atos: ex.: cobrança de multa exige execução fiscal).</li>
            <li>Tipicidade: O ato deve corresponder a figuras previamente definidas em lei (presente apenas nos atos unilaterais).</li>
            <li>Imperatividade: Poder de impor unilateralmente obrigações a terceiros, independentemente de sua concordância (ausente nos atos enunciativos e negociais, como certidões e permissões).</li>
          </ul>
        `
      },
      {
        id: 'e1-sec2',
        heading: '2. Classificação e Extinção dos Atos Administrativos',
        body: `
          <p class="text-[#432f2e]/90">Quanto aos destinatários: gerais (alcançam todos em igual situação, como decretos) ou individuais (destinatário certo). Quanto à formação da vontade: simples (1 órgão), composto (vontade de 1 órgão + ratificação/visto de outro) e complexo (conjugação de vontades autônomas de 2 ou mais órgãos, ex.: aposentadoria registrada pelo TCU).</p>
          <div class="overflow-x-auto rounded-xl border border-[#432f2e]/20 mt-2">
            <table class="w-full text-left border-collapse text-xs sm:text-sm">
              <thead><tr class="bg-[#432f2e] text-[#feefb8]"><th class="p-3">Forma de Extinção</th><th class="p-3">Efeitos</th><th class="p-3">Causa e Competência</th></tr></thead>
              <tbody class="divide-y divide-[#432f2e]/15 text-[#432f2e]">
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">Anulação (Invalidação)</td><td class="p-3">Ex tunc (retroativos)</td><td class="p-3">Motivo de ilegalidade. Pode ser feita pela própria Administração (autotutela) ou pelo Poder Judiciário.</td></tr>
                <tr class="bg-[#f7f2e4]"><td class="p-3 font-extrabold">Revogação</td><td class="p-3">Ex nunc (não retroativos)</td><td class="p-3">Motivo de conveniência e oportunidade (mérito). Atinge ato válido e discricionário. Exclusiva da Administração (Judiciário nunca revoga ato de outro Poder).</td></tr>
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">Cassação</td><td class="p-3">Ex nunc</td><td class="p-3">Quando o beneficiário descumpre as condições legais exigidas para manter o ato (ex.: cassação de licença de funcionamento).</td></tr>
                <tr class="bg-[#f7f2e4]"><td class="p-3 font-extrabold">Convalidação</td><td class="p-3">Ex tunc (retroativos)</td><td class="p-3">Correção de vícios sanáveis de Forma não essencial e Competência não exclusiva (FO-CO), sem lesão ao interesse público nem prejuízo a terceiros.</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: 'e1-sec3',
        heading: '3. Lei nº 8.112/1990: Provimento, Vacância e Prazos Essenciais',
        body: `
          <p class="text-[#432f2e]/90">Aplica-se aos servidores públicos civis da União, das autarquias (como o Banco Central do Brasil) e das fundações públicas federais. Os cargos públicos são acessíveis aos brasileiros que preencham os requisitos legais, bem como aos estrangeiros na forma da lei.</p>
          <div class="overflow-x-auto rounded-xl border border-[#432f2e]/20 mt-2">
            <table class="w-full text-left border-collapse text-xs sm:text-sm">
              <thead><tr class="bg-[#432f2e] text-[#feefb8]"><th class="p-3">Forma de Provimento</th><th class="p-3">Definição e Característica de Prova</th></tr></thead>
              <tbody class="divide-y divide-[#432f2e]/15 text-[#432f2e]">
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">Nomeação</td><td class="p-3">Única forma de provimento originário. Pode ser em caráter efetivo (depende de concurso público) ou em comissão (livre nomeação e exoneração).</td></tr>
                <tr class="bg-[#f7f2e4]"><td class="p-3 font-extrabold">Readaptação</td><td class="p-3">Investidura em cargo de atribuições e responsabilidades compatíveis com a limitação física ou mental sofrida.</td></tr>
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">Reversão</td><td class="p-3">Retorno à atividade de servidor aposentado (por invalidez, cessados os motivos, ou no interesse da Administração).</td></tr>
                <tr class="bg-[#f7f2e4]"><td class="p-3 font-extrabold">Aproveitamento</td><td class="p-3">Retorno obrigatório de servidor que estava em disponibilidade em cargo de atribuições e vencimentos compatíveis.</td></tr>
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">Reintegração</td><td class="p-3">Reinvestidura do servidor estável no cargo anteriormente ocupado quando invalidada a sua demissão, com ressarcimento de todas as vantagens.</td></tr>
                <tr class="bg-[#f7f2e4]"><td class="p-3 font-extrabold">Recondução</td><td class="p-3">Retorno do servidor estável ao cargo anteriormente ocupado (por inabilitação em estágio probatório relativo a outro cargo ou reintegração do anterior ocupante).</td></tr>
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">Promoção</td><td class="p-3">Elevação na carreira (é simultaneamente forma de provimento e de vacância).</td></tr>
              </tbody>
            </table>
          </div>
          <ul class="mt-2 space-y-1 text-[#432f2e]/90 list-disc list-inside">
            <li>Prazos de Posse e Exercício (Art. 13 e 15): 30 dias contados da publicação do ato de provimento para tomar posse; e 15 dias contados da posse para entrar em exercício. Se não tomar posse, o ato é tornado sem efeito. Se tomar posse e não entrar em exercício, será exonerado.</li>
            <li>Estabilidade: Adquirida após 3 anos de efetivo exercício (conforme a Constituição Federal — EC 19/1998) e aprovação em avaliação especial de desempenho.</li>
            <li>Vacância (Art. 33): Exoneração, demissão, promoção, readaptação, aposentadoria, posse em outro cargo inacumulável e falecimento.</li>
          </ul>
        `
      },
      {
        id: 'e1-sec4',
        heading: '4. Direitos, Vantagens, Regime Disciplinar e Seguridade Social',
        body: `
          <ul class="space-y-1.5 text-[#432f2e]/90 list-disc list-inside">
            <li>Vencimento vs. Remuneração: Vencimento é a retribuição pecuniária básica pelo exercício de cargo público. Remuneração é o vencimento + as vantagens pecuniárias permanentes estabelecidas em lei.</li>
            <li>Indenizações (NÃO se incorporam ao vencimento): Ajuda de custo, diárias, indenização de transporte e auxílio-moradia.</li>
            <li>Gratificações e Adicionais (podem se incorporar nos termos da lei): Gratificação natalina (13º), adicionais por tempo de serviço, insalubridade, periculosidade, serviço extraordinário (hora extra: máximo 2h/dia, acréscimo de 50%) e noturno (25% entre 22h e 5h).</li>
            <li>Férias: 30 dias anuais (podem ser parceladas em até 3 etapas, desde que requeridas pelo servidor e no interesse da Administração).</li>
            <li>Principais Licenças: Por motivo de doença em pessoa da família; por motivo de afastamento do cônjuge; para o serviço militar; para atividade política; para capacitação (após cada quinquênio, até 3 meses com remuneração); para tratar de interesses particulares (até 3 anos consecutivos, sem remuneração e a critério da Administração).</li>
            <li>Penalidades e Prescrição (Art. 127 e 142): Advertência (prescreve em 180 dias); Suspensão até 90 dias (prescreve em 2 anos); Demissão / Cassação / Destituição (prescrevem em 5 anos). Lembre-se: exoneração não é penalidade!</li>
            <li>Seguridade Social do Servidor (Art. 185): Compreende benefícios quanto ao servidor (aposentadoria, auxílio-natalidade, salário-família, licença para tratamento de saúde, licença à gestante/adotante/paternidade, licença por acidente em serviço) e quanto ao dependente (pensão, auxílio-funeral e auxílio-reclusão).</li>
          </ul>
        `
      }
    ],
    svgDiagramTitle: 'Pontos de Atenção (FGV) • Direito Administrativo',
    svgDiagram: `<svg viewBox="0 0 840 110" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e]"><text x="420" y="48" text-anchor="middle" fill="#feefb8" font-size="12.5" font-weight="800">Teoria dos Motivos Determinantes: motivo declarado falso torna o ato nulo.</text><text x="420" y="76" text-anchor="middle" fill="#c4dae8" font-size="12" font-weight="700">Reintegração (demissão ilegal) ≠ Recondução (estágio probatório / reintegração anterior)</text></svg>`,
    fgvTraps: [
      'Ponto de Atenção (FGV): Em questões de prova, lembre-se da Teoria dos Motivos Determinantes: mesmo em um ato discricionário (como a exoneração de servidor em cargo em comissão, que dispensa motivação), se a autoridade resolver declarar um motivo e esse motivo for falso, o ato torna-se nulo!',
      'Ponto de Atenção (FGV): Diferencie com precisão Reintegração (retorno do servidor estável demitido ilegalmente) de Recondução (retorno ao cargo anterior por inabilitação em estágio probatório de outro cargo ou por reintegração do ocupante anterior). A FGV adora trocar esses dois conceitos!'
    ],
    quiz: [
      { question: '1. (Atos Administrativos) Uma autoridade administrativa praticou um ato discricionário válido, mas posteriormente verificou que ele se tornou inconveniente e inoportuno ao interesse público. Nesse caso, a extinção do ato ocorrerá por meio de:', options: ['A) anulação, com efeitos retroativos (ex tunc), pelo Judiciário ou pela Administração.', 'B) revogação, com efeitos prospectivos (ex nunc), exclusivamente pela Administração.', 'C) convalidação, com efeitos retroativos (ex tunc), apenas pela Administração.', 'D) cassação, com efeitos retroativos (ex tunc), pelo Poder Judiciário.'], correctIndex: 1, explanation: '1. B. Por motivo de conveniência e oportunidade (mérito), extingue-se ato válido e discricionário mediante revogação, com efeitos ex nunc (daqui para a frente), competência exclusiva da Administração.' },
      { question: '2. (Teoria dos Motivos Determinantes) Um diretor de órgão público exonerou um servidor ocupante de cargo em comissão (ato de livre exoneração), declarando expressamente na portaria que o motivo era a prática de falta grave pelo servidor. Comprovou-se, depois, que o fato jamais ocorreu. À luz da Teoria dos Motivos Determinantes, o ato de exoneração é:', options: ['A) válido, pois a exoneração de cargo em comissão não exige motivação.', 'B) passível apenas de revogação por conveniência administrativa.', 'C) nulo, pois a Administração vincula-se à veracidade dos motivos declarados.', 'D) convalidável pela autoridade hierarquicamente superior.'], correctIndex: 2, explanation: '2. C. Pela Teoria dos Motivos Determinantes, ainda que o ato dispensasse motivação, uma vez declarado o motivo, sua inexistência ou falsidade torna o ato nulo.' },
      { question: '3. (Lei nº 8.112/1990 - Provimento) Marcos, servidor estável do Banco Central, foi demitido ilegalmente. Por decisão judicial definitiva, sua demissão foi invalidada e ele retornou ao cargo anteriormente ocupado, com ressarcimento de todas as vantagens. Essa forma de provimento é denominada:', options: ['A) reversão.', 'B) recondução.', 'C) aproveitamento.', 'D) reintegração.'], correctIndex: 3, explanation: '3. E/D. A reintegração (art. 28) é a reinvestidura do servidor estável quando invalidada a sua demissão por decisão administrativa ou judicial, com ressarcimento de todas as vantagens.' },
      { question: '4. (Lei nº 8.112/1990 - Prazos) Segundo a Lei nº 8.112/1990, o prazo para o servidor tomar posse após a publicação do ato de provimento e o prazo para entrar em exercício após a posse são, respectivamente, de:', options: ['A) 15 dias e 30 dias.', 'B) 30 dias e 30 dias.', 'C) 30 dias e 15 dias.', 'D) 15 dias e 15 dias.'], correctIndex: 2, explanation: '4. C. Conforme arts. 13 e 15 da Lei nº 8.112/1990: 30 dias para a posse (da publicação do provimento) e 15 dias para entrar em exercício (da posse).' },
      { question: '5. (Lei nº 8.112/1990 - Vantagens) Assinale a alternativa que apresenta uma vantagem classificada como indenização, que, portanto, NÃO se incorpora ao vencimento ou provento para qualquer efeito:', options: ['A) adicional por tempo de serviço.', 'B) gratificação natalina.', 'C) adicional de insalubridade.', 'D) ajuda de custo.'], correctIndex: 3, explanation: '5. D. As indenizações (ajuda de custo, diárias, transporte e auxílio-moradia) não se incorporam ao vencimento ou provento (art. 49, § 1º). As demais são gratificações ou adicionais.' }
    ]
  },
  {
    id: 'bcb-e2-gestao-publica',
    group: 'especificos',
    stepNumber: 'E2',
    moduleTitle: 'Módulo II • Específico 02',
    shortTitle: 'Gestão Pública',
    subtitle: 'Estado, Governo e Sociedade • Descentralização e Desconcentração • Administração Estratégica • Comunicação e Conflitos • Governança',
    discipline: 'Gestão Pública (Padrão FGV)',
    level: 'Conhecimentos Específicos (Peso 1,2)',
    estimatedTime: '60 min de leitura ativa',
    fgvWeight: 'Em Gestão Pública (8 questões de peso 1,2 = 9,6 pontos), a FGV adora cobrar a diferença conceitual precisa entre Estado e Governo, descentralização e desconcentração, os tipos de departamentalização, as ferramentas de planejamento estratégico (SWOT, BSC), as estratégias de gestão de conflitos e os princípios de governança pública.',
    intro: `<p class="leading-relaxed text-[#432f2e]/90">CONCURSO BANCO CENTRAL DO BRASIL (BCB 2026) — CONHECIMENTOS ESPECÍFICOS (PESO 1,2).</p>`,
    sections: [
      {
        id: 'e2-sec1',
        heading: '1. Estado, Governo e Sociedade',
        body: `
          <div class="overflow-x-auto rounded-xl border border-[#432f2e]/20">
            <table class="w-full text-left border-collapse text-xs sm:text-sm">
              <thead><tr class="bg-[#432f2e] text-[#feefb8]"><th class="p-3">Conceito</th><th class="p-3">Definição e Característica de Prova</th></tr></thead>
              <tbody class="divide-y divide-[#432f2e]/15 text-[#432f2e]">
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">Estado</td><td class="p-3">Entidade política, jurídica e permanente, composta por três elementos: povo, território e governo soberano. Não muda a cada eleição.</td></tr>
                <tr class="bg-[#f7f2e4]"><td class="p-3 font-extrabold">Governo</td><td class="p-3">Cúpula diretiva e transitória do Estado, responsável por definir diretrizes políticas e prioridades durante um mandato.</td></tr>
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">Administração Pública</td><td class="p-3">Aparelho administrativo e neutro/técnico que executa as políticas públicas e presta serviços à sociedade em nome do Estado.</td></tr>
              </tbody>
            </table>
          </div>
          <p class="text-[#432f2e]/90 mt-2">Formas e Sistemas de Governo (Brasil): Forma de Estado: Federação (autonomia dos entes). Forma de Governo: República (eletividade, temporariedade e responsabilidade do chefe de Estado). Sistema de Governo: Presidencialismo (chefe de Estado e chefe de Governo concentrados no Presidente). Regime Político: Democrático.</p>
        `
      },
      {
        id: 'e2-sec2',
        heading: '2. Organização do Estado e da Gestão (Descentralização vs. Desconcentração e Departamentalização)',
        body: `
          <div class="overflow-x-auto rounded-xl border border-[#432f2e]/20">
            <table class="w-full text-left border-collapse text-xs sm:text-sm">
              <thead><tr class="bg-[#432f2e] text-[#feefb8]"><th class="p-3">Critério</th><th class="p-3">Descentralização</th><th class="p-3">Desconcentração</th></tr></thead>
              <tbody class="divide-y divide-[#432f2e]/15 text-[#432f2e]">
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">Ideia Central</td><td class="p-3">Criação de novas pessoas jurídicas (outorga ou delegação a terceiros).</td><td class="p-3">Distribuição interna de competências dentro da mesma pessoa jurídica (criação de órgãos).</td></tr>
                <tr class="bg-[#f7f2e4]"><td class="p-3 font-extrabold">Relação</td><td class="p-3">NÃO há hierarquia (há tutela / controle finalístico ou supervisão ministerial).</td><td class="p-3">HÁ hierarquia e subordinação entre os órgãos.</td></tr>
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">Exemplos</td><td class="p-3">União criando o Banco Central (autarquia) ou concedendo rodovia a empresa privada.</td><td class="p-3">Ministério da Fazenda criando secretarias regionais ou delegacias da Receita Federal.</td></tr>
              </tbody>
            </table>
          </div>
          <ul class="mt-3 space-y-1.5 text-[#432f2e]/90 list-disc list-inside">
            <li>Funcional: Agrupa por função/especialidade (ex.: Departamento de TI, RH, Finanças). Excelente para eficiência técnica, mas pode gerar "feudos" e visão limitada do todo.</li>
            <li>Por Produto ou Serviço: Agrupa em torno de resultados/produtos específicos. Facilita inovação e foco no resultado.</li>
            <li>Geográfica ou Territorial: Agrupa por região de atuação (ex.: gerências regionais do BCB em capitais). Ideal para atender especificidades locais.</li>
            <li>Por Cliente: Agrupa segundo o perfil do público-alvo (ex.: pessoa física, pessoa jurídica, setor público).</li>
            <li>Por Processos / Matricial: A matricial combina duas estruturas simultaneamente (geralmente funcional + projetos), violando o princípio clássico da unidade de comando (dupla subordinação).</li>
          </ul>
        `
      },
      {
        id: 'e2-sec3',
        heading: '3. Administração Estratégica, Agentes Públicos, Comunicação, Conflitos e Governança',
        body: `
          <ul class="space-y-1.5 text-[#432f2e]/90 list-disc list-inside">
            <li>Análise SWOT (FOFA): Diagnostica o ambiente interno (Forças e Fraquezas — controláveis pela organização) e o ambiente externo (Oportunidades e Ameaças — não controláveis diretamente).</li>
            <li>Balanced Scorecard (BSC): Traduz a estratégia em objetivos e indicadores equilibrados em quatro perspectivas: Financeira/Orçamentária, Clientes/Sociedade, Processos Internos e Aprendizado e Crescimento. No setor público, o topo do BSC é a Sociedade / Valor Público (e não o lucro financeiro).</li>
            <li>Desdobramento do Planejamento: Estratégico (longo prazo, alta direção, amplo) → Tático (médio prazo, gerência intermediária/departamentos) → Operacional (curto prazo, tarefas e rotinas diárias).</li>
            <li>Agentes Públicos: (1) Agentes políticos; (2) Servidores estatais; (3) Particulares em colaboração. Atendimento ao cidadão: Lei nº 13.460/2017.</li>
            <li>Fluxos de Comunicação: Descendente, Ascendente, Horizontal/Lateral e Diagonal. Barreiras: filtragem, percepção seletiva, sobrecarga, ruídos, jargão.</li>
            <li>Estilos de Gestão de Conflitos (Thomas-Kilmann): Colaboração (Ganha-Ganha), Compromisso/Negociação (Perde-Perde parcial), Competição (Ganha-Perde), Acomodação (Perde-Ganha) e Evitação (Perde-Perde).</li>
            <li>Governança Pública (Decreto nº 9.203/2017): Liderança, estratégia e controle; princípios de capacidade de resposta, integridade, confiabilidade, melhoria regulatória, accountability e transparência.</li>
          </ul>
        `
      }
    ],
    svgDiagramTitle: 'Pontos de Atenção (FGV) • Gestão Pública',
    svgDiagram: `<svg viewBox="0 0 840 110" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e]"><text x="420" y="48" text-anchor="middle" fill="#feefb8" font-size="12.5" font-weight="800">COm órgão = desCOncentração • Em outra entidade = dEscentralização</text><text x="420" y="76" text-anchor="middle" fill="#c4dae8" font-size="12" font-weight="700">Governança (capacidade técnica/entrega) ≠ Governabilidade (legitimidade política)</text></svg>`,
    fgvTraps: [
      'Ponto de Atenção (FGV): Memorize o mnemônico clássico: COm órgão = desCOncentração (há hierarquia). Em outra entidade = dEscentralização (sem hierarquia, apenas vinculação/tutela).',
      'Ponto de Atenção (FGV): Nunca confunda Governança (capacidade técnica e gerencial de entrega + prestação de contas) com Governabilidade (legitimidade e apoio político). Também não confunda Accountability (dever de prestar contas e ser responsabilizado) com mera divulgação de dados.'
    ],
    quiz: [
      { question: '1. (Descentralização vs. Desconcentração) Quando a União cria uma autarquia federal dotada de personalidade jurídica própria, como o Banco Central do Brasil, para exercer atividades específicas sem subordinação hierárquica direta, ocorre o fenômeno da:', options: ['A) desconcentração administrativa por outorga.', 'B) descentralização administrativa.', 'C) delegação hierárquica interna.', 'D) centralização departamental.'], correctIndex: 1, explanation: '1. B. A criação de nova pessoa jurídica (como uma autarquia) caracteriza descentralização administrativa (sem subordinação hierárquica, apenas controle finalístico/tutela).' },
      { question: '2. (Administração Estratégica - SWOT) Na elaboração do planejamento estratégico de uma instituição pública, a identificação de uma mudança brusca na legislação federal que pode restringir seu orçamento anual deve ser classificada na Matriz SWOT como:', options: ['A) força (ambiente interno).', 'B) fraqueza (ambiente interno).', 'C) oportunidade (ambiente externo).', 'D) ameaça (ambiente externo).'], correctIndex: 3, explanation: '2. D. Uma mudança na legislação federal está fora do controle direto da instituição (ambiente externo) e traz impacto desfavorável ao orçamento, caracterizando uma ameaça.' },
      { question: '3. (Balanced Scorecard no Setor Público) Ao adaptar a metodologia do Balanced Scorecard (BSC) para uma organização da Administração Pública, a perspectiva que ocupa o topo da hierarquia estratégica, orientando o propósito final da instituição, é a perspectiva:', options: ['A) financeira / de lucro líquido.', 'B) da sociedade / cidadão / valor público.', 'C) dos processos internos de TI.', 'D) de aprendizado e crescimento.'], correctIndex: 1, explanation: '3. B. No setor público, o orçamento/finanças é apenas um meio; o fim último no topo do BSC é a sociedade / cidadão / valor público.' },
      { question: '4. (Gestão de Conflitos) Dois setores do Banco Central divergem sobre a prioridade de um projeto estratégico. O gestor decide reunir ambas as equipes para discutir abertamente os interesses de cada lado e construir juntos uma solução inovadora que atenda plenamente aos objetivos dos dois setores. Essa estratégia é denominada:', options: ['A) competição.', 'B) evitação.', 'C) acomodação.', 'D) colaboração.'], correctIndex: 3, explanation: '4. D. A colaboração é a estratégia "ganha-ganha", na qual as partes trabalham em conjunto para encontrar uma solução que satisfaça integralmente ambos os lados.' },
      { question: '5. (Governança vs. Governabilidade) No estudo da gestão pública contemporânea, a capacidade técnica, financeira e gerencial do Estado de formular e implementar eficazmente suas políticas públicas e entregar resultados à sociedade define o conceito de:', options: ['A) governabilidade.', 'B) governança.', 'C) patrimonialismo.', 'D) departamentalização funcional.'], correctIndex: 1, explanation: '5. B. Governança refere-se à capacidade técnica, gerencial e financeira de implementar políticas públicas (enquanto governabilidade refere-se à legitimidade e apoio político).' }
    ]
  },
  {
    id: 'bcb-e3-cidadania',
    group: 'especificos',
    stepNumber: 'E3',
    moduleTitle: 'Módulo II • Específico 03',
    shortTitle: 'Cidadania',
    subtitle: 'Ética e Moral • Decreto nº 1.171/1994 • Regime Disciplinar (Lei nº 8.112/1990) • Improbidade Administrativa (Lei nº 8.429/1992)',
    discipline: 'Cidadania (Padrão FGV)',
    level: 'Conhecimentos Específicos',
    estimatedTime: '55 min de leitura ativa',
    fgvWeight: 'Em Cidadania (4 questões em Conhecimentos Gerais), a FGV cobra tanto a distinção filosófica/conceitual entre ética e moral quanto casos práticos envolvendo o Decreto nº 1.171/1994, as penalidades da Lei nº 8.112/1990 e as alterações da Lei de Improbidade Administrativa.',
    intro: `<p class="leading-relaxed text-[#432f2e]/90">CONCURSO BANCO CENTRAL DO BRASIL (BCB 2026) — TÉCNICO (SUPORTE TÉCNICO ADMINISTRATIVO).</p>`,
    sections: [
      {
        id: 'e3-sec1',
        heading: '1. Ética no Serviço Público: Conceitos Fundamentais',
        body: `
          <div class="overflow-x-auto rounded-xl border border-[#432f2e]/20">
            <table class="w-full text-left border-collapse text-xs sm:text-sm">
              <thead><tr class="bg-[#432f2e] text-[#feefb8]"><th class="p-3">Conceito</th><th class="p-3">Definição e Diferença Essencial</th></tr></thead>
              <tbody class="divide-y divide-[#432f2e]/15 text-[#432f2e]">
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">Ética</td><td class="p-3">Reflexão crítica, filosófica e universal sobre os valores, princípios e o que é certo ou errado. É permanente e mais ampla que a moral.</td></tr>
                <tr class="bg-[#f7f2e4]"><td class="p-3 font-extrabold">Moral</td><td class="p-3">Conjunto de regras, costumes e hábitos praticados por uma sociedade em determinado tempo e espaço. É cultural, prática e mutável.</td></tr>
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">Ética e Função Pública</td><td class="p-3">No serviço público, a ética não se limita ao cumprimento formal da lei (legalidade); ela exige que o servidor escolha sempre entre o bem e o mal, o honesto e o desonesto, visando ao interesse público (bem comum).</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: 'e3-sec2',
        heading: '2. Código de Ética Profissional do Servidor Público (Decreto nº 1.171/1994)',
        body: `
          <p class="text-[#432f2e]/90">Aplica-se aos servidores públicos civis do Poder Executivo Federal. Sua regra de ouro é que a dignidade, o decoro, o zelo, a eficácia e a consciência dos princípios morais são primados maiores que devem nortear o servidor, seja no exercício do cargo ou função, seja fora dele.</p>
          <ul class="space-y-1.5 text-[#432f2e]/90 list-disc list-inside mt-2">
            <li>Legalidade vs. Ética: A função pública deve integrar-se à vida particular do servidor. Um ato legal pode ser antiético se contrariar o interesse público ou a moralidade administrativa.</li>
            <li>Tratamento ao Cidadão: Deixar o cidadão esperando em filas ou causar-lhe dano moral é grave ofensa à ética e à humanidade.</li>
            <li>Verdade e Transparência: A publicidade de todo ato administrativo constitui requisito de eficácia e moralidade (salvo casos de sigilo legal).</li>
            <li>Vedações Principais (Art. XV): É vedado ao servidor usar do cargo para obter favorecimento para si ou para outrem; ser conivente com erro ou infração ao Código de Ética; retirar documento da repartição sem autorização legal; apresentar-se embriagado no serviço ou fora dele habitualmente; e usar artifícios para procrastinar ou dificultar o exercício regular de direito por qualquer pessoa.</li>
            <li>Comissões de Ética: Em todos os órgãos e entidades da Administração Pública Federal direta, indireta autárquica e fundacional deve ser criada uma Comissão de Ética. Penalidade Única Aplicável: CENSURA, fundamentada em parecer assinado por todos os seus integrantes, com ciência do faltoso.</li>
          </ul>
        `
      },
      {
        id: 'e3-sec3',
        heading: '3. Lei nº 8.112/1990: Regime Disciplinar',
        body: `
          <ul class="space-y-1.5 text-[#432f2e]/90 list-disc list-inside">
            <li>Deveres (Art. 116): Exercer com zelo e dedicação as atribuições; ser leal às instituições; observar normas legais e regulamentares; cumprir ordens superiores (exceto quando manifestamente ilegais); manter sigilo sobre assunto da repartição; e levar irregularidades ao conhecimento da autoridade superior.</li>
            <li>Proibições (Art. 117): Ausentar-se do serviço sem prévia autorização; opor resistência injustificada ao andamento de documento; valer-se do cargo para lograr proveito pessoal; atuar como procurador ou intermediário; receber propina, comissão ou presente; e proceder de forma desidiosa.</li>
            <li>Acumulação de Cargos: Regra geral vedada; exceções com compatibilidade de horários (dois cargos de professor; um de professor com outro técnico ou científico; dois cargos/empregos privativos de profissionais de saúde).</li>
            <li>Três Esferas de Responsabilidade (Art. 121): Civil, penal e administrativa, independentes e cumuláveis. A absolvição criminal só afasta a responsabilidade administrativa quando negar a existência do fato ou a autoria.</li>
          </ul>
          <div class="overflow-x-auto rounded-xl border border-[#432f2e]/20 mt-3">
            <table class="w-full text-left border-collapse text-xs sm:text-sm">
              <thead><tr class="bg-[#432f2e] text-[#feefb8]"><th class="p-3">Penalidade</th><th class="p-3">Aplicação / Hipótese</th><th class="p-3">Prescrição</th><th class="p-3">Cancelamento</th></tr></thead>
              <tbody class="divide-y divide-[#432f2e]/15 text-[#432f2e]">
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">Advertência</td><td class="p-3">Infrações leves (escrito).</td><td class="p-3">180 dias</td><td class="p-3">Após 3 anos de efetivo exercício sem nova infração.</td></tr>
                <tr class="bg-[#f7f2e4]"><td class="p-3 font-extrabold">Suspensão</td><td class="p-3">Reincidência ou falta mais grave. Máximo de 90 dias.</td><td class="p-3">2 anos</td><td class="p-3">Após 5 anos de efetivo exercício sem nova infração.</td></tr>
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">Demissão / Cassação / Destituição</td><td class="p-3">Infrações graves (improbidade, corrupção, abandono &gt; 30 dias).</td><td class="p-3">5 anos</td><td class="p-3">Não se cancela (efeito definitivo).</td></tr>
              </tbody>
            </table>
          </div>
        `
      },
      {
        id: 'e3-sec4',
        heading: '4. Improbidade Administrativa (Lei nº 8.429/1992)',
        body: `
          <p class="text-[#432f2e]/90">Após as reformas da Lei nº 14.230/2021, passou a exigir dolo (vontade livre e consciente) em todas as espécies de improbidade. Não existe mais modalidade culposa, e a simples divergência interpretativa da lei não configura improbidade.</p>
          <div class="overflow-x-auto rounded-xl border border-[#432f2e]/20 mt-2">
            <table class="w-full text-left border-collapse text-xs sm:text-sm">
              <thead><tr class="bg-[#432f2e] text-[#feefb8]"><th class="p-3">Espécie de Ato (Dolo)</th><th class="p-3">Característica Principal</th><th class="p-3">Principais Sanções (Art. 12)</th></tr></thead>
              <tbody class="divide-y divide-[#432f2e]/15 text-[#432f2e]">
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">Enriquecimento Ilícito (Art. 9º)</td><td class="p-3">Auferir vantagem patrimonial indevida em razão do cargo ou função.</td><td class="p-3">Perda dos bens/valores; ressarcimento integral; perda da função; suspensão dos direitos políticos até 14 anos; multa civil equivalente ao acréscimo.</td></tr>
                <tr class="bg-[#f7f2e4]"><td class="p-3 font-extrabold">Prejuízo ao Erário (Art. 10)</td><td class="p-3">Ação ou omissão dolosa que enseje perda patrimonial, desvio ou apropriação.</td><td class="p-3">Perda dos bens/valores; ressarcimento integral; perda da função; suspensão dos direitos políticos até 12 anos; multa civil equivalente ao dano.</td></tr>
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">Violação de Princípios (Art. 11)</td><td class="p-3">Atentar contra os princípios da Administração Pública (rol taxativo de condutas dolosas).</td><td class="p-3">Multa civil até 24x a remuneração; proibição de contratar/receber benefícios fiscais até 4 anos. (Não prevê perda da função nem suspensão de direitos políticos!).</td></tr>
              </tbody>
            </table>
          </div>
        `
      }
    ],
    svgDiagramTitle: 'Ponto de Atenção (FGV) • Comissão de Ética e Improbidade',
    svgDiagram: `<svg viewBox="0 0 840 110" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e]"><text x="420" y="48" text-anchor="middle" fill="#feefb8" font-size="12.5" font-weight="800">Comissão de Ética (Dec. 1.171/1994): SÓ censura.</text><text x="420" y="76" text-anchor="middle" fill="#c4dae8" font-size="12" font-weight="700">Improbidade (Lei 14.230/2021): exige dolo específico em todas as espécies.</text></svg>`,
    fgvTraps: [
      'Ponto de Atenção (FGV): A Comissão de Ética do Decreto nº 1.171/1994 NÃO aplica advertência, suspensão nem demissão! A única penalidade que ela aplica é a censura.',
      'Ponto de Atenção (FGV): Não existe mais ato de improbidade administrativa na modalidade culposa!'
    ],
    quiz: [
      { question: '1. (Decreto nº 1.171/1994) Um servidor público federal cometeu infração ao Código de Ética Profissional do Servidor Público Civil do Poder Executivo Federal. Após regular apuração, a Comissão de Ética do órgão poderá aplicar-lhe a penalidade de:', options: ['A) advertência verbal.', 'B) censura.', 'C) suspensão de até 15 dias.', 'D) demissão.'], correctIndex: 1, explanation: '1. B. A única penalidade aplicável pela Comissão de Ética no âmbito do Decreto nº 1.171/1994 é a censura.' },
      { question: '2. (Lei nº 8.112/1990) Segundo o regime disciplinar da Lei nº 8.112/1990, a ação disciplinar quanto às infrações puníveis com demissão, suspensão e advertência prescreve, respectivamente, em:', options: ['A) 5 anos, 2 anos e 180 dias.', 'B) 5 anos, 3 anos e 1 ano.', 'C) 10 anos, 5 anos e 2 anos.', 'D) 3 anos, 2 anos e 180 dias.'], correctIndex: 0, explanation: '2. A. Literalidade do art. 142 da Lei nº 8.112/1990: 5 anos (demissão/cassação/destituição), 2 anos (suspensão) e 180 dias (advertência).' },
      { question: '3. (Lei nº 8.112/1990 - Responsabilidades) Um servidor foi absolvido na esfera criminal em processo relacionado a um incidente ocorrido no trabalho. Essa absolvição penal afastará automaticamente a sua responsabilidade administrativa quando:', options: ['A) ocorrer por falta de provas.', 'B) houver prescrição da pena criminal.', 'C) negar a existência do fato ou sua autoria.', 'D) o servidor for réu primário.'], correctIndex: 2, explanation: '3. C. Conforme o art. 126 da Lei nº 8.112/1990, a responsabilidade administrativa só é afastada em caso de absolvição criminal que negue a existência do fato ou a sua autoria.' },
      { question: '4. (Lei nº 8.429/1992 - Improbidade) De acordo com a redação atual da Lei de Improbidade Administrativa, para que uma conduta configure ato de improbidade administrativa que cause prejuízo ao erário, exige-se:', options: ['A) apenas culpa leve.', 'B) culpa grave, independentemente de dolo.', 'C) comprovação de dolo.', 'D) mera divergência na interpretação da lei.'], correctIndex: 2, explanation: '4. C. Após a reforma pela Lei nº 14.230/2021 não existe mais improbidade culposa; exige-se dolo em todas as espécies de ato de improbidade.' },
      { question: '5. (Lei nº 8.429/1992 - Sanções) Nas ações por ato de improbidade administrativa que atente exclusivamente contra os princípios da Administração Pública (art. 11), a legislação atual NÃO prevê a aplicação da penalidade de:', options: ['A) multa civil de até 24 vezes o valor da remuneração.', 'B) proibição de contratar com o poder público por até 4 anos.', 'C) suspensão dos direitos políticos.', 'D) proibição de receber benefícios ou incentivos fiscais.'], correctIndex: 2, explanation: '5. C. O art. 12, III (violação de princípios) prevê apenas multa civil e proibição de contratar/receber incentivos por até 4 anos, não prevendo suspensão de direitos políticos nem perda da função pública.' }
    ]
  },
  {
    id: 'bcb-e4-logistica',
    group: 'especificos',
    stepNumber: 'E4',
    moduleTitle: 'Módulo II • Específico 04',
    shortTitle: 'Gestão Logística e Patrimonial',
    subtitle: 'Recursos Materiais • Suprimentos e Estoques • Armazenagem e Curva ABC • Patrimônio e Manutenção • Documentação',
    discipline: 'Gestão Logística e Patrimonial (Padrão FGV)',
    level: 'Conhecimentos Específicos (Peso 1,2)',
    estimatedTime: '55 min de leitura ativa',
    fgvWeight: 'Em Gestão Logística e Patrimonial (8 questões de peso 1,2 = 9,6 pontos), a FGV cobra conceitos práticos e comparações diretas.',
    intro: `<p class="leading-relaxed text-[#432f2e]/90">CONCURSO BANCO CENTRAL DO BRASIL (BCB 2026) — CONHECIMENTOS ESPECÍFICOS (PESO 1,2).</p>`,
    sections: [
      {
        id: 'e4-sec1',
        heading: '1. Recursos Materiais, Nível de Serviço e Ética',
        body: `
          <ul class="space-y-1.5 text-[#432f2e]/90 list-disc list-inside">
            <li>Material de Consumo vs. Material Permanente: Consumo perde sua identidade física em até 2 anos ou se extingue no uso (ex.: papel, caneta). Permanente mantém sua identidade física e tem durabilidade superior a 2 anos (ex.: computadores, mobiliário, veículos) → exige tombamento.</li>
            <li>Ética na Administração de Materiais: Exige impessoalidade, transparência, combate a favorecimentos de fornecedores, vedação ao recebimento de brindes/vantagens e busca contínua pela economicidade e interesse público.</li>
          </ul>
        `
      },
      {
        id: 'e4-sec2',
        heading: '2. Função Suprimento e Gestão de Estoques',
        body: `
          <ul class="space-y-1.5 text-[#432f2e]/90 list-disc list-inside">
            <li>Previsão de Demanda: Qualitativa (opinião de especialistas, pesquisa) ou quantitativa (média móvel simples, média ponderada, suavização exponencial).</li>
            <li>Estoque de Segurança (ou Mínimo): Reserva para absorver atrasos ou picos de consumo.</li>
            <li>Ponto de Pedido (PP): PP = (Consumo Médio × Tempo de Reposição) + Estoque de Segurança.</li>
            <li>Compras e Contratações Públicas (Lei nº 14.133/2021): Pregão Eletrônico é obrigatório para bens e serviços comuns. O Sistema de Registro de Preços (SRP) registra preços em ata para contratações futuras.</li>
          </ul>
        `
      },
      {
        id: 'e4-sec3',
        heading: '3. Função Armazenagem, Classificação ABC e Avaliação de Estoques',
        body: `
          <div class="overflow-x-auto rounded-xl border border-[#432f2e]/20">
            <table class="w-full text-left border-collapse text-xs sm:text-sm">
              <thead><tr class="bg-[#432f2e] text-[#feefb8]"><th class="p-3">Classe</th><th class="p-3">% de Itens (Quantidade)</th><th class="p-3">% do Valor Financeiro</th><th class="p-3">Nível de Controle</th></tr></thead>
              <tbody class="divide-y divide-[#432f2e]/15 text-[#432f2e]">
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">Classe A</td><td class="p-3">Poucos itens (~10% a 20%)</td><td class="p-3">Alto valor (~70% a 80%)</td><td class="p-3">Controle rigoroso e inventários frequentes.</td></tr>
                <tr class="bg-[#f7f2e4]"><td class="p-3 font-extrabold">Classe B</td><td class="p-3">Quantidade intermediária (~20% a 30%)</td><td class="p-3">Valor intermediário (~15% a 20%)</td><td class="p-3">Controle intermediário.</td></tr>
                <tr class="bg-[#fffdf7]"><td class="p-3 font-extrabold">Classe C</td><td class="p-3">Muitos itens (~50% a 70%)</td><td class="p-3">Baixo valor (~5% a 10%)</td><td class="p-3">Controle mais simples e automatizado.</td></tr>
              </tbody>
            </table>
          </div>
          <ul class="mt-3 space-y-1.5 text-[#432f2e]/90 list-disc list-inside">
            <li>PEPS (FIFO): Mais antigos saem primeiro (maior lucro e estoque final na inflação).</li>
            <li>UEPS (LIFO): Mais recentes saem primeiro. Não é aceito pela legislação tributária brasileira nem pelo CPC 16.</li>
            <li>Custo Médio Ponderado (CMP): Média do custo das unidades disponíveis a cada entrada.</li>
          </ul>
        `
      },
      {
        id: 'e4-sec4',
        heading: '4. Administração Patrimonial, Manutenção Predial e Documentação',
        body: `
          <ul class="space-y-1.5 text-[#432f2e]/90 list-disc list-inside">
            <li>Ativo Imobilizado, Tombamento (número único/plaqueta), Depreciação e Baixa Patrimonial.</li>
            <li>Manutenção: Preventiva (programada/periódica), Corretiva (após falha/quebra) e Preditiva (monitoramento contínuo: vibração, temperatura, ultrassom).</li>
            <li>Teoria das Três Idades: Arquivo Corrente (1ª), Intermediário (2ª) e Permanente (3ª — inalienável e imprescritível). TTD define prazos e destinação.</li>
          </ul>
        `
      }
    ],
    svgDiagramTitle: 'Pontos de Atenção (FGV) • Logística e Arquivologia',
    svgDiagram: `<svg viewBox="0 0 840 110" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e]"><text x="420" y="48" text-anchor="middle" fill="#feefb8" font-size="12.5" font-weight="800">Classificação ABC = valor financeiro (criticidade = XYZ).</text><text x="420" y="76" text-anchor="middle" fill="#c4dae8" font-size="12" font-weight="700">Arquivo permanente: inalienável e imprescritível.</text></svg>`,
    fgvTraps: [
      'Ponto de Atenção (FGV): A Classificação ABC foca no valor de consumo/financeiro do item (quem mede criticidade é a Classificação XYZ!).',
      'Ponto de Atenção (FGV): Documentos de arquivo permanente têm valor secundário e jamais podem ser destruídos ou eliminados!'
    ],
    quiz: [
      { question: '1. (Classificação ABC) Em um almoxarifado, aplicou-se a classificação ABC para orientar o controle de estoques. Os itens classificados como Classe A caracterizam-se por representarem:', options: ['A) grande quantidade de itens e baixo valor financeiro agregado.', 'B) pequena quantidade de itens e alto valor financeiro agregado.', 'C) itens indispensáveis à segurança predial, independentemente do preço.', 'D) itens obsoletos destinados à baixa patrimonial imediata.'], correctIndex: 1, explanation: '1. B. Na Classificação ABC, os itens da Classe A correspondem a uma pequena parcela da quantidade física (cerca de 10% a 20%), mas concentram a maior parte do valor financeiro (70% a 80%).' },
      { question: '2. (Manutenção Predial) A equipe de engenharia de um edifício público utiliza sensores de vibração e câmeras termográficas para monitorar continuamente o desgaste dos motores do sistema de ar-condicionado central, planejando a substituição de peças apenas quando os indicadores apontam risco iminente de falha. Esse tipo de manutenção é classificado como:', options: ['A) corretiva não planejada.', 'B) preventiva simples.', 'C) preditiva.', 'D) paliativa.'], correctIndex: 2, explanation: '2. C. A manutenção preditiva baseia-se no monitoramento contínuo da condição real do equipamento (sensores, termografia, vibração) para prever falhas antes que ocorram.' },
      { question: '3. (Administração Patrimonial) O procedimento administrativo de registro formal de um bem permanente recém-adquirido pelo órgão público, atribuindo-lhe um número identificador único para fins de controle e inventário, denomina-se:', options: ['A) depreciação acelerada.', 'B) baixa patrimonial.', 'C) tombamento.', 'D) amortização.'], correctIndex: 2, explanation: '3. C. O tombamento é o ato de registrar e numerar individualmente o bem permanente no patrimônio do órgão público.' },
      { question: '4. (Gestão de Estoques - Ponto de Pedido) Um material possui consumo médio diário de 10 unidades, tempo de reposição (lead time) de 5 dias e estoque de segurança definido em 20 unidades. O Ponto de Pedido (PP) desse material é de:', options: ['A) 30 unidades.', 'B) 50 unidades.', 'C) 70 unidades.', 'D) 80 unidades.'], correctIndex: 2, explanation: '4. C. Fórmula do Ponto de Pedido: PP = (Consumo × Tempo) + Estoque de Segurança = (10 × 5) + 20 = 50 + 20 = 70 unidades.' },
      { question: '5. (Arquivologia - Temporalidade) O instrumento técnico que estabelece os prazos de guarda dos documentos nas fases corrente e intermediária e determina sua destinação final (eliminação ou recolhimento ao arquivo permanente) é a:', options: ['A) ficha de tombamento.', 'B) curva ABC documental.', 'C) tabela de temporalidade documental (TTD).', 'D) ata de registro de preços.'], correctIndex: 2, explanation: '5. C. A Tabela de Temporalidade Documental (TTD) é o instrumento arquivístico que define prazos de guarda e a destinação final (eliminação ou guarda permanente) de cada série documental.' }
    ]
  },
  {
    id: 'bcb-e5-orcamento',
    group: 'especificos',
    stepNumber: 'E5',
    moduleTitle: 'Módulo II • Específico 05',
    shortTitle: 'Gestão Orçamentária e Financeira',
    subtitle: 'OGU e OAM • PPA, LDO e LOA • Créditos Adicionais • Estágios da Despesa • Lei nº 14.133/2021 • LRF',
    discipline: 'Gestão Orçamentária e Financeira (Padrão FGV)',
    level: 'Conhecimentos Específicos (Peso 1,2)',
    estimatedTime: '60 min de leitura ativa',
    fgvWeight: 'Em Gestão Orçamentária e Financeira (8 questões de peso 1,2 = 9,6 pontos), a FGV cobra PPA, LDO, LOA, créditos adicionais, estágios da despesa, Restos a Pagar, regimes e LRF.',
    intro: `<p class="leading-relaxed text-[#432f2e]/90">CONCURSO BANCO CENTRAL DO BRASIL (BCB 2026) — CONHECIMENTOS ESPECÍFICOS (PESO 1,2).</p>`,
    sections: [
      {
        id: 'e5-sec1',
        heading: '1. OGU / OAM, PPA, LDO, LOA e Créditos Adicionais',
        body: `
          <ul class="space-y-1.5 text-[#432f2e]/90 list-disc list-inside">
            <li>OGU (Orçamento Geral da União) vs. OAM (Orçamento de Receitas e Encargos das Operações de Autoridade Monetária).</li>
            <li>PPA (4 anos, DOM), LDO (1 ano, metas/prioridades, alterações tributárias, Anexos de Metas e Riscos Fiscais), LOA (1º/jan a 31/dez, Fiscal, Seguridade e Investimento das Estatais).</li>
            <li>Créditos Adicionais (Lei nº 4.320/1964): Suplementares (reforço, decreto após lei), Especiais (nova ação, lei específica) e Extraordinários (urgentes/imprevisíveis, MP na União, sem indicação prévia de recursos).</li>
          </ul>
        `
      },
      {
        id: 'e5-sec2',
        heading: '2. Execução Orçamentária, Contratos, Contabilidade Pública e LRF',
        body: `
          <ul class="space-y-1.5 text-[#432f2e]/90 list-disc list-inside">
            <li>Estágios da despesa: 1. Empenho (ordinário, estimativo, global) → 2. Liquidação → 3. Pagamento.</li>
            <li>Restos a Pagar (RAP): Processados (liquidados) e Não Processados. DEA: despesas de exercícios anteriores.</li>
            <li>Lei nº 14.133/2021: PCA, ETP, TR; Reajuste (índices, 12 meses) vs. Repactuação (mão de obra exclusiva).</li>
            <li>Contabilidade Pública e LRF: Orçamentário (receita caixa, despesa competência) vs. Patrimonial (competência). Pessoal/RCL: 50% União; 60% Estados e Municípios. Segregação de funções.</li>
          </ul>
        `
      }
    ],
    svgDiagramTitle: 'Ponto de Atenção (FGV) • Despesa e Créditos',
    svgDiagram: `<svg viewBox="0 0 840 110" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e]"><text x="420" y="48" text-anchor="middle" fill="#feefb8" font-size="12.5" font-weight="800">Empenho → Liquidação → Pagamento (vedado pagar antes de liquidar).</text><text x="420" y="76" text-anchor="middle" fill="#c4dae8" font-size="12" font-weight="700">Especiais/extraordinários dos últimos 4 meses podem ser reabertos.</text></svg>`,
    fgvTraps: [
      'Ponto de Atenção (FGV): Em regra, créditos adicionais valem apenas no exercício em que foram abertos. Exceção: créditos especiais e extraordinários promulgados nos últimos 4 meses do ano podem ser reabertos no exercício seguinte!',
      'Ponto de Atenção (FGV): Em regra, é vedado pagar antes de liquidar (salvo exceções legais como Suprimento de Fundos).'
    ],
    quiz: [
      { question: '1. (PPA, LDO e LOA) O instrumento de planejamento orçamentário que tem como função estabelecer as metas e prioridades da administração pública federal, orientar a elaboração da lei orçamentária anual e dispor sobre as alterações na legislação tributária é o(a):', options: ['A) Plano Plurianual (PPA).', 'B) Lei de Diretrizes Orçamentárias (LDO).', 'C) Lei Orçamentária Anual (LOA).', 'D) Orçamento de Autoridade Monetária (OAM).'], correctIndex: 1, explanation: '1. B. Conforme art. 165, § 2º, da Constituição Federal, compete à LDO definir metas e prioridades, orientar a elaboração da LOA e dispor sobre alterações na legislação tributária.' },
      { question: '2. (Créditos Adicionais) Diante de uma calamidade pública imprevista e urgente que exige alocação imediata de recursos não previstos no orçamento, o Poder Executivo Federal poderá abrir crédito adicional:', options: ['A) suplementar, exigindo prévia lei específica e indicação de recursos.', 'B) especial, aberto por decreto com reserva de contingência obrigatória.', 'C) extraordinário, por meio de medida provisória, dispensando indicação prévia de recursos.', 'D) ordinário, mediante simples remanejamento interno de empenhos.'], correctIndex: 2, explanation: '2. C. Despesas imprevisíveis e urgentes (como calamidade pública) são atendidas por crédito adicional extraordinário, aberto por medida provisória no âmbito federal e dispensando indicação prévia de recursos.' },
      { question: '3. (Modalidades de Empenho) Para atender às despesas anuais estimadas de energia elétrica e água de uma unidade regional do Banco Central, cujo valor exato varia mensalmente e não pode ser previamente determinado, a modalidade de empenho adequada é:', options: ['A) ordinário.', 'B) estimativo.', 'C) global.', 'D) extraordinário.'], correctIndex: 1, explanation: '3. B. O empenho estimativo é usado para despesas cujo montante exato não se pode determinar previamente (ex.: água, luz, telefone).' },
      { question: '4. (Restos a Pagar) Uma despesa de serviço de manutenção predial foi regularmente empenhada e liquidada em novembro, mas o pagamento efetivo não ocorreu até 31 de dezembro do mesmo exercício. No exercício seguinte, essa despesa será inscrita como:', options: ['A) Despesa de Exercício Anterior (DEA).', 'B) Restos a Pagar Não Processados.', 'C) Restos a Pagar Processados.', 'D) Crédito Adicional Especial.'], correctIndex: 2, explanation: '4. C. Despesas empenhadas e já liquidadas que não foram pagas até 31/dez inscrevem-se como Restos a Pagar Processados.' },
      { question: '5. (Controles Internos) A prática administrativa que impede que um único servidor seja simultaneamente responsável por solicitar uma compra, atestar o recebimento do bem e autorizar o respectivo pagamento denomina-se:', options: ['A) economicidade orçamentária.', 'B) regime de competência.', 'C) segregação de funções.', 'D) repactuação contratual.'], correctIndex: 2, explanation: '5. C. A segregação de funções é um controle interno preventivo essencial que separa atribuições incompatíveis entre diferentes servidores para evitar fraudes e erros.' }
    ]
  },
  {
    id: 'bcb-e6-seguranca',
    group: 'especificos',
    stepNumber: 'E6',
    moduleTitle: 'Módulo II • Específico 06',
    shortTitle: 'Segurança Institucional',
    subtitle: 'Riscos Operacionais • Continuidade de Negócios (BIA, RTO, RPO) • Fraudes • Inteligência Competitiva • SIC',
    discipline: 'Segurança Institucional (Padrão FGV)',
    level: 'Conhecimentos Específicos (Peso 1,2)',
    estimatedTime: '50 min de leitura ativa',
    fgvWeight: 'Em Segurança Institucional (8 questões de peso 1,2 = 9,6 pontos), a FGV cobra conceitos práticos aplicados à proteção de ativos públicos e dados sensíveis.',
    intro: `<p class="leading-relaxed text-[#432f2e]/90">CONCURSO BANCO CENTRAL DO BRASIL (BCB 2026) — CONHECIMENTOS ESPECÍFICOS (PESO 1,2).</p>`,
    sections: [
      {
        id: 'e6-sec1',
        heading: '1. Gerenciamento de Riscos, Continuidade de Negócios e Fraudes',
        body: `
          <ul class="space-y-1.5 text-[#432f2e]/90 list-disc list-inside">
            <li>Ativo (valor), Vulnerabilidade (fraqueza/falha), Ameaça (evento/agente), Risco (probabilidade × impacto). Tratamento: mitigar, evitar, transferir, aceitar.</li>
            <li>BIA: RTO (tempo máximo de parada) e RPO (perda máxima de dados). Planos: PCN, PRD e PGC.</li>
            <li>Triângulo da Fraude (Cressey): Pressão, Oportunidade (mais controlável pela instituição) e Racionalização.</li>
          </ul>
        `
      },
      {
        id: 'e6-sec2',
        heading: '2. Inteligência Competitiva e Segurança da Informação (SIC)',
        body: `
          <ul class="space-y-1.5 text-[#432f2e]/90 list-disc list-inside">
            <li>Inteligência Competitiva: fontes abertas e lícitas (não é espionagem). Ciclo: planejamento → coleta → processamento → disseminação → feedback.</li>
            <li>SIC: MFA, mesa/tela limpa, combate a phishing, engenharia social, ransomware, malware e DDoS.</li>
          </ul>
        `
      }
    ],
    svgDiagramTitle: 'Ponto de Atenção (FGV) • RTO vs. RPO',
    svgDiagram: `<svg viewBox="0 0 840 110" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e]"><text x="420" y="48" text-anchor="middle" fill="#feefb8" font-size="12.5" font-weight="800">Vulnerabilidade (brecha interna) ≠ Ameaça (agente/evento).</text><text x="420" y="76" text-anchor="middle" fill="#c4dae8" font-size="12" font-weight="700">RTO = tempo de parada • RPO = intervalo de backup</text></svg>`,
    fgvTraps: [
      'Ponto de Atenção (FGV): Nunca confunda Vulnerabilidade (é a brecha interna do ativo/controle) com Ameaça (é o agente ou evento externo/interno que se aproveita dessa brecha).',
      'Ponto de Atenção (FGV): Memorize o par RTO vs. RPO: RTO mede o tempo de parada para voltar a funcionar; RPO mede a perda de dados aceitável (intervalo de backup).'
    ],
    quiz: [
      { question: '1. (Riscos Operacionais) Durante uma inspeção de segurança, verificou-se que um servidor de arquivos críticos estava sem atualização de segurança há meses, expondo os dados a invasores externos. Nessa situação, a falta de atualização representa um(a):', options: ['A) ativo institucional.', 'B) ameaça externa.', 'C) vulnerabilidade.', 'D) transferência de risco.'], correctIndex: 2, explanation: '1. C. A falta de atualização é uma vulnerabilidade (fraqueza interna no ativo que pode ser explorada por uma ameaça).' },
      { question: '2. (Continuidade de Negócios) No contexto da Análise de Impacto nos Negócios (BIA), o indicador que define a quantidade máxima tolerável de perda de dados em decorrência de uma falha grave, orientando a frequência dos backups, é o:', options: ['A) RTO (Recovery Time Objective).', 'B) RPO (Recovery Point Objective).', 'C) SLA (Service Level Agreement).', 'D) KPI (Key Performance Indicator).'], correctIndex: 1, explanation: '2. B. O RPO (Recovery Point Objective) mede a perda máxima aceitável de dados (tempo desde o último backup). Já o RTO mede o tempo máximo de parada do serviço.' },
      { question: '3. (Prevenção de Fraudes) Segundo o modelo do Triângulo da Fraude, o fator sobre o qual a organização possui maior capacidade direta de atuação por meio de controles internos, segregação de funções e auditorias é a:', options: ['A) pressão financeira pessoal do funcionário.', 'B) racionalização psicológica individual.', 'C) oportunidade.', 'D) crise econômica externa.'], correctIndex: 2, explanation: '3. C. A oportunidade decorre de falhas ou fragilidades nos controles internos; portanto, é o único vértice do triângulo que a instituição consegue reduzir diretamente.' },
      { question: '4. (Inteligência Competitiva) Em relação à Inteligência Competitiva aplicada à segurança corporativa, assinale a afirmativa correta:', options: ['A) Baseia-se na invasão ilícita de sistemas para obter segredos de terceiros.', 'B) É sinônimo jurídico de espionagem industrial.', 'C) Utiliza métodos éticos e fontes lícitas para coletar e analisar informações de apoio à decisão.', 'D) Dispensa qualquer etapa de análise ou verificação da fonte.'], correctIndex: 2, explanation: '4. C. A Inteligência Competitiva é um processo estritamente ético e lícito, distinto da espionagem ilegal.' },
      { question: '5. (Segurança das Comunicações) Um servidor recebe uma mensagem urgente, aparentemente enviada pelo setor de TI, solicitando que ele clique em um link e informe sua senha institucional para "evitar o bloqueio imediato do e-mail". Essa técnica de manipulação psicológica denomina-se:', options: ['A) phishing / engenharia social.', 'B) criptografia assimétrica.', 'C) backup incremental.', 'D) segregação de funções.'], correctIndex: 0, explanation: '5. A. Trata-se de um ataque clássico de phishing (modalidade de engenharia social) que usa senso de urgência para enganar o usuário e capturar credenciais.' }
    ]
  },
  {
    id: 'bcb-e7-gestao-pessoas',
    group: 'especificos',
    stepNumber: 'E7',
    moduleTitle: 'Módulo II • Específico 07',
    shortTitle: 'Gestão de Pessoas',
    subtitle: 'Modelos de Administração Pública • Recrutamento e Seleção • Benefícios e QVT • Gestão de Desempenho • TD&E • SIRH',
    discipline: 'Gestão de Pessoas (Padrão FGV)',
    level: 'Conhecimentos Específicos (Peso 1,2)',
    estimatedTime: '50 min de leitura ativa',
    fgvWeight: 'Em Gestão de Pessoas (8 questões de peso 1,2 = 9,6 pontos), a FGV cobra situações práticas e a diferença exata entre conceitos próximos.',
    intro: `<p class="leading-relaxed text-[#432f2e]/90">CONCURSO BANCO CENTRAL DO BRASIL (BCB 2026) — CONHECIMENTOS ESPECÍFICOS (PESO 1,2).</p>`,
    sections: [
      {
        id: 'e7-sec1',
        heading: '1. Modelos de Administração Pública, Recrutamento, Seleção e QVT',
        body: `
          <ul class="space-y-1.5 text-[#432f2e]/90 list-disc list-inside">
            <li>Patrimonialista, Burocrático (Weberiano) e Nova Gestão Pública (Gerencial). 6 processos de Chiavenato: Agregar, Aplicar, Recompensar, Desenvolver, Manter e Monitorar.</li>
            <li>Recrutamento (atração: interno, externo, misto) ≠ Seleção (escolha/filtro). Benefícios, higiene, segurança e QVT.</li>
          </ul>
        `
      },
      {
        id: 'e7-sec2',
        heading: '2. Gestão de Desempenho, Vieses, TD&E e SIRH',
        body: `
          <ul class="space-y-1.5 text-[#432f2e]/90 list-disc list-inside">
            <li>Métodos: Escalas Gráficas, Avaliação 360°, Incidentes Críticos, Gestão por Objetivos (APO).</li>
            <li>Vieses: Efeito Halo/Horn, Tendência Central, Leniência/Benevolência, Rigor Excessivo, Recência.</li>
            <li>TD&E: Treinamento (curto prazo/cargo atual), Desenvolvimento (médio/longo prazo/carreira), Educação. 4 etapas (diagnóstico, desenho, execução, avaliação — Kirkpatrick). SIRH (SIAPE/SouGov).</li>
          </ul>
        `
      }
    ],
    svgDiagramTitle: 'Ponto de Atenção (FGV) • TD&E',
    svgDiagram: `<svg viewBox="0 0 840 110" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e]"><text x="420" y="48" text-anchor="middle" fill="#feefb8" font-size="12.5" font-weight="800">Recrutamento (atração) ≠ Seleção (escolha).</text><text x="420" y="76" text-anchor="middle" fill="#c4dae8" font-size="12" font-weight="700">Treinamento = cargo atual • Desenvolvimento = carreira futura</text></svg>`,
    fgvTraps: [
      'Ponto de Atenção (FGV): Nunca confunda Recrutamento (processo de comunicação e atração) com Seleção (processo de decisão e filtro).',
      'Ponto de Atenção (FGV): Memorize a diferença de prazo e foco no TD&E: Treinamento = curto prazo / cargo atual; Desenvolvimento = longo prazo / carreira futura.'
    ],
    quiz: [
      { question: '1. (Modelos de Administração Pública) A reforma administrativa que busca superar a rigidez excessiva e o foco exclusivo nos processos internos, direcionando a atuação do Estado para a eficiência, a descentralização, o controle posterior e o atendimento focado no cidadão, caracteriza o modelo:', options: ['A) patrimonialista.', 'B) burocrático puro.', 'C) gerencial (Nova Gestão Pública).', 'D) autocrático.'], correctIndex: 2, explanation: '1. C. O modelo gerencial (Nova Gestão Pública) desloca o foco dos processos (típico da burocracia) para os resultados, eficiência e satisfação do cidadão.' },
      { question: '2. (Recrutamento e Seleção) Uma instituição pública abriu uma oportunidade para função de liderança e optou por divulgar a vaga apenas entre seus servidores efetivos, visando aproveitar talentos já familiarizados com a cultura organizacional e reduzir custos. Essa estratégia corresponde ao:', options: ['A) recrutamento externo.', 'B) recrutamento interno.', 'C) recrutamento misto.', 'D) processo de demissão voluntária.'], correctIndex: 1, explanation: '2. B. O recrutamento interno busca preencher a vaga com profissionais que já pertencem aos quadros da organização, gerando motivação e economia de tempo/recursos.' },
      { question: '3. (Avaliação de Desempenho - Vieses) Durante a avaliação anual, um gestor atribuiu nota máxima em todos os critérios (incluindo pontualidade e trabalho em equipe) a um servidor apenas porque ele entregou um único relatório excelente no final do ano. Esse erro de avaliação é conhecido como:', options: ['A) tendência central.', 'B) rigor excessivo.', 'C) efeito halo.', 'D) erro de semelhança.'], correctIndex: 2, explanation: '3. C. O efeito halo ocorre quando uma única qualidade positiva marcante "ilumina" e influencia positivamente todos os demais critérios da avaliação.' },
      { question: '4. (TD&E) Um programa institucional voltado a preparar servidores com potencial de liderança para assumir cargos estratégicos nos próximos anos, expandindo sua visão de futuro e competências comportamentais, é classificado como:', options: ['A) recrutamento externo.', 'B) treinamento operacional imediato.', 'C) desenvolvimento de pessoas.', 'D) avaliação de reação.'], correctIndex: 2, explanation: '4. C. O desenvolvimento possui foco de médio e longo prazo, preparando o servidor para posições futuras e responsabilidades mais amplas (diferente do treinamento, focado no cargo atual).' },
      { question: '5. (Avaliação de Desempenho) O método de avaliação de desempenho em que o colaborador recebe feedback simultâneo de seu superior imediato, de seus pares, de seus subordinados e de clientes internos, além de realizar sua própria autoavaliação, é denominado:', options: ['A) avaliação 360 graus (circular).', 'B) método dos incidentes críticos.', 'C) escala gráfica simples.', 'D) escolha forçada.'], correctIndex: 0, explanation: '5. A. A avaliação 360 graus (ou circular) reúne percepções de todos os envolvidos na rede de trabalho do avaliado, além da autoavaliação.' }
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
```[cite: 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99]
