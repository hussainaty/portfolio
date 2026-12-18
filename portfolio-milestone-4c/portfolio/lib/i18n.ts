import type { ProjectFilterTag, ProjectPositioning, ProjectStatus, TeamRole } from "@/types/project";

export type Lang = "en" | "ar";

export type Dictionary = {
  dir: "ltr" | "rtl";
  nav: {
    home: string;
    projects: string;
    about: string;
    contact: string;
    work: string;
    letsTalk: string;
    downloadCv: string;
  };
  githubLabel: string;
  linkedinLabel: string;
  cvUrl: string;
  common: {
    readCaseStudy: string;
    viewProjects: string;
    backToProjects: string;
    previousProject: string;
    nextProject: string;
    viewAll: string;
    copyEmail: string;
    copiedEmail: string;
    skipToContent: string;
    conceptBadge: string;
    filterAll: string;
    filterGroupLabel: string;
    homeLabel: string;
    toggleLanguage: string;
    toggleTheme: string;
    primaryNav: string;
    openMenu: string;
    closeMenu: string;
  };
  footer: {
    location: string;
    rights: string;
    letsTalk: string;
    social: string;
    basedIn: string;
    email: string;
    backToTop: string;
  };
  work: {
    headingLead: string;
    rollWords: string[];
    viewMore: string;
    selected: string;
    allWork: string;
    archive: string;
    archiveLead: string;
  };
  marquee: {
    lead: string;
    words: string[];
  };
  services: {
    label: string;
    items: { title: string; detail: string }[];
  };
  hero: {
    eyebrow: string;
    roleLead: string;
    roles: string[];
    name: string;
    statement: string;
  };
  about: {
    eyebrow: string;
    heading: string;
    bio: string;
  };
  skills: {
    eyebrow: string;
    heading: string;
    lead: string;
    dragHint: string;
    shuffle: string;
  };
  experience: {
    eyebrow: string;
    heading: string;
    roleTitle: string;
    company: string;
    period: string;
    highlights: string[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    location: string;
  };
  featuredProjects: {
    eyebrow: string;
    heading: string;
    viewAllProjects: string;
  };
  projectsPage: {
    eyebrow: string;
    heading: string;
    lead: string;
  };
  positioning: Record<ProjectPositioning, string>;
  filterTags: Record<ProjectFilterTag, string>;
  caseStudy: {
    myRole: string;
    theProblem: string;
    theSolution: string;
    systemArchitecture: string;
    technologyStack: string;
    engineeringDecisions: string;
    engineeringHighlights: string;
    technicalChallenges: string;
    resultsCurrentStatus: string;
    lessonsLearned: string;
    interfaceLabel: string;
    problemLabel: string;
    solutionLabel: string;
    outcomeLabel: string;
    company: string;
    projectType: string;
    role: string;
    platform: string;
    status: string;
    duration: string;
    repository: string;
    demo: string;
    viewSource: string;
    viewDemo: string;
    roleLabels: Record<TeamRole, string>;
    statusLabels: Record<ProjectStatus, string>;
  };
};

export const dictionaries: Record<Lang, Dictionary> = {
  en: {
    dir: "ltr",
    nav: {
      home: "Home",
      projects: "Projects",
      about: "About",
      contact: "Contact",
      work: "Work",
      letsTalk: "Let’s Talk",
      downloadCv: "Download CV",
    },
    githubLabel: "GitHub",
    linkedinLabel: "LinkedIn",
    cvUrl: "/hussein-abdelaty-cv.pdf",
    common: {
      readCaseStudy: "Read Case Study",
      viewProjects: "View Projects",
      backToProjects: "Back to Projects",
      previousProject: "Previous Project",
      nextProject: "Next Project",
      viewAll: "View All",
      copyEmail: "Copy",
      copiedEmail: "Copied",
      skipToContent: "Skip to content",
      conceptBadge: "Concept",
      filterAll: "All",
      filterGroupLabel: "Filter projects by category",
      homeLabel: "Home",
      toggleLanguage: "Toggle language",
      toggleTheme: "Toggle color theme",
      primaryNav: "Primary",
      openMenu: "Open menu",
      closeMenu: "Close menu",
    },
    footer: {
      location: "Cairo, Egypt",
      rights: "All rights reserved.",
      letsTalk: "Let’s Talk",
      social: "Social",
      basedIn: "Based In",
      email: "Email",
      backToTop: "Back To Top",
    },
    work: {
      headingLead: "Engineering for",
      rollWords: ["AI Systems.", "Agent Workflows.", "Platforms.", "Research."],
      viewMore: "View More",
      selected: "Selected Work",
      allWork: "All Work",
      archive: "Archive",
      archiveLead: "Earlier academic and team projects.",
    },
    marquee: {
      lead: "What every build needs:",
      words: ["Structure.", "Evidence.", "Intent."],
    },
    services: {
      label: "What I Do",
      items: [
        { title: "AI Systems & RAG", detail: "Retrieval pipelines, forecasting models, evaluation" },
        { title: "Agent Workflows", detail: "Multi-agent engineering, Claude Code, Codex, MCP" },
        { title: "Full-Stack Platforms", detail: "Next.js, React, FastAPI, PostgreSQL, Docker" },
        { title: "ERP & Operations", detail: "Odoo 18, roles and approvals, finance flows" },
      ],
    },
    hero: {
      eyebrow: "AI & Software Engineer",
      roleLead: "I build",
      roles: ["AI Systems.", "Agent Workflows.", "Platforms.", "Products."],
      name: "Hussein Abdelaty",
      statement: "I build AI systems and the software around them.",
    },
    about: {
      eyebrow: "About",
      heading: "Systems, not demos.",
      bio:
        "I’m an AI & Software Engineer in Cairo, studying Artificial Intelligence at Helwan University. " +
        "I build the whole system: the data and the models, the backend and its permissions, the interface, " +
        "and the tests that prove it works. Lately that means an open workflow that makes coding agents plan " +
        "and review like a careful team, a retrieval platform built for real codebases, and operations " +
        "platforms in Arabic and English. I write the architecture and the code myself, and I " +
        "say plainly what is finished and what is not.",
    },
    skills: {
      eyebrow: "Stack",
      heading: "Tools I build with",
      lead: "A working set, not an exhaustive list — the tools that show up across the projects in this portfolio. Draggable on desktop; static and calm on reduced-motion or touch.",
      dragHint: "Drag me",
      shuffle: "Shuffle",
    },
    experience: {
      eyebrow: "Experience",
      heading: "Where I’ve worked",
      roleTitle: "AI & Software Engineer",
      company: "Roah Tech Solutions",
      period: "June 2026 — November 2026",
      highlights: [
        "Founded and established the company's AI/software engineering team, defining its technical workflow, engineering standards, and AI-assisted development processes from the ground up.",
        "Owned technical planning and system architecture across AI-assisted software projects, including implementation roadmaps and code review practices.",
        "Built the internal AI-assisted engineering tooling the team used every day.",
      ],
    },
    contact: {
      eyebrow: "Contact",
      heading: "Let’s talk about what you’re building.",
      location: "Cairo, Egypt",
    },
    featuredProjects: {
      eyebrow: "Featured Work",
      heading: "Selected case studies",
      viewAllProjects: "View All Projects",
    },
    projectsPage: {
      eyebrow: "Projects",
      heading: "Engineering case studies",
      lead: "Recent work first — what each project is, who it serves, and plainly where it stands.",
    },
    positioning: {
      "Production Software": "Production Software",
      "Commercial SaaS": "Commercial SaaS",
      "Independent AI Engineering": "Independent AI Engineering",
      "Collaborative Engineering Projects": "Collaborative Engineering Projects",
      "Client Work": "Client Work",
      "Open Source": "Open Source",
      "Applied Research": "Applied Research",
    },
    filterTags: {
      Production: "Production",
      AI: "AI",
      "Computer Vision": "Computer Vision",
      NLP: "NLP",
      "Full Stack": "Full Stack",
      Enterprise: "Enterprise",
      Research: "Research",
      Academic: "Academic",
      Web: "Web",
      Shopify: "Shopify",
      "Open Source": "Open Source",
      ERP: "ERP",
    },
    caseStudy: {
      myRole: "My Role",
      theProblem: "The Problem",
      theSolution: "The Solution",
      systemArchitecture: "System Architecture",
      technologyStack: "Technology Stack",
      engineeringDecisions: "Engineering Decisions",
      engineeringHighlights: "Engineering Highlights",
      technicalChallenges: "Technical Challenges",
      resultsCurrentStatus: "Results & Current Status",
      lessonsLearned: "Lessons Learned",
      interfaceLabel: "Interface",
      problemLabel: "Problem",
      solutionLabel: "Solution",
      outcomeLabel: "Outcome",
      company: "Company",
      projectType: "Project Type",
      role: "Role",
      platform: "Platform",
      status: "Status",
      duration: "Duration",
      repository: "Repository",
      demo: "Demo",
      viewSource: "View source",
      viewDemo: "View demo",
      roleLabels: {
        solo: "Solo",
        "founder-technical-lead": "Founder & Technical Lead",
        collaborative: "Collaborative",
      },
      statusLabels: {
        production: "Production",
        "in-active-development": "Active Development",
        mvp: "MVP",
        "completed-collaborative": "Completed — Collaborative Project",
        "completed-engineering": "Completed — Engineering Project",
        "completed-team": "Completed — Team Project",
      },
    },
  },
  ar: {
    dir: "rtl",
    nav: {
      home: "الرئيسية",
      projects: "المشاريع",
      about: "نبذة",
      contact: "تواصل",
      work: "الأعمال",
      letsTalk: "لنتحدث",
      downloadCv: "تحميل السيرة الذاتية",
    },
    githubLabel: "جيت هاب",
    linkedinLabel: "لينكدإن",
    cvUrl: "/hussein-abdelaty-cv-ar.pdf",
    common: {
      readCaseStudy: "عرض دراسة الحالة",
      viewProjects: "عرض المشاريع",
      backToProjects: "العودة للمشاريع",
      previousProject: "المشروع السابق",
      nextProject: "المشروع التالي",
      viewAll: "عرض الكل",
      copyEmail: "نسخ",
      copiedEmail: "تم النسخ",
      skipToContent: "تخطَّ إلى المحتوى",
      conceptBadge: "تصوّر",
      filterAll: "الكل",
      filterGroupLabel: "تصفية المشاريع حسب الفئة",
      homeLabel: "الرئيسية",
      toggleLanguage: "تبديل اللغة",
      toggleTheme: "تبديل مظهر الألوان",
      primaryNav: "التنقل الرئيسي",
      openMenu: "فتح القائمة",
      closeMenu: "إغلاق القائمة",
    },
    footer: {
      location: "القاهرة، مصر",
      rights: "جميع الحقوق محفوظة.",
      letsTalk: "لنتحدث",
      social: "التواصل الاجتماعي",
      basedIn: "المقر",
      email: "البريد",
      backToTop: "العودة للأعلى",
    },
    work: {
      headingLead: "هندسة من أجل",
      rollWords: ["أنظمة الذكاء الاصطناعي.", "سير عمل الوكلاء.", "المنصات.", "البحث."],
      viewMore: "عرض المزيد",
      selected: "أعمال مختارة",
      allWork: "كل الأعمال",
      archive: "الأرشيف",
      archiveLead: "مشاريع أكاديمية وجماعية سابقة.",
    },
    marquee: {
      lead: "ما يحتاجه كل نظام:",
      words: ["بنية.", "دليل.", "غاية."],
    },
    services: {
      label: "ماذا أقدّم",
      items: [
        { title: "أنظمة ذكاء اصطناعي وRAG", detail: "خطوط استرجاع، نماذج تنبؤ، تقييم" },
        { title: "سير عمل الوكلاء", detail: "هندسة متعددة الوكلاء، Claude Code، Codex، MCP" },
        { title: "منصات متكاملة", detail: "Next.js، React، FastAPI، PostgreSQL، Docker" },
        { title: "ERP والعمليات", detail: "Odoo 18، الأدوار والموافقات، التدفقات المالية" },
      ],
    },
    hero: {
      eyebrow: "مهندس ذكاء اصطناعي وبرمجيات",
      roleLead: "أبني",
      roles: ["أنظمة ذكاء اصطناعي.", "سير عمل الوكلاء.", "منصات.", "منتجات."],
      name: "حسين عبدالعاطي",
      statement: "أبني أنظمة الذكاء الاصطناعي والبرمجيات المحيطة بها.",
    },
    about: {
      eyebrow: "نبذة",
      heading: "أنظمة، لا عروضًا تجريبية.",
      bio:
        "أنا مهندس ذكاء اصطناعي وبرمجيات من القاهرة، أدرس الذكاء الاصطناعي في جامعة حلوان. " +
        "أبني النظام كاملًا: البيانات والنماذج، والخادم وصلاحياته، والواجهة، والاختبارات التي تثبت أنه يعمل. " +
        "مؤخرًا يعني ذلك سير عمل مفتوح المصدر يجعل وكلاء البرمجة يخططون ويراجعون كفريق دقيق، " +
        "ومنصة استرجاع مبنية لقواعد الكود الحقيقية، ومنصات تشغيل بالعربية والإنجليزية. أكتب البنية والكود بنفسي، وأقول بوضوح " +
        "ما اكتمل وما لم يكتمل.",
    },
    skills: {
      eyebrow: "الأدوات",
      heading: "الأدوات التي أبني بها",
      lead: "مجموعة عمل فعلية، لا قائمة شاملة — الأدوات التي تتكرر عبر مشاريع هذا الموقع. قابلة للسحب على أجهزة الحاسوب؛ ثابتة وهادئة عند تفعيل تقليل الحركة أو على الأجهزة اللمسية.",
      dragHint: "اسحبني",
      shuffle: "ترتيب عشوائي",
    },
    experience: {
      eyebrow: "الخبرة",
      heading: "أماكن عملي",
      roleTitle: "مهندس ذكاء اصطناعي وبرمجيات",
      company: "Roah Tech Solutions",
      period: "يونيو 2026 — نوفمبر 2026",
      highlights: [
        "أسّست وأنشأت فريق الذكاء الاصطناعي والبرمجيات في الشركة، وحدّدت سير العمل التقني ومعايير الهندسة وعمليات التطوير المعتمدة على الذكاء الاصطناعي من الصفر.",
        "قدت التخطيط التقني وتصميم بنية الأنظمة عبر مشاريع البرمجيات المعتمدة على الذكاء الاصطناعي، بما في ذلك خرائط التنفيذ وممارسات مراجعة الكود.",
        "بنيت أدوات الهندسة الداخلية المعتمدة على الذكاء الاصطناعي التي كان الفريق يستخدمها يوميًا.",
      ],
    },
    contact: {
      eyebrow: "تواصل",
      heading: "لنتحدث عمّا تبنيه.",
      location: "القاهرة، مصر",
    },
    featuredProjects: {
      eyebrow: "أعمال مختارة",
      heading: "دراسات حالة مختارة",
      viewAllProjects: "عرض جميع المشاريع",
    },
    projectsPage: {
      eyebrow: "المشاريع",
      heading: "دراسات حالة هندسية",
      lead: "الأحدث أولًا — ما هو كل مشروع، ولمن، وأين يقف بوضوح.",
    },
    positioning: {
      "Production Software": "برمجيات إنتاجية",
      "Commercial SaaS": "منصة SaaS تجارية",
      "Independent AI Engineering": "هندسة ذكاء اصطناعي مستقلة",
      "Collaborative Engineering Projects": "مشاريع هندسية جماعية",
      "Client Work": "عمل لعميل",
      "Open Source": "مفتوح المصدر",
      "Applied Research": "بحث تطبيقي",
    },
    filterTags: {
      Production: "إنتاجي",
      AI: "ذكاء اصطناعي",
      "Computer Vision": "رؤية حاسوبية",
      NLP: "معالجة اللغة",
      "Full Stack": "متكامل (Full Stack)",
      Enterprise: "مؤسسي",
      Research: "بحثي",
      Academic: "أكاديمي",
      Web: "ويب",
      Shopify: "Shopify",
      "Open Source": "مفتوح المصدر",
      ERP: "ERP",
    },
    caseStudy: {
      myRole: "دوري في المشروع",
      theProblem: "المشكلة",
      theSolution: "الحل",
      systemArchitecture: "بنية النظام",
      technologyStack: "التقنيات المستخدمة",
      engineeringDecisions: "القرارات الهندسية",
      engineeringHighlights: "أبرز الجوانب الهندسية",
      technicalChallenges: "التحديات التقنية",
      resultsCurrentStatus: "النتائج والحالة الراهنة",
      lessonsLearned: "الدروس المستفادة",
      interfaceLabel: "الواجهة",
      problemLabel: "المشكلة",
      solutionLabel: "الحل",
      outcomeLabel: "النتيجة",
      company: "الشركة",
      projectType: "نوع المشروع",
      role: "الدور",
      platform: "المنصة",
      status: "الحالة",
      duration: "المدة",
      repository: "المستودع",
      demo: "عرض تجريبي",
      viewSource: "عرض الكود المصدري",
      viewDemo: "عرض التجربة",
      roleLabels: {
        solo: "فردي",
        "founder-technical-lead": "مؤسّس وقائد تقني",
        collaborative: "جماعي",
      },
      statusLabels: {
        production: "قيد التشغيل الفعلي",
        "in-active-development": "قيد التطوير الفعلي",
        mvp: "نسخة أولية (MVP)",
        "completed-collaborative": "مكتمل — مشروع جماعي",
        "completed-engineering": "مكتمل — مشروع هندسي",
        "completed-team": "مكتمل — مشروع فريق",
      },
    },
  },
};
