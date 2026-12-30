export type Locale = "pt" | "en";

export type Project = {
  name: string;
  description: string;
  stack: string;
  url: string;
  codeUrl: string;
  codeLabel: string;
  image: string;
  imageAlt: string;
};

export type CareerItem = {
  year: string;
  role: string;
  org: string;
  desc: string;
};

export type Certification = {
  title: string;
  issuer: string;
  year: string;
  image: string;
};

export type Fact = {
  label: string;
  value: string;
};

export type Content = {
  locale: Locale;
  htmlLang: string;
  meta: {
    title: string;
    description: string;
    ogLocale: string;
  };
  nav: {
    skip: string;
    brandAria: string;
    mainAria: string;
    menuAria: string;
    menuOpen: string;
    menuClose: string;
    backToTop: string;
    themeLight: string;
    themeDark: string;
    localeLabel: string;
    localeHref: string;
    localeAria: string;
    localeTitle: string;
    links: { label: string; href: string }[];
  };
  hero: {
    status: string;
    name: string;
    role: string;
    scroll: string;
    descriptionBefore: string;
    descriptionStrong: string;
    descriptionAfter: string;
    ctaPrimary: string;
    ctaSecondary: string;
    ctaCv: string;
    cvHref: string;
    portraitAlt: string;
    githubLabel: string;
    linkedinLabel: string;
  };
  work: {
    id: string;
    title: string;
    lead: string;
    projects: Project[];
    openLabel: (name: string) => string;
    codeAriaLabel: (name: string) => string;
  };
  about: {
    id: string;
    title: string;
    lead: string;
    statement: string;
    paragraphs: string[];
    facts: Fact[];
    portraitAlt: string;
  };
  stack: {
    id: string;
    label: string;
    pauseLabel: string;
    resumeLabel: string;
    items: string[];
  };
  career: {
    id: string;
    title: string;
    lead: string;
    items: CareerItem[];
  };
  certifications: {
    id: string;
    title: string;
    lead: string;
    prevLabel: string;
    nextLabel: string;
    items: Certification[];
  };
  contact: {
    id: string;
    title: string;
    note: string;
    email: string;
    ctaPrimary: string;
    ctaGithub: string;
    ctaEmail: string;
    links: { label: string; href: string }[];
  };
  footer: {
    role: string;
    builtWith: string;
  };
}

const certificationsPt: Certification[] = [
  { title: "Anthropic Claude 101", issuer: "Anthropic", year: "2026", image: "assets/certifications/FM-Claude101.webp" },
  { title: "AWS Cloud Practitioner", issuer: "Amazon Web Services (AWS)", year: "2026", image: "assets/certifications/FM-AWS.webp" },
  { title: "CISCO Introdução à Segurança Cibernética", issuer: "CISCO", year: "2026", image: "assets/certifications/FM-Introduction-To-Cybersecurity.webp" },
  { title: "IBM Fundamentos de Computação em Nuvem", issuer: "IBM", year: "2026", image: "assets/certifications/FM-Cloud-Computing-Fundamentals.webp" },
  { title: "IBM Fundamentos de Tecnologia da Informação", issuer: "IBM", year: "2026", image: "assets/certifications/FM-Information-Technology-Fundamentals.webp" },
  { title: "Laravel", issuer: "Udemy", year: "2026", image: "assets/certifications/FM-LARAVEL.webp" },
  { title: "PHP", issuer: "Udemy", year: "2026", image: "assets/certifications/FM-PHP.webp" },
  { title: "Clean Code", issuer: "Rocketseat", year: "2025", image: "assets/certifications/FM-CleanCode.webp" },
  { title: "JavaScript Algoritmos", issuer: "FreeCodeCamp", year: "2024", image: "assets/certifications/FM-JavaScript-Algoritmos.webp" },
  { title: "TypeScript", issuer: "Dio", year: "2024", image: "assets/certifications/FM-TypeScript.webp" },
  { title: "Desenvolvimento Front-end", issuer: "FreeCodeCamp", year: "2023", image: "assets/certifications/FM-FrontEndDevelopment.webp" },
  { title: "Desenvolvimento Front-end", issuer: "Unopar", year: "2023", image: "assets/certifications/FM-FrameworkFrontEnd.webp" },
];



export const pt: Content = {
  locale: "pt",
  htmlLang: "pt-BR",
  meta: {
    title: "Felipe Melo Gomes | Portfólio",
    description: "Portfólio de Felipe Melo Gomes, desenvolvedor full-stack.",
    ogLocale: "pt_BR",
  },
  nav: {
    skip: "Pular para o conteúdo",
    brandAria: "Felipe Melo Gomes, início",
    mainAria: "Navegação principal",
    menuAria: "Menu móvel",
    menuOpen: "Abrir menu",
    menuClose: "Fechar menu",
    backToTop: "Voltar ao início",
    themeLight: "Ativar tema claro",
    themeDark: "Ativar tema escuro",
    localeLabel: "EN",
    localeHref: "/en/",
    localeAria: "Switch to English",
    localeTitle: "English",
    links: [
      { label: "Início", href: "#home" },
      { label: "Projetos", href: "#work" },
      { label: "Sobre", href: "#about" },
      { label: "Carreira", href: "#carreira" },
      { label: "Certificações", href: "#certifications" },
      { label: "Contato", href: "#contact" },
    ],
  },
  hero: {
    status: "Disponível para vagas full-stack remotas",
    name: "Felipe Melo Gomes",
    role: "Desenvolvedor Full-Stack",
    scroll: "Role para ver os projetos",
    descriptionBefore: "Construo produtos web completos, do banco de dados à interface. Trabalho com ",
    descriptionStrong: "React, Next.js, TypeScript e Laravel",
    descriptionAfter: ", com foco em código limpo e entrega de valor real.",
    ctaPrimary: "Ver projetos",
    ctaSecondary: "Falar comigo",
    ctaCv: "Baixar currículo",
    cvHref: "assets/curriculo/FelipeMeloGomes_FullStackDeveloper_PT.pdf",
    portraitAlt: "Retrato de Felipe Melo Gomes",
    githubLabel: "GitHub",
    linkedinLabel: "LinkedIn",
  },
  work: {
    id: "work",
    title: "Projetos",
    lead: "Produtos full-stack e ferramentas em produção, do modelo de dados ao deploy.",
    openLabel: (name) => `Abrir ${name}`,
    codeAriaLabel: (name) => `Ver código de ${name}`,
    projects: [
      {
        name: "FM Blog",
        description: "Plataforma de blog full-stack com autenticação, editor rich text e comentários em tempo real.",
        stack: "React, TypeScript, Firebase, Chakra UI e Tailwind CSS",
        url: "https://fm-blog.vercel.app/",
        codeUrl: "https://github.com/FelipeMeloGomes/FM_Blog",
        codeLabel: "Ver código",
        image: "assets/img/projects/FM-Blog.webp",
        imageAlt: "Interface do projeto FM Blog",
      },
      {
        name: "FM Shop",
        description: "E-commerce pronto para produção com checkout Stripe, CMS headless e autenticação integrada.",
        stack: "Next.js, Stripe, Shadcn-ui, TypeScript, Tailwind CSS, Vercel e Vitest",
        url: "https://fm-ecommerce-jade.vercel.app/",
        codeUrl: "https://github.com/FelipeMeloGomes/FM_Ecommerce",
        codeLabel: "Ver código",
        image: "assets/img/projects/FM-Shop.webp",
        imageAlt: "Interface do projeto FM Shop",
      },
      {
        name: "FM Optimize",
        description: "Aplicativo desktop para Windows com scripts de otimização, limpeza e rede, atualização automática e IPC validada com Zod.",
        stack: "Electron, React, TypeScript, Tailwind CSS, PowerShell, Otimização e Desempenho",
        url: "https://fmoptimize.vercel.app",
        codeUrl: "https://github.com/FelipeMeloGomes/FM_Optimization",
        codeLabel: "Ver código",
        image: "assets/img/projects/FM-Optimize.webp",
        imageAlt: "Projeto FM Optimize",
      },
    ],
  },
  about: {
    id: "about",
    title: "Sobre",
    lead: "Menos ruído, mais clareza. Interfaces calmas para sistemas que precisam funcionar todos os dias.",
    statement: "Código limpo, interfaces calmas e sistemas que resolvem problemas reais.",
    paragraphs: [
      "Trabalho em todo o stack: React, Next.js, TypeScript e Laravel. Na Nucleogov, construí um dashboard que substituiu planilhas manuais em mais de 200 municípios.",
      "Tecnólogo em Análise e Desenvolvimento de Sistemas e pós-graduado em Desenvolvimento Fullstack. Estou sempre estudando arquitetura, algoritmos e a próxima ferramenta que faz diferença.",
    ],
    facts: [
      { label: "Formação", value: "ADS (UNOPAR) e pós-graduação em Desenvolvimento Fullstack" },
      { label: "Lendo agora", value: "Arquitetura Limpa, de Robert C. Martin" },
      { label: "Foco", value: "Produtos web full-stack, do dado à interface" },
    ],
    portraitAlt: "Retrato de Felipe Melo Gomes",
  },
  stack: {
    id: "stack",
    label: "Tecnologias",
    pauseLabel: "Pausar carrossel de tecnologias",
    resumeLabel: "Retomar carrossel de tecnologias",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "PHP",
      "Laravel",
      "Node.js",
      "PostgreSQL",
      "MySQL",
      "Python",
      "Git",
      "GitHub",
      "Docker",
      "Linux",
      "Figma",
      "GitHub Actions",
      "AWS",
      "React Native",
      "Supabase",
      "Firebase",
      "Electron",
      "Jest",
      "Vite",
    ],
  },
  career: {
    id: "carreira",
    title: "Carreira",
    lead: "Experiências e formação, da graduação à atuação em produto e freelance.",
    items: [
      {
        year: "06/2025 - 11/2025",
        role: "Desenvolvedor Full-Stack Júnior",
        org: "Nucleogov Assessoria e Tecnologia · Remoto",
        desc: "Sistemas de transparência pública usados por mais de 200 municípios em 4 estados - NucleoGov, Nexlegis, Leis Digitais e Diário Oficial. Dashboard centralizando dados antes dispersos em planilhas, web scraping em Python reduzindo semanas de trabalho manual para minutos, CI/CD com GitHub Actions e AWS EC2, APIs REST em Laravel, interfaces em Next.js e TypeScript e testes automatizados com Pest.",
      },
      {
        year: "10/2024 - 03/2025",
        role: "Desenvolvedor Full-Stack Júnior",
        org: "Freelancer · Remoto",
        desc: "Aplicativo Android completo com React Native, TypeScript e Supabase, conduzido do protótipo ao deploy, com arquitetura limpa, versionamento Git e práticas ágeis.",
      },
      {
        year: "06/2024 - 10/2024",
        role: "Desenvolvedor Front-End",
        org: "Código Certo · Remoto",
        desc: "Landing pages e interfaces responsivas com HTML, CSS e JavaScript, mentoria de iniciantes em programação e colaboração com designers e desenvolvedores backend usando Git e Kanban.",
      },
      {
        year: "2024",
        role: "Pós-graduação em Desenvolvimento Front-End e Back-End",
        org: "UNOPAR",
        desc: "Duas especializações concluídas em 2024, cobrindo interfaces modernas, APIs REST, modelagem de banco de dados e arquitetura de software.",
      },
      {
        year: "2023",
        role: "Tecnólogo em Análise e Desenvolvimento de Sistemas",
        org: "UNOPAR",
        desc: "Formação superior concluída em 2023, com estruturas de dados, engenharia de software, banco de dados e desenvolvimento web.",
      },
    ],
  },
  certifications: {
    id: "certifications",
    title: "Certificações",
    lead: "Doze certificados concluídos entre 2023 e 2026, de fundamentos de front-end a cloud, segurança e código limpo.",
    prevLabel: "Certificação anterior",
    nextLabel: "Próxima certificação",
    items: certificationsPt,
  },
  contact: {
    id: "contact",
    title: "Vamos construir algo que funcione.",
    note: "Aberto a oportunidades full-stack e projetos freelance.",
    email: "felipemelogomes36@gmail.com",
    ctaPrimary: "Falar comigo",
    ctaGithub: "Ver GitHub",
    ctaEmail: "E-mail",
    links: [
      { label: "GitHub", href: "https://github.com/FelipeMeloGomes" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/felipemelog/" },
    ],
  },
  footer: {
    role: "Desenvolvedor full-stack",
    builtWith: "Feito com React, TypeScript e shadcn/ui",
  },
};



