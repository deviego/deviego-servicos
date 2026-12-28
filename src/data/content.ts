export const LOADING_WORDS = ["Modernizar", "Automatizar", "Escalar"] as const;

export const HERO_ROLES = [
  "Automação com IA",
  "Sistemas de Ponta",
  "Produtos White Label",
  "Captação com Drone",
] as const;

export const NAV_LINKS = [
  { href: "#inicio", id: "inicio", label: "Início" },
  { href: "#projetos", id: "projetos", label: "Projetos" },
  { href: "#servicos", id: "servicos", label: "Serviços" },
  { href: "#como-funciona", id: "como-funciona", label: "Como funciona" },
] as const;

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  title: string;
  tag: string;
  image: string;
  alt: string;
  span: "md:col-span-7" | "md:col-span-5";
  aspect: string;
  href?: string;
  detail?: {
    lead: string;
    points: string[];
    links?: ProjectLink[];
  };
};

export const PROJECTS: Project[] = [
  {
    title: "Neoage",
    tag: "Estratégia de negócio e performance operacional com IA",
    image: "/images/exp-infra.jpg",
    alt: "Terra vista do espaço à noite, com cidades iluminadas",
    span: "md:col-span-7",
    aspect: "aspect-[4/3] md:aspect-auto md:h-[26rem]",
    detail: {
      lead: "Estratégia de negócio, performance operacional com IA integrada de ponta a ponta alavancando os resultados.",
      points: [
        "IA integrada de ponta a ponta na performance operacional",
        "US$ 5 milhões faturados em mídia programática",
      ],
    },
  },
  {
    title: "Grupo Silvio Santos (Tele Sena)",
    tag: "Modernização de sistemas legados e treinamento da equipe",
    image: "/images/sistemas.jpg",
    alt: "Racks de servidores com cabos e luzes de operação",
    span: "md:col-span-5",
    aspect: "aspect-[4/3] md:aspect-auto md:h-[26rem]",
    detail: {
      lead: "Modernização de sistemas legados e treinamento da equipe responsável no novo sistema, trazendo crescimento e agilidade para uma operação que movimenta milhões de reais no primeiro trimestre e R$ 1 milhão por mês na reta final do ano, além de outros serviços digitais e diferentes setores.",
      points: [
        "Modernização de sistemas legados e treinamento da equipe responsável no novo sistema",
        "Operação que movimenta milhões de reais no primeiro trimestre e R$ 1 milhão por mês na reta final do ano",
        "Outros serviços digitais e diferentes setores",
      ],
    },
  },
  {
    title: "VE Gym",
    tag: "CRM, venda, pós-venda e atendimento com IA",
    image: "/images/automacao.jpg",
    alt: "Placa eletrônica em close, com trilhas e componentes",
    span: "md:col-span-5",
    aspect: "aspect-[4/3] md:aspect-auto md:h-[26rem]",
    detail: {
      lead: "CRM automatizado, venda e pós-venda, agendamentos, atendimento e avaliações feitas com IA integrados ao sistema atual da companhia.",
      points: [
        "CRM automatizado, venda e pós-venda",
        "Agendamentos, atendimento e avaliações feitas com IA",
        "Integração ao sistema atual da companhia",
      ],
    },
  },
  {
    title: "Drone & Mercado Imobiliário (Santa Catarina)",
    tag: "Captação aérea com drone e aquisição de clientes",
    image: "/images/imobiliaria.jpg",
    alt: "Torres corporativas vistas de baixo, em luz de fim de tarde",
    span: "md:col-span-7",
    aspect: "aspect-[4/3] md:aspect-auto md:h-[26rem]",
    detail: {
      lead: "Captação e novas aquisições de clientes no setor imobiliário por Santa Catarina, com captações aéreas com drone e crescimento exponencial na operação.",
      points: [
        "Captação e novas aquisições de clientes no setor imobiliário por Santa Catarina",
        "Captações aéreas com drone e crescimento exponencial na operação",
      ],
      links: [
        {
          label: "Abrir site White Label · Imobiliária",
          href: "https://whitelabel-imobiliaria-deviego.vercel.app",
        },
        {
          label: "Abrir vitrine 3D · Casa Exclusiva",
          href: "https://whitelabel-casa-deviego.vercel.app",
        },
      ],
    },
  },
];

export const HOW_IT_WORKS = [
  "Análise do negócio",
  "Planejamento estratégico",
  "Posicionamento digital",
  "Veiculação com tráfego pago",
  "Copy de venda e pós-venda com IA",
  "Análise e melhoria do fluxo operacional do negócio para ter escala",
  "Resultado de faturamento",
] as const;

export const SERVICES = [
  {
    title: "Automação ponta a ponta com IA",
    text: "Atendimento ao cliente e processos internos integrados com inteligência artificial.",
    image: "/images/automacao.jpg",
    alt: "Detalhe de uma placa eletrônica usada como metáfora de automação",
  },
  {
    title: "Modernização de sistemas legados e serviços digitais",
    text: "Atualização e modernização de sistemas legados e de outros serviços digitais da operação.",
    image: "/images/svc-sistemas.jpg",
    alt: "Close de uma placa de circuito com processador",
  },
  {
    title: "Aquisição de clientes com tráfego pago",
    text: "Estruturação de aquisição de clientes com tráfego pago, aliada a tecnologia e automação.",
    image: "/images/svc-sites.jpg",
    alt: "Casa contemporânea de alto padrão com piscina e fachada clara",
  },
  {
    title: "Sistemas sob medida, experiências digitais e gravação com drone",
    text: "Sistemas sob medida, experiências digitais e gravação com drone voltados a destravar faturamento com tecnologia.",
    image: "/images/svc-drone.jpg",
    alt: "Drone em voo sobre uma área de mata",
  },
] as const;

export const EXPLORATIONS = [
  {
    title: "Fachada e volume",
    caption: "A presença da empresa começa no endereço: volume, material e leitura da fachada.",
    image: "/images/exp-fachada.jpg",
    alt: "Edifício contemporâneo com fachada clara e vidro",
    side: "left" as const,
    top: "7%",
    rotate: -5,
  },
  {
    title: "Código em operação",
    caption: "O sistema precisa ser legível para quem constrói e rápido para quem usa.",
    image: "/images/exp-codigo.jpg",
    alt: "Monitores e notebook com código em uma mesa de trabalho",
    side: "right" as const,
    top: "16%",
    rotate: 4,
  },
  {
    title: "Onde a decisão acontece",
    caption: "Ambiente real de trabalho, onde o painel e o processo precisam ser claros.",
    image: "/images/exp-operacao.jpg",
    alt: "Sala de reunião com mesa longa, cadeiras e luz natural",
    side: "left" as const,
    top: "34%",
    rotate: 3,
  },
  {
    title: "Percepção de valor",
    caption: "Luz, material e acabamento que o site precisa sustentar quando o cliente chega.",
    image: "/images/exp-interior.jpg",
    alt: "Sala de estar contemporânea com sofá claro e madeira",
    side: "right" as const,
    top: "44%",
    rotate: -4,
  },
  {
    title: "Escala da operação",
    caption: "Tecnologia e território na mesma leitura: o sistema precisa fazer sentido no tamanho real da empresa.",
    image: "/images/exp-infra.jpg",
    alt: "Terra vista do espaço à noite, com cidades iluminadas",
    side: "left" as const,
    top: "62%",
    rotate: -3,
  },
  {
    title: "Leitura aérea",
    caption: "O lugar visto de cima mostra escala e contexto — a captação entra no posicionamento do site.",
    image: "/images/exp-aereo.jpg",
    alt: "Drone em voo sobre uma área verde",
    side: "right" as const,
    top: "72%",
    rotate: 5,
  },
] as const;

export const RESULTS = [
  {
    value: "US$ 5M",
    text: "Faturados em mídia programática.",
  },
  {
    value: "Ponta a ponta",
    text: "Atendimento e processos internos automatizados com IA, como na VE Gym.",
  },
  {
    value: "Sistemas críticos",
    text: "Modernização de sistemas legados como na operação da Tele Sena e outros serviços digitais.",
  },
] as const;

export const MARQUEE_PHRASE = "DEVIEGO SERVIÇOS • IA & SISTEMAS DE PONTA • ";
