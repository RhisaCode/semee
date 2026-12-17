export interface NoticiaVideo {
  src: string;
  poster: string;
  /** Miniatura leve para o ticker; cai no poster quando ausente. */
  thumb?: string;
  titulo: string;
}

export interface NoticiaImagem {
  src: string;
  alt: string;
  /** Miniatura leve para o ticker; usa o src quando ausente. */
  thumb?: string;
}

export interface NoticiaLink {
  href: string;
  label: string;
}

export interface Noticia {
  /** Slug estável usado no link direto (#/noticia/<id>) e nas âncoras da página. */
  id: string;
  dia: string;
  mes: string;
  ano: string;
  titulo: string;
  /** Versão curta usada no ticker de últimas notícias */
  curto?: string;
  texto: string;
  meta: string;
  badge: { label: string; cls: string };
  imagem?: NoticiaImagem;
  videos?: NoticiaVideo[];
  /** Fontes da matéria (post oficial, matéria de agência). Renderizadas em linha. */
  links?: NoticiaLink[];
}

export const noticias: Noticia[] = [
  {
    id: 'premios-sala-do-empreendedor-2026',
    dia: '17', mes: 'DEZ', ano: '2026',
    titulo: 'Benjamin Constant conquista reconhecimento estadual e nacional no empreendedorismo',
    curto: 'Sala do Empreendedor conquista dois prêmios: atendimento e acesso ao crédito',
    texto: 'Benjamin Constant conquistou duas premiações durante o Encontro Estadual de Agentes de Desenvolvimento do Amazonas, realizado em Manaus. Representado pela Secretaria Municipal de Empreendedorismo e Emprego, o município recebeu o Prêmio Nacional de Excelência em Atendimento 2026, no Nível Prata, e o Prêmio Destaque Estadual em Acesso ao Crédito AFEAM 2026. As duas conquistas reconhecem o trabalho da Sala do Empreendedor: a primeira, pela qualidade do serviço prestado a quem chega ao balcão; a segunda, pela facilitação do crédito para os empreendedores locais. O troféu entregue pelo Sebrae e pela AFEAM explica o critério na própria base: ele vai para as Salas do Empreendedor com maior volume de recursos da agência aplicados em 2026. Esse caminho até o crédito apareceu ao longo do ano em ações como o 1º Feirão de Crédito e o Festival de Oportunidades, que, em parceria com o Sebrae e a AFEAM, ofereceu financiamento a MEIs e autônomos que iam vender no XXXI Festival Folclórico Benjaminense. Os prêmios se somam ao 2º lugar nacional no eixo Gestão Inovadora do Prêmio Sebrae Prefeitura Empreendedora e evidenciam os avanços da gestão municipal no fortalecimento do empreendedorismo, com iniciativas voltadas à inovação, à ampliação de oportunidades e ao desenvolvimento da economia local.',
    meta: 'SALA DO EMPREENDEDOR · SEBRAE · AFEAM · ENCONTRO ESTADUAL EM MANAUS',
    badge: { label: 'Prêmio', cls: 'badge-yellow' },
    imagem: {
      src: '/noticias/premios-sala-empreendedor-2026.jpg',
      alt: 'Card da Prefeitura de Benjamin Constant com duas fotos da equipe do município recebendo os troféus no palco do Encontro Estadual de Agentes de Desenvolvimento do Amazonas e, abaixo, o detalhe das duas peças: o Prêmio Destaque em Acesso ao Crédito 2026, do Sebrae e da AFEAM, e o Selo de Excelência em Atendimento 2026 da Sala do Empreendedor de Benjamin Constant, em forma de foguete',
      thumb: '/noticias/premios-sala-empreendedor-2026-thumb.jpg',
    },
  },
  {
    id: 'ii-forum-de-turismo',
    dia: '05', mes: 'NOV', ano: '2026',
    titulo: 'Prefeitura convida a população para o II Fórum de Turismo, no dia 11 de novembro',
    curto: 'II Fórum de Turismo: 11 de novembro, no Auditório Benjamin Constant',
    texto: 'A Prefeitura de Benjamin Constant, por meio da Secretaria Municipal de Turismo (SEMTUR), convida a população, os empreendedores, os profissionais do setor e todos os interessados para o II Fórum de Turismo, marcado para o dia 11 de novembro de 2026, no Auditório Benjamin Constant, com programação das 8h às 12h e das 14h às 17h. O tema desta edição é "Integrar para desenvolver: turismo inteligente e sustentável", e a proposta é abrir um momento de diálogo e construção coletiva, porque, como diz o convite, "o turismo se constrói com a participação de todos". O chamado também é para quem empreende: SEMTUR e SEMEE nasceram da mesma lei, a de nº 1.433, de 26 de setembro de 2025, que desmembrou a antiga Secretaria de Empreendedorismo e Turismo em duas pastas. Quem tem um negócio ou pensa em abrir um pode levar a sua experiência ao Fórum e segue contando, no dia a dia, com o atendimento da SEMEE na Sala do Empreendedor.',
    meta: 'PREFEITURA · SEMTUR · II FÓRUM DE TURISMO · 11 DE NOVEMBRO',
    badge: { label: 'Agenda', cls: 'badge-blue' },
    imagem: {
      src: '/noticias/ii-forum-turismo.jpg',
      alt: 'Card da Prefeitura de Benjamin Constant e da SEMTUR anunciando o II Fórum de Turismo, com o tema "Integrar para desenvolver: turismo inteligente e sustentável", em 11 de novembro de 2026, das 8h às 12h e das 14h às 17h, no Auditório Benjamin Constant, com ilustração de uma mulher de cocar usando um tablet diante de um rio com barco, cachoeira e tucano, sobre foto aérea de uma orla',
      thumb: '/noticias/ii-forum-turismo-thumb.jpg',
    },
  },
  {
    id: 'fno-rotas-banco-da-amazonia',
    dia: '27', mes: 'OUT', ano: '2026',
    titulo: 'Prefeitura, Sebrae e Banco da Amazônia juntos pelo empreendedorismo local',
    curto: 'FNO Rotas leva o crédito do Banco da Amazônia à Sala do Empreendedor',
    texto: 'A Secretaria Municipal de Empreendedorismo e Emprego, em parceria com o Sebrae, recebeu nesta terça-feira, 27 de outubro, o Banco da Amazônia para o evento FNO Rotas. Na Sala do Empreendedor, de casa cheia, foram apresentadas as oportunidades de crédito e financiamento do Fundo Constitucional de Financiamento do Norte, o FNO, voltadas a empresários, agricultores e pescadores. O gerente do Banco da Amazônia em Tefé, Carlos Alberto, falou direto ao pequeno empresário e ao microempreendedor: o banco faz o cadastro, analisa a situação e a documentação de cada um e procura a melhor forma de fazer o crédito chegar a quem precisa. Entre os empreendedores presentes, a importância de ter o banco dentro do município apareceu na fala de quem quer ver o próprio negócio crescer, principalmente as mulheres, com acesso a recursos de juros baixos. O objetivo do encontro foi aproximar a instituição de quem empreende e produz em Benjamin Constant, incentivar investimentos, fortalecer os negócios e estimular a geração de emprego e renda, e a proposta é que o apoio continue depois que o crédito sai. Para o subsecretário de Empreendedorismo e Emprego, Adjalma Camelo, a ação faz parte das políticas públicas da secretaria para o crescimento e o fortalecimento dos empreendedores do município. É a mesma trilha aberta pelo 1º Feirão de Crédito e mantida no dia a dia da Sala do Empreendedor, que traz para perto de quem empreende as instituições que financiam a abertura e a ampliação de um negócio.',
    meta: 'SEMEE · SEBRAE · BANCO DA AMAZÔNIA · FNO ROTAS · 27 DE OUTUBRO',
    badge: { label: 'Oportunidade', cls: 'badge-yellow' },
    videos: [
      { src: '/noticias/fno-rotas.mp4', poster: '/noticias/fno-rotas.jpg', thumb: '/noticias/fno-rotas-thumb.jpg', titulo: 'FNO Rotas — crédito do Banco da Amazônia na Sala do Empreendedor' },
    ],
  },
  {
    id: 'cidade-empreendedora-alinhamento-2027-2028',
    dia: '23', mes: 'SET', ano: '2026',
    titulo: 'Prefeitura e Sebrae alinham as próximas ações do Cidade Empreendedora 2027/2028',
    curto: 'Prefeitura e Sebrae alinham as próximas ações do Cidade Empreendedora',
    texto: 'A Prefeitura de Benjamin Constant e o Sebrae se reuniram para alinhar as próximas ações do Programa Cidade Empreendedora no biênio 2027/2028, sob coordenação da Secretaria Municipal de Empreendedorismo e Emprego. O encontro sentou à mesma mesa a equipe da gestão municipal e a do Sebrae, e é o passo que transforma em plano de trabalho o Termo de Adesão assinado pelo prefeito Semeide Bermeguy em 6 de agosto: o programa atua dentro da administração municipal, com um plano desenhado sob medida para o município, executado ao longo de 18 a 24 meses e com investimento compartilhado entre o Sebrae e a Prefeitura. Em Benjamin Constant o percurso já tem resultado em casa — no ciclo anterior foram 122 ações em sete eixos, que alcançaram mais de 2.400 pessoas e levaram o município ao Prêmio Sebrae Prefeitura Empreendedora, em nível nacional, no eixo Gestão Inovadora. Para a SEMEE, o novo ciclo é a base sobre a qual seguem a Sala do Empreendedor, o SIME e a plataforma ContrataBC. Como resumiu a Prefeitura ao anunciar o alinhamento, é "uma parceria que reúne a gestão municipal para continuar transformando ideias, capacitação e oportunidades em mais desenvolvimento, emprego e renda".',
    meta: 'PREFEITURA · SEBRAE · CICLO 2027/2028 · COORDENAÇÃO DA SEMEE',
    badge: { label: 'Programa', cls: 'badge-green' },
    imagem: {
      src: '/noticias/cidade-empreendedora-alinhamento.jpg',
      alt: 'Equipes da Prefeitura de Benjamin Constant e do Sebrae reunidas para alinhar as próximas ações do Programa Cidade Empreendedora 2027/2028, com apresentação do programa e banners da Sala do Empreendedor',
      thumb: '/noticias/cidade-empreendedora-alinhamento-thumb.jpg',
    },
  },
  {
    id: 'edital-paa-produtores-rurais',
    dia: '04', mes: 'SET', ano: '2026',
    titulo: 'Prefeitura lança edital de seleção de produtores rurais para fornecer alimentos ao PAA Municipal',
    curto: 'Edital 001/2026 cadastra produtores da agricultura familiar para o PAA Municipal',
    texto: 'A Prefeitura de Benjamin Constant lançou o Edital 001/2026 de Seleção de Produtores e Produtoras Rurais, que abre o cadastro de fornecimento de produtos da agricultura familiar para o Programa de Aquisição de Alimentos — o PAA Municipal, conforme a Portaria SESAN/MDS nº 81, de 2 de julho de 2026. O edital é um desdobramento da adesão do município ao Sistema Nacional de Segurança Alimentar e Nutricional (SISAN), com a criação do CAISAN e do COMSAN, e da participação ativa na estratégia Alimenta Cidades +1000. Na prática, quem produz na roça, no sítio e nas comunidades passa a poder vender diretamente para o poder público, e o alimento comprado chega à população em situação de vulnerabilidade — um circuito que fortalece a renda de quem planta e amplia o acesso a comida saudável e de qualidade para quem mais precisa, na mesma linha do trabalho que o município vem fazendo para movimentar a economia local. As inscrições vão de 02 a 12 de setembro de 2026, das 7h às 13h, no prédio da Secretaria Municipal de Agricultura e Pesca, na Rua 1º de Maio, bairro Colônia, em frente ao Estádio Municipal.',
    meta: 'PREFEITURA · AGRICULTURA FAMILIAR · PAA MUNICIPAL · 02 A 12 DE SETEMBRO',
    badge: { label: 'Edital', cls: 'badge-green' },
    imagem: {
      src: '/noticias/edital-paa.jpg',
      alt: 'Card da Prefeitura de Benjamin Constant anunciando o Edital 001/2026 de Seleção de Produtores e Produtoras Rurais para o cadastro de fornecimento da agricultura familiar ao PAA Municipal',
      thumb: '/noticias/edital-paa-thumb.jpg',
    },
  },
  {
    id: 'estiagem-islandia-peru-cooperacao',
    dia: '19', mes: 'AGO', ano: '2026',
    titulo: 'Benjamin Constant e Islândia (Peru) firmam cooperação para o enfrentamento da estiagem 2026',
    curto: 'Benjamin Constant e Islândia (Peru) alinham resposta conjunta à estiagem 2026',
    texto: 'Nesta quarta-feira (19), em Islândia, no Peru, as Prefeituras de Benjamin Constant e de Islândia se reuniram para fortalecer a cooperação regional entre os dois municípios fronteiriços diante da estiagem de 2026. Na pauta, o alinhamento de estratégias de prevenção, preparação e enfrentamento da vazante, com a Defesa Civil de Benjamin Constant e a Defesa Civil de Islândia à mesa. O encontro buscou construir soluções conjuntas para reduzir os impactos da estiagem, proteger as comunidades dos dois lados da fronteira, apoiar as atividades econômicas da região e fortalecer a capacidade de resposta dos dois municípios. A cooperação entre Benjamin Constant e Islândia reforça um traço do Alto Solimões: no trecho de tríplice fronteira, os desafios da vazante não respeitam linha de fronteira, e as soluções, cada vez mais, também não.',
    meta: 'PREFEITURA · DEFESA CIVIL · ISLÂNDIA (PERU) · 19 DE AGOSTO',
    badge: { label: 'Cooperação', cls: 'badge-blue' },
    imagem: {
      src: '/noticias/estiagem-islandia-peru.jpg',
      alt: 'Card da reunião na Prefeitura de Islândia, no Peru: representantes da Defesa Civil de Benjamin Constant e da Defesa Civil de Islândia reunidos à mesa para alinhar a cooperação no enfrentamento da estiagem 2026',
      thumb: '/noticias/estiagem-islandia-peru-thumb.jpg',
    },
  },
  {
    id: 'estiagem-exercito-planejamento',
    dia: '19', mes: 'AGO', ano: '2026',
    titulo: 'Prefeito Semeide se reúne com o Comando do Exército Brasileiro para planejar o enfrentamento da estiagem 2026',
    curto: 'Prefeitura e Exército Brasileiro alinham planejamento para a estiagem 2026',
    texto: 'Nesta quarta-feira (19), o prefeito Semeide Bermeguy esteve, acompanhado de sua comitiva, em agenda no Comando do Exército Brasileiro para tratar do planejamento estratégico de enfrentamento da estiagem de 2026. O encontro reuniu a Prefeitura de Benjamin Constant, a Defesa Civil, a Secretaria Municipal de Empreendedorismo e Emprego (SEMEE) e a Secretaria Municipal de Assistência Social ao lado do Exército Brasileiro, reforçando a articulação entre as instituições que vão atuar juntas na prevenção, no planejamento, na proteção da população e na resposta aos desafios que a vazante deve trazer neste ano. Reunir quem cuida da proteção civil, da assistência social, do desenvolvimento econômico e da força federal em uma mesma mesa, antes que o problema chegue, é o caminho que a gestão tem seguido para proteger a população e manter as atividades essenciais do município.',
    meta: 'PREFEITURA · DEFESA CIVIL · SEMEE · EXÉRCITO BRASILEIRO · 19 DE AGOSTO',
    badge: { label: 'Governo', cls: 'badge-yellow' },
    imagem: {
      src: '/noticias/estiagem-exercito.jpg',
      alt: 'Card da agenda do prefeito Semeide Bermeguy e comitiva no Comando do Exército Brasileiro, tratando do planejamento estratégico para o enfrentamento da estiagem 2026',
      thumb: '/noticias/estiagem-exercito-thumb.jpg',
    },
  },
  {
    id: 'estiagem-planejamento-preventivo-marinha',
    dia: '14', mes: 'AGO', ano: '2026',
    titulo: 'Prefeitura antecipa o planejamento da estiagem em reunião com a Marinha do Brasil, em Tabatinga',
    curto: 'Defesa Civil, SEMEE e comerciantes planejam com a Marinha a resposta à vazante',
    texto: 'A Prefeitura de Benjamin Constant intensificou nesta sexta-feira (14) o planejamento preventivo para reduzir os impactos da estiagem. Representantes das secretarias municipais de Proteção e Defesa Civil e de Empreendedorismo e Emprego, acompanhados da Associação dos Comerciantes, reuniram-se com a Marinha do Brasil em Tabatinga, recebidos pelo comandante, capitão de fragata Eduardo Guimarães de Held. Na pauta, os possíveis efeitos da vazante sobre a navegação, a logística, o abastecimento e o comércio local — quando o rio baixa, é essa base que sustenta o dia a dia do Alto Solimões que entra em risco. Entre as alternativas discutidas está a implantação de um porto intermediário durante o período crítico, com o objetivo de reduzir custos logísticos, atender aos empreendedores e evitar o aumento excessivo dos preços e a escassez de alimentos da cesta básica. A presença da SEMEE nessa mesa tem endereço certo: é o comércio e o pequeno negócio local, o mesmo público atendido todos os dias na Sala do Empreendedor, que mais sentem a vazante no custo do frete e na prateleira. Com diálogo e articulação institucional, a administração municipal antecipa desafios e busca soluções para proteger a população e manter as atividades essenciais do município.',
    meta: 'PREFEITURA · DEFESA CIVIL · SEMEE · MARINHA DO BRASIL · 14 DE AGOSTO',
    badge: { label: 'Governo', cls: 'badge-yellow' },
    imagem: {
      src: '/noticias/estiagem-marinha.jpg',
      alt: 'Card da Prefeitura com dois momentos da agenda em Tabatinga: a comitiva de Benjamin Constant reunida em sala com o capitão de fragata Eduardo Guimarães de Held, da Marinha do Brasil, e o grupo diante do pórtico do 9º Distrito Naval – Capitania Fluvial, sob a faixa "Cuidando do presente, construindo o futuro"',
      thumb: '/noticias/estiagem-marinha-thumb.jpg',
    },
  },
  {
    id: 'comunidades-ribeirinhas-nova-alianca',
    dia: '14', mes: 'AGO', ano: '2026',
    titulo: 'SEMEE leva curso de doces e salgados a Nova Aliança e fecha turma com 49 participantes',
    curto: 'Curso de doces e salgados em Nova Aliança termina com 49 participantes',
    texto: 'A ida da SEMEE às comunidades ribeirinhas começou na segunda-feira (10), na comunidade de Nova Aliança, com um curso de preparação de doces e salgados voltado às mulheres do lugar — a equipe da Secretaria foi de barco levar capacitação, treinamento e orientação sobre empreendedorismo aos moradores. A turma abriu com cerca de 30 inscritas e foi crescendo ao longo da semana: fechou nesta sexta-feira (14), à noite, com 49 participantes reunidas em torno das bandejas de mini pizza, tortinha doce e salgada e rocambole que saíram do forno na última aula. Escolher doces e salgados como primeiro conteúdo teve uma razão prática: é uma das portas de entrada mais curtas entre aprender uma técnica e ter o que vender, e o curso trabalhou o preparo, a apresentação e a organização de quem já produz ou quer começar. Nova Aliança foi o piloto de uma frente que vai se repetir: Feijoal e Nova Esperança já estão na fila, e outras comunidades devem entrar no roteiro. Sair da sede e atender na própria comunidade é uma escolha que diz muito sobre como a Secretaria entende o seu trabalho — quem está mais longe do balcão costuma ser justamente quem tem menos acesso à orientação que faz um pequeno negócio andar. A ação se apoia no Cidade Empreendedora, a parceria com o Sebrae que o município acabou de renovar para o ciclo 2027/2028, e conversa com o que a SEMEE mantém na sede: a Sala do Empreendedor, o SIME e a plataforma ContrataBC. "Nosso compromisso é levar oportunidades, capacitação e apoio para quem move nossa cidade", resume o material da Secretaria sobre a ida às comunidades ribeirinhas.',
    meta: 'SEMEE EM AÇÃO · NOVA ALIANÇA · 10 A 14 DE AGOSTO · 49 PARTICIPANTES',
    badge: { label: 'Capacitação', cls: 'badge-green' },
    imagem: {
      src: '/noticias/comunidades-ribeirinhas.jpg',
      alt: 'Montagem com dois momentos do encerramento em Nova Aliança: a turma completa reunida no palco comunitário sob a faixa do Curso de Bolos e Salgados, e o grupo de participantes exibindo as bandejas de rocambole e salgados prontos na cozinha',
      thumb: '/noticias/comunidades-ribeirinhas-thumb.jpg',
    },
  },
  {
    id: 'caixa-economica-parceria-sala-empreendedor',
    dia: '12', mes: 'AGO', ano: '2026',
    titulo: 'SEMEE recebe gerente da Caixa Econômica Federal para fortalecer parceria com a Sala do Empreendedor',
    curto: 'SEMEE e Caixa discutem acesso a crédito e planejamento financeiro para empreendedores',
    texto: 'Nesta terça-feira (11), a Secretaria Municipal de Empreendedorismo e Emprego recebeu a visita do gerente da Caixa Econômica Federal em Benjamin Constant, João Paulo Fonseca Aguiar. Na agenda com o secretário Fred Deivyd Monteiro, os dois trataram do fortalecimento da parceria entre a instituição financeira e a SEMEE, com atuação direta pela Sala do Empreendedor. Entre as frentes discutidas estão orientações sobre planejamento financeiro e alternativas para facilitar o acesso ao crédito — duas demandas que aparecem com frequência no balcão da Sala e que ganham peso quando há uma instituição bancária disposta a caminhar junto. A aproximação com a Caixa se soma ao trabalho que a Secretaria vem construindo no Cidade Empreendedora, renovado para o ciclo 2027/2028, e amplia o leque de serviços que chegam ao empreendedor local sem que ele precise sair do município.',
    meta: 'SEMEE · CAIXA ECONÔMICA FEDERAL · SALA DO EMPREENDEDOR · 11 DE AGOSTO',
    badge: { label: 'Economia', cls: 'badge-blue' },
    imagem: {
      src: '/noticias/caixa-semee.jpg',
      alt: 'Montagem com três momentos da visita: a equipe da SEMEE e o gerente da Caixa reunidos entre os banners da Sala do Empreendedor, a conversa entre o secretário Fred Deivyd Monteiro e João Paulo Fonseca Aguiar à mesa, e os dois diante do painel da Casa do Empreendedor',
      thumb: '/noticias/caixa-semee-thumb.jpg',
    },
  },
  {
    id: 'cidade-empreendedora-2027-2028',
    dia: '06', mes: 'AGO', ano: '2026',
    titulo: 'Prefeito assina a adesão de Benjamin Constant ao Cidade Empreendedora 2027/2028',
    curto: 'Benjamin Constant adere ao Cidade Empreendedora 2027/2028',
    texto: 'Na manhã do dia 6 de agosto, o prefeito Semeide Bermeguy assinou o Termo de Adesão ao Cidade Empreendedora, o programa do Sebrae que trabalha dentro da administração municipal para melhorar a gestão pública, facilitar a vida de quem tem empresa e abrir oportunidades de renda. A assinatura veio poucos dias depois de o Sebrae Amazonas abrir o edital do novo ciclo, em 4 de agosto: Benjamin Constant é o segundo município do estado a aderir ao 2027/2028, e as inscrições seguem abertas até 18 de setembro. "Mais do que um documento, esse passo representa um compromisso firme com o desenvolvimento econômico do nosso município", escreveu o prefeito ao anunciar a adesão, citando o fortalecimento do ambiente de negócios, a simplificação de processos, a capacitação de empreendedores e a geração de emprego e renda. O novo ciclo é executado em um plano de trabalho de 18 a 24 meses, desenhado sob medida para o município, com investimento compartilhado — metade subsidiada pelo Sebrae, metade como contrapartida da Prefeitura. A metodologia está organizada em dez eixos: Gestão e Políticas Públicas, Lideranças Locais e Governança, Simplificação, Sala do Empreendedor, Compras Públicas e Acesso a Crédito, Empreendedorismo na Escola, Inclusão Socioprodutiva, Identidade, Vocações e Mercado, Inovação, e Resiliência Climática e Sustentabilidade. A adesão dá sequência a um trabalho que já tem resultado em casa: no ciclo anterior, o programa executou 122 ações em 7 eixos e alcançou mais de 2.400 pessoas no município, percurso que levou Benjamin Constant ao Prêmio Sebrae Prefeitura Empreendedora, em nível nacional, no eixo Gestão Inovadora. "Com a assinatura do Termo de Adesão para 2027-2028, daremos sequência ao ciclo de crescimento do empreendedorismo em Benjamin Constant. O Cidade Empreendedora trará novas soluções e oportunidades concretas para o desenvolvimento dos pequenos negócios no município", afirmou o secretário de Empreendedorismo e Emprego, Fred Deivyd Monteiro Cabral. Para a SEMEE, é a base sobre a qual seguem a Sala do Empreendedor, o SIME e a plataforma ContrataBC.',
    meta: 'GABINETE DO PREFEITO · SEBRAE/AM · CICLO 2027/2028',
    badge: { label: 'Programa', cls: 'badge-green' },
    links: [
      { href: 'https://am.agenciasebrae.com.br/cultura-empreendedora/benjamin-constant-adere-ao-cidade-empreendedora-2027-2028-e-renova-parceria-com-sebrae/', label: 'Leia na Agência Sebrae de Notícias →' },
      { href: 'https://www.instagram.com/reel/DbtT8DMxQdi/', label: 'Assista no Instagram →' },
    ],
  },
  {
    id: 'encontro-agentes-alto-solimoes',
    dia: '05', mes: 'AGO', ano: '2026',
    titulo: 'Benjamin Constant sedia o Encontro Regional dos Agentes de Desenvolvimento das Salas do Empreendedor do Alto Solimões',
    curto: 'Benjamin Constant sedia o Encontro Regional dos Agentes de Desenvolvimento do Alto Solimões',
    texto: 'Benjamin Constant recebeu, nesta quarta-feira (5), o Encontro Regional dos Agentes de Desenvolvimento das Salas do Empreendedor do Polo Alto Solimões. Sentaram na mesma sala as equipes de Tabatinga, Atalaia do Norte, São Paulo de Olivença, Santo Antônio do Içá, Amaturá e do próprio município — todas nascidas da parceria entre o Sebrae e as prefeituras, que mantêm em cada cidade um espaço dedicado a orientar quem empreende. A capacitação é bem prática: como emitir e ler certidões, manter o MEI regular, resolver o que trava o atendimento no balcão. A lógica é direta — quanto melhor preparado o agente de desenvolvimento, melhor o atendimento que chega ao microempreendedor. Sediar o encontro em 2026 também diz algo sobre o município: Benjamin Constant vem sendo reconhecido pelo trabalho com os pequenos negócios, com o 2º lugar nacional no eixo Gestão Inovadora do Prêmio Sebrae Prefeitura Empreendedora. Para além da agenda, encontros como este aproximam os municípios, fazem circular o que deu certo em cada um e ajudam a construir soluções para o desenvolvimento de toda a região do Alto Solimões.',
    meta: 'SALA DO EMPREENDEDOR · POLO ALTO SOLIMÕES · SEBRAE',
    badge: { label: 'Capacitação', cls: 'badge-green' },
    videos: [
      {
        src: '/noticias/encontro-agentes-alto-solimoes.mp4',
        poster: '/noticias/encontro-agentes-alto-solimoes.jpg',
        thumb: '/noticias/encontro-agentes-alto-solimoes-thumb.jpg',
        titulo: 'Encontro Regional dos Agentes de Desenvolvimento — Polo Alto Solimões',
      },
    ],
  },
  {
    id: 'semee-no-foro-microcosmos',
    dia: '30', mes: 'JUL', ano: '2026',
    titulo: 'SEMEE marca presença no I Foro de Microcosmos de Inovação',
    curto: 'SEMEE marca presença no I Foro de Microcosmos de Inovação',
    texto: 'A equipe da Secretaria Municipal de Empreendedorismo e Emprego participou do I Foro de Microcosmos de Inovação, realizado em Benjamin Constant nos dias 30 e 31 de julho, no INC/UFAM. O Foro reuniu instituições de dentro e de fora do Amazonas para discutir como se faz inovação no interior da Amazônia — e a SEMEE esteve lá com a equipe da Sala do Empreendedor, acompanhando as mesas e apresentando as políticas municipais de empreendedorismo e emprego. Fortalecer conexões, promover ideias e impulsionar o desenvolvimento por meio da inovação e do empreendedorismo é exatamente o caminho que o município vem trilhando desde o Capital Semente. Juntos, construímos oportunidades e transformamos realidades.',
    meta: 'SEMEE EM AÇÃO · I FORO DE MICROCOSMOS · INC/UFAM',
    badge: { label: 'Ação', cls: 'badge-green' },
    imagem: {
      src: '/noticias/semee-foro-microcosmos.jpg',
      alt: 'Card de participação da SEMEE no 1º Foro de Microcosmos de Inovação, com a equipe da Secretaria e da Sala do Empreendedor reunida no evento',
      thumb: '/noticias/semee-foro-microcosmos-thumb.jpg',
    },
  },
  {
    id: 'reuniao-staff-foro-microcosmos',
    dia: '28', mes: 'JUL', ano: '2026',
    titulo: 'Prefeito Semeide Bermeguy reúne todo o secretariado para alinhar o I Foro de Inovação Microcosmos',
    curto: 'Prefeito reúne o secretariado para alinhar o I Foro de Inovação Microcosmos (30 e 31/07)',
    texto: 'No dia 28 de julho, o prefeito Semeide Bermeguy reuniu no gabinete todo o staff da Prefeitura de Benjamin Constant — com cada secretário representando a sua pasta — para o alinhamento final do I Foro de Inovação Microcosmos, que acontece nos dias 30 e 31 de julho, na UFAM (INC). O secretário de Ciência, Tecnologia e Inovação conduziu a reunião apresentando os pontos principais e a programação completa do evento. O prefeito reforçou a importância do Foro para o município e para toda a região do Alto Solimões, e pediu a participação em massa de todas as secretarias — cada uma presente e representando a sua respectiva pasta.',
    meta: 'GABINETE DO PREFEITO · I FORO MICROCOSMOS · 30 E 31/07',
    badge: { label: 'Governo', cls: 'badge-blue' },
    imagem: {
      src: '/noticias/reuniao-staff-foro.jpg',
      alt: 'Card da reunião do I Foro de Microcosmos de Inovação: prefeito Semeide Bermeguy e secretariado reunidos no gabinete da Prefeitura de Benjamin Constant',
      thumb: '/noticias/reuniao-staff-foro-thumb.jpg',
    },
  },
  {
    id: 'mapeamento-microcosmos',
    dia: '28', mes: 'JUL', ano: '2026',
    titulo: 'Chamada aberta: Mapeamento do Microcosmos de Inovação de Atalaia do Norte e Benjamin Constant',
    curto: 'Chamada aberta: Mapeamento do Microcosmos de Inovação — 29/07, 8h, Miniauditório do INC/UFAM',
    texto: 'Se você faz inovação no Alto Solimões, o mapa começa por você. Benjamin Constant e Atalaia do Norte abrem o Mapeamento do Microcosmos de Inovação — o desenho, feito de dentro, de quem produz inovação no território: startups de base tecnológica e de impacto, empreendedores locais (negócios formais e informais), a Sala do Empreendedor e os órgãos de apoio ao MEI, universidades e pesquisadores (UFAM, UEA, IFAM e institutos) e o setor público. O encontro de abertura acontece nesta quarta-feira, 29 de julho, das 08h às 12h, no Miniauditório do INC/UFAM, em Benjamin Constant, na semana do I Foro de Inovação Microcosmos.',
    meta: 'CHAMADA ABERTA · ATALAIA DO NORTE + BENJAMIN CONSTANT · SEBRAE',
    badge: { label: 'Chamada', cls: 'badge-blue' },
    imagem: {
      src: '/noticias/mapeamento-microcosmos.jpg',
      alt: 'Cartaz do Mapeamento do Microcosmos de Inovação de Atalaia do Norte e Benjamin Constant — 29 de julho, 08h às 12h, Miniauditório do INC/UFAM',
      thumb: '/noticias/mapeamento-microcosmos-thumb.jpg',
    },
  },
  {
    id: 'foro-microcosmos',
    dia: '30', mes: 'JUL', ano: '2026',
    titulo: 'I Foro de Inovação Microcosmos reúne instituições de todo o país em Benjamin Constant',
    curto: 'I Foro de Inovação Microcosmos: 30 e 31 de julho em Benjamin Constant',
    texto: 'Nos dias 30 e 31 de julho, Benjamin Constant recebeu o I Foro de Inovação Microcosmos, com 26 instituições convidadas para discutir inovação, empreendedorismo e desenvolvimento no interior da Amazônia. A SEMEE participou apresentando as políticas municipais de empreendedorismo e emprego.',
    meta: 'EVENTO · BENJAMIN CONSTANT/AM',
    badge: { label: 'Evento', cls: 'badge-blue' },
  },
  {
    id: 'festival-de-oportunidades',
    dia: '26', mes: 'JUL', ano: '2026',
    titulo: 'Festival de Oportunidades: crédito para MEIs e autônomos venderem no XXXI Festival Folclórico Benjaminense',
    curto: 'Festival de Oportunidades: financiamento para MEIs e autônomos venderem no XXXI Festival Folclórico',
    texto: 'Quem vai vender no XXXI Festival Folclórico Benjaminense pode chegar ao evento com o estoque reforçado. A Prefeitura de Benjamin Constant, por meio da SEMEE e em parceria com o Sebrae e a AFEAM, está disponibilizando oportunidades de financiamento para MEIs e autônomos que irão comercializar produtos e serviços durante o festival — a maior janela de vendas do calendário cultural do Alto Solimões. O atendimento é presencial na Sala do Empreendedor, na Rua José Ferreira da Rocha Primo, nº 99, bairro Coimbra, onde a equipe apresenta as linhas de crédito disponíveis e ajuda a escolher a que cabe no tamanho de cada negócio.',
    meta: 'SALA DO EMPREENDEDOR · SEBRAE · AFEAM',
    badge: { label: 'Oportunidade', cls: 'badge-yellow' },
    imagem: {
      src: '/noticias/festival-oportunidades.jpg',
      alt: 'Cartaz do Festival de Oportunidades: financiamentos para MEI e autônomos no XXXI Festival Folclórico Benjaminense, na Sala do Empreendedor',
      thumb: '/noticias/festival-oportunidades-thumb.jpg',
    },
  },
  {
    id: 'feirao-de-credito',
    dia: '26', mes: 'JUL', ano: '2026',
    titulo: '1º Feirão de Crédito aproxima quem empreende das instituições financeiras',
    curto: '1º Feirão de Crédito de Benjamin Constant',
    texto: 'Benjamin Constant realizou o seu primeiro Feirão de Crédito, reunindo empreendedores e instituições financeiras em um só lugar para orientar, tirar dúvidas e abrir caminho até as linhas de crédito. De auditório cheio, a ação atacou um dos gargalos mais citados por quem empreende no Alto Solimões: o acesso a financiamento para abrir ou fazer crescer o próprio negócio.',
    meta: 'SEMEE EM AÇÃO · CRÉDITO E FOMENTO',
    badge: { label: 'Ação', cls: 'badge-green' },
    videos: [
      { src: '/noticias/feirao-credito.mp4', poster: '/noticias/feirao-credito.jpg', thumb: '/noticias/feirao-credito-thumb.jpg', titulo: '1º Feirão de Crédito de Benjamin Constant' },
    ],
    links: [
      { href: 'https://www.instagram.com/reel/DVyGnetgibL/', label: 'Assista no Instagram →' },
    ],
  },
  {
    id: 'ig-artesanato-ticuna',
    dia: '26', mes: 'JUL', ano: '2026',
    titulo: 'Artesanato Ticuna de Benjamin Constant caminha para ser a primeira Indicação Geográfica indígena do Amazonas',
    curto: 'Artesanato Ticuna rumo à 1ª Indicação Geográfica indígena do Amazonas',
    texto: 'O Artesanato Ticuna deu um passo decisivo rumo ao reconhecimento oficial: já foi assinada a documentação que compõe o Instrumento Oficial da Indicação Geográfica (IG), etapa necessária para protocolar o registro no INPI. Com apoio do Sebrae, será a primeira IG voltada ao artesanato indígena no Amazonas — um selo que valoriza a origem, protege o saber tradicional e agrega valor ao trabalho das artesãs e dos artesãos do território.',
    meta: 'CULTURA EMPREENDEDORA · SEBRAE/AM · INPI',
    badge: { label: 'Reconhecimento', cls: 'badge-yellow' },
    links: [
      { href: 'https://am.agenciasebrae.com.br/cultura-empreendedora/sebrae-apoia-processo-da-indicacao-geografica-do-artesanato-ticuna-de-benjamin-constant/', label: 'Leia na Agência Sebrae de Notícias →' },
    ],
  },
  {
    id: 'polo-artesanato',
    dia: '26', mes: 'JUL', ano: '2026',
    titulo: 'Um encontro para tecer negócios: polo regional de artesanato une cultura e renda',
    curto: 'Polo regional de artesanato: difundindo a cultura e gerando renda',
    texto: 'Artesãs e artesãos do território expuseram e venderam sua produção no polo regional de artesanato, em um encontro que uniu cultura e negócio. Cestarias, cerâmicas e peças tradicionais ganharam vitrine — e a renda gerada fica onde importa: na mão de quem produz.',
    meta: 'SEMEE EM AÇÃO · ARTESANATO',
    badge: { label: 'Cultura', cls: 'badge-blue' },
    videos: [
      { src: '/noticias/tecer-negocios.mp4', poster: '/noticias/tecer-negocios.jpg', thumb: '/noticias/tecer-negocios-thumb.jpg', titulo: 'Um Encontro Para Tecer Negócios' },
      { src: '/noticias/cultura-renda.mp4', poster: '/noticias/cultura-renda.jpg', thumb: '/noticias/cultura-renda-thumb.jpg', titulo: 'Difundindo a Cultura e Gerando Renda' },
    ],
  },
  {
    id: 'feirao-do-mei',
    dia: '26', mes: 'JUL', ano: '2026',
    titulo: 'Feirão do MEI leva capacitação e apoio a quem quer desenvolver o próprio negócio',
    curto: 'Feirão do MEI: capacitação para pequenos empreendedores',
    texto: 'Formalização, gestão e crescimento: o Feirão do MEI ofereceu capacitação para microempreendedores individuais e atendimento de apoio ao desenvolvimento de negócios. As turmas cheias mostram o tamanho da demanda — e a disposição de quem empreende em Benjamin Constant para se qualificar.',
    meta: 'SEMEE EM AÇÃO · CAPACITAÇÃO · MEI',
    badge: { label: 'Capacitação', cls: 'badge-green' },
    videos: [
      { src: '/noticias/feirao-mei.mp4', poster: '/noticias/feirao-mei.jpg', thumb: '/noticias/feirao-mei-thumb.jpg', titulo: 'Feirão do MEI — Capacitação' },
      { src: '/noticias/apoio-negocios.mp4', poster: '/noticias/apoio-negocios.jpg', thumb: '/noticias/apoio-negocios-thumb.jpg', titulo: 'Apoio para Desenvolver Negócios' },
    ],
  },
  {
    id: 'workshop-diversidade',
    dia: '26', mes: 'JUL', ano: '2026',
    titulo: 'I Workshop "Diversidade que Empreende" promove inclusão e autonomia',
    curto: 'I Workshop Diversidade que Empreende: empreendedorismo para todos',
    texto: 'Empreendedorismo para todos: o I Workshop Diversidade que Empreende reuniu participantes para discutir inclusão produtiva e autonomia econômica, mostrando que empreender também é porta de entrada para quem historicamente ficou de fora. A ação foi realizada com participação da SEMEE e de parceiros do Alto Solimões.',
    meta: 'SEMEE EM AÇÃO · INCLUSÃO PRODUTIVA',
    badge: { label: 'Inclusão', cls: 'badge-blue' },
    videos: [
      { src: '/noticias/workshop-diversidade.mp4', poster: '/noticias/workshop-diversidade.jpg', thumb: '/noticias/workshop-diversidade-thumb.jpg', titulo: 'I Workshop: Diversidade que Empreende' },
    ],
  },
  {
    id: 'jeas-2026',
    dia: '26', mes: 'JUL', ano: '2026',
    titulo: 'XXX JEAS 2026: quando o esporte entra em campo, a economia também vence',
    curto: 'XXX JEAS 2026: esporte movimentando a economia local',
    texto: 'A 30ª edição dos Jogos Estudantis do Alto Solimões (JEAS) movimenta muito mais do que as quadras: delegações de toda a região aquecem hospedagem, alimentação, transporte e o comércio local. Para a SEMEE, grandes eventos como o JEAS também são política econômica — oportunidade de renda para quem empreende na cidade.',
    meta: 'SEMEE EM AÇÃO · ESPORTE E ECONOMIA',
    badge: { label: 'Economia', cls: 'badge-yellow' },
    videos: [
      { src: '/noticias/jeas-2026.mp4', poster: '/noticias/jeas-2026.jpg', thumb: '/noticias/jeas-2026-thumb.jpg', titulo: 'XXX JEAS 2026' },
    ],
  },
  {
    id: 'premio-sebrae-2026',
    dia: '18', mes: 'MAI', ano: '2026',
    titulo: 'Benjamin Constant é vice-campeã nacional do Prêmio Sebrae Prefeitura Empreendedora',
    curto: 'Benjamin Constant: vice-campeã nacional do Prêmio Sebrae Prefeitura Empreendedora',
    texto: 'O projeto "Benjamin Constant Inovadora: Capital Semente e Feiras Indígenas" venceu a etapa estadual do Amazonas, liderou a Região Norte e conquistou o 2º lugar do Brasil na categoria Gestão Inovadora do XIII Prêmio Sebrae Prefeitura Empreendedora, entre mais de 5,5 mil municípios. A entrega aconteceu em cerimônia nacional em Brasília.',
    meta: 'RECONHECIMENTO · XIII PSPE · BRASÍLIA/DF',
    badge: { label: 'Prêmio', cls: 'badge-yellow' },
    links: [
      { href: 'https://agenciasebrae.com.br/economia-e-politica/conheca-os-municipios-reconhecidos-por-apoiar-o-empreendedorismo-brasileiro/', label: 'Veja a lista dos municípios premiados →' },
    ],
  },
  {
    id: 'capital-semente',
    dia: '03', mes: 'OUT', ano: '2025',
    titulo: 'Capital Semente: R$ 66 mil investidos e 11 startups selecionadas em edital histórico',
    texto: 'Benjamin Constant tornou-se um dos primeiros municípios do interior do Amazonas a investir recursos próprios em startups locais. O edital Capital Semente selecionou 11 negócios inovadores, que receberam aporte e acompanhamento para desenvolver suas soluções.',
    meta: 'FOMENTO · EDITAL CAPITAL SEMENTE',
    badge: { label: 'Edital', cls: 'badge-green' },
  },
  {
    id: 'lei-1433-2025',
    dia: '29', mes: 'SET', ano: '2025',
    titulo: 'Lei nº 1.433/2025 cria a Secretaria Municipal de Empreendedorismo e Emprego',
    texto: 'Sancionada pelo prefeito Semeide Bermeguy Porto, a Lei Municipal nº 1.433, de 26 de setembro de 2025, desmembrou a antiga SEMET e criou a SEMEE, com a missão de planejar e executar as políticas de empreendedorismo, emprego e apoio aos micro e pequenos negócios do município.',
    meta: 'INSTITUCIONAL · DOM/AM EDIÇÃO 3.950',
    badge: { label: 'Lei', cls: 'badge-green' },
  },
  {
    id: 'cidade-empreendedora-2025',
    dia: '12', mes: 'MAR', ano: '2025',
    titulo: 'Município renova com o Sebrae e adere ao ciclo 2025 do Cidade Empreendedora',
    texto: 'Ao longo de 16 meses, o programa Cidade Empreendedora executou 122 ações em 7 eixos e alcançou mais de 2.400 pessoas em Benjamin Constant — da desburocratização às compras públicas de pequenos negócios. O município renovou a parceria para o novo ciclo.',
    meta: 'PARCERIA · SEBRAE/AM',
    badge: { label: 'Programa', cls: 'badge-green' },
  },
];

export interface Manchete {
  texto: string;
  /** Miniatura da notícia, quando ela tem imagem ou vídeo. */
  thumb?: string;
}

/** Manchetes do ticker: as notícias mais recentes, em versão curta. */
export const manchetes: Manchete[] = noticias.slice(0, 8).map((n) => ({
  texto: n.curto ?? n.titulo,
  thumb:
    n.imagem?.thumb ?? n.imagem?.src ?? n.videos?.[0]?.thumb ?? n.videos?.[0]?.poster,
}));
