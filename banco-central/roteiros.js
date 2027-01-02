/* ============================================================================
   ROTEIROS DE ÁUDIO (PROFESSORA) — BANCO CENTRAL (BCB 2026 • FGV)
   Cada chave deve ser exatamente igual ao "id" do tópico em app.js.
   ============================================================================ */
const AUDIO_SCRIPTS = {
  "bcb-b1-portugues": `
    Olá! Vamos revisar Língua Portuguesa no padrão FGV para o Banco Central.
    Primeiro, diferencie compreensão, que está literal no texto, de interpretação, que exige inferência sem extrapolação.
    Nos conectivos, guarde duas armadilhas clássicas: posto que tem valor concessivo, equivalente a embora, e na medida em que indica causa, diferente de à medida que, que expressa proporção.
    Na gramática aplicada, não separe sujeito de verbo com vírgula única, respeite a regência de obedecer, assistir e aspirar, e aplique próclise quando houver palavra atrativa.
  `,
  "bcb-b2-tecnologia": `
    Em Letramento em Tecnologia, revise os fundamentos do modelo relacional: chave primária identifica o registro sem repetir nem aceitar nulo, e chave estrangeira garante a integridade referencial.
    Na tríade CID, confidencialidade é sigilo, integridade é ausência de alteração e disponibilidade é acesso contínuo.
    Em inteligência artificial, diferencie aprendizado supervisionado, não supervisionado e por reforço, e lembre-se de que alucinações e vieses exigem revisão humana.
  `,
  "bcb-b3-rlm": `
    Em Raciocínio Lógico Matemático, a negação da condicional se p então q segue a regra do Mané: mantém a primeira e nega a segunda, com o conectivo e. A equivalência mais cobrada é a contrapositiva.
    Na matemática financeira, nunca subtraia a inflação diretamente da taxa aparente: use a equação de Fisher. No sistema SAC, a amortização é constante e as prestações caem em progressão aritmética.
  `,
  "bcb-e1-direito-adm": `
    Em Direito Administrativo, memorize os requisitos do ato administrativo por CO-FI-FO-M-OB e os atributos por P-A-T-I.
    Pela teoria dos motivos determinantes, se o motivo for declarado e for falso, o ato se torna nulo.
    Na Lei 8.112, a posse ocorre em até 30 dias da publicação, o exercício em até 15 dias da posse e a estabilidade em 3 anos.
  `,
  "bcb-e2-gestao-publica": `
    Em Gestão Pública, desconcentração cria órgãos internos com hierarquia; descentralização cria novas pessoas jurídicas com vínculo ou tutela.
    Na análise SWOT, forças e fraquezas são internas; oportunidades e ameaças são externas. No setor público, o topo do BSC é a sociedade e o valor público.
    Diferencie também governança, que é capacidade técnica e de entrega, de governabilidade, que é legitimidade política.
  `,
  "bcb-e3-cidadania": `
    Em Cidadania, a Comissão de Ética do Decreto 1.171 aplica apenas a penalidade de censura.
    Na Lei 8.112, os prazos de prescrição são 180 dias para advertência, 2 anos para suspensão e 5 anos para demissão.
    Após a reforma da Lei de Improbidade, não existe mais modalidade culposa: exige-se dolo em todas as espécies.
  `,
  "bcb-e4-logistica": `
    Em Gestão Logística e Patrimonial, o ponto de pedido soma o consumo médio vezes o tempo de reposição ao estoque de segurança.
    A curva ABC organiza o valor financeiro do estoque, não a criticidade operacional.
    Na arquivologia, a tabela de temporalidade define prazos e destinação, e o arquivo permanente é inalienável e imprescritível.
  `,
  "bcb-e5-orcamento": `
    Em Gestão Orçamentária e Financeira, o Banco Central convive com o OGU e o OAM.
    Os créditos extraordinários atendem despesas urgentes e imprevisíveis, sem indicação prévia de recursos.
    A execução da despesa segue empenho, liquidação e pagamento, e os restos a pagar dividem-se em processados e não processados.
  `,
  "bcb-e6-seguranca": `
    Em Segurança Institucional, vulnerabilidade é a falha do ativo, enquanto ameaça é o agente ou evento que a explora.
    No plano de continuidade, RTO mede o tempo máximo de parada e RPO mede a perda máxima de dados.
    No triângulo da fraude, a oportunidade é o fator que a instituição mais consegue controlar por meio de controles internos.
  `,
  "bcb-e7-gestao-pessoas": `
    Em Gestão de Pessoas, recrutamento atrai candidatos e seleção escolhe o perfil adequado.
    Na avaliação de desempenho, fique atenta a efeito halo, tendência central, leniência, rigor excessivo e recência.
    Treinamento foca no cargo atual e desenvolvimento prepara para a carreira futura.
  `
};
