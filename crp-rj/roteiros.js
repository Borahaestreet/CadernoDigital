/* ============================================================================
   ROTEIROS DE ÁUDIO (PROFESSORA) — CONCURSO CRP-RJ (AGENTE ADMINISTRATIVO)
   Cada chave deve ser exatamente igual ao "id" do tópico em app.js.
   ============================================================================ */
const AUDIO_SCRIPTS = {
  "ger1-portugues": `
    Olá! Vamos revisar Língua Portuguesa no padrão exato da banca FGV para o concurso do CRP-RJ.
    Lembre-se: a FGV cobra interpretação, inferência, modos discursivos e o efeito de sentido das estruturas gramaticais.
    Nos modos de organização do texto, atenção especial à injunção, muito comum em manuais e normas, marcada por verbos no imperativo.
    Na reescrita de frases, só marque a alternativa que mantiver, ao mesmo tempo, a correção gramatical e o sentido original.
    E não caia na pegadinha do conectivo "posto que": na FGV, ele tem valor concessivo, equivalendo a "embora", e nunca a "porque".
  `,
  "ger2-rlm": `
    Chegou a hora de revisar Raciocínio Lógico-Matemático para as 5 questões da nossa prova.
    Em lógica proposicional, memorize a negação da condicional "Se P, então Q": mantém a primeira parte e nega a segunda, trocando o conectivo por "e".
    Já na negação de "Todo A é B", nunca use "Nenhum": a negação correta é "Algum A não é B".
    Na matemática básica, comece os problemas de conjuntos sempre pela interseção e atenção aos aumentos e descontos sucessivos em porcentagem.
  `,
  "ger3-leg-conselhos": `
    Vamos entender a base legal do Sistema Conselhos de Psicologia com foco no cargo de Agente Administrativo.
    A Lei 4.119 de 1962 regulamenta a profissão e lista as funções privativas do psicólogo.
    A Lei 5.766 de 1971 cria o CFP e os CRPs como autarquias federais, com empregados contratados pela CLT.
    Ao CRP-RJ cabe inscrever, fiscalizar, cobrar anuidades e julgar infrações em primeira instância; ao CFP cabe normatizar e julgar recursos em segunda instância.
    Na rotina de cadastro, lembre-se da inscrição secundária para atuação acima de 90 dias em outra região e dos cinco documentos psicológicos da Resolução 006 de 2019: declaração, atestado, relatório, laudo e parecer.
  `,
  "ger4-etica-sociais": `
    Neste módulo, revisamos o Código de Ética, o Código de Processamento Disciplinar e a legislação social aplicada ao atendimento no CRP-RJ.
    No Código de Ética, destaque para as vedações do artigo segundo e a quebra de sigilo, permitida apenas em conflito com princípios fundamentais, buscando sempre o menor prejuízo.
    As cinco penalidades disciplinares, em ordem crescente, são: advertência, multa, censura pública, suspensão de até 30 dias e cassação, sendo as duas últimas ad referendum do CFP.
    No atendimento ao público, aplique a prioridade dos idosos com 60 anos ou mais, dando prioridade especial aos maiores de 80 anos, e estenda o atendimento prioritário ao acompanhante da pessoa com deficiência.
  `,
  "esp1-adm-publica": `
    Iniciamos agora os Conhecimentos Específicos, que representam metade da prova objetiva!
    Em Administração Geral, domine o ciclo PODC: planejar, organizar, dirigir e controlar.
    Em Administração Pública, lembre-se de que os Conselhos Regionais são autarquias federais ligadas por descentralização, sem subordinação hierárquica à União.
    Nos atos administrativos, memorize os cinco requisitos CO-FI-FO-MO-OB e os quatro atributos PATI: presunção de legitimidade relativa, autoexecutoriedade, tipicidade e imperatividade.
  `,
  "esp2-arquivo-redacao": `
    Vamos revisar Arquivologia, Protocolo e Redação Oficial.
    Na Teoria das Três Idades, os arquivos correntes têm uso frequente; os intermediários aguardam prazos legais; e os permanentes têm guarda definitiva e nunca podem ser eliminados.
    Na Redação Oficial, a terceira edição do Manual da Presidência unificou aviso, ofício e memorando no Padrão Ofício.
    Os únicos fechos oficiais são: Respeitosamente, para autoridades superiores, e Atenciosamente, para mesma hierarquia ou inferior.
  `,
  "esp3-materiais-licitacoes": `
    Neste módulo estudamos Materiais, Patrimônio, Finanças e a Nova Lei de Licitações, Lei 14.133 de 2021.
    No almoxarifado, o método PEPS dá saída primeiro ao item que entrou primeiro. Nos bens permanentes, o registro com plaqueta chama-se tombamento.
    Na despesa pública, a ordem obrigatória é: empenho, liquidação e pagamento.
    Na Lei 14.133, memorize as cinco modalidades: pregão, concorrência, concurso, leilão e diálogo competitivo. Tomada de preços e convite foram extintos.
  `,
  "esp4-informatica-rotinas": `
    Para fechar a trilha, revisamos Informática Aplicada e as rotinas de secretaria do CRP-RJ.
    Em planilhas eletrônicas, o cifrão trava linha ou coluna na cópia de fórmulas. No e-mail institucional, use sempre o campo CCO em envios coletivos para proteger dados pessoais.
    Na segurança da informação, lembre-se da tríade CID: confidencialidade, integridade e disponibilidade.
    No dia a dia do CRP-RJ, o agente apoia registros de pessoa física e jurídica, organiza pautas e atas de plenárias e presta suporte sigiloso às comissões de ética e fiscalização.
  `
};
