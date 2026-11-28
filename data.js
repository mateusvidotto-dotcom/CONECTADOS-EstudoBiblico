export const books = [
  ['Gênesis','AT'],['Êxodo','AT'],['Levítico','AT'],['Números','AT'],['Deuteronômio','AT'],['Josué','AT'],['Juízes','AT'],['Rute','AT'],['1 Samuel','AT'],['2 Samuel','AT'],['1 Reis','AT'],['2 Reis','AT'],['1 Crônicas','AT'],['2 Crônicas','AT'],['Esdras','AT'],['Neemias','AT'],['Ester','AT'],['Jó','AT'],['Salmos','AT'],['Provérbios','AT'],['Eclesiastes','AT'],['Cânticos','AT'],['Isaías','AT'],['Jeremias','AT'],['Lamentações','AT'],['Ezequiel','AT'],['Daniel','AT'],['Oseias','AT'],['Joel','AT'],['Amós','AT'],['Obadias','AT'],['Jonas','AT'],['Miqueias','AT'],['Naum','AT'],['Habacuque','AT'],['Sofonias','AT'],['Ageu','AT'],['Zacarias','AT'],['Malaquias','AT'],
  ['Mateus','NT'],['Marcos','NT'],['Lucas','NT'],['João','NT'],['Atos','NT'],['Romanos','NT'],['1 Coríntios','NT'],['2 Coríntios','NT'],['Gálatas','NT'],['Efésios','NT'],['Filipenses','NT'],['Colossenses','NT'],['1 Tessalonicenses','NT'],['2 Tessalonicenses','NT'],['1 Timóteo','NT'],['2 Timóteo','NT'],['Tito','NT'],['Filemom','NT'],['Hebreus','NT'],['Tiago','NT'],['1 Pedro','NT'],['2 Pedro','NT'],['1 João','NT'],['2 João','NT'],['3 João','NT'],['Judas','NT'],['Apocalipse','NT']
].map(([name,testament],index)=>({id:index+1,name,testament}));

export const sampleChapter = {
  book: 'Salmos', chapter: 23, title: 'O Senhor é o meu pastor', translation: 'Almeida 1911',
  source: 'https://bibliaalmeida.com/salmos/23/',
  verses: [
    'O Senhor é o meu pastor, nada me faltará.',
    'Deitar-me faz em verdes pastos, guia-me mansamente a águas mui quietas.',
    'Refrigera a minha alma; guia-me pelas veredas da justiça, por amor do seu nome.',
    'Ainda que eu andasse pelo vale da sombra da morte, não temeria mal algum, porque tu estás comigo; a tua vara e o teu cajado me consolam.',
    'Preparas uma mesa perante mim na presença dos meus inimigos, unges a minha cabeça com óleo, o meu cálice trasborda.',
    'Certamente que a bondade e a misericórdia me seguirão todos os dias da minha vida: e habitarei na casa do Senhor por longos dias.'
  ]
};

export const characters = [
  {name:'Davi',role:'Rei de Israel · salmista',period:'Monarquia israelita',refs:['1 Samuel 16–17','2 Samuel 5–7','Salmo 23'],summary:'Davi é apresentado nas narrativas de Samuel como filho de Jessé, pastor, músico, guerreiro e posteriormente rei. A tradição bíblica associa muitos salmos a seu nome, mas cada título e questão de autoria deve ser examinado individualmente.',question:'O que muda na narrativa entre a unção de Davi e sua consolidação como rei?',tags:['Reis','Salmos','Narrativa histórica']},
  {name:'Moisés',role:'Líder do Êxodo · mediador da aliança',period:'Êxodo e formação de Israel',refs:['Êxodo 2–4','Êxodo 12–14','Deuteronômio 34'],summary:'Moisés ocupa posição central na narrativa do Êxodo, na condução do povo pelo deserto e na transmissão da aliança. A cronologia exata do Êxodo é debatida e não deve ser apresentada como data universalmente estabelecida.',question:'Como a narrativa de Êxodo descreve a relação entre libertação, aliança e responsabilidade?',tags:['Êxodo','Lei','Liderança']},
  {name:'Jesus',role:'Figura central dos Evangelhos',period:'Judeia e Galileia no século I',refs:['Marcos 1','Mateus 5–7','João 10','Lucas 24'],summary:'Os Evangelhos apresentam Jesus em seu ensino, ações, conflitos, morte e ressurreição. Estudos históricos distinguem os dados textuais, as questões de contexto do Segundo Templo e as afirmações de fé próprias de cada tradição cristã.',question:'Como cada Evangelho organiza e enfatiza a apresentação de Jesus?',tags:['Evangelhos','Cristologia','Novo Testamento']}
];

export const timeline = [
  {period:'Patriarcas',date:'Datação discutida',certainty:'debated',text:'As narrativas de Abraão, Isaque, Jacó e José estruturam a origem ancestral de Israel (Gênesis 12–50). A relação entre os relatos e cronologias do antigo Oriente Próximo é objeto de pesquisa.',refs:'Gênesis 12–50'},
  {period:'Êxodo e deserto',date:'Datação debatida',certainty:'debated',text:'A narrativa descreve a saída do Egito, a travessia do mar, a aliança no Sinai e a peregrinação no deserto. Há diferentes propostas acadêmicas para a datação do Êxodo.',refs:'Êxodo 1–Deuteronômio 34'},
  {period:'Período dos juízes',date:'Período amplo',certainty:'broad',text:'O livro de Juízes apresenta ciclos de crise, opressão, clamor e libertação em diferentes regiões, antes da consolidação da monarquia.',refs:'Juízes 1–21'},
  {period:'Monarquia unida',date:'Cronologia aproximada',certainty:'debated',text:'As narrativas bíblicas apresentam Saul, Davi e Salomão como reis de Israel. A reconstrução histórica e a extensão do reino são discutidas em estudos especializados.',refs:'1 Samuel 8–1 Reis 11'},
  {period:'Reinos divididos',date:'Após Salomão',certainty:'broad',text:'O relato descreve a divisão entre Israel, ao norte, e Judá, ao sul, seguida por histórias políticas e proféticas distintas.',refs:'1 Reis 12–2 Reis 17'},
  {period:'Exílio babilônico',date:'Século VI a.C. (marcos históricos)',certainty:'certain',text:'A queda de Jerusalém diante da Babilônia e o exílio de parte da população são marcos do período. A cronologia dos eventos principais possui referências extrabíblicas.',refs:'2 Reis 24–25; Jeremias 39; 52'},
  {period:'Período do Segundo Templo',date:'Período amplo',certainty:'broad',text:'Entre o retorno do exílio e o século I, a Judeia atravessou diferentes domínios imperiais e transformações religiosas, sociais e culturais.',refs:'Esdras; Neemias; contexto dos Evangelhos'},
  {period:'Jesus e Igreja Primitiva',date:'Século I d.C.',certainty:'broad',text:'Os Evangelhos situam Jesus no contexto da Judeia e Galileia sob domínio romano; Atos e as cartas descrevem a expansão inicial das comunidades cristãs.',refs:'Evangelhos; Atos; cartas do Novo Testamento'}
];

export const places = [
  {name:'Jerusalém',region:'Judeia / região montanhosa',type:'Cidade',summary:'Centro político e religioso em diferentes períodos das narrativas bíblicas. Sua história exige distinguir as fases monárquica, exílica, persa, helenística e romana.',refs:'2 Samuel 5; 1 Reis 8; Lucas 19–24; Atos 1–2'},
  {name:'Belém',region:'Região de Judá',type:'Cidade',summary:'Associada à narrativa de Rute e à origem de Davi; nos Evangelhos de Mateus e Lucas, aparece nas narrativas do nascimento de Jesus.',refs:'Rute 1–4; 1 Samuel 16; Mateus 2; Lucas 2'},
  {name:'Nazaré',region:'Galileia',type:'Povoado',summary:'Localidade associada à infância e à identificação de Jesus nos Evangelhos.',refs:'Mateus 2:23; Lucas 1:26; Lucas 4'},
  {name:'Cafarnaum',region:'Margem norte do Mar da Galileia',type:'Cidade',summary:'Aparece como local importante no ministério de Jesus, em episódios de ensino e cura.',refs:'Mateus 4:13; Marcos 1–2; João 6'},
  {name:'Rio Jordão',region:'Vale do Jordão',type:'Rio',summary:'Referência geográfica em narrativas de travessia, fronteira e batismo; cada ocorrência deve ser lida em seu próprio contexto.',refs:'Josué 3–4; 2 Reis 5; Marcos 1'},
  {name:'Antioquia',region:'Síria antiga',type:'Cidade',summary:'Importante centro urbano associado à formação e expansão das primeiras comunidades cristãs.',refs:'Atos 11:19–30; Atos 13–14; Gálatas 2'}
];

export const dictionary = [
  {term:'Aliança',category:'Teologia bíblica',definition:'Relação estabelecida por compromisso, promessa e responsabilidades. O sentido específico depende da passagem e da aliança em questão.',refs:'Gênesis 15; Êxodo 19–24; Jeremias 31; Lucas 22:20'},
  {term:'Contexto',category:'Hermenêutica',definition:'Conjunto de elementos literários, históricos e discursivos que ajudam a compreender como uma passagem funciona em seu texto e ambiente.',refs:'Aplicável a toda leitura bíblica'},
  {term:'Evangelho',category:'Novo Testamento',definition:'Pode designar a boa notícia anunciada sobre Jesus e também os quatro relatos canônicos que narram seu ministério, morte e ressurreição.',refs:'Marcos 1:1; Romanos 1:1–4; 1 Coríntios 15:1–5'},
  {term:'Graça',category:'Teologia',definition:'Termo usado em diferentes contextos para falar do favor e da ação benevolente de Deus. Não se deve reduzir seu sentido a uma única fórmula sem analisar a passagem.',refs:'Romanos 3:21–26; Efésios 2:1–10; Tito 2:11–14'},
  {term:'Hermenêutica',category:'Método de estudo',definition:'Campo que estuda princípios e práticas de interpretação. Na leitura bíblica, considera gênero, contexto, linguagem e relação entre texto e leitor.',refs:'Conceito metodológico'},
  {term:'Reino de Deus',category:'Teologia bíblica',definition:'Tema central no ensino de Jesus, ligado ao governo de Deus. Seu alcance e sua relação com presente e futuro são debatidos entre tradições cristãs.',refs:'Marcos 1:14–15; Mateus 6:9–10; Lucas 17:20–21'},
  {term:'Exegese',category:'Método de estudo',definition:'Análise cuidadosa de um texto para compreender seu sentido no contexto, considerando língua, estrutura, gênero, história e argumento.',refs:'Conceito metodológico'},
  {term:'Tipologia',category:'Interpretação',definition:'Leitura que identifica correspondências entre pessoas, eventos ou instituições bíblicas. Requer critérios e não deve transformar toda semelhança em profecia.',refs:'Romanos 5:12–21; 1 Coríntios 10:1–11'}
];

export const theology = [
  {name:'Cristologia',desc:'Pessoa, identidade, missão e obra de Jesus nos textos do Novo Testamento e na história da teologia.',refs:'Marcos 8:27–30; João 1:1–18; Filipenses 2:5–11',level:'Fundamental'},
  {name:'Soteriologia',desc:'Estudo da salvação: graça, fé, justificação, reconciliação, santificação e suas relações.',refs:'Romanos 3–8; Efésios 2:1–10; Tiago 2:14–26',level:'Intermediário'},
  {name:'Pneumatologia',desc:'Estudo do Espírito Santo, sua ação nas Escrituras e as diferentes interpretações cristãs sobre seus dons e atuação.',refs:'João 14–16; Atos 2; 1 Coríntios 12–14',level:'Intermediário'},
  {name:'Eclesiologia',desc:'Estudo da igreja: identidade, comunhão, missão, ministérios, liderança e organização.',refs:'Atos 2:42–47; 1 Coríntios 12; Efésios 4:1–16',level:'Intermediário'},
  {name:'Escatologia',desc:'Estudo das esperanças futuras, ressurreição, juízo e nova criação; inclui correntes interpretativas diferentes.',refs:'Daniel 7; Mateus 24–25; 1 Coríntios 15; Apocalipse 21–22',level:'Avançado'},
  {name:'Hermenêutica',desc:'Princípios para interpretar textos bíblicos considerando gênero, contexto, linguagem e história da interpretação.',refs:'Neemias 8:1–8; Lucas 24:13–35',level:'Fundamental'}
];

export const courses = [
  {level:'Nível 1',name:'Iniciante',color:'gold',desc:'Conheça a estrutura bíblica e aprenda a ler com contexto.',lessons:['Como a Bíblia está organizada','Antigo e Novo Testamento','Capítulos, versículos e referências','Gêneros literários básicos','Como observar uma passagem'],duration:'5 aulas'},
  {level:'Nível 2',name:'Intermediário',color:'blue',desc:'Explore livros, períodos, personagens e conexões bíblicas.',lessons:['Panorama do Antigo Testamento','História de Israel','Introdução aos Evangelhos','Atos e a Igreja Primitiva','Cartas e seus contextos'],duration:'5 aulas'},
  {level:'Nível 3',name:'Avançado',color:'green',desc:'Aprofunde a análise literária, teológica e histórica.',lessons:['Método exegético','Teologia bíblica','Contexto do Segundo Templo','Introdução ao hebraico bíblico','Introdução ao grego do Novo Testamento'],duration:'5 aulas'},
  {level:'Nível 4',name:'Acadêmico',color:'purple',desc:'Entre em contato com pesquisa, manuscritos e debates especializados.',lessons:['História do cânon','Manuscritos e crítica textual','Introdução à filologia','História da interpretação','Metodologia de pesquisa'],duration:'5 aulas'}
];

export const readingPlan = [
  {day:1,ref:'Salmo 1',title:'Dois caminhos',prompt:'Quais imagens e contrastes estruturam o salmo?'},
  {day:2,ref:'Salmo 23',title:'O Senhor como pastor',prompt:'Como as imagens de cuidado e presença se desenvolvem?'},
  {day:3,ref:'Salmo 27',title:'Confiança em meio à ameaça',prompt:'Quais sentimentos aparecem juntos na oração?'},
  {day:4,ref:'Salmo 46',title:'Deus como refúgio',prompt:'Como o poema organiza a ideia de segurança?'},
  {day:5,ref:'Salmo 51',title:'Arrependimento e renovação',prompt:'O que o salmista pede e reconhece?'},
  {day:6,ref:'Salmo 90',title:'Tempo e sabedoria',prompt:'Como a passagem relaciona a brevidade da vida à sabedoria?'},
  {day:7,ref:'Salmo 121',title:'Socorro e cuidado',prompt:'Quais repetições reforçam o tema do cuidado?'}
];

export const quiz = [
  {q:'Qual é a imagem que abre o Salmo 23?',options:['Um rei em batalha','O Senhor como pastor','Uma cidade fortificada','Um templo em festa'],answer:1,explain:'O primeiro versículo apresenta diretamente a imagem do Senhor como pastor (Salmo 23:1).'},
  {q:'Qual mudança de imagem acontece na segunda parte do poema?',options:['De pastor para anfitrião','De juiz para guerreiro','De rei para profeta','De viajante para agricultor'],answer:0,explain:'Nos versículos 5–6, a linguagem da mesa, do óleo e do cálice sugere a imagem de acolhimento e hospitalidade.'},
  {q:'O que o versículo 4 enfatiza?',options:['A ausência de dificuldades','A riqueza material','A presença de Deus no vale','A conquista de uma cidade'],answer:2,explain:'O texto destaca “tu estás comigo”. A confiança está associada à presença divina, não à promessa de uma vida sem sofrimento.'},
  {q:'Qual afirmação respeita melhor o contexto do Salmo 23?',options:['O salmo garante que nada difícil acontecerá','O salmo é um poema de confiança no cuidado de Deus','Toda imagem do poema é uma previsão literal','O salmo elimina a importância do contexto'],answer:1,explain:'O gênero poético utiliza imagens para expressar confiança, cuidado e presença. A aplicação precisa preservar esse contexto.'}
];
