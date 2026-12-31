/* ============================================================================
   ROTEIROS DE ÁUDIO (PROFESSORA) — CONCURSO ANPD 2026
   Cada chave deve ser exatamente igual ao "id" do tópico em app.js.
   ============================================================================ */
const AUDIO_SCRIPTS = {
  "bas1-direito-adm": `
    Olá! Vamos revisar Direito Administrativo para a ANPD.
    Lembre-se dos requisitos do ato administrativo no mnemônico CO-FI-FO-M-OB: competência, finalidade, forma, motivo e objeto.
    Nos atributos, use P-A-T-I: presunção de legitimidade e veracidade, autoexecutoriedade, tipicidade e imperatividade.
    Na extinção, anulação ocorre por ilegalidade com efeitos retroativos ex tunc; revogação ocorre por mérito e tem efeitos ex nunc, exclusiva da Administração.
    Na Lei 8.112, a posse ocorre em até 30 dias da publicação e o exercício em até 15 dias da posse. Já na Lei 9.784, não se delega o CE-NO-RA: competência exclusiva, atos normativos e decisão de recursos administrativos.
  `,
  "bas2-regulacao": `
    Agora vamos estudar Noções de Regulação e Agências Reguladoras, com foco na Lei 13.848 de 2019.
    O Estado regula para corrigir falhas de mercado como externalidades, bens públicos, assimetria de informação, onde entram seleção adversa e perigo moral, e poder de mercado.
    Atenção ao Cebraspe: a AIR é a análise prévia à norma; a ARR é a avaliação posterior dos resultados. A consulta pública dura no mínimo 45 dias, salvo urgência motivada.
    Na regulação responsiva, prioriza-se a base da pirâmide com orientação e prevenção, escalando para sanções severas em casos graves ou reincidência. Na LINDB, o agente só responde pessoalmente por dolo ou erro grosseiro.
  `,
  "bas3-politicas-digitais": `
    Em Políticas Públicas Digitais, memorize as cinco fases do ciclo clássico: agenda, formulação, decisão, implementação e avaliação.
    Na Lei do Governo Digital, a digitalização não elimina o atendimento presencial ou alternativo para quem precisa de inclusão digital.
    A governança da internet segue o modelo multissetorial, reunindo governo, setor privado, comunidade científica e sociedade civil. No plano internacional, destaque para o GDPR, o DSA e o AI Act da União Europeia, além do Online Safety Act do Reino Unido.
  `,
  "bas4-eca-digital": `
    O ECA Digital, Lei 15.211 de 2025 regulamentada pelo Decreto 12.880 de 2026, protege crianças e adolescentes no ambiente digital.
    O ponto mais cobrado é o alcance: vale tanto para serviços direcionados ao público infantil quanto para plataformas de acesso provável por crianças e adolescentes.
    As configurações padrão devem ser as mais protetivas possíveis, e a autodeclaração simples de idade não basta em serviços de maior risco. Os dados coletados para aferir idade não podem ser reaproveitados para perfilamento comercial.
  `,
  "esp1-lgpd": `
    A LGPD é a base do concurso da ANPD. Diferencie bem dado anonimizado, que sai da lei salvo reversão razoável, de dado pseudonimizado, que continua sendo dado pessoal.
    Pegadinha clássica: legítimo interesse e proteção do crédito servem apenas para dados pessoais comuns, no artigo 7º, e não para dados pessoais sensíveis, no artigo 11.
    O prazo para declaração completa ao titular é de até 15 dias, e incidentes graves seguem o prazo geral de 3 dias úteis da Resolução 15 de 2024. Lembre-se também de que multas simples e diárias não se aplicam a órgãos e entidades públicas.
  `,
  "esp2-metodologia": `
    Em Metodologia de Pesquisa e Produção de Conhecimento, lembre-se da regra de ouro do Cebraspe: correlação não implica causalidade.
    Métodos mistos combinam abordagem quantitativa e qualitativa para triangulação de evidências.
    Na avaliação de políticas públicas, a implementação verifica entregas e processos; os resultados observam mudanças imediatas; e a avaliação de impacto isola o efeito causal por meio de contrafactual ou grupo de controle.
  `,
  "esp3-riscos": `
    Em Gestão de Riscos, não confunda risco inerente com risco residual. Inerente é o risco bruto, antes dos controles; residual é o que permanece após os controles.
    Nos controles internos, preventivos atuam antes do evento, detectivos durante ou logo após, e corretivos depois da ocorrência. Compartilhar o risco por seguro ou contrato não transfere a responsabilidade legal.
  `,
  "esp4-gestao-publica": `
    Em Gestão Pública, lembre-se dos indicadores: eficiência foca em custo e processo; eficácia foca no alcance da meta; efetividade foca no impacto real na sociedade.
    Na análise SWOT, forças e fraquezas são internas; oportunidades e ameaças são externas. No setor público, o topo do BSC é a sociedade e o valor público. Na Lei 14.133, a habilitação ocorre em regra após o julgamento das propostas.
  `,
  "esp5-discursivas": `
    Na prova discursiva do Cebraspe até 20 linhas, cada erro gramatical pesa muito na fórmula da nota. Escreva frases curtas, em texto corrido, sem marcadores e sem assinar a folha definitiva.
    Na redação, faça uma introdução direta de duas a três linhas e um parágrafo para cada tópico do comando. Na situação-problema, responda imediatamente ao primeiro comando, vincule tudo ao caso concreto e use verbos de ação de gestor público.
  `
};
