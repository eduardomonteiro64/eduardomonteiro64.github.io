(() => {
  const TRANSLATIONS = {
    en: {
      pageTitle: "Eduardo Siqueira — Senior Full Stack Engineer",
      skipToContent: "Skip to content",
      "nav.experience": "Experience",
      "nav.projects": "Projects",
      "nav.skills": "Skills",
      "nav.education": "Education",
      "nav.contact": "Contact",
      "theme.toDark": "Switch to dark theme",
      "theme.toLight": "Switch to light theme",
      "hero.subtitle": "Senior Full Stack Engineer",
      "hero.lead":
        "Senior Full Stack Engineer with 8+ years of experience developing and modernizing enterprise web applications, APIs, and microservices. Proficient in PHP/Laravel, Node.js, TypeScript, Java, Vue.js, React, SQL/NoSQL databases, and AWS. Focused on ERP integrations, software architecture, automated testing, and technical leadership.",
      "hero.ctaProjects": "View Projects",
      "hero.ctaContact": "Contact Me",
      "hero.location": "São Paulo, Brazil",
      "metrics.yearsUnit": "yrs",
      "metrics.experience": "Enterprise full-stack engineering",
      "metrics.students": "Students/yr on Matrícula",
      "metrics.failures": "Fewer ERP integration failures",
      "metrics.engineers": "Monthly active engineers (Natura &Co)",
      "experience.title": "Experience",
      "experience.subtitle": "SysMap Solutions · São Paulo, Brazil · Sep 2018 – Dec 2026",
      "exp.bernoulli.period": "Apr 2024 – Dec 2026",
      "exp.bernoulli.client": "Client: Grupo Bernoulli",
      "exp.bernoulli.project": "Project: Matrícula",
      "exp.bernoulli.role": "Senior Full Stack Developer",
      "exp.bernoulli.b1":
        "Worked on the Matrícula platform, serving an educational group with approximately 300,000 students per year.",
      "exp.bernoulli.b2":
        "Led the full-stack redesign and refactoring of the platform in PHP, Laravel, and Vue.js, improving maintainability, performance, and usability.",
      "exp.bernoulli.b3":
        "Architected and built TypeScript microservices for TOTVS ERP integration, including student synchronization and installment generation, reducing failures by 90%.",
      "exp.bernoulli.b4":
        "Built Vue.js and TypeScript interfaces for enrollment flows and applied test-driven development (TDD) practices with Jest.",
      "exp.bernoulli.b5":
        "Led code reviews, established architectural standards, and mentored junior and mid-level developers.",
      "exp.natura.period": "Dec 2021 – Apr 2024",
      "exp.natura.client": "Client: Natura &Co",
      "exp.natura.project": "Project: Amazônia",
      "exp.natura.role": "Mid-Level Developer",
      "exp.natura.b1":
        "Worked on a corporate DevOps platform used by roughly 1,000 monthly active engineers and 100 daily active users at Natura &Co.",
      "exp.natura.b2":
        "Developed React web interfaces integrated with AWS services for infrastructure provisioning and monitoring.",
      "exp.natura.b3":
        "Migrated around 15 operational screens from Material UI (MUI) to AWS Cloudscape, including management interfaces for Amazon S3, AWS Lambda, and Parameter Store.",
      "exp.natura.b4":
        "Served as lead front-end developer, reviewed code, and collaborated with SRE teams to create self-service modules.",
      "exp.superbid.period": "Apr 2020 – Nov 2021",
      "exp.superbid.client": "Client: Superbid",
      "exp.superbid.project": "Project: Marketplace",
      "exp.superbid.role": "Junior Developer",
      "exp.superbid.b1":
        "Built and maintained core modules of the Superbid Marketplace platform using React within a multidisciplinary agile team.",
      "exp.superbid.b2":
        "Implemented responsive features focused on usability, cross-browser compatibility, and performance.",
      "exp.superbid.b3":
        "Implemented DataLayer event tracking for user behavior analysis and technical SEO optimizations.",
      "exp.nextel.period": "Sep 2018 – Mar 2020",
      "exp.nextel.client": "Client: Nextel",
      "exp.nextel.project": "Project: Bolt",
      "exp.nextel.role": "Trainee Developer",
      "exp.nextel.b1":
        "Contributed to project Bolt, a SIM Card sales and activation system built on SysMap's proprietary Quarks platform.",
      "exp.nextel.b2":
        "Modeled and automated telecommunications provisioning workflows using Camunda BPMN.",
      "exp.nextel.b3":
        "Developed Java (POJO) microservices and REST APIs for external gateways; investigated integration failures and supported API design with senior engineers.",
      "projects.title": "Selected Projects",
      "projects.subtitle":
        "Open-source utilities, academic capstone work, and full-stack experiments from GitHub.",
      "projects.filterAll": "All",
      "projects.filterFullstack": "Full Stack",
      "projects.filterFrontend": "Front-end",
      "projects.filterTools": "Native & Backend",
      "projects.browseAll": "Browse all repositories on GitHub",
      "proj.quantogasto.category": "Featured Project · Full Stack",
      "proj.quantogasto.desc":
        "End-to-end encrypted, fast, offline-first personal finance and expense tracking web app (PWA) with customizable themes and cloud sync.",
      "proj.battery.category": "Native & Backend",
      "proj.battery.desc":
        "Lightweight, modern flat battery monitor for the macOS menu bar with real-time telemetry, Dynamic and Monochrome modes, and native SF Pro typography.",
      "proj.portfolio.category": "Front-end",
      "proj.portfolio.title": "Personal Portfolio & Resume",
      "proj.portfolio.desc":
        "Bilingual (EN/PT-BR) portfolio and interactive resume built with semantic HTML5, modern CSS (light-dark(), scroll-driven animations), and zero-dependency JavaScript on GitHub Pages.",
      "proj.consultorio.category": "Full Stack",
      "proj.consultorio.title": "Consultório — Clinic Management",
      "proj.consultorio.desc":
        "Capstone project (TCC) for FATEC Rubens Lara — a full-stack medical clinic management platform pairing a Node.js REST API with a React front-end.",
      "proj.javaoop.category": "Native & Backend",
      "proj.javaoop.title": "Java OOP Collection",
      "proj.javaoop.desc":
        "Curated object-oriented programming exercises and problem sets implemented in Java during Systems Analysis and Development studies at FATEC.",
      "proj.todo.category": "Full Stack",
      "proj.todo.desc":
        "Task management application pairing a Node.js, Express, and MongoDB REST API with both standard React (Ant Design) and Redux front-end implementations.",
      "proj.calc.category": "Front-end",
      "proj.calc.desc":
        "Interactive calculator built in React with clean component architecture and responsive state management.",
      "links.github": "GitHub",
      "links.liveSite": "Live Site",
      "links.visitSite": "Visit Website",
      "links.frontend": "Frontend",
      "links.backend": "Backend",
      "skills.title": "Technical Skills",
      "skills.subtitle":
        "Languages, frameworks, cloud infrastructure, and engineering practices used in production.",
      "skills.languages": "Languages",
      "skills.frontend": "Front-end",
      "skills.backend": "Back-end & Architecture",
      "skills.databases": "Databases",
      "skills.cloud": "Cloud & DevOps",
      "skills.testing": "Testing & Practices",
      "edu.title": "Education & Languages",
      "edu.academic": "Education",
      "edu.fatec.date": "Dec 2019",
      "edu.fatec.degree": "Technology in Systems Analysis and Development",
      "edu.etec.degree": "IT Technician",
      "edu.languagesHeading": "Languages",
      "lang.pt.name": "Portuguese",
      "lang.pt.level": "Native",
      "lang.en.name": "English",
      "lang.en.level": "B2 · Upper-Intermediate",
      "lang.es.name": "Spanish",
      "lang.es.level": "Technical Reading",
      "contact.title": "Let's work together",
      "contact.lead":
        "Open to senior engineering roles, architecture consulting, and technical collaboration.",
      "contact.copyEmail": "Copy email",
      "contact.copied": "Copied to clipboard",
      "contact.phoneLabel": "Phone",
      "contact.locationLabel": "Location",
      "footer.backToTop": "Back to top ↑",
    },
    pt: {
      pageTitle: "Eduardo Siqueira — Desenvolvedor Full Stack Sênior",
      skipToContent: "Ir para o conteúdo",
      "nav.experience": "Experiência",
      "nav.projects": "Projetos",
      "nav.skills": "Competências",
      "nav.education": "Formação",
      "nav.contact": "Contato",
      "theme.toDark": "Alternar para tema escuro",
      "theme.toLight": "Alternar para tema claro",
      "hero.subtitle": "Desenvolvedor Full Stack Sênior",
      "hero.lead":
        "Desenvolvedor Full Stack Sênior com mais de 8 anos de experiência no desenvolvimento e na modernização de aplicações web corporativas, APIs e microsserviços. Experiência com PHP/Laravel, Node.js, TypeScript, Java, Vue.js, React, bancos de dados SQL/NoSQL e AWS. Atuação em integrações ERP, arquitetura de software, testes automatizados e liderança técnica.",
      "hero.ctaProjects": "Ver Projetos",
      "hero.ctaContact": "Entrar em Contato",
      "hero.location": "São Paulo, Brasil",
      "metrics.yearsUnit": "anos",
      "metrics.experience": "Engenharia full stack corporativa",
      "metrics.students": "Alunos/ano na plataforma Matrícula",
      "metrics.failures": "Redução de falhas na integração ERP",
      "metrics.engineers": "Engenheiros ativos/mês (Natura &Co)",
      "experience.title": "Experiência",
      "experience.subtitle": "SysMap Solutions · São Paulo, Brasil · Set 2018 – Dez 2026",
      "exp.bernoulli.period": "Abr 2024 – Dez 2026",
      "exp.bernoulli.client": "Cliente: Grupo Bernoulli",
      "exp.bernoulli.project": "Projeto: Matrícula",
      "exp.bernoulli.role": "Desenvolvedor Full Stack Sênior",
      "exp.bernoulli.b1":
        "Atuei na plataforma Matrícula, utilizada por um grupo educacional que atende cerca de 300 mil alunos por ano.",
      "exp.bernoulli.b2":
        "Liderei a reformulação e a refatoração full stack da plataforma em PHP, Laravel e Vue.js, melhorando manutenibilidade, desempenho e usabilidade.",
      "exp.bernoulli.b3":
        "Projetei e desenvolvi microsserviços em TypeScript para integração com o ERP TOTVS, incluindo sincronização de alunos e geração de parcelas, reduzindo em 90% as falhas.",
      "exp.bernoulli.b4":
        "Desenvolvi interfaces com Vue.js e TypeScript para fluxos de matrícula e apliquei práticas de desenvolvimento orientado a testes (TDD) com Jest.",
      "exp.bernoulli.b5":
        "Conduzi revisões de código, estabeleci padrões arquiteturais e ofereci mentoria a desenvolvedores juniores e plenos.",
      "exp.natura.period": "Dez 2021 – Abr 2024",
      "exp.natura.client": "Cliente: Natura &Co",
      "exp.natura.project": "Projeto: Amazônia",
      "exp.natura.role": "Desenvolvedor Pleno",
      "exp.natura.b1":
        "Atuei em uma plataforma corporativa de DevOps utilizada por cerca de 1.000 engenheiros ativos por mês e 100 usuários ativos por dia na Natura &Co.",
      "exp.natura.b2":
        "Desenvolvi interfaces web com React integradas a serviços AWS para provisionamento e monitoramento de infraestrutura.",
      "exp.natura.b3":
        "Migrei cerca de 15 telas operacionais de Material UI (MUI) para AWS Cloudscape, incluindo interfaces de gerenciamento do Amazon S3, AWS Lambda e Parameter Store.",
      "exp.natura.b4":
        "Atuei como principal desenvolvedor front-end, revisei código e colaborei com equipes de SRE na criação de módulos de autoatendimento.",
      "exp.superbid.period": "Abr 2020 – Nov 2021",
      "exp.superbid.client": "Cliente: Superbid",
      "exp.superbid.project": "Projeto: Marketplace",
      "exp.superbid.role": "Desenvolvedor Júnior",
      "exp.superbid.b1":
        "Desenvolvi e mantive módulos centrais da plataforma Superbid Marketplace com React, em uma equipe ágil multidisciplinar.",
      "exp.superbid.b2":
        "Implementei funcionalidades responsivas com foco em usabilidade, compatibilidade entre navegadores e desempenho.",
      "exp.superbid.b3":
        "Implementei rastreamento via DataLayer para análise de comportamento dos usuários e otimizações técnicas de SEO.",
      "exp.nextel.period": "Set 2018 – Mar 2020",
      "exp.nextel.client": "Cliente: Nextel",
      "exp.nextel.project": "Projeto: Bolt",
      "exp.nextel.role": "Desenvolvedor Trainee",
      "exp.nextel.b1":
        "Contribuí para o projeto Bolt, sistema de venda e ativação de SIM Cards desenvolvido na plataforma proprietária Quarks, da SysMap.",
      "exp.nextel.b2":
        "Modelei e automatizei fluxos de provisionamento de telecomunicações utilizando Camunda BPMN.",
      "exp.nextel.b3":
        "Desenvolvi microsserviços Java (POJO) e APIs REST para gateways externos; investiguei falhas de integração e apoiei o desenho de APIs com desenvolvedores seniores.",
      "projects.title": "Projetos Selecionados",
      "projects.subtitle":
        "Utilitários open source, TCC e experimentos full stack disponíveis no GitHub.",
      "projects.filterAll": "Todos",
      "projects.filterFullstack": "Full Stack",
      "projects.filterFrontend": "Front-end",
      "projects.filterTools": "Nativo & Back-end",
      "projects.browseAll": "Ver todos os repositórios no GitHub",
      "proj.quantogasto.category": "Projeto Principal · Full Stack",
      "proj.quantogasto.desc":
        "Aplicação web (PWA) de controle financeiro pessoal criptografada ponta a ponta, rápida e offline-first, com temas personalizáveis e sincronização em nuvem.",
      "proj.battery.category": "Nativo & Back-end",
      "proj.battery.desc":
        "Monitor de bateria leve e minimalista para a barra de menus do macOS com telemetria em tempo real, modos Dinâmico e Monocromático e tipografia nativa SF Pro.",
      "proj.portfolio.category": "Front-end",
      "proj.portfolio.title": "Portfólio Pessoal & Currículo",
      "proj.portfolio.desc":
        "Portfólio bilíngue (EN/PT-BR) e currículo interativo construído com HTML5 semântico, CSS moderno (light-dark(), animações controladas por scroll) e JavaScript puro no GitHub Pages.",
      "proj.consultorio.category": "Full Stack",
      "proj.consultorio.title": "Consultório — Gestão de Clínica",
      "proj.consultorio.desc":
        "TCC apresentado na FATEC Rubens Lara — plataforma full stack de gestão de consultório médico unindo API REST em Node.js e front-end em React.",
      "proj.javaoop.category": "Nativo & Back-end",
      "proj.javaoop.title": "Coleção Java POO",
      "proj.javaoop.desc":
        "Exercícios e listas de Programação Orientada a Objetos implementados em Java durante o curso de Análise e Desenvolvimento de Sistemas na FATEC.",
      "proj.todo.category": "Full Stack",
      "proj.todo.desc":
        "Aplicação de gerenciamento de tarefas integrando API REST em Node.js, Express e MongoDB com versões de front-end em React (Ant Design) e Redux.",
      "proj.calc.category": "Front-end",
      "proj.calc.desc":
        "Calculadora interativa construída em React com arquitetura de componentes limpa e gerenciamento de estado responsivo.",
      "links.github": "GitHub",
      "links.liveSite": "Ver site",
      "links.visitSite": "Acessar Site",
      "links.frontend": "Frontend",
      "links.backend": "Backend",
      "skills.title": "Competências Técnicas",
      "skills.subtitle":
        "Linguagens, frameworks, infraestrutura em nuvem e práticas de engenharia utilizadas em produção.",
      "skills.languages": "Linguagens",
      "skills.frontend": "Front-end",
      "skills.backend": "Back-end e Arquitetura",
      "skills.databases": "Bancos de Dados",
      "skills.cloud": "Cloud & DevOps",
      "skills.testing": "Testes e Práticas",
      "edu.title": "Formação e Idiomas",
      "edu.academic": "Formação",
      "edu.fatec.date": "Dez 2019",
      "edu.fatec.degree": "Tecnologia em Análise e Desenvolvimento de Sistemas",
      "edu.etec.degree": "Técnico em Informática",
      "edu.languagesHeading": "Idiomas",
      "lang.pt.name": "Português",
      "lang.pt.level": "Nativo",
      "lang.en.name": "Inglês",
      "lang.en.level": "B2 · Intermediário-avançado",
      "lang.es.name": "Espanhol",
      "lang.es.level": "Leitura técnica",
      "contact.title": "Vamos trabalhar juntos",
      "contact.lead":
        "Aberto a oportunidades de engenharia sênior, consultoria em arquitetura e colaboração técnica.",
      "contact.copyEmail": "Copiar e-mail",
      "contact.copied": "Copiado para a área de transferência",
      "contact.phoneLabel": "Telefone",
      "contact.locationLabel": "Localização",
      "footer.backToTop": "Voltar ao topo ↑",
    },
  };

  const COLOR_SCHEME_KEY = "color-scheme";
  const LANG_KEY = "lang";
  const metaScheme = document.querySelector('meta[name="color-scheme"]');
  const themeToggle = document.getElementById("theme-toggle");
  const langButtons = document.querySelectorAll(".lang-btn");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  const copyEmailBtn = document.getElementById("copy-email");
  const copyStatus = document.getElementById("copy-status");

  let currentLang = "en";

  function readStorage(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function writeStorage(key, value) {
    try {
      if (value === null) {
        localStorage.removeItem(key);
      } else {
        localStorage.setItem(key, value);
      }
    } catch {
      // Storage unavailable
    }
  }

  // Two-state color-scheme toggle (Modern Web Guidance)
  function getSystemScheme() {
    return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function getRenderedScheme() {
    const stored = readStorage(COLOR_SCHEME_KEY);
    return stored === "light" || stored === "dark" ? stored : getSystemScheme();
  }

  function applyColorSchemeMeta(value) {
    if (!metaScheme) return;
    metaScheme.content = value === "light" || value === "dark" ? value : "light dark";
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const target = getRenderedScheme() === "dark" ? "light" : "dark";
      if (target === getSystemScheme()) {
        writeStorage(COLOR_SCHEME_KEY, null);
        applyColorSchemeMeta("light dark");
      } else {
        writeStorage(COLOR_SCHEME_KEY, target);
        applyColorSchemeMeta(target);
      }
    });
  }

  window.addEventListener("storage", (event) => {
    if (event.key === COLOR_SCHEME_KEY) {
      applyColorSchemeMeta(event.newValue);
    } else if (event.key === LANG_KEY && (event.newValue === "en" || event.newValue === "pt")) {
      setLanguage(event.newValue, false);
    }
  });

  // Bilingual switching (EN / PT-BR)
  function setLanguage(lang, persist = true) {
    const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
    currentLang = lang;
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
    document.title = dict.pageTitle;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && Object.prototype.hasOwnProperty.call(dict, key)) {
        el.textContent = dict[key];
      }
    });

    langButtons.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
    });

    if (persist) {
      writeStorage(LANG_KEY, lang);
    }
  }

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetLang = btn.dataset.lang;
      if (targetLang === "en" || targetLang === "pt") {
        setLanguage(targetLang);
      }
    });
  });

  const savedLang = readStorage(LANG_KEY);
  if (savedLang === "pt" || savedLang === "en") {
    setLanguage(savedLang, false);
  }

  // Project filtering
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });

      projectCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.hidden = !match;
      });
    });
  });

  // Mobile navigation drawer
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      mobileNav.hidden = expanded;
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        mobileNav.hidden = true;
      });
    });
  }

  // Copy email to clipboard with aria-live feedback
  if (copyEmailBtn && copyStatus) {
    let statusTimer;
    copyEmailBtn.addEventListener("click", async () => {
      const email = "eduardomonteiro64@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
      } catch {
        const temp = document.createElement("textarea");
        temp.value = email;
        temp.setAttribute("readonly", "");
        temp.style.position = "absolute";
        temp.style.left = "-9999px";
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        temp.remove();
      }

      copyStatus.textContent = TRANSLATIONS[currentLang]["contact.copied"];
      clearTimeout(statusTimer);
      statusTimer = setTimeout(() => {
        copyStatus.textContent = "";
      }, 2800);
    });
  }

  // IntersectionObserver fallback for browsers without native scroll-driven animations
  if (
    !CSS.supports("(animation-timeline: view()) and (animation-range: entry)") &&
    matchMedia("(prefers-reduced-motion: no-preference)").matches
  ) {
    const revealEls = document.querySelectorAll(".reveal");
    revealEls.forEach((el) => el.classList.add("is-fallback-hidden"));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12 }
    );

    revealEls.forEach((el) => observer.observe(el));
  }
})();
