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
    title: "Academia VE Gym",
    tag: "Automação ponta a ponta com IA",
    image: "/images/automacao.jpg",
    alt: "Placa eletrônica em close, com trilhas e componentes",
    span: "md:col-span-7",
    aspect: "aspect-[4/3] md:aspect-auto md:h-[26rem]",
    detail: {
      lead: "Automação de ponta a ponta da academia VE Gym, integrando atendimento ao cliente e processos internos com inteligência artificial.",
      points: [
        "Atendimento ao cliente integrado com inteligência artificial",
        "Processos internos da academia automatizados de ponta a ponta",
      ],
    },
  },
  {
    title: "Operação Tele Sena",
    tag: "Modernização de sistemas legados e serviços digitais",
    image: "/images/sistemas.jpg",
    alt: "Racks de servidores com cabos e luzes de operação",
    span: "md:col-span-5",
    aspect: "aspect-[4/3] md:aspect-auto md:h-[26rem]",
    detail: {
      lead: "Atualização e modernização dos sistemas legados da operação da Tele Sena e de outros serviços digitais.",
      points: [
        "Atualização dos sistemas legados da operação da Tele Sena",
        "Modernização de outros serviços digitais",
      ],
    },
  },
  {
    title: "Mídia Programática — US$ 5M",
    tag: "Escala em receita digital e aquisição com tráfego pago",
    image: "/images/exp-infra.jpg",
    alt: "Terra vista do espaço à noite, com cidades iluminadas",
    span: "md:col-span-5",
    aspect: "aspect-[4/3] md:aspect-auto md:h-[26rem]",
    detail: {
      lead: "US$ 5 milhões faturados na área de mídia programática.",
      points: [
        "US$ 5 milhões faturados em mídia programática",
        "Aquisição de clientes com tráfego pago, aliada a tecnologia e automação",
      ],
    },
  },
  {
    title: "Produtos Digitais & Experiências Interativas",
    tag: "White Label imobiliário e gravação com drone",
    image: "/images/imobiliaria.jpg",
    alt: "Torres corporativas vistas de baixo, em luz de fim de tarde",
    span: "md:col-span-7",
    aspect: "aspect-[4/3] md:aspect-auto md:h-[26rem]",
    detail: {
      lead: "Produtos digitais e experiências interativas no ar, com posicionamento visual e gravação com drone.",
      points: [
        "Site White Label para imobiliária, com gravação com drone",
        "Vitrine interativa 3D de casa exclusiva, com captação aérea",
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
