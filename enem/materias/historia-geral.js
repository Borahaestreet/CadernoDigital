/* ============================================================================
   MATÉRIA: História Geral
   Para adicionar novos tópicos, basta inserir blocos { ... } em topics: [ ]
   ============================================================================ */
STUDY_DATA.push({
  id: "historia-geral",
  name: "História Geral",
  icon: "🏛️",
  accent: "#6F52A3",
  accentBg: "#E8DFF5",
  topics: [
    {
      id: "hist-antiguidade-oriental",
      title: "Pré-História e Antiguidade Oriental",
      mindmap: {
        rootTitle: "Pré-História & Antiguidade Oriental",
        rootSub: "Da transição para a agricultura às civilizações hidráulicas, mercantis e imperiais do Crescente Fértil (com aprofundamento em Egito, Fenícios, Hebreus e Persas)",
        nodes: [
          {
            title: "1. Pré-História & Revolução Neolítica",
            tone: "tone-lilac",
            fullWidth: true,
            items: [
              "<strong>Crítica ao termo 'Pré-História':</strong> A divisão tradicional (século XIX) usa a invenção da escrita (~4000 a.C.) como marco. Hoje, historiadores rejeitam a ideia de que povos sem escrita (<span class=\"term-hl\">ágrafos</span>) não possuem história, pois eles produzem cultura, memória e vestígios arqueológicos.",
              "<strong>Evolução Humana:</strong> Humanos e grandes símios compartilham um <em><span class=\"term-hl\">ancestral comum</span></em>. Linhagem marcante: <em>Australopithecus</em> (bipedismo; fóssil Lucy) → <em>Homo habilis</em> (primeiros utensílios de pedra) → <em>Homo erectus</em> (controle do fogo e migração) → <em>Neandertal</em> (adaptação ao frio) → <em><span class=\"term-hl\">Homo sapiens</span></em> (origem africana e expansão global)."
            ],
            table: [
              ["Período", "Modo de Vida e Economia", "Tecnologia e Organização Social"],
              ["<strong><span class=\"term-hl\">Paleolítico</span></strong> (Pedra Lascada)", "Nômade; economia predatória (caça, pesca e coleta); sem propriedade privada.", "Instrumentos rudimentares, controle do fogo, arte rupestre e rituais funerários."],
              ["<strong><span class=\"term-hl\">Neolítico</span></strong> (Pedra Polida)", "Sedentarização; <span class=\"term-hl\">Revolução Agrícola</span> (cultivo e pecuária); geração de excedentes e trocas (escambo).", "Cerâmica, tecelagem, roda e formação das primeiras aldeias fixas."],
              ["<strong><span class=\"term-hl\">Idade dos Metais</span></strong>", "<span class=\"term-hl\">Revolução Urbana</span>; comércio estruturado, propriedade privada e divisão especializada do trabalho.", "Metalurgia (cobre, bronze e ferro), surgimento do Estado e invenção da escrita."]
            ]
          },
          {
            title: "2. Crescente Fértil & Modo de Produção Asiático",
            tone: "tone-amber",
            fullWidth: true,
            items: [
              "<strong><span class=\"term-hl\">Civilizações Hidráulicas</span>:</strong> Povos que floresceram em regiões áridas do Oriente Próximo e Norte da África graças ao aproveitamento coletivo de grandes rios (Tigre, Eufrates e Nilo) por meio de canais, diques e barragens.",
              "<strong><span class=\"term-hl\">Modo de Produção Asiático</span> (<span class=\"term-hl\">Servidão Coletiva</span>):</strong> O Estado detinha a posse quase total das terras. Em troca do uso do solo, camponeses prestavam trabalho compulsório em obras públicas (<span class=\"term-hl\">corveia</span>), serviam no exército e pagavam tributos em colheita.",
              "<strong><span class=\"term-hl\">Teocracia</span> (Despotismo Oriental):</strong> Poder centralizado e absoluto legitimado pela religião: o governante era visto como representante dos deuses (Mesopotâmia) ou como uma própria divindade viva (Egito)."
            ]
          },
          {
            title: "3. Mesopotâmia: Terra Entre Rios",
            tone: "tone-indigo",
            fullWidth: true,
            items: [
              "<strong>Características Gerais:</strong> Localizada entre os rios <strong><span class=\"term-hl\">Tigre e Eufrates</span></strong> (atual Iraque). Religião politeísta e <span class=\"term-hl\">antropomórfica</span> (deuses com forma e emoções humanas). Os <strong><span class=\"term-hl\">Zigurates</span></strong> funcionavam como templos, observatórios e centros administrativos das Cidades-Estado.",
              "<strong>Legado Científico e Cultural:</strong> Escrita <strong><span class=\"term-hl\">cuneiforme</span></strong> (em placas de argila), sistema matemático de base 60 (minutos, segundos e circunferência de 360°), calendário de 12 meses, astronomia/astrologia e a <em>Epopeia de Gilgamesh</em>."
            ],
            table: [
              ["Povo", "Organização / Governante", "Destaque Histórico no ENEM"],
              ["<strong><span class=\"term-hl\">Sumérios</span></strong>", "Cidades-Estado autônomas (Ur, Uruk, Lagash)", "Criaram a escrita <span class=\"term-hl\">cuneiforme</span>, a roda e os primeiros centros urbanos."],
              ["<strong><span class=\"term-hl\">Acádios</span></strong>", "Sargão I", "Promoveram a primeira unificação imperial da Mesopotâmia."],
              ["<strong><span class=\"term-hl\">Amoritas</span></strong> (1º Imp. Babilônico)", "Hamurábi", "<span class=\"term-hl\">Código de Hamurábi</span>: leis escritas baseadas na <span class=\"term-hl\">Lei de Talião</span> (penas proporcionais ao crime, mas diferenciadas por classe social)."],
              ["<strong><span class=\"term-hl\">Assírios</span></strong>", "Assurbanipal (capital Nínive)", "Império fortemente militarizado (domínio pelo terror) e criação da Biblioteca de Nínive."],
              ["<strong><span class=\"term-hl\">Caldeus</span></strong> (2º Imp. Babilônico)", "Nabucodonosor II", "Jardins Suspensos da Babilônia e <span class=\"term-hl\">Cativeiro da Babilônia</span> (escravização dos judeus até a conquista persa por Ciro II)."]
            ]
          },
          {
            title: "4. Egito Antigo: Política, Economia e Sociedade",
            tone: "tone-emerald",
            items: [
              "<strong>Formação Política:</strong> Comunidades agrícolas independentes (<em><span class=\"term-hl\">nomos</span></em>, lideradas por nomarcas) uniram-se em Alto Egito (Sul) e Baixo Egito (Norte), sendo unificadas por <strong><span class=\"term-hl\">Menés</span></strong> (~3100 a.C.), o primeiro faraó.",
              "<strong>Fases Dinásticas:</strong><br>• <em>Antigo Império:</em> Centralização forte em Mênfis e construção das pirâmides de Gizé (Quéops, Quéfren e Miquerinos).<br>• <em>Médio Império:</em> Capital em Tebas, expansão comercial e invasão dos <strong><span class=\"term-hl\">hicsos</span></strong> (povo nômade com carros de guerra e bronze; período associado à chegada dos hebreus).<br>• <em>Novo Império:</em> Expulsão dos hicsos, auge militar (Tutmés III, Ramsés II), reforma monoteísta de <strong><span class=\"term-hl\">Akhenaton</span></strong> (culto a Aton, tentativa de enfraquecer o poder dos sacerdotes de Amon) revertida por Tutankhamon, Êxodo hebreu e posterior conquista pelos persas (525 a.C.).",
              "<strong>Economia e Sociedade Estamental:</strong> Economia baseada na agricultura irrigada (trigo, cevada, papiro e linho) regulada pelo regime de cheias do Nilo. Hierarquia rígida (sem mobilidade social): Faraó (deus vivo) → Sacerdotes, nobres, <span class=\"term-hl\">vizir</span> (primeiro-ministro) e <span class=\"term-hl\">escribas</span> (dominavam a escrita e cobravam impostos) → Artesãos, comerciantes e soldados → <strong><span class=\"term-hl\">Felás</span></strong> (camponeses submetidos à <span class=\"term-hl\">corveia</span>) → Escravos (prisioneiros de guerra)."
            ]
          },
          {
            title: "5. Egito Antigo: Cultura, Religião e Ciência",
            tone: "tone-emerald",
            items: [
              "<strong>Religião e Vida Após a Morte:</strong> Politeísmo <span class=\"term-hl\">antropozoomórfico</span> (corpo humano e cabeça animal, como Anúbis e Hórus). A crença no retorno da alma ao corpo exigia a <strong><span class=\"term-hl\">mumificação</span></strong> (que impulsionou conhecimentos de anatomia, química e medicina). No <em><span class=\"term-hl\">Tribunal de Osíris</span></em>, o coração do morto era pesado contra a pena da verdade (Maat).",
              "<strong>As Três Escritas Egípcias:</strong> <span class=\"term-hl\">Hieroglífica</span> (pictográfica e sagrada, gravada em templos e túmulos), <span class=\"term-hl\">hierática</span> (cursiva, usada por sacerdotes em papiros) e <span class=\"term-hl\">demótica</span> (simplificada e popular, usada no comércio). Foram decifradas no século XIX por Jean-François Champollion graças à <strong><span class=\"term-hl\">Pedra de Roseta</span></strong> (decreto em hieroglífico, demótico e grego).",
              "<strong>Arte e Arquitetura:</strong> Pinturas e relevos seguiam a <strong><span class=\"term-hl\">Lei da Frontalidade</span></strong> (tronco e olho de frente; rosto, braços e pernas de perfil), valorizando a hierarquia e a eternidade, e não o realismo anatômico. Na matemática e astronomia, criaram o calendário solar de 365 dias e dominaram a geometria para demarcar terras após as cheias do Nilo."
            ]
          },
          {
            title: "6. Fenícios: Os Mestres do Mediterrâneo",
            tone: "tone-pink",
            items: [
              "<strong>Geografia e Economia:</strong> Ocuparam uma faixa estreita e montanhosa (atual Líbano), rica em madeira de <span class=\"term-hl\">cedro</span> (ideal para embarcações), mas imprópria para grande agricultura. Isso impulsionou o <strong><span class=\"term-hl\">comércio marítimo</span></strong> pelo Mediterrâneo, trocando tecidos tingidos de <span class=\"term-hl\">púrpura</span> (extraída de moluscos), vidro, joias e cerâmica.",
              "<strong>Organização Política e Colonização:</strong> Nunca formaram um império unificado. Organizavam-se em Cidades-Estado independentes (Tiro, Sidon, Biblos e Ugarit) governadas por uma elite mercantil: uma <span class=\"term-hl\">Talassocracia</span> ('governo dos mares'). Fundaram feitorias e colônias estratégicas pelo Mediterrâneo, sendo <strong><span class=\"term-hl\">Cartago</span></strong> (no norte da África) a mais poderosa.",
              "<strong>Legado Cultural (<span class=\"term-hl\">Alfabeto Fonético</span>):</strong> Como precisavam registrar negócios rápidos com povos de línguas diferentes, simplificaram os antigos sistemas ideográficos criando um alfabeto de <span class=\"term-hl\">22 consoantes</span> (base do alfabeto grego, que acrescentou as vogais, e do nosso alfabeto latino)."
            ]
          },
          {
            title: "7. Hebreus: O Monoteísmo Ético e a Diáspora",
            tone: "tone-pink",
            items: [
              "<strong>Origem e Religião:</strong> Povo de origem semita que se estabeleceu na região da Palestina (vale do rio Jordão). Sua maior contribuição histórica foi o <strong><span class=\"term-hl\">monoteísmo ético</span></strong>: a crença em um único Deus (Javé/Iavé) associada a regras morais de conduta (registradas na <em><span class=\"term-hl\">Torá</span></em> e nos Dez Mandamentos), base do Judaísmo, do Cristianismo e do Islamismo.",
              "<strong>Fases Históricas:</strong><br>• <em>Patriarcas:</em> Liderança familiar e pastoral (Abraão guia o povo para Canaã; Jacó e a migração ao Egito devido à seca).<br>• <em><span class=\"term-hl\">Êxodo</span> e Juízes:</em> Após serem escravizados no Egito, saem sob liderança de <span class=\"term-hl\">Moisés</span> (recebem os Dez Mandamentos no Sinai). Em Canaã, enfrentam povos locais guiados por líderes militares e religiosos (Juízes).<br>• <em>Reis:</em> Centralização monárquica com Saul, <span class=\"term-hl\">Davi</span> (conquista Jerusalém) e <span class=\"term-hl\">Salomão</span> (auge econômico e construção do Templo de Jerusalém).",
              "<strong>Cisma, Cativeiro e <span class=\"term-hl\">Diáspora</span>:</strong> Após a morte de Salomão (930 a.C.), impostos altos geram o <em>Cisma</em> (divisão em Reino de Israel ao norte e Reino de Judá ao sul). Seguem-se invasões: assírios conquistam Israel; caldeus (Nabucodonosor II) impõem o <span class=\"term-hl\">Cativeiro da Babilônia</span> (586 a.C.); persas (Ciro II) libertam os judeus. Por fim, em 70 d.C. e 136 d.C., os romanos destroem Jerusalém e promovem a <strong><span class=\"term-hl\">Diáspora</span></strong> (dispersão pelo mundo)."
            ]
          },
          {
            title: "8. Império Persa (Aquemênida): Expansão e Administração",
            tone: "tone-amber",
            fullWidth: true,
            items: [
              "<strong>Formação e Expansão:</strong> Originado no Planalto do Irã a partir da união entre <span class=\"term-hl\">medos</span> e <span class=\"term-hl\">persas</span>. <strong><span class=\"term-hl\">Ciro II</span></strong> unificou os reinos, conquistou a Lídia e a Babilônia (libertando os judeus em 539 a.C.) e consolidou uma política de <strong><span class=\"term-hl\">tolerância cultural e religiosa</span></strong> (registrada no Cilindro de Ciro): os povos dominados mantinham seus deuses, línguas e costumes, desde que pagassem tributos e respeitassem o rei. Seu filho <strong>Cambises II</strong> conquistou o Egito.",
              "<strong>O Apogeu Administrativo de <span class=\"term-hl\">Dario I</span>:</strong> Criou uma burocracia sofisticada para manter o maior império até então visto: dividiu o território em cerca de 20 províncias (<strong><span class=\"term-hl\">satrapias</span></strong>) governadas por <em>sátrapas</em> e fiscalizadas por inspetores reais conhecidos como <em><span class=\"term-hl\">'olhos e ouvidos do rei'</span></em>. Padronizou pesos, medidas e a moeda única de ouro (<strong><span class=\"term-hl\">dárico</span></strong>), além de construir a <span class=\"term-hl\">Estrada Real</span> e um eficiente sistema de correios a cavalo.",
              "<strong>Religião (<span class=\"term-hl\">Zoroastrismo</span>) e Declínio:</strong> O <span class=\"term-hl\">zoroastrismo</span> (ou masdeísmo), pregado pelo profeta Zaratustra no livro sagrado <em><span class=\"term-hl\">Zend-Avesta</span></em>, era uma religião dualista baseada na luta eterna entre o bem (<em>Ahura-Mazda</em>, deus da luz) e o mal (<em>Arimã</em>, deus das trevas), incluindo noções de livre-arbítrio, juízo final e salvação. Nas tentativas de expandir para a Europa, os persas (Dario I e Xerxes) foram derrotados pelas cidades gregas nas <strong><span class=\"term-hl\">Guerras Médicas</span></strong> (batalhas de Maratona, Salamina e Plateias). Enfraquecido, o império foi conquistado por <strong>Alexandre, o Grande</strong> (331 a.C.)."
            ]
          },
          {
            title: "9. Esquema Visual: Da Pré-História aos Impérios do Oriente",
            tone: "tone-lilac",
            fullWidth: true,
            items: [
              "<div style='text-align:center; padding:6px 0;'><svg viewBox='0 0 680 185' style='width:100%; max-width:660px; height:auto; font-family:Nunito, sans-serif;'><rect x='4' y='4' width='672' height='177' rx='12' fill='#F8F6FC' stroke='#DCD2EB' stroke-width='1.5'/><rect x='16' y='12' width='648' height='22' rx='7' fill='#ECE3F5'/><text x='340' y='27' text-anchor='middle' font-size='11' font-weight='800' fill='#5E4387'>Linha Síntese: Pré-História &amp; Antiguidade Oriental</text><rect x='20' y='46' width='146' height='122' rx='9' fill='#FFFFFF' stroke='#7B5EA7' stroke-width='1.4'/><text x='93' y='66' text-anchor='middle' font-size='9.8' font-weight='800' fill='#5E4387'>Pré-História</text><text x='93' y='88' text-anchor='middle' font-size='8.4' font-weight='700' fill='#35234A'>Paleolítico: Nômade</text><text x='93' y='108' text-anchor='middle' font-size='8.4' font-weight='700' fill='#35234A'>Neolítico: Agricultura</text><text x='93' y='128' text-anchor='middle' font-size='8.4' font-weight='700' fill='#35234A'>Metais: Estado &amp; Escrita</text><text x='93' y='152' text-anchor='middle' font-size='7.8' font-weight='800' fill='#7B5EA7'>~4000 a.C.: Escrita</text><line x1='168' y1='107' x2='182' y2='107' stroke='#7B5EA7' stroke-width='2'/><rect x='184' y='46' width='152' height='122' rx='9' fill='#FFFFFF' stroke='#059669' stroke-width='1.4'/><text x='260' y='66' text-anchor='middle' font-size='9.8' font-weight='800' fill='#047857'>Civiliz. Hidráulicas</text><text x='260' y='88' text-anchor='middle' font-size='8.4' font-weight='700' fill='#35234A'>Mesopotâmia: Cuneiforme</text><text x='260' y='106' text-anchor='middle' font-size='8.2' font-weight='700' fill='#35234A'>&amp; Código de Hamurábi</text><text x='260' y='128' text-anchor='middle' font-size='8.4' font-weight='700' fill='#35234A'>Egito: Nilo &amp; Faraó</text><text x='260' y='152' text-anchor='middle' font-size='7.8' font-weight='800' fill='#047857'>Teocracia + Corveia</text><line x1='338' y1='107' x2='352' y2='107' stroke='#059669' stroke-width='2'/><rect x='354' y='46' width='152' height='122' rx='9' fill='#FFFFFF' stroke='#AD2163' stroke-width='1.4'/><text x='430' y='66' text-anchor='middle' font-size='9.8' font-weight='800' fill='#AD2163'>Fenícios &amp; Hebreus</text><text x='430' y='88' text-anchor='middle' font-size='8.4' font-weight='700' fill='#35234A'>Fenícios: Comércio</text><text x='430' y='106' text-anchor='middle' font-size='8.2' font-weight='700' fill='#35234A'>&amp; Alfabeto Fonético</text><text x='430' y='128' text-anchor='middle' font-size='8.4' font-weight='700' fill='#35234A'>Hebreus: Monoteísmo</text><text x='430' y='152' text-anchor='middle' font-size='7.8' font-weight='800' fill='#AD2163'>Talassocracia / Êxodo</text><line x1='508' y1='107' x2='522' y2='107' stroke='#AD2163' stroke-width='2'/><rect x='524' y='46' width='136' height='122' rx='9' fill='#FFFFFF' stroke='#D97706' stroke-width='1.4'/><text x='592' y='66' text-anchor='middle' font-size='9.8' font-weight='800' fill='#8A5A0A'>Império Persa</text><text x='592' y='88' text-anchor='middle' font-size='8.4' font-weight='700' fill='#35234A'>Ciro II: Tolerância</text><text x='592' y='108' text-anchor='middle' font-size='8.4' font-weight='700' fill='#35234A'>Dario I: Satrapias</text><text x='592' y='128' text-anchor='middle' font-size='8.4' font-weight='700' fill='#35234A'>&amp; Moeda Dárico</text><text x='592' y='152' text-anchor='middle' font-size='7.8' font-weight='800' fill='#8A5A0A'>Zoroastrismo</text></svg></div>"
            ]
          }
        ]
      },
      practice: [
        {
          question: "(Estilo ENEM) A passagem do Paleolítico para o Neolítico, conhecida como Revolução Agrícola, provocou uma das mais profundas transformações na trajetória humana. A principal mudança socioeconômica associada diretamente a esse processo foi:<br>a) a adoção do nomadismo constante para acompanhar as manadas de animais selvagens.<br>b) a substituição das ferramentas de metal por instrumentos rudimentares de pedra lascada.<br>c) a sedentarização dos grupos humanos, viabilizada pelo cultivo de alimentos e pela criação de animais, gerando excedentes.<br>d) o desaparecimento imediato das desigualdades sociais com a consolidação da propriedade coletiva nas cidades.<br>e) a invenção da imprensa para registrar os acordos comerciais entre as primeiras aldeias.",
          answer: "c) a sedentarização dos grupos humanos, viabilizada pelo cultivo de alimentos e pela criação de animais, gerando excedentes.",
          steps: "<strong>1. Identificar o marco central do Neolítico:</strong><br>A <span class=\"term-hl\">Revolução Neolítica</span> (ou Agrícola) representa a passagem de uma economia coletora/nômade para uma economia produtora.<br><br><strong>2. Analisar as consequências diretas:</strong><br>Com o domínio da agricultura e da domesticação de animais, os grupos não precisavam mais se deslocar constantemente em busca de comida, fixando-se em territórios (<span class=\"term-hl\">sedentarização</span>) e produzindo sobras (<span class=\"term-hl\">excedentes</span>).<br><br><strong>3. Eliminar os erros:</strong><br>Nomadismo e pedra lascada são do Paleolítico (a, b); a urbanização aumentou a desigualdade e trouxe a propriedade privada (d); a imprensa surgiu apenas no século XV (e).<br><br><strong>Gabarito: C</strong>"
        },
        {
          question: "(Estilo ENEM) Tanto na Mesopotâmia quanto no Egito Antigo, o controle das águas dos grandes rios exigiu obras coletivas monumentais, como canais de irrigação e diques. Essa necessidade contribuiu diretamente para a formação de Estados caracterizados pelo:<br>a) regime democrático direto, no qual camponeses votavam as leis em assembleias públicas.<br>b) poder político descentralizado em feudos autônomos sem interferência de um monarca.<br>c) sistema teocrático e centralizado, sustentado pela servidão coletiva e pelo controle estatal das terras.<br>d) livre mercado marítimo baseado exclusivamente em colônias comerciais no Mediterrâneo.<br>e) abandono da religião na esfera pública, separando totalmente o governante dos cultos oficiais.",
          answer: "c) sistema teocrático e centralizado, sustentado pela servidão coletiva e pelo controle estatal das terras.",
          steps: "<strong>1. Relacionar geografia e política (Civilizações Hidráulicas):</strong><br>Coordenar milhares de trabalhadores para conter cheias e irrigar plantações demandava forte organização central.<br><br><strong>2. Conectar ao Modo de Produção Asiático:</strong><br>O Estado (chefiado por um governante com legitimidade divina, ou seja, <span class=\"term-hl\">teocracia</span>) concentrava a propriedade da terra e mobilizava a população em trabalhos obrigatórios (<span class=\"term-hl\">servidão coletiva / corveia</span>).<br><br><strong>Gabarito: C</strong>"
        },
        {
          question: "(Estilo ENEM) Diferentemente dos assírios, que mantinham seu domínio por meio da violência exemplar e da destruição de cidades, o Império Persa, especialmente sob Ciro II e Dario I, conseguiu governar um território gigantesco por mais de dois séculos graças a uma estratégia administrativa baseada em:<br>a) imposição rigorosa de uma única religião oficial e destruição de templos locais.<br>b) divisão em províncias (satrapias), rede de estradas, moeda unificada e tolerância aos costumes dos povos dominados.<br>c) isolamento comercial total para evitar contato com gregos, egípcios e fenícios.<br>d) fragmentação do império em cidades-estado independentes sem cobrança de impostos.<br>e) abolição do exército permanente e entrega da defesa às populações conquistadas.",
          answer: "b) divisão em províncias (satrapias), rede de estradas, moeda unificada e tolerância aos costumes dos povos dominados.",
          steps: "<strong>1. Recordar o modelo imperial persa:</strong><br>Para controlar povos muito diversos sem gerar rebeliões constantes, os persas respeitavam línguas, deuses e costumes locais, desde que houvesse pagamento de tributos e fidelidade ao imperador.<br><br><strong>2. Lembrar as reformas de Dario I:</strong><br>A criação das <span class=\"term-hl\">satrapias</span> (vigiadas pelos 'olhos e ouvidos do rei'), do <span class=\"term-hl\">dárico</span> (moeda única) e das estradas/correios garantiu integração econômica e controle administrativo.<br><br><strong>Gabarito: B</strong>"
        }
      ],
      flashcards: [
        {
          front: "Por que a historiografia atual critica o uso do termo 'Pré-História'?",
          highlight: "Porque sugere que povos sem escrita (ágrafos) não têm história",
          explanation: "Toda sociedade humana produz cultura, memória e vestígios materiais (arqueológicos), independentemente de possuir escrita."
        },
        {
          front: "Qual é a diferença essencial entre a economia do Paleolítico e a do Neolítico?",
          highlight: "Paleolítico = coletora/nômade; Neolítico = produtora/sedentária",
          explanation: "No Neolítico ocorreu a Revolução Agrícola (cultivo e pecuária), permitindo a fixação em aldeias e a produção de excedentes."
        },
        {
          front: "O que caracteriza o Modo de Produção Asiático no Egito e na Mesopotâmia?",
          highlight: "Terras estatais + servidão coletiva (corveia)",
          explanation: "O Estado controlava as terras e exigia dos camponeses tributos e trabalho obrigatório em obras hidráulicas e monumentos."
        },
        {
          front: "Qual é o princípio básico do Código de Hamurábi e qual pegadinha costuma cair em provas?",
          highlight: "Lei de Talião ('olho por olho, dente por dente')",
          explanation: "Atenção: a lei NÃO era igual para todos, pois as punições variavam conforme a posição social da vítima e do acusado."
        },
        {
          front: "Quais são as três escritas do Egito Antigo e como elas foram decifradas?",
          highlight: "Hieroglífica (sagrada), hierática (sacerdotal) e demótica (popular)",
          explanation: "Foram decifradas por Champollion no século XIX por meio da Pedra de Roseta, que trazia o mesmo decreto em hieroglífico, demótico e grego."
        },
        {
          front: "Qual foi o principal legado cultural dos fenícios e por que ele surgiu?",
          highlight: "O alfabeto fonético (22 consoantes)",
          explanation: "Surgiu para facilitar e agilizar o registro das intensas transações comerciais marítimas no Mediterrâneo."
        },
        {
          front: "Qual foi a grande contribuição religiosa dos hebreus para o mundo ocidental?",
          highlight: "O monoteísmo ético",
          explanation: "A crença em um único Deus associada a normas morais de conduta (Torá / Dez Mandamentos), base do Judaísmo e do Cristianismo."
        },
        {
          front: "Como Dario I conseguia fiscalizar os governadores das províncias (satrapias) no Império Persa?",
          highlight: "Por meio dos 'olhos e ouvidos do rei'",
          explanation: "Eram inspetores de confiança do imperador que circulavam pelas estradas reais vigiando a lealdade e a administração dos sátrapas."
        }
      ],
      fillblanks: [
        {
          type: "Pré-História (Transição Neolítica)",
          template: "A passagem do nomadismo para a sedentarização no período Neolítico foi impulsionada pelo domínio da ___ e da domesticação de animais, fenômeno chamado de ___.",
          answers: ["agricultura", "Revolução Neolítica"],
          distractors: ["metalurgia", "escrita cuneiforme", "Revolução Industrial"],
          explanation: "O cultivo de plantas e a pecuária caracterizam a Revolução Neolítica (ou Agrícola), permitindo a fixação humana."
        },
        {
          type: "Mesopotâmia (Legado Cultural)",
          template: "Os sumérios desenvolveram a escrita ___, gravada em placas de argila, enquanto o imperador amorita Hamurábi reuniu leis escritas baseadas no princípio de ___.",
          answers: ["cuneiforme", "Talião"],
          distractors: ["hieroglífica", "alfabética", "Frontalidade"],
          explanation: "A escrita cuneiforme (em forma de cunha) é suméria; o Código de Hamurábi adotou a Lei de Talião ('olho por olho, dente por dente')."
        },
        {
          type: "Egito Antigo (Política e Trabalho)",
          template: "No Egito Antigo, o poder era concentrado no faraó sob uma monarquia ___, e os camponeses (felás) prestavam trabalho gratuito em obras públicas por meio da ___.",
          answers: ["teocrática", "corveia"],
          distractors: ["democrática", "talassocracia", "satrapia"],
          explanation: "O faraó era considerado um deus vivo (teocracia) e mobilizava a mão de obra camponesa via corveia (servidão coletiva)."
        },
        {
          type: "Fenícios (Economia e Política)",
          template: "Com um território montanhoso que limitava a agricultura, os fenícios organizaram-se em cidades-estado voltadas ao comércio marítimo, formando uma ___, e criaram o ___ para agilizar seus negócios.",
          answers: ["talassocracia", "alfabeto fonético"],
          distractors: ["teocracia", "código de leis", "sistema de satrapias"],
          explanation: "Talassocracia significa 'governo dos mares', e o alfabeto fonético facilitou a contabilidade das rotas comerciais."
        },
        {
          type: "Hebreus (História e Religião)",
          template: "Liderados por Moisés, os hebreus deixaram o Egito no episódio conhecido como ___; séculos depois, em 136 d.C., a expulsão definitiva promovida pelos romanos iniciou a ___.",
          answers: ["Êxodo", "Diáspora"],
          distractors: ["Cisma", "Cativeiro da Babilônia", "Revolução Urbana"],
          explanation: "O Êxodo marca a saída do Egito rumo a Canaã; a Diáspora refere-se à dispersão dos judeus pelo mundo após a repressão romana."
        },
        {
          type: "Império Persa (Administração e Religião)",
          template: "Para administrar seu vasto império, Dario I criou províncias chamadas ___ e uma moeda única denominada dárico; na religião, destacou-se o ___, marcado pelo dualismo entre o bem e o mal.",
          answers: ["satrapias", "zoroastrismo"],
          distractors: ["nomos", "politeísmo egípcio", "monoteísmo ético"],
          explanation: "As satrapias eram governadas por sátrapas, e o zoroastrismo (de Zaratustra) opunha Ahura-Mazda (bem) a Arimã (mal)."
        }
      ],
      vestibular: [
        {
          statement: "A transição da escrita cuneiforme para o alfabeto fonético no Oriente Próximo antigo teve como efeito principal:",
          options: [
            "eliminar o comércio marítimo entre cidades-Estado.",
            "reduzir a quantidade de sinais e ampliar o acesso ao registro escrito.",
            "substituir a agricultura de irrigação pelo nomadismo.",
            "impedir a formação de impérios na Mesopotâmia.",
            "unificar todos os cultos sob um único faraó."
          ],
          correctIndex: 1,
          explanation: "O <span class='term-hl'>alfabeto fonético</span> simplificou o sistema gráfico em relação a centenas de sinais pictográficos."
        },
        {
          statement: "No Egito Antigo, o controle das cheias do rio Nilo relacionava-se diretamente:",
          options: [
            "à descentralização política em feudos sem administração central.",
            "à centralização <span class='term-hl'>teocrática</span> e ao trabalho coletivo em obras hidráulicas.",
            "ao abandono da religião em favor do comércio marítimo.",
            "à igualdade jurídica plena entre escribas e camponeses.",
            "à inexistência de tributos sobre a produção."
          ],
          correctIndex: 1,
          explanation: "A <span class='term-hl'>economia hidráulica</span> reforçou o poder do faraó e da burocracia."
        },
        {
          statement: "Sobre o Código de Hamurábi na Mesopotâmia, é correto afirmar que ele:",
          options: [
            "estabelecia penas idênticas independentemente da camada social.",
            "reunia normas escritas baseadas na <span class='term-hl'>Lei de Talião</span>, com gradação social.",
            "proibia qualquer forma de comércio ou propriedade privada.",
            "foi criado pelos hebreus durante o cativeiro.",
            "substituiu a escrita cuneiforme pelo alfabeto grego."
          ],
          correctIndex: 1,
          explanation: "A <span class='term-hl'>Lei de Talião</span> previa retribuição proporcional, mas aplicada de forma desigual entre grupos sociais."
        },
        {
          statement: "O Império Persa destacou-se na Antiguidade Oriental por:",
          options: [
            "destruir sistematicamente todas as culturas locais conquistadas.",
            "articular <span class='term-hl'>satrapias</span>, estradas, moeda única e tolerância cultural.",
            "restringir-se a uma única cidade-Estado litorânea.",
            "adotar o monoteísmo hebraico como lei imperial obrigatória.",
            "abandonar a cobrança de impostos nas províncias."
          ],
          correctIndex: 1,
          explanation: "A organização administrativa de Ciro II e Dario I sustentou um império multiétnico."
        },
        {
          statement: "Qual é a principal diferença entre os sistemas de escrita do Egito Antigo e da Fenícia?",
          options: [
            "O egípcio era puramente alfabético; o fenício era apenas pictográfico.",
            "O egípcio combinava sinais ideográficos/fonéticos em contextos monumentais e administrativos; o fenício consolidou um <span class='term-hl'>alfabeto consonantal</span>.",
            "Ambos usavam exclusivamente tábuas de argila com cunhas.",
            "Nenhum dos dois serviu para registros comerciais.",
            "O fenício só era compreendido por sacerdotes."
          ],
          correctIndex: 1,
          explanation: "A <span class='term-hl'>escrita fenícia</span> priorizou a economia de símbolos nas rotas marítimas."
        }
      ]
    },
    {
      id: "his-egito-antigo",
      title: "Egito Antigo (Aprofundamento)",
      mindmap: {
        rootTitle: "Egito Antigo",
        rootSub: "Nilo, teocracia faraônica, sociedade estamental, religião e escrita",
        nodes: [
          {
            title: "1. Estado Hidráulico e Poder Faraônico",
            tone: "tone-emerald",
            fullWidth: true,
            items: [
              "<strong>Cheias do Nilo:</strong> O limo fertilizava o solo e exigia obras coletivas, consolidando o <span class='term-hl'>Estado centralizado</span>.",
              "<strong>Teocracia:</strong> O <span class='term-hl'>faraó</span> concentrava poder político, militar e religioso, mantendo a ordem cósmica."
            ]
          },
          {
            title: "2. Sociedade, Religião e Escritas",
            tone: "tone-amber",
            fullWidth: true,
            items: [
              "<strong>Camadas:</strong> Faraó, sacerdotes, escribas, militares/artesãos, <span class='term-hl'>felás</span> (corveia) e escravos.",
              "<strong>Além-túmulo e escrita:</strong> <span class='term-hl'>Mumificação</span>, julgamento de Osíris e escritas hieroglífica, hierática e demótica."
            ]
          }
        ]
      },
      practice: [
        {
          question: "Por que os escribas eram fundamentais para a manutenção do Estado egípcio?",
          answer: "Porque registravam colheitas, estoques, tributos e ordens administrativas em um Estado de forte controle central.",
          steps: "O domínio da escrita funcionava como instrumento fiscal e de mobilidade social relativa."
        }
      ],
      flashcards: [
        {
          front: "O que significa dizer que o faraó exercia uma teocracia?",
          highlight: "Poder político legitimado pela divindade",
          explanation: "No Egito, o governante era visto como deus vivo ou mediador direto dos deuses."
        }
      ],
      fillblanks: [
        {
          type: "Cultura Egípcia",
          template: "A ___ permitiu decifrar as escritas egípcias, enquanto a ___ relacionava-se à crença na vida após a morte.",
          answers: ["Pedra de Roseta", "mumificação"],
          distractors: ["Lei de Talião", "cuneiforme"],
          explanation: "A preservação do corpo e os registros trilíngues são marcos clássicos do Egito."
        }
      ],
      vestibular: [
        {
          statement: "A expressão 'o Egito é uma dádiva do Nilo', consagrada na Antiguidade, relaciona-se diretamente ao fato de que:",
          options: [
            "o rio impedia qualquer atividade agrícola, forçando o comércio marítimo exclusivo.",
            "as cheias periódicas fertilizavam o solo e estimulavam a centralização administrativa para obras hidráulicas.",
            "a ausência de desertos dispensava fortificações e fronteiras naturais.",
            "o vale do Nilo era controlado por cidades-Estado independentes sem monarquia.",
            "a navegação fluvial substituía totalmente a tributação sobre a terra."
          ],
          correctIndex: 1,
          explanation: "O <span class='term-hl'>Nilo</span> garantia fertilidade pelo limo e exigia gestão coletiva da irrigação, base do <span class='term-hl'>Estado centralizado</span>."
        },
        {
          statement: "Na organização social do Egito Antigo, os escribas ocupavam posição estratégica porque:",
          options: [
            "comandavam as frotas comerciais no Mediterrâneo oriental.",
            "controlavam a contabilidade, os tributos e os registros oficiais do Estado.",
            "formavam a classe de camponeses sem direitos sobre a colheita.",
            "substituíam o faraó nos rituais de coroação.",
            "atuavam como cidadãos com voto em assembleias populares."
          ],
          correctIndex: 1,
          explanation: "A <span class='term-hl'>burocracia letrada</span> sustentava a arrecadação e o controle das reservas estatais."
        },
        {
          statement: "Sobre a religião egípcia antiga, é correto afirmar que ela:",
          options: [
            "era estritamente monoteísta durante todo o Império Antigo e Médio.",
            "rejeitava qualquer ideia de vida após a morte.",
            "era politeísta, antropozoomórfica e valorizava rituais funerários como a mumificação.",
            "proibia a construção de templos dedicados a divindades solares.",
            "reduzia o culto religioso a práticas domésticas sem sacerdócio."
          ],
          correctIndex: 2,
          explanation: "A <span class='term-hl'>religião egípcia</span> combinava deuses com formas humanas e animais e ritos de preservação corporal."
        },
        {
          statement: "Qual é a principal armadilha conceitual ao comparar a escravidão no Egito Antigo com a escravidão greco-romana clássica?",
          options: [
            "Supor que o Egito não tinha templos nem sacerdotes.",
            "Tratar o trabalho compulsório egípcio como a base única e exclusiva de toda a economia, ignorando o peso da servidão coletiva camponesa.",
            "Afirmar que os faraós eram eleitos por sufrágio universal.",
            "Considerar que a escrita hieroglífica surgiu apenas no período helenístico.",
            "Negar a importância do comércio fluvial no Nilo."
          ],
          correctIndex: 1,
          explanation: "No <span class='term-hl'>modo de produção asiático</span>, a base produtiva envolvia sobretudo comunidades camponesas sob tutela estatal."
        },
        {
          statement: "As formas de escrita hierática e demótica, no Egito Antigo, atendiam respectivamente a:",
          options: [
            "códigos penais gravados em pedra e poesia épica oral.",
            "simplificações práticas para fins sacerdotais e administrativos/cotidianos em relação aos hieróglifos.",
            "alfabetos vocálicos criados por navegadores fenícios.",
            "sistemas numéricos exclusivamente astronômicos.",
            "registros comerciais cunhados em moedas de ouro."
          ],
          correctIndex: 1,
          explanation: "A <span class='term-hl'>hierática</span> e a <span class='term-hl'>demótica</span> agilizavam a escrita em papiro frente ao traçado monumental."
        }
      ]
    },
    {
      id: "his-fenicios-hebreus",
      title: "Fenícios e Hebreus (Aprofundamento)",
      mindmap: {
        rootTitle: "Fenícios e Hebreus",
        rootSub: "Talassocracia e alfabeto fonético x monoteísmo ético e identidade textual",
        nodes: [
          {
            title: "1. Fenícios: Cidades-Estado e Comércio",
            tone: "tone-pink",
            fullWidth: true,
            items: [
              "<strong>Talassocracia:</strong> Tiro, Sídon e Biblos conectavam rotas marítimas e fundavam feitorias (como Cartago).",
              "<strong>Alfabeto fonético:</strong> Simplificou o registro comercial e influenciou alfabetos posteriores."
            ]
          },
          {
            title: "2. Hebreus: Monoteísmo e Diáspora",
            tone: "tone-indigo",
            fullWidth: true,
            items: [
              "<strong>Monoteísmo ético:</strong> Aliança religiosa centrada em lei moral e memória escrita.",
              "<strong>Resistência histórica:</strong> Êxodo, reinos, cativeiros e diásporas preservaram a identidade do grupo."
            ]
          }
        ]
      },
      practice: [
        {
          question: "Qual contraste resume melhor fenícios e hebreus em provas?",
          answer: "Fenícios se destacaram pelo comércio marítimo e alfabeto fonético; hebreus, pelo monoteísmo ético e codificação bíblica.",
          steps: "Ambos pertencem ao Oriente Próximo antigo, mas com eixos de projeção distintos."
        }
      ],
      flashcards: [
        {
          front: "Qual era a função das feitorias fenícias?",
          highlight: "Postos comerciais e de apoio marítimo",
          explanation: "Permitiu ampliar o comércio mediterrâneo sem anexar grandes áreas continentais."
        }
      ],
      fillblanks: [
        {
          type: "Oriente Próximo",
          template: "Os fenícios estruturaram uma ___ no Mediterrâneo; os hebreus consolidaram o ___.",
          answers: ["talassocracia", "monoteísmo ético"],
          distractors: ["feudalismo", "politeísmo agrário"],
          explanation: "Eixos históricos complementares para revisão rápida."
        }
      ],
      vestibular: [
        {
          statement: "A organização política dos fenícios em cidades-Estado independentes, em vez de um império unificado, associava-se principalmente:",
          options: [
            "à fragmentação geográfica do litoral e ao foco em redes comerciais marítimas.",
            "à adoção de um sistema feudal baseado na servidão da gleba.",
            "ao isolamento completo em relação ao Mediterrâneo.",
            "à ausência de atividades artesanais como tinturaria e vidro.",
            "à submissão permanente a um único templo faraônico."
          ],
          correctIndex: 0,
          explanation: "A <span class='term-hl'>talassocracia fenícia</span> apoiava-se em portos autônomos e rotas de intercâmbio."
        },
        {
          statement: "O principal impacto histórico do alfabeto fenício nas sociedades antigas residiu:",
          options: [
            "na substituição definitiva da moeda metálica pelo escambo.",
            "na simplificação e democratização relativa do registro escrito em comparação a sistemas complexos de sinais.",
            "na criação do calendário solar egípcio.",
            "na proibição do comércio entre povos não alfabetizados.",
            "na unificação política de toda a Mesopotâmia."
          ],
          correctIndex: 1,
          explanation: "O <span class='term-hl'>alfabeto fonético</span> serviu de base para desdobramentos posteriores, como o grego e o latino."
        },
        {
          statement: "Na história dos hebreus antigos, o conceito de monoteísmo ético relaciona-se ao fato de que:",
          options: [
            "a divindade única exigia condutas morais e leis comunitárias, e não apenas sacrifícios rituais.",
            "cada cidade possuía seu próprio deus supremo sem relação com os demais hebreus.",
            "os reis eram adorados como encarnações físicas de vários astros.",
            "a religião dispensava textos sagrados ou memória histórica.",
            "o culto era restrito a mercadores estrangeiros."
          ],
          correctIndex: 0,
          explanation: "O <span class='term-hl'>monoteísmo hebraico</span> articulou fé, norma jurídica e coesão identitária."
        },
        {
          statement: "As diásporas e cativeiros vivenciados pelos hebreus na Antiguidade evidenciam:",
          options: [
            "o desaparecimento imediato da língua e da tradição escrita do grupo.",
            "a capacidade de preservação cultural e religiosa por meio da tradição textual e comunitária.",
            "a adoção irrestrita do politeísmo mesopotâmico como religião oficial.",
            "a formação de um império naval superior ao de Cartago.",
            "a abolição de qualquer vínculo entre lei e religião."
          ],
          correctIndex: 1,
          explanation: "A <span class='term-hl'>tradição escrita</span> ajudou a manter a coesão do povo mesmo fora do território original."
        },
        {
          statement: "Ao comparar fenícios e hebreus em questões discursivas ou objetivas, é correto afirmar que:",
          options: [
            "ambos construíram Estados burocráticos baseados exclusivamente na agricultura de inundação.",
            "os fenícios se destacaram pela projeção marítima e mercantil, enquanto os hebreus se singularizaram pelo monoteísmo e pela codificação bíblica.",
            "os hebreus inventaram as feitorias mediterrâneas e os fenícios rejeitaram o comércio.",
            "nenhum dos dois povos manteve contato com impérios do Oriente Próximo.",
            "ambos adotaram o sistema de castas rígidas da Índia."
          ],
          correctIndex: 1,
          explanation: "A oposição entre <span class='term-hl'>comércio marítimo</span> (fenícios) e <span class='term-hl'>monoteísmo/lei</span> (hebreus) resume o contraste clássico."
        }
      ]
    }
  ]
});
