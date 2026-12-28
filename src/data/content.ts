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
  };
};

export const PROJECTS: Project[] = [
  {
    title: "Site White Label · Imobiliária",
    tag: "Posicionamento B2B + gravação com drone",
    image: "/images/imobiliaria.jpg",
    alt: "Torres corporativas vistas de baixo, em luz de fim de tarde",
    span: "md:col-span-7",
    aspect: "aspect-[4/3]",
    href: "https://whitelabel-imobiliaria-deviego.vercel.app",
  },
  {
    title: "Vitrine Interativa 3D · Casa Exclusiva",
    tag: "Tour 3D, planta interativa e captação aérea com drone",
    image: "/images/casa.jpg",
    alt: "Casa contemporânea com fachada escura, madeira e jardim",
    span: "md:col-span-5",
    aspect: "aspect-[4/3] md:aspect-[3/4]",
    href: "https://whitelabel-casa-deviego.vercel.app",
  },
  {
    title: "Automação com IA & Processos",
    tag: "Fluxos inteligentes, atendimento e operações integradas",
    image: "/images/automacao.jpg",
    alt: "Placa eletrônica em close, com trilhas e componentes",
    span: "md:col-span-5",
    aspect: "aspect-[4/3] md:aspect-[3/4]",
    detail: {
      lead: "A automação entra na rotina que a empresa já tem: leads, atendimento e tarefas que hoje dependem de alguém lembrar.",
      points: [
        "Triagem de leads e respostas nos canais que o time já usa",
        "Rotinas comerciais que seguem o processo da empresa",
        "Integração entre atendimento, agenda e o próximo passo da venda",
      ],
    },
  },
  {
    title: "Sistemas de Ponta & Painéis Internos",
    tag: "Software sob medida, gestão comercial e PDV",
    image: "/images/sistemas.jpg",
    alt: "Racks de servidores com cabos e luzes de operação",
    span: "md:col-span-7",
    aspect: "aspect-[4/3]",
    detail: {
      lead: "Software desenhado para a operação real: painel, PDV e gestão comercial no mesmo fluxo.",
      points: [
        "Plataformas web e painéis administrativos sob medida",
        "PDV e gestão comercial alinhados ao jeito que a equipe trabalha",
        "Integrações entre as ferramentas que a empresa já usa",
      ],
    },
  },
];

export const SERVICES = [
  {
    title: "Automação com Inteligência Artificial",
    text: "Agentes, triagem de leads, rotinas comerciais e atendimento conectado aos canais da empresa.",
    image: "/images/automacao.jpg",
    alt: "Detalhe de uma placa eletrônica usada como metáfora de automação",
  },
  {
    title: "Sistemas de Ponta Sob Medida",
    text: "Plataformas web, painéis administrativos, PDV e integrações entre ferramentas sem planilhas travadas.",
    image: "/images/svc-sistemas.jpg",
    alt: "Close de uma placa de circuito com processador",
  },
  {
    title: "Sites de Alto Padrão & Produtos White Label",
    text: "Páginas rápidas, responsivas e prontas para posicionar sua marca e converter contatos qualificados.",
    image: "/images/svc-sites.jpg",
    alt: "Casa contemporânea de alto padrão com piscina e fachada clara",
  },
  {
    title: "Gravação com Drone Integrada",
    text: "Captação aérea de fachadas, empreendimentos e operações para elevar a percepção de valor direto no site.",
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

export const PILLARS = [
  {
    title: "IA Aplicada",
    text: "Automação prática integrada ao fluxo real da empresa.",
  },
  {
    title: "Sistemas de Ponta",
    text: "Arquitetura moderna, rápida e preparada para crescer.",
  },
  {
    title: "Entrega Ponta a Ponta",
    text: "Do código ao posicionamento visual, incluindo gravação com drone.",
  },
] as const;

export const MARQUEE_PHRASE = "DEVIEGO SERVIÇOS • IA & SISTEMAS DE PONTA • ";
