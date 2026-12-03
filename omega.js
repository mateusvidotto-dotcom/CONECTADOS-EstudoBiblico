/* CONECTADOS OMEGA — camada educacional aditiva
 * Não substitui app.js/data.js nem altera a chave bsmo:v1.
 * Progresso e reflexões deste módulo ficam em chaves locais separadas.
 */
const OMEGA_VERSION = '1.0.0-pilot';
const OMEGA_PROGRESS_KEY = 'conectados:omega:progress:v1';
const OMEGA_REFLECTIONS_KEY = 'conectados:omega:reflections:v1';
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const lessons = [
  {
    id: 'fundamentos-biblia', level: 1, levelName: 'Fundamentos', title: 'Ler a Bíblia como uma biblioteca unificada',
    subtitle: 'Livros, contexto e responsabilidade na leitura cristã', duration: '25–35 min',
    objectives: [
      'Reconhecer que a Bíblia reúne diferentes livros, gêneros e contextos.',
      'Distinguir contexto imediato, contexto histórico e contexto canônico.',
      'Separar o que o texto diz, o que interpretamos e como aplicamos.'
    ],
    intro: 'A leitura bíblica responsável começa antes de procurar uma frase que confirme uma ideia. É preciso perguntar que tipo de escrito estamos lendo, onde a passagem aparece e como o argumento se desenvolve. A unidade das Escrituras não apaga a diversidade de autores, épocas, gêneros e situações.',
    blocks: [
      {heading:'1. Uma biblioteca, não um conjunto de frases soltas', body:'A Bíblia contém narrativas, leis, poesia, sabedoria, profecia, Evangelhos, cartas e literatura apocalíptica. Esses escritos não comunicam todos do mesmo modo. Um provérbio, uma parábola e uma ordem dirigida a Israel em seu contexto histórico exigem perguntas interpretativas diferentes. A organização em capítulos e versículos facilita a localização, mas foi acrescentada para consulta; não transforma cada versículo em uma unidade independente.'},
      {heading:'2. Três círculos de contexto', body:'O contexto imediato observa o parágrafo, a seção e o livro. O contexto histórico pergunta por pessoas, instituições, lugar, época e circunstâncias relevantes, sem inventar detalhes. O contexto canônico observa como o tema se relaciona com outras partes das Escrituras. Comece pelo que está próximo; amplie a leitura apenas quando houver uma conexão demonstrável.'},
      {heading:'3. Unidade sem apagar a diversidade', body:'Na leitura cristã, Jesus e a história da redenção são centrais. Lucas 24:25–27 e 24:44–49 mostram Jesus interpretando as Escrituras em relação à sua obra. Isso não autoriza transformar qualquer detalhe em previsão direta sobre Cristo. A conexão precisa respeitar o sentido e o lugar da passagem em seu próprio livro.'},
      {heading:'4. Texto, interpretação e aplicação', body:'Registre primeiro a observação: o que está escrito? Em seguida, formule a interpretação: o que isso comunica naquele contexto? Só então proponha uma aplicação: como essa verdade deve orientar fé, pensamento e vida? Uma aplicação pode ser legítima e útil sem ser uma frase literal do texto.'}
    ],
    reading: ['Lucas 24:25–27', 'Lucas 24:44–49', '2 Timóteo 3:14–17', 'Salmo 23'],
    exercise: 'Leia Salmo 23:4. Anote (a) a imagem usada, (b) o que o versículo afirma sobre a presença de Deus e (c) uma conclusão que o versículo não promete explicitamente. Evite transformar poesia em garantia de uma vida sem sofrimento.',
    application: 'Escolha uma passagem que costuma citar de memória. Leia o parágrafo anterior e o posterior. Reescreva sua compreensão depois de observar o contexto.',
    review: ['Localize a passagem no argumento do livro.', 'Identifique o gênero literário.', 'Diferencie observação, interpretação e aplicação.', 'Registre dúvidas em vez de preenchê-las com suposições.'],
    sources: ['Fee, Gordon D.; Stuart, Douglas. How to Read the Bible for All Its Worth. 4th ed. Zondervan, 2014.'],
    questions: [
      {q:'O que deve ser observado antes de aplicar um versículo?', options:['Somente a frase isolada','O contexto imediato e o gênero do texto','A primeira aplicação que parece inspiradora','A opinião mais popular sobre o tema'], answer:1, why:'O contexto e o gênero ajudam a identificar como a passagem funciona em seu livro.'},
      {q:'Qual sequência distingue melhor as etapas de leitura?', options:['Aplicação → opinião → observação','Interpretação → aplicação → texto','Observação → interpretação → aplicação','Tema → conclusão → texto'], answer:2, why:'Primeiro observamos os dados do texto, depois interpretamos seu sentido e então formulamos aplicações.'},
      {q:'Uma conexão de uma passagem com Cristo deve…', options:['Ignorar o sentido original','Ser baseada em qualquer semelhança de palavras','Respeitar o contexto e a relação canônica demonstrável','Substituir o estudo do livro'], answer:2, why:'A leitura cristocêntrica precisa respeitar a passagem em seu próprio contexto e justificar a conexão.'}
    ]
  },
  {
    id: 'generos-literarios', level: 1, levelName: 'Fundamentos', title: 'Reconhecer os gêneros literários',
    subtitle: 'Como narrativa, poesia, lei, profecia e carta comunicam', duration: '25–35 min',
    objectives: ['Identificar traços básicos de gêneros bíblicos.', 'Explicar por que gênero altera as perguntas de interpretação.', 'Evitar leituras literalistas ou alegóricas sem fundamento textual.'],
    intro: 'Gênero literário é uma pista sobre a forma de comunicação. Ele não resolve sozinho o significado, mas ajuda o leitor a não exigir de um poema o mesmo tipo de linguagem de uma narrativa ou de uma carta.',
    blocks: [
      {heading:'1. Narrativa', body:'Narrativas apresentam personagens, ações, conflitos, falas e consequências. Pergunte quem age, o que muda, como o narrador avalia os acontecimentos e que lugar o episódio ocupa no enredo. Nem toda ação de um personagem é apresentada como modelo a ser imitado.'},
      {heading:'2. Poesia e sabedoria', body:'Poesia trabalha com imagens, paralelismo, ritmo, repetição e linguagem figurada. Salmos 23, por exemplo, apresenta Deus como pastor e anfitrião. Provérbios frequentemente formula observações sábias e gerais; não deve ser tratado automaticamente como promessa individual sem exceções.'},
      {heading:'3. Lei e profecia', body:'Textos legais pertencem a contextos de aliança e organização do povo. Profetas falam a situações históricas concretas, chamando o povo à fidelidade, denunciando injustiça e anunciando juízo ou esperança. Leia o destinatário, a situação e a função da fala profética.'},
      {heading:'4. Evangelhos, cartas e apocalipse', body:'Os Evangelhos narram e interpretam a vida e a obra de Jesus. Cartas desenvolvem argumentos dirigidos a comunidades e pessoas. Literatura apocalíptica utiliza visões e símbolos para comunicar realidades teológicas; símbolos não devem ser decodificados por associação livre com notícias atuais.'}
    ],
    reading: ['Salmo 23', '2 Samuel 11–12', 'Isaías 1:10–20', 'Marcos 4:1–20', 'Romanos 8:1–17', 'Apocalipse 1:1–8'],
    exercise: 'Classifique cada leitura indicada pelo gênero predominante. Escolha duas e escreva uma pergunta interpretativa apropriada para cada gênero.',
    application: 'Antes de estudar uma passagem, escreva em uma linha: “Estou lendo ______; por isso, preciso observar especialmente ______.”',
    review: ['Gênero é uma orientação, não uma solução automática.', 'Narrativa descreve ações; nem toda ação é aprovada.', 'Poesia usa imagens e paralelismo.', 'Cartas devem ser lidas como argumentos em contexto.'],
    sources: ['Fee, Gordon D.; Stuart, Douglas. How to Read the Bible for All Its Worth. 4th ed. Zondervan, 2014.'],
    questions: [
      {q:'Ao ler Salmo 23, qual cuidado é especialmente importante?', options:['Tratar cada imagem como descrição técnica literal','Reconhecer poesia, imagens e paralelismo','Ignorar a estrutura do poema','Transformar cada frase em previsão cronológica'], answer:1, why:'O salmo usa linguagem poética e imagens para comunicar confiança e cuidado.'},
      {q:'Em uma narrativa bíblica, uma ação de personagem deve ser…', options:['Imitada automaticamente','Tratada sempre como mandamento','Avaliada no enredo e na perspectiva do narrador','Separada de suas consequências'], answer:2, why:'Narrativas descrevem ações; o texto e o enredo ajudam a discernir se são aprovadas, criticadas ou apenas relatadas.'},
      {q:'Qual erro deve ser evitado em textos apocalípticos?', options:['Observar imagens recorrentes','Ler a visão em seu contexto literário','Associar símbolos a acontecimentos atuais sem critérios','Consultar o restante do livro'], answer:2, why:'A associação livre pode produzir interpretações que o próprio texto não sustenta.'}
    ]
  },
  {
    id: 'aliancas-redencao', level: 2, levelName: 'Intermediário', title: 'Alianças e história da redenção',
    subtitle: 'Acompanhar temas bíblicos sem reduzir a diversidade dos textos', duration: '35–45 min',
    objectives: ['Reconhecer alianças importantes no desenvolvimento bíblico.', 'Relacionar promessas, povo, lei, reino e esperança.', 'Distinguir síntese teológica de afirmação explícita de uma passagem.'],
    intro: 'A teologia bíblica acompanha temas ao longo do cânon. A noção de aliança é importante para compreender relações, promessas e responsabilidades, mas cada aliança precisa ser lida em seu próprio contexto histórico e literário.',
    blocks: [
      {heading:'1. Promessa e chamado a Abraão', body:'Gênesis 12, 15 e 17 apresentam chamado, promessa, descendência, terra e sinal da aliança em cenas diferentes. Não comprima todos os detalhes em uma fórmula única: observe o que cada capítulo acrescenta e como a narrativa progride.'},
      {heading:'2. Sinai e a identidade de Israel', body:'Êxodo 19–24 situa a aliança no contexto da libertação do Egito. A lei aparece na formação de um povo chamado a viver diante de Deus. Leia as instruções junto da narrativa de libertação, do destinatário e da função de cada conjunto legal.'},
      {heading:'3. Casa de Davi e esperança profética', body:'2 Samuel 7 apresenta uma promessa relacionada à casa de Davi. Posteriormente, os profetas anunciam juízo, restauração e esperança. Jeremias 31:31–34 fala de uma nova aliança em seu contexto de crise e renovação; o Novo Testamento retoma esse texto em sua própria argumentação.'},
      {heading:'4. Síntese canônica e cautela', body:'Lucas 22:20 e Hebreus 8–10 relacionam a morte de Jesus à nova aliança. Uma síntese cristã pode traçar essas conexões, mas deve mostrar os textos utilizados e não fazer parecer que cada passagem do Antigo Testamento tinha a mesma situação imediata ou linguagem.'}
    ],
    reading: ['Gênesis 12:1–9', 'Gênesis 15', 'Êxodo 19:1–8', '2 Samuel 7:8–17', 'Jeremias 31:31–34', 'Lucas 22:14–23', 'Hebreus 8–10'],
    exercise: 'Monte uma tabela com quatro colunas: passagem, destinatários, promessa/instrução e situação narrativa. Preencha com Gênesis 15, Êxodo 19:1–8 e Jeremias 31:31–34.',
    application: 'Ao ouvir uma afirmação sobre “a aliança”, pergunte de qual aliança o interlocutor está falando e quais textos fundamentam a afirmação.',
    review: ['Aliança deve ser lida em seu contexto.', 'A libertação precede a entrega da lei no enredo do Êxodo.', 'Profetas falam a crises históricas e a esperanças futuras.', 'Sínteses canônicas precisam indicar suas conexões.'],
    sources: ['Goldsworthy, Graeme. According to Plan: The Unfolding Revelation of God in the Bible. 2nd ed. IVP Academic, 2002.', 'Fee, Gordon D.; Stuart, Douglas. How to Read the Bible for All Its Worth. 4th ed. Zondervan, 2014.'],
    questions: [
      {q:'Qual é uma boa prática ao comparar Gênesis 15 e Êxodo 19?', options:['Apagar as diferenças entre os contextos','Identificar destinatários, situação e conteúdo de cada passagem','Partir de uma conclusão e ignorar o texto','Usar somente uma palavra em comum'], answer:1, why:'A comparação responsável primeiro identifica o que cada texto afirma em sua própria situação.'},
      {q:'Jeremias 31:31–34 deve ser lido inicialmente…', options:['Como frase isolada sem contexto','No contexto profético de crise e renovação','Como descrição direta de uma igreja moderna','Sem observar os destinatários'], answer:1, why:'O contexto literário e histórico do oráculo é necessário antes de acompanhar sua recepção posterior.'},
      {q:'Uma síntese de história da redenção é mais confiável quando…', options:['Apresenta conexões textuais verificáveis','Transforma cada detalhe em previsão','Esconde divergências entre passagens','Dispensa contexto histórico'], answer:0, why:'A síntese deve ser construída a partir de conexões demonstráveis e respeitar a função dos textos.'}
    ]
  },
  {
    id: 'evangelhos-contexto', level: 2, levelName: 'Intermediário', title: 'Os Evangelhos e o mundo de Jesus',
    subtitle: 'Narrativa, contexto judaico do século I e domínio romano', duration: '35–45 min',
    objectives: ['Observar a organização narrativa de cada Evangelho.', 'Reconhecer aspectos do contexto judaico e romano relevantes aos textos.', 'Comparar relatos sem presumir que toda diferença seja contradição ou irrelevante.'],
    intro: 'Os Evangelhos apresentam Jesus em narrativas teológicas situadas no mundo do século I. Estudá-los exige atenção à forma de cada livro, às referências às Escrituras de Israel e às circunstâncias sociais e políticas mencionadas no texto.',
    blocks: [
      {heading:'1. Quatro testemunhos canônicos', body:'Mateus, Marcos, Lucas e João narram a identidade e a missão de Jesus com organização, vocabulário, seleção de episódios e ênfases próprias. Compare o que cada autor destaca. Não harmonize depressa detalhes diferentes, mas também não declare contradição antes de examinar gênero, propósito e contexto.'},
      {heading:'2. Judeia e Galileia sob Roma', body:'Os textos situam Jesus em regiões governadas no quadro do Império Romano e mencionam autoridades locais, práticas religiosas, impostos, tribunais e relações de poder. O contexto ajuda a compreender conflitos e termos, mas não permite preencher lacunas do relato com reconstruções imaginadas.'},
      {heading:'3. Escrituras de Israel e expectativas', body:'Os Evangelhos citam e evocam a Lei, os Profetas e os Escritos. As expectativas sobre reino, Messias, restauração e fidelidade a Deus não eram necessariamente uniformes. Evite descrever “os judeus” como um grupo homogêneo ou usar o contexto para culpabilizar coletivamente um povo.'},
      {heading:'4. Morte e ressurreição no enredo', body:'A paixão e a ressurreição não são apêndices dos Evangelhos; ocupam lugar central na apresentação de Jesus. Observe como cada narrativa prepara esses acontecimentos e como os discípulos, as autoridades e as testemunhas reagem.'}
    ],
    reading: ['Marcos 1:1–15', 'Mateus 5–7', 'Lucas 4:14–30', 'João 10:1–18', 'Lucas 22–24', 'João 20'],
    exercise: 'Compare Marcos 1:14–15 e Lucas 4:16–21. Registre: cenário, fala de Jesus, referência às Escrituras e reação dos ouvintes. Não tente concluir tudo sobre o ministério de Jesus a partir de dois recortes.',
    application: 'Ao estudar uma passagem dos Evangelhos, registre primeiro o que o narrador enfatiza. Depois pergunte como esse trecho participa da apresentação de Jesus no livro inteiro.',
    review: ['Cada Evangelho possui composição e ênfases próprias.', 'O contexto romano e judaico precisa ser específico, não estereotipado.', 'As Escrituras de Israel são fundamentais para os Evangelhos.', 'A paixão e a ressurreição ocupam lugar central.'],
    sources: ['Keener, Craig S. The IVP Bible Background Commentary: New Testament. 2nd ed. IVP Academic, 2014.', 'France, R. T. The Gospel of Mark. New International Greek Testament Commentary. Eerdmans, 2002.'],
    questions: [
      {q:'Ao comparar dois Evangelhos, o primeiro passo deve ser…', options:['Apagar diferenças de organização','Observar o contexto e a ênfase de cada narrativa','Presumir erro em qualquer diferença','Escolher somente o relato mais curto'], answer:1, why:'A comparação começa pela observação das narrativas em sua forma e contexto próprios.'},
      {q:'Qual afirmação sobre o contexto judaico do século I é responsável?', options:['Todos os grupos tinham exatamente as mesmas expectativas','O contexto era diverso e deve ser descrito com precisão','Os Evangelhos não têm relação com as Escrituras de Israel','É possível preencher lacunas com qualquer hipótese'], answer:1, why:'A diversidade do período exige cuidado para evitar generalizações e anacronismos.'},
      {q:'Por que a paixão e a ressurreição devem ser observadas no conjunto do Evangelho?', options:['São episódios sem relação com o restante do livro','O enredo os apresenta como centrais à identidade e missão de Jesus','Apenas um Evangelho as menciona','Não influenciam a interpretação do livro'], answer:1, why:'Os Evangelhos organizam o ensino e as ações de Jesus em direção à sua morte e ressurreição.'}
    ]
  },
  {
    id: 'metodo-exegetico', level: 3, levelName: 'Avançado', title: 'Hermenêutica e método exegético',
    subtitle: 'Um processo disciplinado: observar, interpretar e aplicar', duration: '40–50 min',
    objectives: ['Diferenciar hermenêutica e exegese em termos introdutórios.', 'Construir uma sequência de investigação textual.', 'Reconhecer falácias comuns no uso de palavras e referências.'],
    intro: 'Exegese é o trabalho de investigar o texto para compreender o que comunica; hermenêutica trata dos princípios e processos de interpretação. Nenhuma técnica elimina a necessidade de leitura cuidadosa, humildade e revisão das conclusões.',
    blocks: [
      {heading:'1. Delimitar a unidade', body:'Leia o livro, identifique a seção e observe onde o argumento começa e termina. Uma divisão em capítulos moderna pode não coincidir com a unidade literária. Analise conectivos, mudanças de interlocutor, tema e estrutura.'},
      {heading:'2. Observar antes de explicar', body:'Anote repetições, contrastes, personagens, verbos, pronomes, palavras-chave e relações lógicas. Faça perguntas que possam ser respondidas pelo texto. Separe dados observáveis de hipóteses sobre o contexto.'},
      {heading:'3. Investigar contexto e linguagem', body:'Consulte fontes históricas e lexicais apenas quando ajudarem a responder uma questão concreta. O significado de uma palavra depende de uso, sintaxe, gênero e contexto; não some todos os sentidos de dicionário em um único versículo. Ferramentas digitais apoiam a pesquisa, mas não substituem leitura.'},
      {heading:'4. Formular interpretação e aplicação', body:'Resuma a ideia central em uma frase que explique o argumento da passagem. Compare essa leitura com o restante do livro e com outras passagens relevantes. Depois, formule aplicações coerentes com o texto, distinguindo princípios duradouros de instruções ligadas a circunstâncias específicas.'}
    ],
    reading: ['Neemias 8:1–8', 'Atos 17:10–12', '2 Timóteo 2:14–19', 'Lucas 24:13–35'],
    exercise: 'Escolha Efésios 2:1–10. Delimite a unidade, marque conectivos (por exemplo, “mas”, “porque”, “para que”), identifique mudanças de sujeito e faça um esboço dos movimentos do argumento antes de consultar comentários.',
    application: 'Na próxima pesquisa bíblica, escreva duas listas: “o texto mostra” e “estou inferindo”. Essa separação torna suas conclusões mais verificáveis.',
    review: ['A delimitação da passagem precede sua interpretação.', 'Observação não é ainda explicação.', 'Palavras devem ser estudadas em contexto.', 'A aplicação deve decorrer da interpretação, não substituí-la.'],
    sources: ['Fee, Gordon D. New Testament Exegesis: A Handbook for Students and Pastors. 3rd ed. Westminster John Knox Press, 2002.', 'Stuart, Douglas. Old Testament Exegesis: A Handbook for Students and Pastors. 4th ed. Westminster John Knox Press, 2009.', 'Carson, D. A. Exegetical Fallacies. 2nd ed. Baker Academic, 1996.'],
    questions: [
      {q:'Qual atividade pertence principalmente à observação?', options:['Anotar repetições e conectivos do texto','Aplicar o texto à rotina pessoal','Escolher uma doutrina antes de ler','Declarar o significado de uma palavra sem contexto'], answer:0, why:'Repetições, conectivos e estrutura são dados observáveis que sustentam etapas posteriores.'},
      {q:'Por que consultar um léxico não basta para definir uma palavra?', options:['Léxicos nunca são úteis','Uma palavra pode ter usos diferentes conforme sintaxe e contexto','Todas as palavras têm apenas um sentido','O contexto não importa em línguas antigas'], answer:1, why:'O contexto determina qual sentido é adequado em uma ocorrência específica.'},
      {q:'Uma aplicação fiel deve…', options:['Substituir o argumento do texto','Decorrer de uma interpretação justificada','Ser idêntica para todas as passagens','Ignorar o destinatário original'], answer:1, why:'A aplicação depende de compreender o que a passagem comunica e a que situação se dirige.'}
    ]
  },
  {
    id: 'estudo-efesios-2', level: 3, levelName: 'Avançado', title: 'Estudo orientado: Efésios 2:1–10',
    subtitle: 'Acompanhar o argumento sobre morte, graça, fé e boas obras', duration: '40–50 min',
    objectives: ['Reconhecer os movimentos argumentativos de Efésios 2:1–10.', 'Explicar a função da iniciativa divina no texto.', 'Evitar separar graça, fé e vida transformada.'],
    intro: 'Esta aula é uma leitura orientada do argumento, não um comentário exaustivo nem uma análise do texto grego. O objetivo é aprender a acompanhar a progressão da passagem e distinguir o que ela afirma de formulações teológicas mais amplas.',
    blocks: [
      {heading:'1. Antes do “mas Deus” (vv. 1–3)', body:'O texto descreve a condição anterior dos destinatários por meio de imagens de morte, transgressões e caminhada segundo padrões contrários à vontade de Deus. Observe os verbos e os sujeitos. A passagem não começa exaltando a capacidade humana de resolver a própria condição.'},
      {heading:'2. A iniciativa e a misericórdia de Deus (vv. 4–7)', body:'O movimento muda com a expressão “mas Deus”. Misericórdia, amor e graça são apresentados como a razão da ação divina. O texto liga a vivificação e a união com Cristo à ação de Deus. Leia os verbos em sequência e observe o papel de Cristo no argumento.'},
      {heading:'3. Graça, fé e obras (vv. 8–10)', body:'Os versículos 8–9 enfatizam a salvação pela graça, mediante a fé, e excluem a vanglória. O versículo 10 acrescenta que os salvos são criação de Deus em Cristo para boas obras. No fluxo da passagem, as obras não aparecem como mérito que compra a salvação; aparecem como finalidade da nova vida.'},
      {heading:'4. Contexto e síntese', body:'Leia Efésios 1:15–23 e 2:11–22 para perceber como o capítulo se encaixa na carta. A unidade 2:1–10 participa de um argumento sobre a ação de Deus em Cristo e a formação de um povo reconciliado. Diferentes tradições podem desenvolver questões soteriológicas de formas distintas; identifique quando estiver avançando além da exposição imediata.'}
    ],
    reading: ['Efésios 1:15–23', 'Efésios 2:1–10', 'Efésios 2:11–22', 'Tito 3:3–8'],
    exercise: 'Divida Efésios 2:1–10 em três blocos (vv. 1–3; 4–7; 8–10). Para cada bloco, identifique o sujeito principal, as ações e a relação lógica com o bloco seguinte.',
    application: 'Escreva uma aplicação que valorize a graça e outra que decorra do v. 10 sobre boas obras. Confira se nenhuma delas contradiz o argumento da passagem.',
    review: ['vv. 1–3: condição anterior descrita pelo texto.', 'vv. 4–7: iniciativa misericordiosa de Deus em Cristo.', 'vv. 8–9: graça e fé, sem vanglória.', 'v. 10: nova criação orientada a boas obras.'],
    sources: ['O texto bíblico de Efésios 1–2 na tradução escolhida pelo leitor.', 'Thielman, Frank. Ephesians. Baker Exegetical Commentary on the New Testament. Baker Academic, 2010.'],
    questions: [
      {q:'Qual expressão marca a mudança decisiva no argumento dos vv. 1–4?', options:['“Portanto, irmãos”','“Mas Deus”','“Por outro lado”','“Em conclusão”'], answer:1, why:'“Mas Deus” introduz a ação misericordiosa de Deus em contraste com a condição descrita nos vv. 1–3.'},
      {q:'No fluxo dos vv. 8–10, as boas obras são apresentadas como…', options:['O preço da salvação','Uma finalidade da nova vida em Cristo','Uma alternativa à graça','Uma razão para vanglória'], answer:1, why:'O v. 10 apresenta as boas obras como propósito para o qual os salvos foram criados em Cristo.'},
      {q:'Qual leitura respeita melhor a estrutura de Efésios 2:1–10?', options:['Destacar v. 8 e ignorar v. 10','Ler os movimentos 1–3, 4–7 e 8–10 em conjunto','Tratar “fé” como mérito humano','Ignorar o contexto da carta'], answer:1, why:'A progressão do argumento conecta a condição humana, a iniciativa divina e a vida transformada.'}
    ]
  },
  {
    id: 'critica-textual', level: 4, levelName: 'Acadêmico', title: 'Introdução à crítica textual bíblica',
    subtitle: 'Manuscritos, variantes e edições críticas', duration: '45–55 min',
    objectives: ['Definir crítica textual em nível introdutório.', 'Explicar o que é uma variante textual.', 'Distinguir estudo dos manuscritos de conclusões teológicas apressadas.'],
    intro: 'Os textos bíblicos foram transmitidos por manuscritos copiados ao longo do tempo. A crítica textual compara testemunhos manuscritos e outras evidências para avaliar as leituras mais antigas recuperáveis. É uma disciplina histórica e filológica; não deve ser apresentada como espetáculo nem reduzida a slogans.',
    blocks: [
      {heading:'1. O que é uma variante?', body:'Uma variante é uma diferença entre testemunhos textuais em determinado ponto: por exemplo, uma palavra, ordem, omissão ou acréscimo. Variantes surgem no processo de cópia e transmissão. A existência de variantes não significa que todos os manuscritos sejam radicalmente diferentes; é necessário examinar cada caso.'},
      {heading:'2. Como se avaliam leituras', body:'Edições críticas registram testemunhos e decisões editoriais. Pesquisadores consideram evidência externa (idade, distribuição, relações entre testemunhos) e evidência interna (qual leitura explica melhor o surgimento das demais, considerando hábitos de copistas e estilo do autor). Nenhum critério isolado resolve todos os casos.'},
      {heading:'3. Aparato crítico e notas de tradução', body:'O aparato crítico resume evidências e variantes relevantes. Notas em Bíblias podem sinalizar uma leitura alternativa, uma omissão em manuscritos ou uma dificuldade de tradução. A nota deve ser lida com cuidado: nem toda variante tem a mesma extensão ou importância interpretativa.'},
      {heading:'4. Limites e responsabilidade', body:'Uma introdução não substitui o trabalho com edições críticas, manuscritos digitalizados e bibliografia especializada. Evite afirmar que uma variante “prova” ou “destrói” uma doutrina sem demonstrar o caso, seu contexto e o alcance da evidência.'}
    ],
    reading: ['Lucas 1:1–4', 'João 7:53–8:11 (consulte notas editoriais da edição utilizada)', 'Marcos 16:9–20 (consulte notas editoriais da edição utilizada)', '2 Pedro 3:15–16'],
    exercise: 'Consulte a introdução de uma edição crítica ou as notas textuais de uma Bíblia de estudo. Escolha uma nota, registre exatamente qual leitura é discutida e quais testemunhos são citados. Não conclua além do que a nota informa.',
    application: 'Quando encontrar uma nota de variante, pergunte: qual é a diferença concreta, qual a evidência citada e o que muda — ou não muda — na leitura do parágrafo?',
    review: ['Crítica textual compara testemunhos.', 'Variantes precisam ser avaliadas caso a caso.', 'Evidência externa e interna são consideradas.', 'Conclusões devem ser proporcionais à evidência.'],
    sources: ['Metzger, Bruce M.; Ehrman, Bart D. The Text of the New Testament: Its Transmission, Corruption, and Restoration. 4th ed. Oxford University Press, 2005.'],
    questions: [
      {q:'O objetivo principal da crítica textual é…', options:['Criar uma nova tradução livre','Avaliar leituras com base em testemunhos e evidências','Eliminar todas as diferenças entre manuscritos','Substituir o estudo histórico'], answer:1, why:'A disciplina compara testemunhos para avaliar as leituras mais antigas recuperáveis.'},
      {q:'Uma variante textual deve ser avaliada…', options:['Pelo caso concreto e suas evidências','Sempre como prova de fraude','Somente pela idade de um manuscrito','Sem consultar o contexto'], answer:0, why:'A avaliação considera evidências externas e internas, além do contexto de transmissão.'},
      {q:'Qual conclusão é metodologicamente inadequada?', options:['Registrar a variante descrita pela edição','Explicar quais testemunhos são citados','Afirmar que toda variante destrói a confiabilidade bíblica','Reconhecer limites da própria análise'], answer:2, why:'Generalizações sobre todas as variantes ignoram a diversidade e a avaliação caso a caso.'}
    ]
  },
  {
    id: 'idiomas-originais', level: 4, levelName: 'Acadêmico', title: 'Hebraico e grego: ferramentas e limites',
    subtitle: 'Léxicos, morfologia e o perigo da etimologia automática', duration: '45–55 min',
    objectives: ['Distinguir transliteração, morfologia e campo semântico.', 'Usar léxicos como instrumentos de pesquisa contextual.', 'Reconhecer a falácia de importar todos os sentidos de uma palavra.'],
    intro: 'O estudo das línguas bíblicas pode esclarecer questões de vocabulário, sintaxe e estrutura. Entretanto, saber a grafia original de uma palavra ou consultar um número de Strong não entrega automaticamente o sentido de uma passagem. A língua deve ser estudada em uso.',
    blocks: [
      {heading:'1. Forma, transliteração e morfologia', body:'A forma escrita, sua transliteração e sua análise morfológica respondem a perguntas diferentes. Morfologia identifica categorias como pessoa, número, tempo/aspecto, voz, caso e função, conforme a língua. A análise precisa ser conferida com a frase e a edição utilizada.'},
      {heading:'2. Campo semântico e contexto', body:'Um verbete lexical lista possibilidades de uso, não uma lista de sentidos que devem ser somados em cada ocorrência. O contexto, a sintaxe, o gênero e o uso do autor ajudam a identificar o sentido provável. A etimologia histórica de uma palavra também não determina, por si só, seu significado atual em uma frase.'},
      {heading:'3. Ferramentas digitais', body:'Concordâncias, interlineares e identificadores de Strong facilitam localizar ocorrências. Eles não substituem léxicos acadêmicos, gramáticas, edições críticas ou análise de contexto. Diferentes bases podem adotar lematizações e convenções distintas; registre qual ferramenta foi consultada.'},
      {heading:'4. Exemplo de cuidado', body:'Termos frequentemente transliterados como ḥesed (חֶסֶד) ou agápē (ἀγάπη) aparecem em contextos variados. Não reduza cada ocorrência a uma tradução slogan. Compare frases, relações sintáticas e o modo como o escritor desenvolve o tema no trecho.'}
    ],
    reading: ['Rute 1:8–17', 'Salmo 136', '1 Coríntios 13', 'Romanos 5:5–8', 'João 1:1–18'],
    exercise: 'Escolha uma palavra importante em uma passagem. Anote a forma original, a transliteração, a categoria morfológica e a função no contexto. Depois compare pelo menos dois usos do mesmo termo, sem presumir que tenham exatamente o mesmo sentido.',
    application: 'Ao ouvir “no original, esta palavra significa…”, peça a referência da ocorrência e confira a frase completa, o contexto e a fonte lexical.',
    review: ['Transliteração não é tradução.', 'Morfologia descreve forma e função gramatical.', 'Campo semântico não significa que todos os sentidos ocorram ao mesmo tempo.', 'Strong é um identificador de concordância, não um comentário completo.'],
    sources: ['Carson, D. A. Exegetical Fallacies. 2nd ed. Baker Academic, 1996.', 'Danker, Frederick W. (ed.). A Greek-English Lexicon of the New Testament and Other Early Christian Literature. 3rd ed. University of Chicago Press, 2000.', 'Koehler, Ludwig; Baumgartner, Walter; Stamm, Johann J. The Hebrew and Aramaic Lexicon of the Old Testament. Brill, 1994–2000.'],
    questions: [
      {q:'O que um identificador Strong fornece principalmente?', options:['Uma interpretação completa do versículo','Um identificador para localizar entradas lexicais','A prova de que todos os usos têm o mesmo sentido','Uma tradução infalível'], answer:1, why:'Strong facilita a localização de palavras e verbetes; a interpretação depende de fontes e contexto.'},
      {q:'Por que não se devem somar todos os sentidos de um léxico em uma ocorrência?', options:['Porque léxicos não apresentam sentidos','Porque o contexto seleciona o sentido pertinente','Porque palavras não têm significado','Porque morfologia substitui sintaxe'], answer:1, why:'O uso contextual, a sintaxe e o gênero restringem as possibilidades relevantes.'},
      {q:'A etimologia de uma palavra…', options:['Determina sempre seu sentido em cada frase','Dispensa a análise contextual','Pode informar a história da palavra, mas não decide sozinha seu sentido na ocorrência','É igual à transliteração'], answer:2, why:'A história da palavra pode ser útil, mas o sentido de uma ocorrência depende do uso no contexto.'}
    ]
  }
 ];

// Metadados editoriais comuns: não atribuímos autoria/revisão humana que ainda não ocorreu.
for (const lesson of lessons) {
  lesson.editorial = {
    id: lesson.id,
    author: 'Material didático original elaborado com assistência de IA; responsável editorial humano ainda não designado.',
    date: '2026-12-02',
    version: OMEGA_VERSION,
    tradition: 'Síntese introdutória cristã; não é exposição confessional oficial.',
    reviewStatus: 'Piloto — revisão bíblica, teológica, bibliográfica e pedagógica externa pendente.'
  };
}

function safeRead(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || 'null');
    return value && typeof value === 'object' ? value : fallback;
  } catch { return fallback; }
}
function safeWrite(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); return true; }
  catch { notify('Não foi possível salvar neste navegador. Exporte seus dados ou libere espaço.', 'error'); return false; }
}
function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}
function notify(message, type = 'info') {
  const region = $('#toastRegion');
  if (region) {
    const item = document.createElement('div');
    item.className = `toast ${type}`;
    item.textContent = message;
    region.append(item);
    window.setTimeout(() => item.remove(), 4000);
    return;
  }
  console.info(`[CONECTADOS] ${message}`);
}
function readProgress() {
  const value = safeRead(OMEGA_PROGRESS_KEY, {completed:{}});
  const raw = value.completed && typeof value.completed === 'object' && !Array.isArray(value.completed) ? value.completed : {};
  const validIds = new Set(lessons.map(lesson => lesson.id));
  const completed = {};
  for (const [id, record] of Object.entries(raw)) {
    if (!validIds.has(id) || !record || !Number.isInteger(record.score) || record.score < 2 || record.score > 3) continue;
    completed[id] = {score:record.score, completedAt:typeof record.completedAt === 'string' ? record.completedAt : '', version:typeof record.version === 'string' ? record.version : OMEGA_VERSION};
  }
  return {completed};
}
let progress = readProgress();
let reflections = safeRead(OMEGA_REFLECTIONS_KEY, {});
if (!reflections || Array.isArray(reflections) || typeof reflections !== 'object') reflections = {};
let currentLesson = null;
let questionIndex = 0;
let answers = [];
let locked = false;

function lessonDone(id) { return Boolean(progress.completed[id]); }
function completedCount() { return lessons.filter(item => lessonDone(item.id)).length; }
function updateProgress() {
  const count = completedCount();
  const percent = Math.round(count / lessons.length * 100);
  const label = $('#omegaProgressLabel');
  const bar = $('#omegaProgressBar');
  const countNode = $('#omegaProgressCount');
  if (label) label.textContent = `${count} de ${lessons.length} aulas concluídas`;
  if (bar) bar.style.width = `${percent}%`;
  if (countNode) countNode.textContent = `${percent}%`;
  const summary = $('#omegaHeroProgress');
  if (summary) summary.textContent = `${count}/${lessons.length}`;
}
function showAcademy() {
  $$('.view').forEach(view => view.classList.toggle('active', view.id === 'omega-academy'));
  $$('.nav-item').forEach(item => item.classList.toggle('active', item.id === 'omegaAcademyNav'));
  const heading = $('#currentSection');
  if (heading) heading.textContent = 'Escola CONECTADOS';
  const content = $('#content');
  if (content) content.scrollTop = 0;
  window.scrollTo({top:0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
  $('#sidebar')?.classList.remove('open');
  $('#mobileScrim')?.classList.remove('visible');
  renderCurriculum();
}
function installAcademyShell() {
  const content = $('#content');
  const courseButton = $('.nav-item[data-view="courses"]');
  if (!content || !courseButton) return;
  if (!$('#omegaAcademyNav')) {
    const nav = document.createElement('button');
    nav.type = 'button'; nav.id = 'omegaAcademyNav'; nav.className = 'nav-item omega-nav-item';
    nav.setAttribute('aria-controls', 'omega-academy');
    nav.innerHTML = '<span class="nav-icon" aria-hidden="true">✦</span>Escola CONECTADOS <span class="omega-nav-label">AULAS</span>';
    courseButton.insertAdjacentElement('afterend', nav);
    nav.addEventListener('click', showAcademy);
  }
  if (!$('#omega-academy')) {
    const section = document.createElement('section');
    section.id = 'omega-academy'; section.className = 'view omega-academy-view';
    section.setAttribute('aria-labelledby', 'omegaTitle');
    section.innerHTML = `
      <header class="omega-hero">
        <div class="omega-hero-orbit" aria-hidden="true"></div>
        <div class="omega-hero-meta"><span>FORMAÇÃO BÍBLICA PROGRESSIVA</span><span>PERCURSO-PILOTO · ${lessons.length} AULAS</span></div>
        <div class="omega-hero-copy">
          <p class="omega-overline">APRENDER COM REVERÊNCIA E MÉTODO</p>
          <h1 id="omegaTitle">Conhecer as Escrituras.<br><em>Compreender com profundidade.</em></h1>
          <p>Uma trilha estruturada de fundamentos a ferramentas acadêmicas. Cada aula combina objetivos, explicação, leitura bíblica, exercício, aplicação e avaliação.</p>
          <div class="omega-hero-bottom"><span>CRISTO NO CENTRO · TEXTO NO CONTEXTO</span><span id="omegaHeroProgress">0/${lessons.length}</span></div>
        </div>
      </header>
      <div class="omega-disclosure" role="note"><strong>Transparência editorial.</strong> Este pacote publica oito aulas didáticas originais em versão-piloto. Elas não equivalem a um curso completo nem a comentário acadêmico revisado por pares. As fontes são identificadas em cada aula; a revisão acadêmica externa permanece pendente.</div>
      <section class="omega-progress-panel" aria-label="Seu progresso na Escola CONECTADOS">
        <div class="omega-progress-copy"><div><span class="omega-kicker">SEU PERCURSO</span><h2>Aprendizagem registrada por avaliação</h2><p id="omegaProgressLabel">0 de ${lessons.length} aulas concluídas</p></div><strong id="omegaProgressCount">0%</strong></div>
        <div class="omega-progress-track"><span id="omegaProgressBar"></span></div>
        <div class="omega-actions"><button type="button" class="omega-secondary-button" id="omegaExport">Exportar progresso</button><label class="omega-secondary-button omega-import-label" for="omegaImport">Importar progresso<input id="omegaImport" type="file" accept="application/json,.json" hidden></label><span>Salvo neste dispositivo; não sincroniza com Supabase.</span></div>
      </section>
      <div id="omegaCurriculum" class="omega-curriculum"></div>
      <section id="omegaLessonStage" class="omega-lesson-stage" hidden aria-live="polite">
        <div class="omega-stage-top"><button type="button" class="omega-back-button" id="omegaBack">← Todas as aulas</button><span id="omegaLessonStatus" class="omega-status">AULA</span></div>
        <div id="omegaLessonContent"></div>
        <div class="omega-reflection-panel">
          <div><span class="omega-kicker">CADERNO DA AULA</span><h3>Registre suas observações</h3><p>Reflexões opcionais ficam apenas neste navegador. Evite registrar dados pessoais sensíveis em dispositivos compartilhados.</p></div>
          <textarea id="omegaReflection" rows="5" maxlength="3000" placeholder="O que você observou? Que dúvida permanece? Que aplicação decorre do texto?"></textarea>
          <div class="omega-reflection-actions"><small id="omegaReflectionStatus">Até 3.000 caracteres · armazenamento local</small><button type="button" class="omega-primary-button" id="omegaSaveReflection">Salvar reflexão</button></div>
        </div>
      </section>
      <footer class="omega-footer"><span>† CONECTADOS · ETERNAMENTE CONECTADOS COM CRISTO</span><span>OMEGA ${OMEGA_VERSION.toUpperCase()}</span></footer>`;
    content.append(section);
  }
  $('#omegaBack')?.addEventListener('click', () => {
    $('#omegaLessonStage').hidden = true;
    $('#omegaCurriculum').hidden = false;
    currentLesson = null;
    renderCurriculum();
    $('#omegaCurriculum')?.scrollIntoView({behavior:'smooth',block:'start'});
  });
  $('#omegaSaveReflection')?.addEventListener('click', saveCurrentReflection);
  $('#omegaExport')?.addEventListener('click', exportOmegaData);
  $('#omegaImport')?.addEventListener('change', importOmegaData);
}
function renderCurriculum() {
  const box = $('#omegaCurriculum');
  if (!box) return;
  const levels = [1,2,3,4];
  box.innerHTML = levels.map(level => {
    const items = lessons.filter(lesson => lesson.level === level);
    const done = items.filter(lesson => lessonDone(lesson.id)).length;
    const levelName = items[0]?.levelName || '';
    const description = ({1:'Comece pela estrutura das Escrituras e pela leitura contextual.',2:'Acompanhe os grandes temas e o contexto dos Evangelhos.',3:'Pratique investigação textual e análise de argumentos.',4:'Conheça os instrumentos e limites da pesquisa acadêmica.'})[level];
    return `<section class="omega-level-card"><div class="omega-level-heading"><div><span class="omega-kicker">NÍVEL ${level}</span><h2>${escapeHtml(levelName)}</h2><p>${escapeHtml(description)}</p></div><span class="omega-level-count">${done}/${items.length}</span></div><div class="omega-lesson-grid">${items.map(lesson => {
      const complete = lessonDone(lesson.id);
      const result = progress.completed[lesson.id];
      return `<article class="omega-lesson-card ${complete?'is-complete':''}"><div class="omega-lesson-card-top"><span>${complete?'✓ CONCLUÍDA':'AULA '+String(lessons.indexOf(lesson)+1).padStart(2,'0')}</span><span>${escapeHtml(lesson.duration)}</span></div><h3>${escapeHtml(lesson.title)}</h3><p>${escapeHtml(lesson.subtitle)}</p><div class="omega-lesson-card-bottom"><small>${complete?`Avaliação: ${result.score}/3`:'Objetivos · leitura · exercício · avaliação'}</small><button type="button" data-omega-open="${escapeHtml(lesson.id)}">${complete?'Revisar aula':'Estudar aula'} <span aria-hidden="true">→</span></button></div></article>`;
    }).join('')}</div></section>`;
  }).join('');
  $$('[data-omega-open]', box).forEach(button => button.addEventListener('click', () => openLesson(button.dataset.omegaOpen)));
  updateProgress();
}
function openLesson(id) {
  const lesson = lessons.find(item => item.id === id);
  if (!lesson) return;
  currentLesson = lesson;
  questionIndex = 0; answers = []; locked = false;
  $('#omegaCurriculum').hidden = true;
  $('#omegaLessonStage').hidden = false;
  $('#omegaLessonStatus').textContent = `NÍVEL ${lesson.level} · ${lesson.levelName.toUpperCase()}`;
  $('#omegaLessonContent').innerHTML = renderLessonMarkup(lesson);
  $('#omegaReflection').value = String(reflections[id] || '');
  $('#omegaReflectionStatus').textContent = $('#omegaReflection').value ? 'Reflexão recuperada deste dispositivo.' : 'Até 3.000 caracteres · armazenamento local';
  $('#omegaBack').focus();
  $('#omegaLessonStage').scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block:'start'});
  bindLessonActions();
  renderQuestion();
}
function renderLessonMarkup(lesson) {
  const objectives = lesson.objectives.map(item => `<li>${escapeHtml(item)}</li>`).join('');
  const blocks = lesson.blocks.map((block,index) => `<article class="omega-content-block"><span class="omega-block-number">${String(index+1).padStart(2,'0')}</span><div><h3>${escapeHtml(block.heading)}</h3><p>${escapeHtml(block.body)}</p></div></article>`).join('');
  const reading = lesson.reading.map(ref => `<button type="button" class="omega-reference-chip" data-omega-reference="${escapeHtml(ref)}">${escapeHtml(ref)}</button>`).join('');
  const review = lesson.review.map(item => `<li>${escapeHtml(item)}</li>`).join('');
  const sources = lesson.sources.map(item => `<li>${escapeHtml(item)}</li>`).join('');
  return `<article class="omega-lesson-article">
    <div class="omega-lesson-heading"><span class="omega-kicker">NÍVEL ${lesson.level} · ${escapeHtml(lesson.levelName.toUpperCase())} · ${escapeHtml(lesson.duration)}</span><h2>${escapeHtml(lesson.title)}</h2><p>${escapeHtml(lesson.subtitle)}</p><span class="omega-editorial-state">${escapeHtml(lesson.editorial.reviewStatus)}</span><dl class="omega-editorial-meta"><div><dt>Identificador</dt><dd>${escapeHtml(lesson.editorial.id)}</dd></div><div><dt>Responsável</dt><dd>${escapeHtml(lesson.editorial.author)}</dd></div><div><dt>Data / versão</dt><dd>${escapeHtml(lesson.editorial.date)} · ${escapeHtml(lesson.editorial.version)}</dd></div><div><dt>Tradição</dt><dd>${escapeHtml(lesson.editorial.tradition)}</dd></div></dl></div>
    <section class="omega-intro"><span class="omega-kicker">OBJETIVOS DE APRENDIZAGEM</span><ul>${objectives}</ul><p>${escapeHtml(lesson.intro)}</p></section>
    <section class="omega-blocks">${blocks}</section>
    <section class="omega-study-card"><span class="omega-kicker">LEITURA BÍBLICA</span><h3>Leia no texto bíblico</h3><p>As referências são indicações para leitura; o módulo não copia nem distribui traduções protegidas.</p><div class="omega-reference-list">${reading}</div></section>
    <section class="omega-exercise-grid"><article><span class="omega-kicker">EXERCÍCIO DE INVESTIGAÇÃO</span><p>${escapeHtml(lesson.exercise)}</p></article><article><span class="omega-kicker">APLICAÇÃO</span><p>${escapeHtml(lesson.application)}</p></article></section>
    <section class="omega-review"><span class="omega-kicker">REVISÃO</span><ol>${review}</ol></section>
    <section class="omega-sources"><span class="omega-kicker">FONTES E LEITURAS</span><ol>${sources}</ol><p class="omega-source-note">As referências indicam leituras de apoio. Não foram reproduzidos trechos protegidos nem atribuídas páginas que não foram verificadas.</p></section>
    <section class="omega-assessment"><div class="omega-assessment-heading"><span class="omega-kicker">AVALIAÇÃO FORMATIVA</span><h3>Verifique sua compreensão</h3><p>Responda às três questões. A conclusão exige pelo menos dois acertos e seu registro explícito.</p></div><div id="omegaQuizCounter" class="omega-quiz-counter">QUESTÃO 1 DE 3</div><div id="omegaQuestion"></div><div id="omegaFeedback" class="omega-feedback" aria-live="polite"></div><div id="omegaAssessmentActions" class="omega-assessment-actions"><button type="button" id="omegaQuestionNext" class="omega-primary-button" disabled>Responder para continuar</button></div></section>
  </article>`;
}
function bindLessonActions() {
  $$('[data-omega-reference]').forEach(button => button.addEventListener('click', () => openReference(button.dataset.omegaReference)));
  $('#omegaQuestionNext')?.addEventListener('click', nextQuestion);
}
function renderQuestion() {
  if (!currentLesson) return;
  const question = currentLesson.questions[questionIndex];
  $('#omegaQuizCounter').textContent = `QUESTÃO ${questionIndex+1} DE ${currentLesson.questions.length}`;
  $('#omegaQuestion').innerHTML = `<h4>${escapeHtml(question.q)}</h4><div class="omega-options">${question.options.map((option,index) => `<button type="button" class="omega-option" data-omega-answer="${index}"><span>${String.fromCharCode(65+index)}</span>${escapeHtml(option)}</button>`).join('')}</div>`;
  $('#omegaFeedback').textContent = '';
  $('#omegaQuestionNext').disabled = true;
  $('#omegaQuestionNext').textContent = 'Responder para continuar';
  locked = false;
  $$('[data-omega-answer]').forEach(button => button.addEventListener('click', () => chooseAnswer(Number(button.dataset.omegaAnswer))));
}
function chooseAnswer(value) {
  if (locked || !currentLesson) return;
  locked = true;
  const question = currentLesson.questions[questionIndex];
  const correct = value === question.answer;
  answers[questionIndex] = correct;
  $$('[data-omega-answer]').forEach(button => {
    const option = Number(button.dataset.omegaAnswer);
    button.disabled = true;
    if (option === question.answer) button.classList.add('is-correct');
    if (option === value && !correct) button.classList.add('is-wrong');
  });
  const feedback = $('#omegaFeedback');
  feedback.className = `omega-feedback ${correct?'is-good':'is-careful'}`;
  feedback.innerHTML = `<strong>${correct?'Resposta correta.':'Vamos revisar.'}</strong><p>${escapeHtml(question.why)}</p>`;
  $('#omegaQuestionNext').disabled = false;
  $('#omegaQuestionNext').textContent = questionIndex === currentLesson.questions.length-1 ? 'Ver resultado' : 'Próxima questão';
}
function nextQuestion() {
  if (!locked || !currentLesson) return;
  if (questionIndex < currentLesson.questions.length-1) {
    questionIndex++;
    renderQuestion();
    return;
  }
  showAssessmentResult();
}
function showAssessmentResult() {
  const score = answers.filter(Boolean).length;
  const passed = score >= 2;
  $('#omegaQuizCounter').textContent = 'AVALIAÇÃO CONCLUÍDA';
  $('#omegaQuestion').innerHTML = `<div class="omega-result"><span>${passed?'✓':'↻'}</span><h4>${score} de 3 respostas corretas</h4><p>${passed?'Você atingiu o critério desta avaliação formativa. Registre a conclusão para atualizar seu progresso.':'Revise os blocos da aula e tente novamente. A conclusão não será registrada nesta tentativa.'}</p></div>`;
  $('#omegaFeedback').textContent = '';
  $('#omegaAssessmentActions').innerHTML = passed
    ? '<button type="button" class="omega-primary-button" id="omegaCompleteLesson">Registrar conclusão da aula</button>'
    : '<button type="button" class="omega-primary-button" id="omegaRetryLesson">Refazer avaliação</button>';
  $('#omegaCompleteLesson')?.addEventListener('click', () => completeLesson(score));
  $('#omegaRetryLesson')?.addEventListener('click', () => { questionIndex=0; answers=[]; renderQuestion(); });
}
function completeLesson(score) {
  if (!currentLesson || score < 2) return;
  progress.completed[currentLesson.id] = {score, completedAt:new Date().toISOString(), version:OMEGA_VERSION};
  if (!safeWrite(OMEGA_PROGRESS_KEY, progress)) return;
  $('#omegaLessonStatus').textContent = 'AULA CONCLUÍDA';
  $('#omegaAssessmentActions').innerHTML = '<p class="omega-complete-confirmation">Conclusão registrada. Você pode revisar a aula ou seguir para outra etapa.</p><button type="button" class="omega-primary-button" id="omegaBackToLessons">Voltar às aulas</button>';
  $('#omegaBackToLessons')?.addEventListener('click', () => $('#omegaBack').click());
  updateProgress();
  notify('Conclusão da aula registrada neste dispositivo.', 'success');
}
function saveCurrentReflection() {
  if (!currentLesson) return;
  const value = $('#omegaReflection').value.trim();
  if (value.length > 3000) { notify('A reflexão ultrapassou o limite de 3.000 caracteres.', 'error'); return; }
  if (value) reflections[currentLesson.id] = value;
  else delete reflections[currentLesson.id];
  if (!safeWrite(OMEGA_REFLECTIONS_KEY, reflections)) return;
  $('#omegaReflectionStatus').textContent = value ? 'Reflexão salva neste dispositivo.' : 'Reflexão removida deste dispositivo.';
  notify('Caderno da aula atualizado.', 'success');
}
function openReference(reference) {
  const studyInput = $('#studyReference');
  const studyForm = $('#studyForm');
  const studyNav = $('.nav-item[data-view="study"]');
  if (!studyInput || !studyForm || !studyNav) {
    notify('Abra “Estudar passagem” pelo menu principal para consultar essa referência.', 'info');
    return;
  }
  studyInput.value = reference;
  studyNav.click();
  studyForm.requestSubmit();
}
function exportOmegaData() {
  const data = {app:'CONECTADOS OMEGA',version:OMEGA_VERSION,exportedAt:new Date().toISOString(),progress,reflections};
  const blob = new Blob([JSON.stringify(data,null,2)],{type:'application/json'});
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url; link.download = 'conectados-omega-backup.json';
  document.body.append(link); link.click(); link.remove(); URL.revokeObjectURL(url);
  notify('Backup da Escola preparado.', 'success');
}
async function importOmegaData(event) {
  const file = event.target.files?.[0];
  if (!file) return;
  try {
    if (file.size > 1024*1024) throw new Error('O arquivo excede 1 MB.');
    const raw = JSON.parse(await file.text());
    if (!raw || raw.app !== 'CONECTADOS OMEGA' || !raw.progress || typeof raw.progress.completed !== 'object' || Array.isArray(raw.progress.completed)) throw new Error('Formato não reconhecido.');
    const validIds = new Set(lessons.map(lesson => lesson.id));
    const incoming = {};
    for (const [id, record] of Object.entries(raw.progress.completed)) {
      if (!validIds.has(id) || !record || !Number.isInteger(record.score) || record.score < 2 || record.score > 3) continue;
      incoming[id] = record;
    }
    const incomingReflections = {};
    if (raw.reflections && typeof raw.reflections === 'object' && !Array.isArray(raw.reflections)) {
      for (const [id, value] of Object.entries(raw.reflections)) if (validIds.has(id) && typeof value === 'string' && value.length <= 3000) incomingReflections[id] = value;
    }
    progress.completed = {...progress.completed,...incoming};
    reflections = {...reflections,...incomingReflections};
    if (!safeWrite(OMEGA_PROGRESS_KEY, progress) || !safeWrite(OMEGA_REFLECTIONS_KEY, reflections)) throw new Error('Não foi possível gravar todos os dados importados.');
    updateProgress(); renderCurriculum();
    notify('Progresso e reflexões importados. Os registros existentes foram preservados.', 'success');
  } catch (error) { notify(error.message || 'Backup inválido.', 'error'); }
  finally { event.target.value = ''; }
}
function installOfflineStatus() {
  const update = () => {
    let banner = $('#omegaOfflineBanner');
    if (!navigator.onLine) {
      if (!banner) {
        banner = document.createElement('div'); banner.id = 'omegaOfflineBanner'; banner.className = 'omega-offline-banner';
        banner.textContent = 'Você está sem conexão. O material já carregado permanece disponível; o leitor bíblico e as consultas à API exigem internet.';
        document.body.append(banner);
      }
    } else banner?.remove();
  };
  window.addEventListener('offline', update);
  window.addEventListener('online', update);
  update();
}
function registerServiceWorker() {
  if (!('serviceWorker' in navigator) || location.protocol === 'file:') return;
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(new URL('./sw.js', import.meta.url)).catch(error => console.info('Cache offline não ativado:', error));
  }, {once:true});
}

installAcademyShell();
renderCurriculum();
installOfflineStatus();
registerServiceWorker();
