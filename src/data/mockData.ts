import { ServiceItem, PortfolioItem, TrendItem, TestimonialItem } from '../types';

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'pintura-epoxi',
    title: 'Pintura Epóxi de Alta Resistência',
    shortDesc: 'Revestimento em filme de alta espessura com resistência mecânica e química para galpões, estoques e áreas operacionais.',
    fullDesc: 'Sistema bicomponente 100% sólidos formulado para suportar tráfego frequente de empilhadeiras, transpaleteiras e maquinário pesado. Cria uma película contínua, estanque, impermeável e de facílima higienização com brilho duradouro.',
    category: 'Industrial & Comercial',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1200&auto=format&fit=crop',
    iconName: 'Paintbrush',
    features: ['Película contínua sem juntas', 'Resistência a óleos, graxas e solventes', 'Excelente custo-benefício para grandes metragens', 'Opções brilhante, acetinado ou antiderrapante'],
    thickness: '200 a 500 microns',
    durability: '5 a 8 anos sob tráfego contínuo',
    recommendedFor: ['Galpões de Logística', 'Indústrias Metalúrgicas', 'Oficinas Mecânicas', 'Estoque & Armazéns'],
    finishTypes: ['Brilhante Espelhado', 'Acetinado Industrial', 'Antiderrapante com Agregados']
  },
  {
    id: 'autonivelante-epoxi',
    title: 'Revestimento Epóxi Autonivelante & Multicamadas',
    shortDesc: 'Superfície monolítica com acabamento espelhado tipo porcelanato líquido, máxima planicidade e sofisticação estética.',
    fullDesc: 'O topo da tecnologia em revestimentos de alto padrão. O epóxi autonivelante preenche microimperfeições da base e cria uma superfície perfeitamente lisa, sem emendas, com resistência a impactos severos e estética impecável.',
    category: 'Alto Padrão & Industrial',
    image: 'https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?q=80&w=1200&auto=format&fit=crop',
    iconName: 'Layers',
    features: ['Planicidade milimétrica absoluta', 'Reflexo espelhado de alta luminosidade', 'Resistência a choque térmico e abrasão extrema', 'Isento de juntas proliferadoras de bactérias'],
    thickness: '1,5 mm a 4,0 mm',
    durability: '10 a 15 anos com manutenção adequada',
    recommendedFor: ['Salas Limpas & Laboratórios', 'Indústrias Farmacêuticas', 'Hangar de Aeronaves', 'Showrooms & Lojas de Luxo'],
    finishTypes: ['Espelhado High Gloss', 'Multicamadas Reforçado', 'Efeito Metalizado 3D']
  },
  {
    id: 'demarcacoes-faixas',
    title: 'Demarcações de Faixas e Sinalização NBR',
    shortDesc: 'Sinalização viária de segurança, faixas de pedestres, rotas de fuga, vagas de veículos e layout de armazenamento.',
    fullDesc: 'Aplicação técnica de pintura epóxi e poliuretano alifático para delimitação de espaços conforme normas de segurança NR-26 e NBR 7195. Alta visibilidade com pigmentação resistente a UV e tráfego abrasivo.',
    category: 'Segurança & Logística',
    image: 'https://images.unsplash.com/photo-1590674899484-d5640e854abe?q=80&w=1200&auto=format&fit=crop',
    iconName: 'Compass',
    features: ['Cores padrão de segurança (Amarelo, Branco, Vermelho, Azul, Verde)', 'Alinhamento a laser de alta precisão', 'Símbolos técnicos, pictogramas e numerações', 'Opção com microesferas de vidro retrorrefletivas'],
    thickness: '300 a 600 microns',
    durability: '3 a 6 anos sob tráfego de cargas',
    recommendedFor: ['Centros de Distribuição', 'Estacionamentos de Shoppings', 'Pátios de Manobra', 'Fábricas & Plantas Químicas'],
    finishTypes: ['Linhas Clássicas NBR', 'Sinalização Pictográfica', 'Refletiva Noturna']
  },
  {
    id: 'quadras-poliesportivas',
    title: 'Pintura de Quadras Poliesportivas',
    shortDesc: 'Pisos esportivos de alto amortecimento, tração antiderrapante calibrada e demarcação oficial de modalidades.',
    fullDesc: 'Sistemas completos em epóxi flexibilizado e resina acrílica/PU para quadras internas e externas (tênis, futsal, basquete, vôlei e poliesportivas). Proporciona aderência ideal para calçados, alta absorção de impacto e cores vivas resistentes ao sol e chuva.',
    category: 'Esportivo & Lazer',
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=1200&auto=format&fit=crop',
    iconName: 'Trophy',
    features: ['Grip antiderrapante anti-queda', 'Demarcação precisa segundo regras oficiais de federações', 'Resistência a intempéries e raios UV', 'Absorção biomecânica de impactos'],
    thickness: '1,0 mm a 3,0 mm',
    durability: '6 a 10 anos',
    recommendedFor: ['Clubes Esportivos', 'Condomínios Residenciais', 'Escolas & Universidades', 'Arenas Multiuso'],
    finishTypes: ['Acabamento Semi-Fosco Esportivo', 'Flex Cushion Antichoque', 'Acrílico-Poliuretano UV']
  },
  {
    id: 'estacionamentos-garagens',
    title: 'Pisos para Estacionamentos e Garagens',
    shortDesc: 'Proteção contra manchas de óleo, marcas de pneus quentes, ruído de derrapagem e facilidade de limpeza.',
    fullDesc: 'Soluções desenvolvidas especialmente para garagens prediais, shoppings e concessionárias. Elimina o pó do concreto, reduz o ruído de frenagem, resiste ao calor dos pneus e valoriza o imóvel com iluminação refletida.',
    category: 'Comercial & Residencial',
    image: 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?q=80&w=1200&auto=format&fit=crop',
    iconName: 'Car',
    features: ['Não solta pó (dust-proof)', 'Imune a fluidos de freio e óleo de motor', 'Amortecimento acústico no rolamento de pneus', 'Demarcação de vagas comuns, PCD, idoso e recarga elétrica'],
    thickness: '500 microns a 2,0 mm',
    durability: '8 a 12 anos',
    recommendedFor: ['Condomínios de Luxo', 'Shoppings Centers', 'Concessionárias de Automóveis', 'Edifícios Garagem'],
    finishTypes: ['Brilho Vitrificado', 'Textura Leve Antiderrapante', 'Cores Personalizadas por Pavimento']
  },
  {
    id: 'comercial-clinicas',
    title: 'Empresas, Consultórios e Ambientes Assépticos',
    shortDesc: 'Acabamentos higiênicos, bactericidas e sofisticados para clínicas, consultórios médicos, hospitais e escritórios.',
    fullDesc: 'Revestimento asséptico em conformidade com exigências da ANVISA. Não acumula sujeira nem fungos em rejuntes por ser 100% contínuo. Disponível em formulações com aditivos de prata para ação antimicrobiana ativa.',
    category: 'Saúde & Corporativo',
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?q=80&w=1200&auto=format&fit=crop',
    iconName: 'Building2',
    features: ['Aprovação ANVISA para ambientes de saúde', 'Superfície lavável com sanitizantes pesados', 'Estética minimalista clean contemporânea', 'Conforto visual e ampliação de claridade'],
    thickness: '1,5 mm a 3,0 mm',
    durability: '10 a 15 anos',
    recommendedFor: ['Clínicas Odontológicas e Médicas', 'Hospitais & Centros Cirúrgicos', 'Laboratórios de Análise', 'Escritórios Corporativos'],
    finishTypes: ['Acabamento Acetinado Clean', 'Autonivelante Puro White/Grey', 'Epóxi com Flakes Decorativos']
  },
  {
    id: 'recuperacao-revitalizacao',
    title: 'Recuperação & Revitalização de Pisos',
    shortDesc: 'Fresagem mecânica, lapidação de concreto, estucamento de trincas e recuperação estrutural de substratos degradados.',
    fullDesc: 'Tratamento de pisos velhos, esburacados, contaminados por óleo ou esfarelando. Nossa equipe executa escarificação com diamante, reparo com argamassa epóxi de alta resistência e aplicação de novo acabamento impecável.',
    category: 'Engenharia & Restauração',
    image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200&auto=format&fit=crop',
    iconName: 'Wrench',
    features: ['Tratamento de juntas de dilatação e trincas ativas', 'Descontaminação química e desbaste diamantado', 'Argamassa epóxi de cura rápida para nivelamento', 'Retorno de piso condenado para padrão de fábrica'],
    thickness: 'Variável conforme a necessidade do substrato',
    durability: 'Garante a base para 10+ anos de novo piso',
    recommendedFor: ['Fábricas Antigas em Reforma', 'Pisos de Concreto com Desgaste', 'Galpões com Piso Soltando Pó'],
    finishTypes: ['Lapidação Diamantada', 'Recuperação Estrutural + Epóxi', 'Injeção de Resinas Técnicas']
  }
];

export const PORTFOLIO_DATA: PortfolioItem[] = [
  {
    id: 'cd-logistica-alphaville',
    title: 'Mega Centro Logístico e Distribuição',
    category: 'industrial',
    clientType: 'Logística & E-commerce',
    location: 'Barueri / Alphaville - SP',
    areaM2: 12400,
    systemUsed: 'Epóxi Multicamadas Alto Tráfego + Demarcações NBR',
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1200&auto=format&fit=crop',
    description: 'Revestimento total de piso para operação ininterrupta com mais de 30 empilhadeiras em circulação. Nivelamento a laser, demarcação de 480 posições de paletes e faixas de pedestres de segurança.',
    highlights: ['Tráfego de carga pesada', 'Resistência a impacto', 'Demarcações a laser'],
    instagramRef: '@g8pisosindustriais'
  },
  {
    id: 'quadra-clube-tenis',
    title: 'Complexo de Quadras Poliesportivas & Tênis',
    category: 'quadras',
    clientType: 'Clube Esportivo de Alto Padrão',
    location: 'São Paulo - SP',
    areaM2: 3200,
    systemUsed: 'Revestimento Poliuretano Flexível Esportivo + Epóxi Grip',
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=1200&auto=format&fit=crop',
    description: 'Transformação de quadras de concreto antigas em arena moderna com sistema antiderrapante de absorção de impacto biomecânico e cores personalizadas.',
    highlights: ['Linhas oficiais de tênis e futsal', 'Resistência UV', 'Aderência perfeita'],
    instagramRef: '@g8pisosindustriais'
  },
  {
    id: 'estacionamento-shopping-premium',
    title: 'Estacionamento Subterrâneo Premium 3 Pisos',
    category: 'estacionamentos',
    clientType: 'Shopping Center & Mall',
    location: 'Campinas - SP',
    areaM2: 8900,
    systemUsed: 'Epóxi Autonivelante Alto Brilho + Demarcações LED Reflexivas',
    image: 'https://images.unsplash.com/photo-1506521781263-d8422e82f27a?q=80&w=1200&auto=format&fit=crop',
    description: 'Piso 100% vitrificado com acabamento espelhado de alta reflexão de luz que reduziu o consumo elétrico do estacionamento em 32% e zerou o ruído de derrapagem de pneus.',
    highlights: ['Redução de ruído acústico', '32% mais luminosidade', 'Vagas demarcadas'],
    instagramRef: '@g8pisosindustriais'
  },
  {
    id: 'fabrica-farmaceutica-cleanroom',
    title: 'Planta Farmacêutica & Salas Limpas (Cleanroom)',
    category: 'comercial',
    clientType: 'Indústria Farmoquímica',
    location: 'Guarulhos - SP',
    areaM2: 2600,
    systemUsed: 'Epóxi Autonivelante Asséptico Antimicrobiano 3mm',
    image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?q=80&w=1200&auto=format&fit=crop',
    description: 'Piso estanque sem cantos vivos (rodapé meia-cana integrado) certificado segundo os mais rigorosos padrões da ANVISA e normas internacionais GMP.',
    highlights: ['Certificação ANVISA', 'Rodapé meia-cana integrado', 'Bactericida'],
    instagramRef: '@g8pisosindustriais'
  },
  {
    id: 'antes-depois-usinagem-pesada',
    title: 'Restauração Extrema de Chão de Fábrica',
    category: 'antes_depois',
    clientType: 'Metalúrgica & Usinagem CNC',
    location: 'São Bernardo do Campo - SP',
    areaM2: 4500,
    systemUsed: 'Fresagem Diamantada + Argamassa Epóxi + Topcoat 100% Sólidos',
    image: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?q=80&w=1200&auto=format&fit=crop',
    beforeImage: 'https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?q=80&w=1200&auto=format&fit=crop',
    description: 'Piso com 25 anos de contaminação severa por óleos de corte e trincas profundas foi 100% descontaminado, recuperado e entregue com padrão de vitrine industrial.',
    highlights: ['Antes degradado vs Depois espelhado', 'Cura rápida', 'Zero pó residual'],
    instagramRef: '@g8pisosindustriais'
  },
  {
    id: 'hangar-aeronautico',
    title: 'Hangar de Aviação Executiva',
    category: 'industrial',
    clientType: 'Aviação Executiva',
    location: 'Jundiaí - SP',
    areaM2: 3800,
    systemUsed: 'Epóxi Autonivelante Branco Neve Resistente a Skydrol',
    image: 'https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?q=80&w=1200&auto=format&fit=crop',
    description: 'Acabamento espelhado de alta reflexão com proteção química total contra fluidos hidráulicos de aviação agressivos (Skydrol) e combustível de jato.',
    highlights: ['Resistência a Skydrol', 'Reflexo espelhado', 'Visual premium'],
    instagramRef: '@g8pisosindustriais'
  }
];

export const TRENDS_2025_2026: TrendItem[] = [
  {
    id: 'cura-rapida',
    tag: 'TENDÊNCIA 2025/2026',
    title: 'Sistemas de Cura Ultrarrápida (Fast-Track)',
    subtitle: 'Retorno ao trabalho e liberação para tráfego pesado em 12 a 24 horas',
    description: 'Formulação avançada com catalisadores de poliuréia e poliaspárticos que reduzem o tempo de inatividade da sua empresa a quase zero. Não perca dias de faturamento com reformas longas.',
    benefit: 'Redução de 70% no tempo de parada da fábrica',
    icon: 'Zap',
    gradient: 'from-red-600 to-amber-500'
  },
  {
    id: 'bio-based-low-voc',
    tag: 'SUSTENTABILIDADE & ESG',
    title: 'Epóxi Bio-Based & Low-VOC',
    subtitle: 'Zero odor durante a aplicação e certificação Green Building LEED',
    description: 'Resinas com matérias-primas vegetais renováveis, 100% livres de solventes tóxicos e compostos orgânicos voláteis. Permite aplicação em empresas e shoppings operando normalmente.',
    benefit: 'Segurança ocupacional e pontuação para selo LEED',
    icon: 'Leaf',
    gradient: 'from-emerald-500 to-teal-700'
  },
  {
    id: 'metalizado-3d',
    tag: 'DESIGN PREMIUM',
    title: 'Pisos Epóxi 3D & Efeito Metalizado',
    subtitle: 'Profundidade visual hipnótica para concessionárias, lojas e consultórios',
    description: 'Pigmentos metálicos perolizados que criam veios orgânicos semelhantes a mármore líquido, lava vulcânica ou titânio polido. Cada metro quadrado é uma obra de arte única e durável.',
    benefit: 'Impacto visual cinematográfico exclusivo',
    icon: 'Sparkles',
    gradient: 'from-purple-500 to-indigo-700'
  },
  {
    id: 'antimicrobiano-prata',
    tag: 'BIO-SEGURANÇA ATIVA',
    title: 'Nanotecnologia Antimicrobiana com Íons de Prata',
    subtitle: 'Destrói 99,99% de bactérias e vírus por contato contínuo',
    description: 'Aditivos nanométricos que rompem a membrana de microrganismos patogênicos. Proteção 24/7 permanente que não se desgasta com lavagens ou produtos químicos.',
    benefit: 'Imunidade biológica para clínicas, farmácias e cozinhas industriais',
    icon: 'ShieldCheck',
    gradient: 'from-cyan-500 to-blue-700'
  },
  {
    id: 'esd-antiestatico',
    tag: 'ENGENHARIA ELETRÔNICA',
    title: 'Pisos Condutivos e Dissipativos ESD',
    subtitle: 'Elimina cargas eletrostáticas para salas de servidores e eletrônica',
    description: 'Rede de fios de cobre e cargas condutivas embutidas que descarregam a eletricidade estática diretamente para o aterramento predial, protegendo componentes sensíveis.',
    benefit: 'Protege equipamentos eletrônicos contra queima por estática',
    icon: 'Cpu',
    gradient: 'from-red-500 to-rose-700'
  },
  {
    id: 'industrial-chic',
    tag: 'ARQUITETURA CONTEMPORÂNEA',
    title: 'Concreto Vitrificado & Estética Industrial-Chic',
    subtitle: 'A harmonia perfeita entre o rústico lapidado e o brilho resinoso',
    description: 'Tendência máxima na arquitetura corporativa moderna: valorização das pedras e agregados naturais do concreto com selamento epóxi de alto brilho e resistência milenar.',
    benefit: 'Modernidade atemporal com manutenção praticamente zero',
    icon: 'Eye',
    gradient: 'from-amber-600 to-red-700'
  }
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: 'dep-1',
    author: 'Eng. Marcelo Albuquerque',
    role: 'Gerente de Manutenção Industrial',
    company: 'Logística Total Brasil (CD Alphaville)',
    segment: 'Logística & Cargas Pesadas',
    comment: 'A G8 executou 12.000m² em tempo recorde sem parar nossa expedição. O acabamento autonivelante com demarcação a laser é o melhor que já vi em 20 anos de engenharia.',
    rating: 5,
    areaM2: 12400,
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: 'dep-2',
    author: 'Dra. Camila Bittencourt',
    role: 'Diretora Clínica',
    company: 'Instituto OdontoAdvance',
    segment: 'Saúde & Consultórios',
    comment: 'Precisávamos de um piso impecável que passasse na fiscalização sanitária mais rígida e ao mesmo tempo transmitisse luxo para os pacientes. O resultado foi espetacular.',
    rating: 5,
    areaM2: 680,
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop'
  },
  {
    id: 'dep-3',
    author: 'Carlos Eduardo Silveira',
    role: 'Síndico Profissional',
    company: 'Condomínio Reserva dos Pássaros',
    segment: 'Garagens & Quadras',
    comment: 'Revitalizaram todo o estacionamento subterrâneo e as duas quadras poliesportivas. A valorização nos apartamentos foi imediata e os moradores adoraram.',
    rating: 5,
    areaM2: 4300,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop'
  }
];

export const WORK_PROCESS_STEPS = [
  {
    step: '01',
    title: 'Diagnóstico & Preparação Mecânica',
    description: 'Análise técnica da dureza do concreto, teste de umidade, fresagem e lapidação com discos diamantados para abertura total da porosidade.',
    detail: 'Sem ancoragem mecânica correta, nenhuma resina resiste. Usamos aspiradores industriais acoplados para operação 100% limpa.'
  },
  {
    step: '02',
    title: 'Tratamento de Juntas & Estucamento',
    description: 'Correção de trincas estruturais, reconstituição de lábios poliméricos e selamento com mastique de poliuretano e argamassa epóxi.',
    detail: 'Eliminação completa de irregularidades para que o piso fique monoliticamente perfeito.'
  },
  {
    step: '03',
    title: 'Primer de Alta Penetração',
    description: 'Aplicação de primer 100% sólidos com tecnologia de ancoragem profunda que penetra nos capilares do concreto.',
    detail: 'Garante a fusão molecular entre a base de concreto e o acabamento epóxi superior.'
  },
  {
    step: '04',
    title: 'Aplicação do Sistema Epóxi Escolhido',
    description: 'Lançamento do autonivelante, multicamadas ou pintura técnica com controle milimétrico de espessura e desgaseificação com rolo fura-bolhas.',
    detail: 'Ambiente controlado para garantir brilho espelhado cristalino e ausência de poeira ou bolhas.'
  },
  {
    step: '05',
    title: 'Demarcações, Cura & Liberação',
    description: 'Pintura técnica de linhas a laser, cura química das resinas, inspeção de controle de qualidade e entrega técnica com termo de garantia.',
    detail: 'Seu espaço renovado, brilhante e pronto para receber tráfego pesado por longos anos.'
  }
];
