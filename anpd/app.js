/* ============================================================================
   CADERNO DIGITAL - ANPD 2026 (ESPECIALISTA EM REGULAÇÃO • CARGO 3 • CEBRASPE)
   Arquivo: app.js (Lógica, Renderização, Busca, Progresso, Áudio e Material)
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
    intro: `
      <p class="leading-relaxed text-[#432f2e]/90">
        Em <span class="term-hl">Direito Administrativo</span> para a ANPD, o Cebraspe costuma cobrar a distinção exata entre conceitos clássicos (como <span class="term-hl">anulação vs. revogação</span>, <span class="term-hl">delegação vs. avocação</span> e <span class="term-hl">impedimento vs. suspeição</span>) e a literalidade dos prazos da <span class="term-hl">Lei nº 8.112/1990</span> e da <span class="term-hl">Lei nº 9.784/1999</span>.
      </p>
    `,
    sections: [],
    svgDiagramTitle: 'Mapa Rápido: Validade (CO-FI-FO-M-OB), Atributos (P-A-T-I) e Extinção',
    svgDiagram: `<svg viewBox="0 0 840 165" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e] p-2"><text x="420" y="24" text-anchor="middle" fill="#feefb8" font-size="13" font-weight="800">ATOS ADMINISTRATIVOS • CO-FI-FO-M-OB • P-A-T-I • EXTINÇÃO</text><rect x="20" y="42" width="250" height="106" rx="10" fill="#2f201f" stroke="#feefb8" stroke-width="1.6"/><text x="145" y="64" text-anchor="middle" fill="#feefb8" font-size="11" font-weight="800">REQUISITOS (CO-FI-FO-M-OB)</text><text x="36" y="88" fill="#fffdf7" font-size="10">Competência e Finalidade: vinculados</text><text x="36" y="106" fill="#fffdf7" font-size="10">Forma: em regra vinculada (escrita)</text><text x="36" y="124" fill="#c4dae8" font-size="10">Motivo e Objeto: vinc. ou discricionário</text><rect x="295" y="42" width="250" height="106" rx="10" fill="#2f201f" stroke="#c4dae8" stroke-width="1.6"/><text x="420" y="64" text-anchor="middle" fill="#c4dae8" font-size="11" font-weight="800">ATRIBUTOS (P-A-T-I)</text><text x="311" y="88" fill="#fffdf7" font-size="10">Presunção (juris tantum)</text><text x="311" y="106" fill="#fffdf7" font-size="10">Autoexecutoriedade (nem todo ato)</text><text x="311" y="124" fill="#feefb8" font-size="10">Tipicidade e Imperatividade</text><rect x="570" y="42" width="250" height="106" rx="10" fill="#2f201f" stroke="#feefb8" stroke-width="1.6"/><text x="695" y="64" text-anchor="middle" fill="#feefb8" font-size="11" font-weight="800">EXTINÇÃO &amp; CE-NO-RA</text><text x="586" y="88" fill="#fffdf7" font-size="10">Anulação: ilegal (ex tunc)</text><text x="586" y="106" fill="#fffdf7" font-size="10">Revogação: mérito (ex nunc)</text><text x="586" y="124" fill="#c4dae8" font-size="10">Não delega: Norm., Rec., Exclus.</text></svg>`,
    fgvTraps: [
      'O Poder Judiciário não revoga atos administrativos válidos por mérito; apenas anula atos ilegais.',
      'Excesso de poder é vício de competência; desvio de finalidade é atuar dentro da competência buscando fim alheio ao interesse público.',
      'Na Lei nº 8.112/1990, a posse ocorre em até 30 dias da publicação e o exercício em até 15 dias da posse.'
    ],
    quiz: [
      {
        question: '1. O Poder Judiciário pode revogar um ato administrativo discricionário válido praticado pelo Poder Executivo, caso entenda que o ato é inconveniente ao interesse público.',
        options: ['CERTO', 'ERRADO'],
        correctIndex: 1,
        explanation: 'ERRADO. O Judiciário só pode anular atos ilegais; a revogação (por mérito) é exclusiva da Administração que editou o ato.'
      },
      {
        question: '2. A convalidação de ato administrativo com vício sanável de competência não exclusiva produz efeitos retroativos (ex tunc).',
        options: ['CERTO', 'ERRADO'],
        correctIndex: 0,
        explanation: 'CERTO. A convalidação saneia vícios de forma não essencial e competência não exclusiva com efeitos retroativos (ex tunc).'
      },
      {
        question: '3. O desvio de finalidade ocorre quando o agente público pratica o ato fora dos limites de sua competência legal.',
        options: ['CERTO', 'ERRADO'],
        correctIndex: 1,
        explanation: 'ERRADO. Atuar fora da competência configura excesso de poder. Desvio de finalidade é atuar dentro da competência buscando fim diverso do interesse público.'
      },
      {
        question: '4. Conforme a Lei nº 9.784/1999, é vedada a delegação de competência para a decisão de recursos administrativos e para a edição de atos de caráter normativo.',
        options: ['CERTO', 'ERRADO'],
        correctIndex: 0,
        explanation: 'CERTO. Literalidade do art. 13 da Lei nº 9.784/1999 (CE-NO-RA).'
      },
      {
        question: '5. Segundo a Lei nº 8.112/1990, o prazo para o servidor empossado entrar em exercício é de 30 dias, contados da data da posse.',
        options: ['CERTO', 'ERRADO'],
        correctIndex: 1,
        explanation: 'ERRADO. O prazo para posse é de 30 dias; já o prazo para entrar em exercício é de 15 dias contados da posse (art. 15, § 1º).'
      },
      {
        question: '6. O direito da Administração de anular os atos administrativos de que decorram efeitos favoráveis para os destinatários decai em cinco anos, contados da data em que foram praticados, salvo comprovada má-fé.',
        options: ['CERTO', 'ERRADO'],
        correctIndex: 0,
        explanation: 'CERTO. Literalidade do art. 54 da Lei nº 9.784/1999.'
      }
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
    intro: `
      <p class="leading-relaxed text-[#432f2e]/90">
        Como a ANPD é uma <span class="term-hl">autarquia de natureza especial</span> (agência reguladora), esta matéria aparece tanto em Conhecimentos Básicos quanto na Redação Discursiva. Domine <span class="term-hl">falhas de mercado</span>, os instrumentos da <span class="term-hl">Lei nº 13.848/2019</span> e a <span class="term-hl">regulação responsiva</span>.
      </p>
    `,
    sections: [],
    svgDiagramTitle: 'Pirâmide da Regulação Responsiva (ANPD)',
    svgDiagram: `<svg viewBox="0 0 840 165" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e] p-2"><polygon points="420,16 320,62 520,62" fill="#e5989b" stroke="#fffdf7" stroke-width="1.5"/><text x="420" y="49" text-anchor="middle" fill="#432f2e" font-size="10.5" font-weight="800">Topo: Repressão &amp; Sanção</text><polygon points="310,68 530,68 585,108 255,108" fill="#feefb8" stroke="#fffdf7" stroke-width="1.5"/><text x="420" y="92" text-anchor="middle" fill="#432f2e" font-size="11" font-weight="800">Meio: Planos, TACs e Determinações</text><polygon points="245,114 595,114 660,152 180,152" fill="#c4dae8" stroke="#fffdf7" stroke-width="1.5"/><text x="420" y="138" text-anchor="middle" fill="#432f2e" font-size="11.5" font-weight="800">Base: Monitoramento, Orientação e Educação</text></svg>`,
    fgvTraps: [
      'A AIR é prévia (antes da norma) e a ARR é posterior (depois da norma).',
      'A consulta pública tem duração mínima de 45 dias, ressalvado caso excepcional de urgência e relevância motivado.',
      'Pelo art. 28 da LINDB, o agente público só responde pessoalmente por dolo ou erro grosseiro.'
    ],
    quiz: [
      {
        question: '1. A natureza especial das agências reguladoras caracteriza-se pela ausência de tutela ou de subordinação hierárquica, bem como pela autonomia funcional, decisória, administrativa e financeira.',
        options: ['CERTO', 'ERRADO'],
        correctIndex: 0,
        explanation: 'CERTO. Literalidade do art. 3º da Lei nº 13.848/2019.'
      },
      {
        question: '2. Conforme a Lei nº 13.848/2019, a consulta pública para minutas de atos normativos de interesse geral terá duração mínima de 30 dias, não admitindo exceções por urgência.',
        options: ['CERTO', 'ERRADO'],
        correctIndex: 1,
        explanation: 'ERRADO. A duração mínima é de 45 dias, ressalvado caso excepcional de urgência e relevância devidamente motivado.'
      },
      {
        question: '3. A Avaliação de Resultado Regulatório (ARR) é o procedimento prévio destinado a avaliar os possíveis impactos de um ato normativo antes de sua edição.',
        options: ['CERTO', 'ERRADO'],
        correctIndex: 1,
        explanation: 'ERRADO. O procedimento prévio é a AIR. A ARR é a verificação posterior dos efeitos da norma.'
      },
      {
        question: '4. A seleção adversa e o perigo moral são manifestações clássicas da falha de mercado conhecida como assimetria de informação.',
        options: ['CERTO', 'ERRADO'],
        correctIndex: 0,
        explanation: 'CERTO. Seleção adversa (pré-contratual) e perigo moral (pós-contratual).'
      },
      {
        question: '5. De acordo com a LINDB, o agente público responderá pessoalmente por suas decisões ou opiniões técnicas em caso de culpa simples, ainda que sem erro grosseiro.',
        options: ['CERTO', 'ERRADO'],
        correctIndex: 1,
        explanation: 'ERRADO. Pelo art. 28 da LINDB, exige-se dolo ou erro grosseiro.'
      },
      {
        question: '6. Na regulação responsiva, a agência reguladora privilegia medidas educativas e preventivas na base da pirâmide regulatória, escalando para sanções mais severas diante da gravidade ou reincidência.',
        options: ['CERTO', 'ERRADO'],
        correctIndex: 0,
        explanation: 'CERTO. Conceito central da teoria da regulação responsiva aplicada pela ANPD.'
      }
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
    intro: `
      <p class="leading-relaxed text-[#432f2e]/90">
        Conecta teoria de <span class="term-hl">políticas públicas</span> com transformação digital do Estado (<span class="term-hl">Lei nº 14.129/2021</span>), <span class="term-hl">governança multissetorial</span> e regulação comparada (GDPR, DSA, AI Act e Online Safety Act).
      </p>
    `,
    sections: [],
    svgDiagramTitle: 'Ciclo Clássico de Políticas Públicas (5 Etapas)',
    svgDiagram: `<svg viewBox="0 0 840 120" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e]"><text x="420" y="65" text-anchor="middle" fill="#feefb8" font-size="14" font-weight="800">1. Agenda → 2. Formulação → 3. Decisão → 4. Implementação → 5. Avaliação</text></svg>`,
    fgvTraps: [
      'A Lei do Governo Digital (Lei nº 14.129/2021) não elimina o atendimento presencial ou alternativo.',
      'No modelo multissetorial (CGI.br), as decisões envolvem governo, setor privado, comunidade científica e sociedade civil.'
    ],
    quiz: [
      {
        question: '1. A Lei do Governo Digital (Lei nº 14.129/2021) substitui integralmente o atendimento presencial pelo digital, desobrigando os órgãos públicos de oferecer canais alternativos.',
        options: ['CERTO', 'ERRADO'],
        correctIndex: 1,
        explanation: 'ERRADO. A lei preserva o direito ao atendimento presencial ou alternativo para inclusão digital e acessibilidade.'
      },
      {
        question: '2. No modelo multissetorial de governança da internet, as decisões são tomadas exclusivamente pelo Estado, sem participação do setor privado ou da sociedade civil.',
        options: ['CERTO', 'ERRADO'],
        correctIndex: 1,
        explanation: 'ERRADO. Envolve governo, setor privado, comunidade técnica/científica e sociedade civil.'
      },
      {
        question: '3. O Regulamento dos Serviços Digitais (DSA) da União Europeia estabelece obrigações de transparência e gestão de riscos sistêmicos para plataformas digitais.',
        options: ['CERTO', 'ERRADO'],
        correctIndex: 0,
        explanation: 'CERTO. O DSA foca em responsabilidade intermediária, transparência e mitigação de riscos sistêmicos.'
      },
      {
        question: '4. O Regulamento da Inteligência Artificial da União Europeia (AI Act) adota uma abordagem baseada em níveis de risco para definir as exigências aplicáveis aos sistemas de IA.',
        options: ['CERTO', 'ERRADO'],
        correctIndex: 0,
        explanation: 'CERTO. Classifica sistemas em risco inaceitável, alto, limitado e mínimo.'
      },
      {
        question: '5. Os laboratórios de inovação previstos na Lei do Governo Digital são espaços colaborativos voltados ao desenvolvimento de ideias, ferramentas e métodos inovadores para a gestão pública.',
        options: ['CERTO', 'ERRADO'],
        correctIndex: 0,
        explanation: 'CERTO. Conceito alinhado à Lei nº 14.129/2021.'
      },
      {
        question: '6. No ciclo de políticas públicas, a fase de formação da agenda ocorre após a avaliação dos impactos da política implementada.',
        options: ['CERTO', 'ERRADO'],
        correctIndex: 1,
        explanation: 'ERRADO. A formação da agenda é a primeira etapa do ciclo clássico.'
      }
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
    fgvWeight: 'Novidade legislativa de alto peso (estude junto ao art. 14 da LGPD)',
    intro: `
      <p class="leading-relaxed text-[#432f2e]/90">
        O <span class="term-hl">Estatuto Digital da Criança e do Adolescente</span> (Lei nº 15.211/2025, regulamentada pelo Decreto nº 12.880/2026) protege o público infantojuvenil sob a doutrina da <span class="term-hl">proteção integral</span> e do <span class="term-hl">melhor interesse</span>.
      </p>
    `,
    sections: [],
    svgDiagramTitle: 'Tríade Protetiva do ECA Digital',
    svgDiagram: `<svg viewBox="0 0 840 120" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e]"><text x="420" y="65" text-anchor="middle" fill="#c4dae8" font-size="14" font-weight="800">Acesso Provável • Privacy by Default • Aferição Proporcional sem Perfilamento</text></svg>`,
    fgvTraps: [
      'As obrigações não se restringem a aplicativos infantis: alcançam também plataformas de uso geral de acesso provável.',
      'A autodeclaração simples não basta em serviços com riscos relevantes.'
    ],
    quiz: [
      {
        question: '1. A proteção prevista no ECA Digital aplica-se exclusivamente aos jogos e redes sociais direcionados ao público infantil, excluindo plataformas generalistas de acesso provável por adolescentes.',
        options: ['CERTO', 'ERRADO'],
        correctIndex: 1,
        explanation: 'ERRADO. Alcança tanto serviços direcionados quanto os de acesso provável por crianças e adolescentes.'
      },
      {
        question: '2. As configurações padrão de privacidade em serviços digitais acessíveis por crianças e adolescentes devem ser as mais protetivas possíveis.',
        options: ['CERTO', 'ERRADO'],
        correctIndex: 0,
        explanation: 'CERTO. Dever de configuração padrão mais protetiva (privacy/safety by default).'
      },
      {
        question: '3. Os dados coletados exclusivamente para a aferição de idade podem ser livremente reutilizados pela plataforma para direcionamento de publicidade comercial.',
        options: ['CERTO', 'ERRADO'],
        correctIndex: 1,
        explanation: 'ERRADO. Viola os princípios da finalidade e da minimização de dados.'
      },
      {
        question: '4. A autodeclaração simples da data de nascimento é suficiente para afastar a responsabilidade dos fornecedores quanto à verificação etária em ambientes de alto risco.',
        options: ['CERTO', 'ERRADO'],
        correctIndex: 1,
        explanation: 'ERRADO. A autodeclaração simples não é suficiente em serviços com risco relevante.'
      },
      {
        question: '5. O princípio do melhor interesse da criança e do adolescente orienta a gestão de riscos contra arquiteturas persuasivas que estimulem o uso compulsivo.',
        options: ['CERTO', 'ERRADO'],
        correctIndex: 0,
        explanation: 'CERTO. A proteção integral exige mitigar impactos do design manipulativo.'
      }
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
    intro: `
      <p class="leading-relaxed text-[#432f2e]/90">
        A <span class="term-hl">LGPD</span> é a espinha dorsal da ANPD. Nas provas do Cebraspe, concentre-se na literalidade dos conceitos, nas exceções do art. 4º, na diferença entre as <span class="term-hl">bases legais</span> (dados comuns vs. sensíveis) e nas sanções administrativas.
      </p>
    `,
    sections: [],
    svgDiagramTitle: 'Resumo Visual LGPD: Comuns (Art. 7º) vs. Sensíveis (Art. 11)',
    svgDiagram: `<svg viewBox="0 0 840 120" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e]"><text x="420" y="65" text-anchor="middle" fill="#feefb8" font-size="14" font-weight="800">Legítimo Interesse &amp; Crédito: SÓ no Art. 7º (Comuns) • Prevenção à Fraude: Art. 11 (Sensíveis)</text></svg>`,
    fgvTraps: [
      'A exceção de fins particulares e não econômicos vale apenas para pessoa natural.',
      'Para fins acadêmicos, continuam aplicáveis os arts. 7º e 11.',
      'Multas simples e diária (art. 52, § 3º) não se aplicam a órgãos e entidades públicos.'
    ],
    quiz: [
      {
        question: '1. As normas gerais contidas na LGPD são de interesse nacional e devem ser observadas pela União, pelos Estados, pelo Distrito Federal e pelos Municípios.',
        options: ['CERTO', 'ERRADO'],
        correctIndex: 0,
        explanation: 'CERTO. Literalidade do art. 1º, parágrafo único, da LGPD.'
      },
      {
        question: '2. O tratamento de dados pessoais realizado para fins exclusivamente acadêmicos está totalmente fora do âmbito de aplicação da LGPD, não precisando observar nenhuma de suas bases legais.',
        options: ['CERTO', 'ERRADO'],
        correctIndex: 1,
        explanation: 'ERRADO. Aplicam-se os arts. 7º e 11 (bases legais).'
      },
      {
        question: '3. Os dados relativos à filiação a sindicato ou a organização de caráter político são classificados pela LGPD como dados pessoais sensíveis.',
        options: ['CERTO', 'ERRADO'],
        correctIndex: 0,
        explanation: 'CERTO. Literalidade do art. 5º, II, da LGPD.'
      },
      {
        question: '4. O legítimo interesse do controlador é uma hipótese legal válida para autorizar o tratamento de dados pessoais sensíveis, desde que devidamente justificado em Relatório de Impacto.',
        options: ['CERTO', 'ERRADO'],
        correctIndex: 1,
        explanation: 'ERRADO. O legítimo interesse consta apenas no art. 7º (dados comuns).'
      },
      {
        question: '5. O prazo máximo para o controlador fornecer ao titular declaração clara e completa sobre os dados pessoais tratados, quando solicitado, é de até 15 dias contados do requerimento.',
        options: ['CERTO', 'ERRADO'],
        correctIndex: 0,
        explanation: 'CERTO. Art. 19, II, da LGPD (formato simplificado é imediato).'
      },
      {
        question: '6. A ANPD poderá aplicar multa simples de até 2% do faturamento, limitada a R$ 50 milhões por infração, aos órgãos e entidades da administração pública direta que violarem a LGPD.',
        options: ['CERTO', 'ERRADO'],
        correctIndex: 1,
        explanation: 'ERRADO. As multas simples e diária não se aplicam a entidades e órgãos públicos (art. 52, § 3º).'
      },
      {
        question: '7. O titular tem direito de solicitar a revisão de decisões tomadas unicamente com base em tratamento automatizado de dados pessoais que afetem seus interesses.',
        options: ['CERTO', 'ERRADO'],
        correctIndex: 0,
        explanation: 'CERTO. Literalidade do art. 20 da LGPD.'
      }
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
    fgvWeight: 'Peso alto em Específicos e na fundamentação da Discursiva',
    intro: `
      <p class="leading-relaxed text-[#432f2e]/90">
        Foca em <span class="term-hl">validade interna/externa</span>, diferença entre <span class="term-hl">correlação e causalidade</span>, métodos quantitativos, qualitativos e mistos, tipos de avaliação de políticas públicas e a <span class="term-hl">pirâmide informacional</span>.
      </p>
    `,
    sections: [],
    svgDiagramTitle: 'Pirâmide Informacional na ANPD',
    svgDiagram: `<svg viewBox="0 0 840 165" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e] p-2"><polygon points="420,16 320,52 520,52" fill="#e5989b" stroke="#fffdf7" stroke-width="1.4"/><text x="420" y="42" text-anchor="middle" fill="#432f2e" font-size="10" font-weight="800">Evidência Regulatória</text><polygon points="312,58 528,58 575,88 265,88" fill="#feefb8" stroke="#fffdf7" stroke-width="1.4"/><text x="420" y="77" text-anchor="middle" fill="#432f2e" font-size="10.5" font-weight="800">Conhecimento</text><polygon points="256,94 584,94 630,122 210,122" fill="#c4dae8" stroke="#fffdf7" stroke-width="1.4"/><text x="420" y="112" text-anchor="middle" fill="#432f2e" font-size="10.5" font-weight="800">Informação</text><polygon points="200,128 640,128 690,154 150,154" fill="#fffdf7" stroke="#fffdf7" stroke-width="1.4"/><text x="420" y="145" text-anchor="middle" fill="#432f2e" font-size="10.5" font-weight="800">Dados Brutos</text></svg>`,
    fgvTraps: [
      'Correlação não implica causalidade: pode haver coincidência ou variável de confusão.',
      'A tomada de decisão baseada em evidências não substitui o juízo político-normativo.'
    ],
    quiz: [
      {
        question: '1. A existência de forte correlação estatística positiva entre duas variáveis é suficiente para comprovar uma relação de causalidade direta entre elas.',
        options: ['CERTO', 'ERRADO'],
        correctIndex: 1,
        explanation: 'ERRADO. Correlação não implica causalidade; pode haver coincidência ou variável de confusão.'
      },
      {
        question: '2. A pesquisa de métodos mistos combina dados quantitativos e qualitativos, permitindo a triangulação de evidências para fortalecer a análise.',
        options: ['CERTO', 'ERRADO'],
        correctIndex: 0,
        explanation: 'CERTO. Os métodos mistos integram as forças das abordagens quantitativa e qualitativa.'
      },
      {
        question: '3. A avaliação de impacto de uma política pública busca isolar as mudanças que podem ser atribuídas causalmente à intervenção estatal.',
        options: ['CERTO', 'ERRADO'],
        correctIndex: 0,
        explanation: 'CERTO. Diferente do acompanhamento de resultados, verifica o efeito causal.'
      },
      {
        question: '4. O direito comparado consiste exclusivamente na análise da jurisprudência dos tribunais superiores nacionais.',
        options: ['CERTO', 'ERRADO'],
        correctIndex: 1,
        explanation: 'ERRADO. Analisa e compara marcos regulatórios de diferentes países ou jurisdições.'
      },
      {
        question: '5. Os estudos de futuro e a análise de cenários têm como objetivo prever com exatidão matemática um único resultado futuro para embasar a regulação.',
        options: ['CERTO', 'ERRADO'],
        correctIndex: 1,
        explanation: 'ERRADO. Trabalha com múltiplos cenários plausíveis e incertezas.'
      },
      {
        question: '6. A validade externa de uma pesquisa refere-se à possibilidade de generalização de seus resultados para outros contextos ou populações além da amostra estudada.',
        options: ['CERTO', 'ERRADO'],
        correctIndex: 0,
        explanation: 'CERTO. Conceito clássico de validade externa.'
      },
      {
        question: '7. A reprodutibilidade na produção de conhecimento técnico-regulatório exige a documentação clara das fontes, premissas e métodos empregados, possibilitando a verificação independente dos achados.',
        options: ['CERTO', 'ERRADO'],
        correctIndex: 0,
        explanation: 'CERTO. Rastreabilidade e reprodutibilidade garantem rigor técnico e transparência.'
      },
      {
        question: '8. O uso de dados brutos sem contextualização ou análise metodológica já constitui, por si só, evidência regulatória suficiente para embasar sanções administrativas.',
        options: ['CERTO', 'ERRADO'],
        correctIndex: 1,
        explanation: 'ERRADO. Dados brutos precisam ser tratados e interpretados metodologicamente.'
      }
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
    fgvWeight: 'Central em Específicos e na Situação-Problema (Cargo 3)',
    intro: `
      <p class="leading-relaxed text-[#432f2e]/90">
        Domine a distinção entre <span class="term-hl">risco inerente e residual</span>, os controles <span class="term-hl">preventivo, detectivo e corretivo</span>, as 4 estratégias de resposta e a subordinação do apetite ao risco aos direitos fundamentais.
      </p>
    `,
    sections: [],
    svgDiagramTitle: 'Tríade dos Controles Internos',
    svgDiagram: `<svg viewBox="0 0 840 120" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e]"><text x="420" y="65" text-anchor="middle" fill="#c4dae8" font-size="14" font-weight="800">Preventivo (antes) • Detectivo (durante/logo após) • Corretivo (após o evento)</text></svg>`,
    fgvTraps: [
      'Risco inerente = sem controles; risco residual = após controles.',
      'Compartilhar ou transferir o risco por contrato não isenta a responsabilidade legal/regulatória.'
    ],
    quiz: [
      {
        question: '1. O risco residual corresponde ao nível de risco a que a organização está exposta antes da implementação de quaisquer controles internos ou medidas de mitigação.',
        options: ['CERTO', 'ERRADO'],
        correctIndex: 1,
        explanation: 'ERRADO. Antes dos controles é o risco inerente.'
      },
      {
        question: '2. Controles detectivos têm como finalidade principal impedir que o evento de risco ocorra, atuando exclusivamente antes da materialização da ameaça.',
        options: ['CERTO', 'ERRADO'],
        correctIndex: 1,
        explanation: 'ERRADO. Quem atua antes é o controle preventivo; detectivos identificam desvios durante ou após.'
      },
      {
        question: '3. Na regulação de proteção de dados e ambientes digitais, o apetite ao risco de uma plataforma pode legitimar a redução de salvaguardas exigidas por lei para grupos vulneráveis.',
        options: ['CERTO', 'ERRADO'],
        correctIndex: 1,
        explanation: 'ERRADO. Apetite e tolerância subordinam-se aos limites jurídicos e direitos fundamentais.'
      },
      {
        question: '4. A estratégia de tratamento conhecida como "evitar o risco" consiste em descontinuar a atividade ou o processo que origina a exposição inaceitável.',
        options: ['CERTO', 'ERRADO'],
        correctIndex: 0,
        explanation: 'CERTO. Evitar significa cessar ou não iniciar a atividade geradora do risco.'
      },
      {
        question: '5. A transferência ou o compartilhamento de um risco por meio de contrato isenta automaticamente o controlador de suas obrigações legais perante os titulares e o órgão regulador.',
        options: ['CERTO', 'ERRADO'],
        correctIndex: 1,
        explanation: 'ERRADO. Compartilhar não transfere automaticamente a responsabilidade legal.'
      },
      {
        question: '6. O monitoramento contínuo de controles e o uso de indicadores de conformidade são essenciais para avaliar a efetividade das medidas corretivas e preventivas implementadas.',
        options: ['CERTO', 'ERRADO'],
        correctIndex: 0,
        explanation: 'CERTO. Sem indicadores, não se comprova a redução do risco residual.'
      }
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
    fgvWeight: 'Fecha os Específicos com SWOT, BSC, KPIs e Nova Lei de Licitações',
    intro: `
      <p class="leading-relaxed text-[#432f2e]/90">
        Abrange <span class="term-hl">SWOT, PESTEL, BSC e OKRs</span>, cadeia de valor (<span class="term-hl">eficiência, eficácia e efetividade</span>), <span class="term-hl">BPM/RPA</span>, fases da <span class="term-hl">Lei nº 14.133/2021</span> e uso seguro de IA no setor público.
      </p>
    `,
    sections: [],
    svgDiagramTitle: 'Cadeia de Valor Pública & Ordem da Licitação (Art. 17)',
    svgDiagram: `<svg viewBox="0 0 840 120" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e]"><text x="420" y="65" text-anchor="middle" fill="#feefb8" font-size="14" font-weight="800">Insumo → Processo (Eficiência) → Produto → Resultado (Eficácia) → Impacto (Efetividade)</text></svg>`,
    fgvTraps: [
      'No BSC público, o topo é a sociedade / valor público, e o orçamento é meio.',
      'A IA generativa no setor público exige supervisão humana mesmo quando alimentada por documentos oficiais.'
    ],
    quiz: [
      {
        question: '1. Na análise SWOT aplicada a uma agência reguladora, as oportunidades e ameaças correspondem às variáveis do ambiente interno, diretamente controláveis pela gestão.',
        options: ['CERTO', 'ERRADO'],
        correctIndex: 1,
        explanation: 'ERRADO. Forças e fraquezas são internas; oportunidades e ameaças são externas.'
      },
      {
        question: '2. No Balanced Scorecard (BSC) adaptado ao setor público, a perspectiva orçamentária ou financeira ocupa o topo da hierarquia estratégica, acima da geração de valor para a sociedade.',
        options: ['CERTO', 'ERRADO'],
        correctIndex: 1,
        explanation: 'ERRADO. No setor público, o topo é a sociedade / valor público.'
      },
      {
        question: '3. O indicador de efetividade mede o impacto real e duradouro produzido pela política pública ou atuação regulatória na sociedade.',
        options: ['CERTO', 'ERRADO'],
        correctIndex: 0,
        explanation: 'CERTO. Efetividade = impacto social real.'
      },
      {
        question: '4. Conforme a Lei nº 14.133/2021, a fase de habilitação ocorre, em regra, após a fase de julgamento das propostas.',
        options: ['CERTO', 'ERRADO'],
        correctIndex: 0,
        explanation: 'CERTO. Inversão de fases consolidada no art. 17 da Nova Lei de Licitações.'
      },
      {
        question: '5. A Automação Robótica de Processos (RPA) é uma ferramenta voltada à execução automatizada de tarefas digitais repetitivas e baseadas em regras.',
        options: ['CERTO', 'ERRADO'],
        correctIndex: 0,
        explanation: 'CERTO. Conceito clássico de RPA.'
      },
      {
        question: '6. O uso de inteligência artificial generativa no setor público dispensa a supervisão humana, desde que o modelo seja alimentado exclusivamente por documentos oficiais.',
        options: ['CERTO', 'ERRADO'],
        correctIndex: 1,
        explanation: 'ERRADO. Exige-se sempre supervisão humana, verificação de resultados e proteção de dados.'
      }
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
    fgvWeight: 'Decisivo na classificação final (fórmula NR = NC − 4 × NE ÷ TL)',
    intro: `
      <p class="leading-relaxed text-[#432f2e]/90">
        Guia visual das duas provas discursivas da ANPD (peso 3): <span class="term-hl">Redação Padrão</span> (tema infantojuvenil) e <span class="term-hl">Situação-Problema</span> (algoritmo sem revisão humana e exclusão de idosos), ambas limitadas a <span class="term-hl">20 linhas</span>.
      </p>
    `,
    sections: [],
    svgDiagramTitle: 'Fórmula Cebraspe & Tempo Recomendado',
    svgDiagram: `<svg viewBox="0 0 840 120" class="w-full h-auto rounded-xl bg-[#432f2e] border-2 border-[#432f2e]"><text x="420" y="65" text-anchor="middle" fill="#feefb8" font-size="14" font-weight="800">NR / NQD = NC − 4 × NE ÷ TL • Limite: 20 linhas • Tempo: ~1h15min (em 5h)</text></svg>`,
    fgvTraps: [
      'Jamais use marcadores na folha definitiva: escreva sempre em texto corrido dividido em parágrafos.',
      'Não assine nem rubrique o texto definitivo (zera a prova).',
      'Tudo o que ultrapassar a linha 20 é ignorado pela banca.'
    ],
    quiz: [
      {
        question: 'Na prova discursiva do Cebraspe para a ANPD, qual prática favorece a nota máxima em NC e reduz descontos em NE?',
        options: [
          'Abrir com longa citação histórica e encerrar com proposta ENEM de cinco elementos.',
          'Espelhar exatamente a ordem dos tópicos em parágrafos curtos e objetivos, em texto corrido até 20 linhas.',
          'Usar marcadores de tópicos na folha definitiva para economizar conectivos.',
          'Citar números de leis duvidosos para demonstrar erudição.'
        ],
        correctIndex: 1,
        explanation: 'Correta: B. O Cebraspe premia aderência direta aos comandos, clareza e correção gramatical.'
      }
    ]
  }
];

/* Conteúdo integral das apostilas em PDF */
const PDF_SECTIONS = {
  "bas1-direito-adm": [
    {
      id: "adm-1",
      heading: "1. Atos Administrativos: Requisitos (CO-FI-FO-M-OB) e Atributos (P-A-T-I)",
      body: `<p>O ato administrativo é a manifestação unilateral de vontade da Administração Pública (ou de quem lhe faça as vezes) que tenha por fim imediato adquirir, resguardar, transferir, modificar, extinguir e declarar direitos, ou impor obrigações.</p>
      <div class="tabela"><table><tr><td><strong>Requisito</strong></td><td><strong>Natureza</strong></td><td><strong>Conceito e Regra Essencial</strong></td></tr>
      <tr><td><strong>Competência</strong></td><td>Vinculado</td><td>Poder legal atribuído ao agente. Irrenunciável, mas pode ser delegada ou avocada nos limites da lei.</td></tr>
      <tr><td><strong>Finalidade</strong></td><td>Vinculado</td><td>Objetivo de interesse público. Desrespeito gera desvio de finalidade (abuso de poder).</td></tr>
      <tr><td><strong>Forma</strong></td><td>Vinculado</td><td>Modo de exteriorização do ato (em regra, escrita).</td></tr>
      <tr><td><strong>Motivo</strong></td><td>Vinculado ou Discricionário</td><td>Pressuposto de fato e de direito. <strong>Teoria dos Motivos Determinantes:</strong> uma vez declarado, vincula o ato à sua veracidade.</td></tr>
      <tr><td><strong>Objeto</strong></td><td>Vinculado ou Discricionário</td><td>Conteúdo material do ato (efeito jurídico imediato).</td></tr></table></div>
      <ul><li><strong>Presunção de legitimidade e veracidade:</strong> relativa (<em>juris tantum</em>), transfere o ônus da prova ao administrado.</li>
      <li><strong>Autoexecutoriedade:</strong> executar diretamente sem autorização prévia do Judiciário (nem todo ato possui; ex.: cobrança de multa exige execução fiscal).</li>
      <li><strong>Tipicidade:</strong> deve corresponder a figuras previamente definidas em lei.</li>
      <li><strong>Imperatividade:</strong> poder de impor unilateralmente obrigações (presente em atos restritivos/de polícia, ausente em negociais ou enunciativos).</li></ul>`
    },
    {
      id: "adm-2",
      heading: "2. Extinção, Convalidação e Decadência",
      body: `<div class="tabela"><table><tr><td><strong>Forma</strong></td><td><strong>Efeitos</strong></td><td><strong>Causa e Competência</strong></td></tr>
      <tr><td><strong>Anulação (Invalidação)</strong></td><td>Ex tunc (retroativos)</td><td>Ilegalidade. Pela Administração (autotutela) ou pelo Poder Judiciário.</td></tr>
      <tr><td><strong>Revogação</strong></td><td>Ex nunc (não retroativos)</td><td>Conveniência e oportunidade (mérito). Ato válido e discricionário. Exclusiva da Administração.</td></tr>
      <tr><td><strong>Cassação</strong></td><td>Ex nunc</td><td>Beneficiário descumpre condições legais para manter o ato (ex.: licença de funcionamento).</td></tr>
      <tr><td><strong>Convalidação</strong></td><td>Ex tunc</td><td>Vícios sanáveis (competência não exclusiva e forma não essencial, mnemônico FO-CO), sem lesão ao interesse público nem prejuízo a terceiros.</td></tr></table></div>
      <div class="nota"><strong>Ponto de Atenção (Cebraspe):</strong> Decadência administrativa (art. 54, Lei nº 9.784/1999): 5 anos para anular atos favoráveis aos destinatários, salvo comprovada má-fé.</div>`
    },
    {
      id: "adm-3",
      heading: "3. Poderes da Administração e Abuso de Poder",
      body: `<ul><li><strong>Poder Hierárquico:</strong> estrutura subordinação interna, permite dar ordens, fiscalizar, rever atos, delegar e avocar competências.</li>
      <li><strong>Poder Disciplinar:</strong> apura infrações e aplica penalidades a servidores e particulares com vínculo específico (contratados, concessionários).</li>
      <li><strong>Poder Regulamentar (Normativo):</strong> decretos e resoluções para fiel execução das leis; não cria direitos ou obrigações novas fora da lei.</li>
      <li><strong>Poder de Polícia:</strong> restringe e condiciona direitos em prol do interesse público (discricionariedade, autoexecutoriedade e coercibilidade).</li>
      <li><strong>Abuso de Poder:</strong> gênero com duas espécies: <strong>Excesso de Poder</strong> (vício de competência) e <strong>Desvio de Finalidade</strong> (atua na competência, mas busca interesse diverso do público).</li></ul>`
    },
    {
      id: "adm-4",
      heading: "4. Lei nº 8.112/1990 (Regime Jurídico Único)",
      body: `<ul><li><strong>Provimento (art. 8º):</strong> nomeação (única forma originária), promoção, readaptação, reversão, aproveitamento, reintegração e recondução.</li>
      <li><strong>Posse e Exercício:</strong> 30 dias da publicação para posse; 15 dias da posse para entrar em exercício.</li>
      <li><strong>Estabilidade:</strong> 3 anos de efetivo exercício (EC 19/1998) e avaliação especial de desempenho.</li>
      <li><strong>Vacância (art. 33):</strong> exoneração, demissão, promoção, readaptação, aposentadoria, posse em outro cargo inacumulável e falecimento.</li>
      <li><strong>Penalidades (art. 127):</strong> advertência (prescreve em 180 dias); suspensão até 90 dias (2 anos); demissão, cassação de aposentadoria/disponibilidade e destituição de cargo em comissão (5 anos).</li></ul>
      <div class="nota"><strong>Atenção:</strong> Exoneração não é penalidade disciplinar (a pedido ou de ofício). Reintegração é o retorno do servidor estável demitido ilegalmente (com ressarcimento).</div>`
    },
    {
      id: "adm-5",
      heading: "5. Lei nº 9.784/1999 (Processo Administrativo Federal)",
      body: `<ul><li><strong>Não pode ser delegado (CE-NO-RA):</strong> atos de caráter Normativo; decisão de Recursos Administrativos; competência Exclusiva.</li>
      <li><strong>Delegação e Avocação:</strong> delegação a subordinados ou não, sempre revogável. Avocação é excepcional, temporária, motivada e sobre órgão hierarquicamente inferior.</li>
      <li><strong>Impedimento (art. 18, objetivo) vs. Suspeição (art. 20, subjetivo):</strong> impedimento envolve interesse direto/indireto, atuação como perito/testemunha/representante (ou parente até 3º grau) ou litígio (omissão é falta grave). Suspeição é amizade íntima ou inimizade notória até 3º grau (recurso sem efeito suspensivo).</li>
      <li><strong>Recursos (arts. 56 a 65):</strong> 10 dias para interpor; 30 dias para decidir (prorrogável por igual período); em regra sem efeito suspensivo; até três instâncias administrativas.</li></ul>`
    }
  ],
  "bas2-regulacao": [
    {
      id: "reg-1",
      heading: "1. Papel Regulador do Estado e Falhas de Mercado",
      body: `<p>A regulação divide-se em econômica (preços, entrada/saída, concorrência) e social (saúde, segurança, meio ambiente, consumidor e privacidade/proteção de dados).</p>
      <div class="tabela"><table><tr><td><strong>Falha / Conceito</strong></td><td><strong>Definição e Exemplo Prático</strong></td></tr>
      <tr><td><strong>Externalidades</strong></td><td>Efeitos positivos ou negativos sobre terceiros fora do preço de mercado (poluição; vazamento massivo de dados).</td></tr>
      <tr><td><strong>Bens Públicos</strong></td><td>Não rivais e não excludentes (iluminação pública, defesa nacional).</td></tr>
      <tr><td><strong>Assimetria de Informação</strong></td><td>Seleção adversa (antes do contrato) e perigo moral / moral hazard (após o contrato).</td></tr>
      <tr><td><strong>Poder de Mercado</strong></td><td>Monopólios naturais ou oligopólios com preços acima do competitivo e barreiras de entrada.</td></tr>
      <tr><td><strong>Falhas de Governo</strong></td><td>Ineficiência estatal, excesso de burocracia ou captura regulatória.</td></tr></table></div>`
    },
    {
      id: "reg-2",
      heading: "2. Lei das Agências Reguladoras (Lei nº 13.848/2019)",
      body: `<p>A natureza especial caracteriza-se pela ausência de tutela ou subordinação hierárquica, autonomia funcional, decisória, administrativa e financeira e investidura a termo (mandatos fixos e não coincidentes).</p>
      <div class="tabela"><table><tr><td><strong>Instrumento</strong></td><td><strong>Regra Essencial</strong></td></tr>
      <tr><td><strong>AIR</strong></td><td>Procedimento prévio à adoção/alteração de atos normativos de interesse geral.</td></tr>
      <tr><td><strong>Consulta Pública</strong></td><td>Obrigatória antes de decisão sobre minutas; mínimo de 45 dias (salvo urgência motivada).</td></tr>
      <tr><td><strong>Audiência Pública</strong></td><td>Mecanismo facultativo para formação de juízo e decisão em matéria relevante.</td></tr>
      <tr><td><strong>Agenda Regulatória</strong></td><td>Temas prioritários alinhados ao Plano Estratégico.</td></tr>
      <tr><td><strong>Plano Estratégico e PGA</strong></td><td>Estratégico: quadrienal (4 anos). PGA: metas anuais, indicadores e orçamento.</td></tr>
      <tr><td><strong>ARR</strong></td><td>Verificação posterior dos efeitos decorrentes da edição de ato normativo.</td></tr>
      <tr><td><strong>Ouvidoria</strong></td><td>Sem subordinação hierárquica à Diretoria Colegiada; relatório anual.</td></tr></table></div>
      <div class="nota"><strong>Ponto de Atenção (Cebraspe):</strong> A AIR é prévia e a ARR é posterior. O Conselho Diretor não é obrigado a acatar as conclusões da AIR, mas deve justificar formalmente se divergir.</div>`
    },
    {
      id: "reg-3",
      heading: "3. Regulação Responsiva",
      body: `<ul><li><strong>Base da pirâmide (monitoramento e orientação):</strong> medidas educativas, preventivas, persuasivas e incentivos à conformidade voluntária.</li>
      <li><strong>Meio da pirâmide (prevenção e advertência):</strong> planos de conformidade, TACs e determinações corretivas.</li>
      <li><strong>Topo da pirâmide (repressão e sanção):</strong> multas elevadas, bloqueio de dados, suspensão ou proibição (infrações graves ou reincidência).</li></ul>`
    },
    {
      id: "reg-4",
      heading: "4. LINDB (Arts. 20 a 30) e Lei da Liberdade Econômica (Lei nº 13.874/2019)",
      body: `<ul><li><strong>LINDB:</strong> consequências práticas obrigatórias (art. 20), regime de transição proporcional (art. 23) e responsabilização pessoal restrita a <strong>dolo ou erro grosseiro</strong> (art. 28).</li>
      <li><strong>Liberdade Econômica:</strong> livre iniciativa, intervenção subsidiária e excepcional do Estado e combate ao abuso do poder regulatório.</li></ul>`
    }
  ],
  "bas3-politicas-digitais": [
    {
      id: "ppd-1",
      heading: "1. Ciclo Clássico de Políticas Públicas",
      body: `<p>Políticas públicas podem ser distributivas, redistributivas, regulatórias ou constitutivas. Ciclo de 5 fases:</p>
      <ul><li><strong>1. Formação da Agenda:</strong> problema social recebe atenção prioritária.</li>
      <li><strong>2. Formulação de Alternativas:</strong> desenho técnico/político, custos, benefícios e viabilidade.</li>
      <li><strong>3. Tomada de Decisão:</strong> escolha formal (leis, decretos, planos, regulamentos).</li>
      <li><strong>4. Implementação:</strong> execução prática, recursos, sistemas e entregas.</li>
      <li><strong>5. Avaliação:</strong> ex ante, monitoramento e ex post para continuidade, reformulação ou encerramento.</li></ul>`
    },
    {
      id: "ppd-2",
      heading: "2. Lei do Governo Digital (Lei nº 14.129/2021)",
      body: `<div class="tabela"><table><tr><td><strong>Eixo</strong></td><td><strong>Regras e Conceitos Essenciais</strong></td></tr>
      <tr><td><strong>Prestação Digital</strong></td><td>Formato digital, autosserviço, linguagem clara, CPF como número único e interoperabilidade.</td></tr>
      <tr><td><strong>Governo como Plataforma</strong></td><td>Uso de dados públicos e interação entre agentes públicos e privados para novos serviços.</td></tr>
      <tr><td><strong>Laboratórios de Inovação</strong></td><td>Espaços abertos e colaborativos para ideias, ferramentas e métodos inovadores.</td></tr>
      <tr><td><strong>Governança, Riscos e Controle</strong></td><td>Gestão de riscos, controle interno e auditoria contínua (LGPD e LAI).</td></tr></table></div>
      <div class="nota"><strong>Ponto de Atenção (Cebraspe):</strong> A transformação digital não elimina o atendimento presencial ou alternativo para inclusão digital.</div>`
    },
    {
      id: "ppd-3",
      heading: "3. Governança Multissetorial e Cidadania Digital",
      body: `<ul><li><strong>4 setores (CGI.br / multistakeholder):</strong> Governo/Setor Público, Setor Empresarial/Privado, Comunidade Científica e Tecnológica e Terceiro Setor/Sociedade Civil.</li>
      <li><strong>Cidadania digital:</strong> conectividade significativa, acessibilidade, letramento digital e salvaguardas para grupos vulneráveis (crianças, adolescentes, idosos, PcDs).</li></ul>`
    },
    {
      id: "ppd-4",
      heading: "4. Regulação Internacional de Plataformas e Avaliação",
      body: `<div class="tabela"><table><tr><td><strong>País / Bloco</strong></td><td><strong>Marcos Regulatórios</strong></td></tr>
      <tr><td><strong>União Europeia</strong></td><td>GDPR (dados), DSA (transparência, moderação e riscos sistêmicos) e AI Act (risco inaceitável, alto, limitado e mínimo).</td></tr>
      <tr><td><strong>Reino Unido</strong></td><td>Online Safety Act (dever de cuidado legal para proteger usuários, especialmente menores).</td></tr>
      <tr><td><strong>Austrália</strong></td><td>eSafety (segurança online, proteção de menores e equilíbrio com grandes plataformas).</td></tr></table></div>
      <p><strong>Monitoramento × Avaliação:</strong> monitoramento acompanha continuamente a execução; avaliação analisa mérito, resultados e impactos (eficiência, eficácia e efetividade).</p>`
    }
  ],
  "bas4-eca-digital": [
    {
      id: "eca-1",
      heading: "1. Fundamentos, Alcance e Conceitos-Chave",
      body: `<p>Lei nº 15.211/2025 regulamentada pelo Decreto nº 12.880/2026: doutrina da <strong>proteção integral</strong>, princípio do <strong>melhor interesse</strong> e responsabilidade compartilhada (família, sociedade, empresas e Estado).</p>
      <div class="tabela"><table><tr><td><strong>Conceito</strong></td><td><strong>Definição e Alcance</strong></td></tr>
      <tr><td><strong>Direcionados</strong></td><td>Aplicações, jogos ou plataformas concebidos especificamente para crianças e adolescentes.</td></tr>
      <tr><td><strong>Acesso provável</strong></td><td>Plataformas de uso geral frequentemente acessadas ou que atraem menores. Também se submetem!</td></tr>
      <tr><td><strong>Perfilamento (profiling)</strong></td><td>Tratamento automatizado para avaliar aspectos pessoais e direcionar conteúdo/publicidade.</td></tr>
      <tr><td><strong>Loot boxes</strong></td><td>Caixas de recompensa aleatória em jogos eletrônicos (riscos de uso compulsivo).</td></tr>
      <tr><td><strong>Lojas de aplicações</strong></td><td>Deveres específicos de verificação etária e sinalização de faixa indicativa.</td></tr></table></div>`
    },
    {
      id: "eca-2",
      heading: "2. Design Protetivo, Aferição de Idade, Jogos e Sanções",
      body: `<ul><li><strong>By design / by default:</strong> configurações padrão mais protetivas (privacidade, geolocalização, interação), mitigação de rolagem infinita/notificações excessivas e minimização de dados.</li>
      <li><strong>Aferição de idade:</strong> autodeclaração simples tem severas limitações em serviços de risco; aferição proporcional ao risco sem perfilamento comercial. Supervisão parental respeitando autonomia progressiva do adolescente.</li>
      <li><strong>Publicidade, jogos e redes:</strong> vedação à publicidade comportamental baseada em perfilamento; controle de monetização abusiva e canais ágeis de denúncia e remoção.</li>
      <li><strong>Governança e sanções:</strong> transparência e sanções administrativas, sem prejuízo da responsabilização civil e penal.</li></ul>`
    }
  ],
  "esp1-lgpd": [
    {
      id: "lgpd-1",
      heading: "1. Disposições Preliminares, Aplicação e Exceções (Arts. 1º a 4º)",
      body: `<p>Aplicação territorial e extraterritorial (art. 3º): operação realizada no Brasil, oferta/fornecimento de bens ou serviços a indivíduos no Brasil ou dados coletados no território nacional.</p>
      <div class="tabela"><table><tr><td><strong>Exceção (Art. 4º)</strong></td><td><strong>Condição Legal</strong></td></tr>
      <tr><td><strong>Fins particulares e não econômicos</strong></td><td>Apenas pessoa natural.</td></tr>
      <tr><td><strong>Fins jornalísticos, artísticos ou acadêmicos</strong></td><td>Para fins acadêmicos, aplicam-se os arts. 7º e 11.</td></tr>
      <tr><td><strong>Segurança e defesa</strong></td><td>Segurança pública, defesa nacional, segurança do Estado ou investigação/repressão penal.</td></tr>
      <tr><td><strong>Dados provenientes de fora do Brasil</strong></td><td>Sem comunicação/compartilhamento nacional ou transferência a terceiro país (grau adequado).</td></tr></table></div>`
    },
    {
      id: "lgpd-2",
      heading: "2. Conceitos Fundamentais (Art. 5º) e 10 Princípios (Art. 6º)",
      body: `<ul><li><strong>Dado pessoal:</strong> pessoa natural identificada ou identificável. <strong>Sensível:</strong> origem racial/étnica, religião, política, sindicato, saúde, vida sexual, genético ou biométrico.</li>
      <li><strong>Anonimizado (art. 12):</strong> não é dado pessoal, salvo reversão com meios próprios ou esforços razoáveis. <strong>Pseudonimizado (art. 13, § 4º):</strong> continua sendo dado pessoal.</li>
      <li><strong>Agentes:</strong> Controlador (decide), Operador (trata em nome do controlador) e Encarregado/DPO (canal entre controlador, titulares e ANPD).</li>
      <li><strong>10 Princípios:</strong> finalidade, adequação, necessidade (minimização), livre acesso, qualidade dos dados, transparência, segurança, prevenção, não discriminação e responsabilização/prestação de contas.</li></ul>`
    },
    {
      id: "lgpd-3",
      heading: "3. Bases Legais: Comuns (Art. 7º) × Sensíveis (Art. 11)",
      body: `<div class="tabela"><table><tr><td><strong>Dados Comuns (Art. 7º, 10 hipóteses)</strong></td><td><strong>Dados Sensíveis (Art. 11, 8 hipóteses)</strong></td></tr>
      <tr><td>1. Consentimento. 2. Obrigação legal/regulatória. 3. Políticas públicas. 4. Estudos por órgão de pesquisa. 5. Execução de contrato. 6. Exercício regular de direitos. 7. Proteção da vida. 8. Tutela da saúde. 9. <strong>Legítimo interesse</strong>. 10. <strong>Proteção do crédito</strong>.</td><td>1. Consentimento específico e destacado. Sem consentimento: obrigação legal; políticas públicas; pesquisa; exercício regular de direitos; proteção da vida; tutela da saúde; <strong>prevenção à fraude e segurança do titular</strong>.</td></tr></table></div>
      <div class="nota"><strong>Pegadinha Clássica:</strong> Legítimo interesse e proteção do crédito não constam no art. 11 (dados sensíveis).</div>`
    },
    {
      id: "lgpd-4",
      heading: "4. Crianças (Art. 14), Término (Arts. 15–16) e Direitos (Arts. 17–22)",
      body: `<ul><li><strong>Crianças e adolescentes:</strong> melhor interesse; criança (até 12 anos incompletos) exige consentimento específico e destacado de ao menos um responsável (salvo contato único sem armazenamento ou proteção).</li>
      <li><strong>Término:</strong> alcançada a finalidade, fim do prazo, revogação ou determinação da ANPD. Conservação só para obrigação legal, pesquisa, transferência ou uso exclusivo anonimizado.</li>
      <li><strong>Direitos e prazos (art. 19):</strong> confirmação/acesso, correção, anonimização/bloqueio/eliminação, portabilidade, eliminação de consentidos, compartilhamento, não consentimento, revogação e <strong>revisão de decisões automatizadas (art. 20)</strong>. Formato simplificado: imediato; declaração clara e completa: até <strong>15 dias</strong>.</li></ul>`
    },
    {
      id: "lgpd-5",
      heading: "5. Poder Público, Transferência Internacional, Incidentes, Sanções e ANPD",
      body: `<ul><li><strong>Poder Público (arts. 23–30):</strong> finalidade pública; vedado transferir a entidades privadas, salvo exceções do art. 26. Estatais em concorrência seguem regime privado.</li>
      <li><strong>Transferência internacional (art. 33):</strong> países/organismos adequados, garantias (cláusulas-padrão, BCR, selos), cooperação, vida ou consentimento específico/destacado.</li>
      <li><strong>Incidentes (art. 48):</strong> comunicar à ANPD e titular em prazo razoável (Resolução CD/ANPD nº 15/2024: prazo geral de <strong>3 dias úteis</strong>). Excludentes civis (art. 43): não tratou, não violou ou culpa exclusiva do titular/terceiro.</li>
      <li><strong>Sanções (arts. 52–54):</strong> advertência, multa simples (até 2% do faturamento, teto R$ 50 milhões), multa diária, publicização, bloqueio/eliminação, suspensão (até 6 meses + 6) e proibição. Multas simples e diária <strong>não</strong> se aplicam ao Poder Público.</li>
      <li><strong>ANPD e CNPD:</strong> autarquia de natureza especial; Conselho Diretor com 5 diretores (4 anos); CNPD consultivo com 23 representantes.</li></ul>`
    }
  ],
  "esp2-metodologia": [
    {
      id: "met-1",
      heading: "1. Desenho de Pesquisa e Modalidades Jurídicas/Empíricas",
      body: `<ul><li><strong>Desenho:</strong> problema de pesquisa claro, hipóteses testáveis/falsificáveis, variável independente (causa) e dependente (efeito), validade interna e externa.</li></ul>
      <div class="tabela"><table><tr><td><strong>Modalidade</strong></td><td><strong>Descrição e Aplicação na ANPD</strong></td></tr>
      <tr><td><strong>Pesquisa Normativa</strong></td><td>Análise sistemática de leis, decretos, resoluções e princípios (LGPD e ECA Digital).</td></tr>
      <tr><td><strong>Pesquisa Jurisprudencial</strong></td><td>Decisões reiteradas de STF, STJ e órgãos administrativos.</td></tr>
      <tr><td><strong>Pesquisa Doutrinária</strong></td><td>Livros, artigos e pareceres de especialistas.</td></tr>
      <tr><td><strong>Direito Comparado</strong></td><td>Comparação de marcos regulatórios de diferentes países (LGPD, GDPR, Online Safety Act).</td></tr>
      <tr><td><strong>Quantitativos</strong></td><td>Mensuração numérica, estatística, amostras representativas (surveys, bases).</td></tr>
      <tr><td><strong>Qualitativos</strong></td><td>Compreensão aprofundada (entrevistas, grupos focais, estudos de caso).</td></tr>
      <tr><td><strong>Mistos</strong></td><td>Integram quantitativo e qualitativo para triangulação de evidências.</td></tr></table></div>`
    },
    {
      id: "met-2",
      heading: "2. Análise de Dados, Avaliação e Foresight",
      body: `<ul><li><strong>Correlação vs. Causalidade:</strong> variáveis podem mover-se juntas por coincidência ou variável de confusão. Regressão estima relação/predição; inferência trabalha com margem de erro e confiança.</li>
      <li><strong>Avaliação:</strong> Implementação (processos/outputs), Resultados (mudanças diretas/outcomes), Impacto (efeito causal via contrafactual) e Efetividade Regulatória (correção da falha ou proteção do direito).</li>
      <li><strong>Strategic Foresight:</strong> cenários plausíveis (otimista, tendencial e crítico/disruptivo) para IA generativa, deepfakes e neurodados.</li>
      <li><strong>Visualização e Pirâmide Informacional:</strong> barras (categorias), linhas (tempo), dispersão (relação). Pirâmide: Dados brutos → Informação → Conhecimento → Evidência regulatória.</li>
      <li><strong>Princípios:</strong> rastreabilidade, reprodutibilidade, interdisciplinaridade, curadoria de fontes e gestão do conhecimento institucional.</li></ul>`
    }
  ],
  "esp3-riscos": [
    {
      id: "ris-1",
      heading: "1. Ciclo de Riscos e Conceitos-Chave",
      body: `<p>Etapas: 1. Identificação; 2. Análise (probabilidade × impacto); 3. Avaliação; 4. Tratamento; 5. Monitoramento e análise crítica.</p>
      <div class="tabela"><table><tr><td><strong>Conceito</strong></td><td><strong>Definição</strong></td></tr>
      <tr><td><strong>Risco Inerente</strong></td><td>Nível de risco antes de quaisquer controles.</td></tr>
      <tr><td><strong>Risco Residual</strong></td><td>Nível que permanece após os controles.</td></tr>
      <tr><td><strong>Individuais, Coletivos e Sistêmicos</strong></td><td>Titular específico; grupo determinável; sociedade/direitos fundamentais em larga escala.</td></tr>
      <tr><td><strong>Apetite e Tolerância</strong></td><td>Aceitação estratégica e variação aceitável; nunca podem violar a lei ou direitos fundamentais.</td></tr></table></div>`
    },
    {
      id: "ris-2",
      heading: "2. Controles Internos, Tratamento e Remediação",
      body: `<div class="tabela"><table><tr><td><strong>Controle</strong></td><td><strong>Momento</strong></td><td><strong>Exemplos</strong></td></tr>
      <tr><td><strong>Preventivos</strong></td><td>Antes do evento</td><td>Segregação de funções, senhas fortes, configurações padrão mais protetivas, treinamentos.</td></tr>
      <tr><td><strong>Detectivos</strong></td><td>Durante ou logo após</td><td>Auditorias internas, alertas automatizados, revisões de logs, indicadores.</td></tr>
      <tr><td><strong>Corretivos</strong></td><td>Após o evento</td><td>Planos de remediação, restauração de backups, bloqueio de acessos comprometidos.</td></tr></table></div>
      <ul><li><strong>4 estratégias de resposta:</strong> mitigar (reduzir), evitar (descontinuar), compartilhar (seguro/terceiros, sem afastar responsabilidade legal) e aceitar.</li>
      <li><strong>Planos de remediação:</strong> responsável designado, prazo, ações e indicadores comprovando queda do risco residual.</li></ul>`
    }
  ],
  "esp4-gestao-publica": [
    {
      id: "gp-1",
      heading: "1. Planejamento Estratégico e Indicadores (KPIs)",
      body: `<div class="tabela"><table><tr><td><strong>Ferramenta</strong></td><td><strong>Finalidade no Setor Público</strong></td></tr>
      <tr><td><strong>SWOT (FOFA)</strong></td><td>Forças e Fraquezas (interno); Oportunidades e Ameaças (externo).</td></tr>
      <tr><td><strong>PESTEL</strong></td><td>Políticos, Econômicos, Sociais, Tecnológicos, Ecológicos e Legais.</td></tr>
      <tr><td><strong>BSC Público</strong></td><td>Topo: sociedade / cidadão / valor público (orçamento é meio).</td></tr>
      <tr><td><strong>OKRs</strong></td><td>Objetivos qualitativos + Resultados-Chave quantitativos e mensuráveis.</td></tr></table></div>
      <ul><li><strong>Cadeia de valor:</strong> Insumo (input) → Processo/<strong>Eficiência</strong> (custo/tempo) → Produto (output) → Resultado/<strong>Eficácia</strong> (meta) → Impacto/<strong>Efetividade</strong> (transformação real na sociedade).</li></ul>`
    },
    {
      id: "gp-2",
      heading: "2. BPM, Lei nº 14.133/2021 e IA no Setor Público",
      body: `<ul><li><strong>BPM, Lean, Process Mining e RPA:</strong> BPMN modela processos; Lean elimina desperdícios; Process Mining analisa logs; RPA automatiza tarefas repetitivas. Projetos são temporários.</li>
      <li><strong>Lei nº 14.133/2021:</strong> ETP, TR, PNCP. Fases (art. 17): (1) preparatória, (2) divulgação do edital, (3) propostas e lances, (4) julgamento, (5) habilitação, (6) recursal e (7) homologação. Modalidades (art. 28): pregão, concorrência, concurso, leilão e diálogo competitivo.</li>
      <li><strong>Mentalidade digital e IA:</strong> serviços centrados no usuário, linguagem simples, gestão data-driven, supervisão humana, prevenção de alucinações/vieses e proteção integral de dados.</li></ul>`
    }
  ],
  "esp5-discursivas": [
    {
      id: "disc-1",
      heading: "1. Redação Padrão Cebraspe (Modelo 19 Linhas — Proteção Infantojuvenil)",
      body: `<div class="mapa-grid">
        <div><p><strong>Estrutura</strong></p><p>Introdução curta (2–3 linhas), um parágrafo por tópico do enunciado, conectivos estratégicos (Em primeiro plano, Ademais, Por fim), sem proposta estilo ENEM e sem marcadores.</p></div>
        <div><p><strong>Alerta</strong></p><p>Em 20 linhas, cada erro gramatical pesa mais na fórmula <strong>NR = NC − 4 × NE ÷ TL</strong>. Reserve cerca de 1h15min para as duas discursivas.</p></div>
      </div>
      <p><strong>[L1–L3]</strong> A proteção de crianças e adolescentes em ambientes digitais constitui desafio central para o Estado brasileiro, exigindo atuação firme da ANPD diante da doutrina da proteção integral e do melhor interesse, especialmente quanto à prevenção, à aferição etária e à regulação responsiva.</p>
      <p><strong>[L4–L8]</strong> Em primeiro plano, o Estatuto Digital da Criança e do Adolescente impõe deveres preventivos aos fornecedores de serviços direcionados a esse público ou de acesso provável por ele. Nesse sentido, destacam-se a adoção de configurações padrão mais protetivas (<em>privacy by default</em>), a gestão de riscos contra o uso compulsivo e a disponibilização de canais ágeis de denúncia e remoção de conteúdos nocivos.</p>
      <p><strong>[L9–L13]</strong> Ademais, a eficácia dessa proteção demanda mecanismos proporcionais de verificação e aferição de idade, visto que a autodeclaração simples mostra-se insuficiente em serviços de maior risco. Contudo, tais procedimentos devem observar estritamente o princípio da minimização de dados da LGPD, vedando-se o reaproveitamento das informações coletadas para fins de perfilamento ou publicidade comercial.</p>
      <p><strong>[L14–L19]</strong> Por fim, cabe à ANPD exercer sua competência fiscalizatória sob a lógica da regulação responsiva. Essa abordagem privilegia, na base da pirâmide regulatória, medidas educativas, preventivas e de orientação para estimular a conformidade voluntária; todavia, diante de infrações graves ou reincidência, a agência deve escalar sua atuação para sanções severas, assegurando a efetiva tutela dos direitos fundamentais infantojuvenis.</p>`
    },
    {
      id: "disc-2",
      heading: "2. Questão Discursiva / Situação-Problema (Modelo 19 Linhas — Algoritmo e Idosos)",
      body: `<p><strong>Caso:</strong> Órgão público lança aplicativo com algoritmo automatizado para deferir benefícios sociais, sem revisão humana nem transparência de critérios, gerando reclamações de exclusão indevida de idosos.</p>
      <p><strong>[L1–L5]</strong> Diante do caso apresentado, evidencia-se elevado risco inerente aos direitos fundamentais, pois a ausência de controles expõe os usuários a riscos individuais e sistêmicos, como discriminação algorítmica e exclusão de idosos. Como não há salvaguardas ativas, o risco residual permanece acima da tolerância aceitável, violando os limites jurídicos e a proteção de grupos vulneráveis.</p>
      <p><strong>[L6–L12]</strong> Para tratar tal exposição, a estratégia adequada é a mitigação mediante controles integrados. Como controle preventivo, deve-se exigir revisão humana de decisões automatizadas e transparência de critérios. Como controle detectivo, cabe implantar monitoramento contínuo e auditorias de vieses por faixa etária. Por fim, como controle corretivo, impõe-se executar plano de remediação para reavaliar pedidos negados indevidamente e sanar falhas do sistema.</p>
      <p><strong>[L13–L19]</strong> Ademais, à luz da Lei do Governo Digital (Lei nº 14.129/2021), a digitalização do benefício não exclui o direito ao atendimento presencial ou alternativo, essencial para assegurar inclusão digital e acessibilidade aos idosos. Por fim, a avaliação de resultados e impacto, apoiada em indicadores de efetividade, permitirá comprovar causalmente se a intervenção corrigiu as distorções e gerou valor público real à população atendida.</p>`
    }
  ]
};

const NEW_MODULES = [];

STUDY_TOPICS.push(...NEW_MODULES);
STUDY_TOPICS.forEach((m) => {
  const antigas = (m.sections || []).map((s) => ({ ...s, heading: `Complemento • ${s.heading}` }));
  m.oldIds = antigas.map((s) => s.id);
  m.sections = [...(PDF_SECTIONS[m.id] || []), ...antigas];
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
  showToast._timer = setTimeout(() => {
    box.classList.add('opacity-0', 'translate-y-3');
  }, 2400);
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
    heading.textContent =
      group === 'especificos'
        ? 'Módulo II: Conhecimentos Específicos (5 Módulos Integrados • Banca Cebraspe)'
        : 'Módulo I: Conhecimentos Básicos (4 Módulos Integrados • Banca Cebraspe)';
  }

  const startX = 140;
  const gap = list.length > 1 ? 880 / (list.length - 1) : 0;

  container.innerHTML = list
    .map((mod, idx) => {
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
    })
    .join('');
}

function renderModule(modId) {
  const mod = STUDY_TOPICS.find((m) => m.id === modId);
  const studyContainer = document.getElementById('study-container');
  if (!mod || !studyContainer) return;

  state.currentModuleId = mod.id;
  state.currentGroup = mod.group;
  renderTimeline(mod.group);

  const isDone = state.completedModules.includes(mod.id);

  const sectionsHtml = (mod.sections || [])
    .map(
      (sec) => `
      <section class="bg-[#fffdf7] border-2 border-[#432f2e]/15 rounded-2xl p-6 shadow-sm space-y-3">
        <h3 class="text-lg font-extrabold text-[#432f2e]">${sec.heading}</h3>
        ${sec.body}
      </section>
    `
    )
    .join('');

  const trapsHtml = (mod.fgvTraps || [])
    .map((t) => `<li class="text-sm text-[#432f2e]/90">${t}</li>`)
    .join('');

  const quizHtml = (mod.quiz || [])
    .map(
      (q, qi) => `
      <div class="bg-[#fcfaf2] border border-[#432f2e]/15 rounded-xl p-4 space-y-2.5">
        <p class="text-sm font-bold text-[#432f2e]">${qi + 1}. ${q.question}</p>
        <ul class="space-y-1.5 text-xs sm:text-sm text-[#432f2e]/90 list-disc list-inside">
          ${q.options.map((opt) => `<li>${opt}</li>`).join('')}
        </ul>
        <p class="text-xs font-bold text-[#432f2e] bg-[#feefb8] px-3 py-2 rounded-lg">${q.explanation}</p>
      </div>
    `
    )
    .join('');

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
            isDone
              ? 'bg-[#c4dae8] text-[#432f2e] border-[#432f2e]'
              : 'bg-[#feefb8] text-[#432f2e] border-[#432f2e]/30 hover:bg-[#f9e396]'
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
            ${items
              .map(({ id, heading: label }) => {
                const checked = Boolean(state.checkedTopics[id]);
                return `
                  <label class="checklist-label ${checked ? 'is-checked' : ''}">
                    <input type="checkbox" ${checked ? 'checked' : ''} onchange="toggleChecklistTopic('${id}', this)" />
                    <span class="text-xs sm:text-sm font-semibold text-[#432f2e]">${label}</span>
                  </label>
                `;
              })
              .join('')}
          </div>
        </div>
      </div>
    `;
  }).join('');
}

window.toggleAccordionItem = function toggleAccordionItem(btn) {
  const item = btn.closest('.accordion-item');
  if (item) item.classList.toggle('is-open');
};

window.toggleAllAccordions = function toggleAllAccordions(open) {
  document.querySelectorAll('#edital-accordion-container .accordion-item').forEach((item) => {
    item.classList.toggle('is-open', Boolean(open));
  });
};

window.toggleChecklistTopic = function toggleChecklistTopic(key, input) {
  state.checkedTopics[key] = Boolean(input.checked);
  const label = input.closest('.checklist-label');
  if (label) label.classList.toggle('is-checked', input.checked);
  saveState();
  updateProgressUI();
};

window.toggleModuleCompleted = function toggleModuleCompleted(modId) {
  const idx = state.completedModules.indexOf(modId);
  if (idx >= 0) {
    state.completedModules.splice(idx, 1);
    showToast('Marcação de conclusão removida.');
  } else {
    state.completedModules.push(modId);
    showToast('Módulo marcado como concluído!');
  }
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

window.speakModule = function speakModule(id) {
  const m = STUDY_TOPICS.find((t) => t.id === id);
  speakScript((typeof AUDIO_SCRIPTS !== 'undefined' && AUDIO_SCRIPTS[id]) || m.subtitle);
};

window.speakScript = function speakScript(text) {
  if (!('speechSynthesis' in window)) {
    showToast('Leitura em áudio não suportada neste navegador.');
    return;
  }
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text.replace(/\s+/g, ' ').trim());
  utter.lang = 'pt-BR';
  window.speechSynthesis.speak(utter);
};

window.stopSpeech = function stopSpeech() {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
};

function setupSearch() {
  const input = document.getElementById('search-input');
  const results = document.getElementById('search-results');
  if (!input || !results) return;

  input.addEventListener('input', () => {
    const norm = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const q = norm(input.value.trim());
    if (!q) {
      results.classList.add('hidden');
      results.innerHTML = '';
      return;
    }
    const matches = STUDY_TOPICS.filter((m) =>
      norm([
        m.shortTitle,
        m.subtitle,
        m.discipline,
        ...m.sections.map((s) => s.heading + ' ' + s.body.replace(/<[^>]+>/g, ' '))
      ].join(' ')).includes(q)
    );
    results.innerHTML = matches.length
      ? matches
          .map(
            (m) => `
            <button type="button" onclick="selectModule('${m.id}'); document.getElementById('search-results').classList.add('hidden');" class="w-full text-left px-3.5 py-2.5 text-xs font-bold text-[#432f2e] hover:bg-[#feefb8] border-b border-[#432f2e]/10 last:border-b-0">
              ${m.stepNumber} • ${m.shortTitle}
            </button>
          `
          )
          .join('')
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
```[cite: 47, 48, 49, 50, 51, 55, 58, 61, 63, 67, 70, 73, 76]
