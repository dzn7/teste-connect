// Site Configuration - Connect Porto
// Provedora de Internet Fibra Óptica - Baixo Parnaíba/PI

export interface SiteConfig {
  language: string;
  siteTitle: string;
  siteDescription: string;
}

export const siteConfig: SiteConfig = {
  language: "pt-BR",
  siteTitle: "Connect Porto - Internet Fibra Óptica | Baixo Parnaíba",
  siteDescription: "Internet fibra óptica de alta velocidade em Porto, Nossa Senhora dos Remédios, Barras, Miguel Alves e região. Planos a partir de 200Mb. Assine já!",
};

// Hero Section
export interface HeroConfig {
  backgroundText: string;
  heroImage: string;
  heroImageAlt: string;
  overlayText: string;
  brandName: string;
  navLinks: { label: string; href: string }[];
}

export const heroConfig: HeroConfig = {
  backgroundText: "CONECTE-SE",
  heroImage: "/mascote.png",
  heroImageAlt: "Mascote da Connect Porto",
  overlayText: "Fibra óptica de verdade no Baixo Parnaíba",
  brandName: "Connect Porto",
  navLinks: [
    { label: "Home", href: "#home" },
    { label: "Planos", href: "#planos" },
    { label: "Tecnologia", href: "#tecnologia" },
    { label: "Cobertura", href: "#cobertura" },
    { label: "Contato", href: "#contato" },
  ],
};

// Intro Grid Section - Benefícios
export interface IntroBenefit {
  iconName: string;
  title: string;
  description: string;
}

export interface IntroGridConfig {
  subtitle: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  benefits: IntroBenefit[];
  accentText: string;
}

export const introGridConfig: IntroGridConfig = {
  subtitle: "Conexão Connect",
  titleLine1: "Internet com",
  titleLine2: "identidade local",
  description: "Experiência premium com estabilidade real para casa, trabalho e entretenimento. Tudo desenhado para a rotina do Baixo Parnaíba.",
  benefits: [
    {
      iconName: "Wifi",
      title: "Cobertura Wi-Fi forte",
      description: "Sinal estável em todos os ambientes com instalação técnica otimizada.",
    },
    {
      iconName: "ShieldCheck",
      title: "Estabilidade e proteção",
      description: "Rede com monitoramento contínuo e suporte humano rápido quando você precisa.",
    },
    {
      iconName: "Rocket",
      title: "Performance sem travas",
      description: "Baixa latência e velocidade alta para estudar, jogar e trabalhar com fluidez.",
    },
  ],
  accentText: "Mais de 2.000 famílias conectadas com padrão Connect",
};

// Featured Projects Section - Planos
export interface Project {
  id: number;
  title: string;
  category: string;
  year: string;
  description: string;
  includedApps?: string[];
}

export interface FeaturedProjectsConfig {
  subtitle: string;
  titleRegular: string;
  titleItalic: string;
  viewAllText: string;
  viewAllHref: string;
  viewProjectText: string;
  projects: Project[];
}

export const featuredProjectsConfig: FeaturedProjectsConfig = {
  subtitle: "Nossos Planos",
  /*titleRegular: "Planos Connect",*/
  titleItalic: "Planos Connect",
  viewAllText: "Atendimento comercial",
  viewAllHref: "#planos",
  viewProjectText: "Assinar agora",
  projects: [
    {
      id: 1,
      title: "Plano 700 Mega",
      category: "Residencial",
      year: "R$ 89,90/mês",
      description: "Plano equilibrado para casa conectada, estudo, reuniões e streaming diário com folga.",
    },
    {
      id: 2,
      title: "Plano 800 Mega",
      category: "Família Plus",
      year: "R$ 99,90/mês",
      description: "Mais performance para múltiplas telas, chamadas em alta qualidade e rotina intensa.",
    },
    {
      id: 3,
      title: "Plano 900 Mega",
      category: "Premium",
      year: "R$ 109,90/mês",
      description: "Experiência máxima da Connect para quem quer velocidade alta e constância o dia inteiro.",
      includedApps: ["paramount", "watch"],
    },
  ],
};

// Services Section - Nossos Serviços
export interface ServiceItem {
  iconName: string;
  title: string;
  description: string;
}

export interface ServicesConfig {
  subtitle: string;
  titleLine1: string;
  titleLine2Italic: string;
  description: string;
  services: ServiceItem[];
}

export const servicesConfig: ServicesConfig = {
  subtitle: "O que oferecemos",
  titleLine1: "Soluções completas",
  titleLine2Italic: "em conectividade",
  description: "Além da internet residencial, oferecemos soluções personalizadas para empresas, condomínios e órgãos públicos. Conectividade de ponta a ponta.",
  services: [
    {
      iconName: "Wifi",
      title: "Internet Residencial",
      description: "Planos de 200Mb a 1Gb para sua casa. Instalação gratuita e suporte 24h.",
    },
    {
      iconName: "Building",
      title: "Internet Empresarial",
      description: "Soluções dedicadas com IP fixo, SLA garantido e atendimento prioritário.",
    },
    {
      iconName: "Users",
      title: "Condomínios",
      description: "Projetos personalizados para condomínios residenciais e comerciais.",
    },
    {
      iconName: "Headphones",
      title: "Suporte Técnico",
      description: "Atendimento humano e especializado. Resolução rápida de problemas.",
    },
  ],
};

// Why Choose Me Section - Por que escolher Connect Porto
export interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

export interface FeatureCard {
  image: string;
  imageAlt: string;
  title: string;
  description: string;
}

export interface WhyChooseMeConfig {
  subtitle: string;
  titleRegular: string;
  titleItalic: string;
  statsLabel: string;
  stats: StatItem[];
  featureCards: FeatureCard[];
  wideImage: string;
  wideImageAlt: string;
  wideTitle: string;
  wideDescription: string;
}

export const whyChooseMeConfig: WhyChooseMeConfig = {
  subtitle: "Por nos escolher",
  titleRegular: "A melhor internet",
  titleItalic: "da região",
  statsLabel: "Nossos números",
  stats: [
    { value: 2000, suffix: "+", label: "Clientes satisfeitos" },
    { value: 99, suffix: "%", label: "Uptime garantido" },
    { value: 6, suffix: "", label: "Cidades atendidas" },
    { value: 24, suffix: "h", label: "Suporte disponível" },
  ],
  featureCards: [
    {
      image: "/feature-suporte.jpg",
      imageAlt: "Técnico de suporte Connect Porto",
      title: "Suporte local",
      description: "Nossa equipe é da região e conhece as necessidades da nossa comunidade. Atendimento humano e personalizado.",
    },
    {
      image: "/feature-equipamentos.jpg",
      imageAlt: "Equipamentos de última geração",
      title: "Tecnologia de ponta",
      description: "Utilizamos equipamentos das melhores marcas do mercado para garantir estabilidade e performance.",
    },
  ],
  wideImage: "/wide-cidade.jpg",
  wideImageAlt: "Vista panorâmica da região do Baixo Parnaíba",
  wideTitle: "Cobertura regional",
  wideDescription: "Presente em Porto, Nossa Senhora dos Remédios, Barras, Miguel Alves, Campo Largo e municípios vizinhos.",
};

// Testimonials Section - Depoimentos
export interface Testimonial {
  id: number;
  name: string;
  role: string;
  image: string;
  quote: string;
}

export interface TestimonialsConfig {
  subtitle: string;
  titleRegular: string;
  titleItalic: string;
  testimonials: Testimonial[];
}

export const testimonialsConfig: TestimonialsConfig = {
  subtitle: "Depoimentos",
  titleRegular: "O que nossos",
  titleItalic: "clientes dizem",
  testimonials: [
    {
      id: 1,
      name: "Maria Santos",
      role: "Porto - PI",
      image: "/testimonial-1.jpg",
      quote: "Finalmente uma internet que funciona! Trabalho de home office e preciso de estabilidade. A Connect Porto entrega isso e muito mais. Suporte sempre disponível.",
    },
    {
      id: 2,
      name: "João Pereira",
      role: "N. S. dos Remédios - PI",
      image: "/testimonial-2.jpg",
      quote: "Meu mercadinho nunca funcionou tão bem. O sistema de vendas online, o Pix, tudo rápido e sem travar. Recomendo para todos os comerciantes da região.",
    },
    {
      id: 3,
      name: "Ana Luiza",
      role: "Barras - PI",
      image: "/testimonial-3.jpg",
      quote: "Estudo EAD e preciso de internet boa para as aulas online. Desde que mudei para Connect Porto, nunca mais perdi uma aula por problemas de conexão.",
    },
  ],
};

// FAQ Section - Perguntas Frequentes
export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface FAQConfig {
  subtitle: string;
  titleRegular: string;
  titleItalic: string;
  ctaText: string;
  ctaButtonText: string;
  ctaHref: string;
  faqs: FAQItem[];
}

export const faqConfig: FAQConfig = {
  subtitle: "Dúvidas frequentes",
  titleRegular: "Perguntas",
  titleItalic: "e respostas",
  ctaText: "Ainda tem dúvidas?",
  ctaButtonText: "Fale conosco",
  ctaHref: "#contato",
  faqs: [
    {
      id: "1",
      question: "Como faço para contratar um plano?",
      answer: "É muito simples! Você pode nos ligar no (86) 99999-9999, enviar uma mensagem pelo WhatsApp, preencher o formulário de contato em nosso site ou visitar nossa loja física em Porto. Nossa equipe fará uma consulta de viabilidade e agendará a instalação.",
    },
    {
      id: "2",
      question: "Quanto tempo leva a instalação?",
      answer: "Após a confirmação da viabilidade técnica, a instalação é realizada em até 48 horas úteis. Em muitos casos, conseguimos instalar no mesmo dia! A instalação é gratuita em todos os nossos planos.",
    },
    {
      id: "3",
      question: "A velocidade é real?",
      answer: "Sim! Trabalhamos com fibra óptica de verdade, o que garante a velocidade contratada tanto para download quanto para upload. Você pode fazer testes de velocidade a qualquer momento para conferir.",
    },
    {
      id: "4",
      question: "Posso mudar de plano depois?",
      answer: "Com certeza! Você pode fazer upgrade ou downgrade do seu plano a qualquer momento, sem multa ou taxa de migração. A mudança entra em vigor em até 24 horas.",
    },
    {
      id: "5",
      question: "Como funciona o suporte técnico?",
      answer: "Nosso suporte está disponível 24 horas por dia, 7 dias por semana. Você pode nos contatar por telefone, WhatsApp ou e-mail. Para problemas que necessitem visita técnica, atendemos em até 4 horas em horário comercial.",
    },
    {
      id: "6",
      question: "Quais cidades vocês atendem?",
      answer: "Atualmente atendemos Porto, Nossa Senhora dos Remédios, Barras, Miguel Alves, Campo Largo e municípios vizinhos do Baixo Parnaíba. Consulte a disponibilidade no seu endereço através do nosso site ou pelo WhatsApp.",
    },
    {
      id: "7",
      question: "Tem fidelidade ou multa de cancelamento?",
      answer: "Não trabalhamos com fidelidade! Você pode cancelar quando quiser, sem pagar multa. Nosso compromisso é oferecer um serviço de qualidade que faça você querer ficar.",
    },
  ],
};

// Footer Section
export interface SocialLink {
  iconName: string;
  href: string;
  label: string;
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterConfig {
  logoText: string;
  contactLabel: string;
  email: string;
  locationText: string;
  navigationLabel: string;
  navLinks: FooterLink[];
  socialLabel: string;
  socialLinks: SocialLink[];
  tagline: string;
  copyright: string;
  bottomLinks: FooterLink[];
}

export const footerConfig: FooterConfig = {
  logoText: "CONNECT",
  contactLabel: "Fale conosco",
  email: "contato@connectporto.com.br",
  locationText: "Av. Principal, 123 - Centro\nPorto - PI, 64250-000",
  navigationLabel: "Navegação",
  navLinks: [
    { label: "Home", href: "#home" },
    { label: "Planos", href: "#planos" },
    { label: "Tecnologia", href: "#tecnologia" },
    { label: "Cobertura", href: "#cobertura" },
    { label: "Contato", href: "#contato" },
    { label: "Sobre nós", href: "#sobre" },
  ],
  socialLabel: "Redes sociais",
  socialLinks: [
    { iconName: "Instagram", href: "https://instagram.com/connectporto", label: "Instagram" },
    { iconName: "Facebook", href: "https://facebook.com/connectporto", label: "Facebook" },
    { iconName: "Phone", href: "https://wa.me/86999999999", label: "WhatsApp" },
  ],
  tagline: "Conectando o Baixo Parnaíba\ncom fibra óptica de verdade",
  copyright: "© 2024 Connect Porto. Todos os direitos reservados.",
  bottomLinks: [
    { label: "Política de Privacidade", href: "#" },
    { label: "Termos de Uso", href: "#" },
  ],
};
