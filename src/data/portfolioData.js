import guiadeparchePreview from '../Images/projects/guiadeparche.jpg';
import recordatorioPreview from '../Images/projects/recordatorio-universal.png';
import indus3Preview from '../Images/projects/indus3.jpg';
import statshiftPreview from '../Images/projects/statshift.jpg';

export const PROFILE = {
  name: 'Jorge Andrade',
  fullName: 'Jorge Luis Andrade Yustiz',
  handle: '@ProfesorJand',
  email: 'profesorjand@gmail.com',
  phone: '+54 11 3509 8197',
  location: {
    es: 'Buenos Aires, Argentina · Remoto',
    en: 'Buenos Aires, Argentina · Remote',
  },
  links: {
    github: 'https://github.com/ProfesorJand',
    linkedin: 'https://www.linkedin.com/in/profesorjand/',
    youtube: 'https://www.youtube.com/@profesorjand',
    email: 'mailto:profesorjand@gmail.com',
  },
  cvFiles: {
    es: '/Jorge_Andrade_CV_Español.pdf',
    en: '/Jorge_Andrade_CV_English.pdf',
  },
};

export const UI_COPY = {
  es: {
    nav: {
      about: 'Sobre mí',
      projects: 'Proyectos',
      experience: 'Experiencia',
      skills: 'Stack',
      certificates: 'Certificados',
      contact: 'Contacto',
    },
    hero: {
      badge: 'Disponible para roles Full Stack · Remoto / Internacional',
      role: 'Desarrollador Full Stack',
      stackLine: 'TypeScript · React · Astro · Node.js · PHP 8 · MySQL / PostgreSQL',
      headline: 'Construyo plataformas web rápidas, mantenibles y probadas en producción.',
      summary:
        'Desarrollo aplicaciones de extremo a extremo —desde el modelado de bases de datos y APIs REST hasta interfaces responsivas optimizadas para SEO técnico y automatización CI/CD. Mi formación como Ingeniero Industrial aporta análisis estructurado de causa raíz, mejora continua y diseño pragmático de sistemas.',
      downloadEs: 'Descargar CV (ES)',
      downloadEn: 'Descargar CV (EN)',
      viewProjects: 'Ver proyectos',
      metrics: [
        { value: '1.6M+', label: 'Usuarios alcanzados', sub: 'Tráfico real en producción' },
        { value: '14M+', label: 'Páginas vistas', sub: 'SEO técnico y performance' },
        { value: '5.5M+', label: 'Impresiones Google/año', sub: '374K+ clics orgánicos' },
        { value: '360°', label: 'Entrega end-to-end', sub: 'UI · APIs · SQL · CI/CD' },
      ],
    },
    projects: {
      eyebrow: 'PROYECTOS DESTACADOS',
      title: 'Trabajo seleccionado en producción e I+D',
      subtitle:
        'Cuatro proyectos representativos que abarcan plataformas de alto tráfico, herramientas SaaS internas, sitios corporativos con pipelines de datos y un motor de simulación en TypeScript.',
      liveBtn: 'Ver sitio',
      loginBtn: 'Acceso (Invitación)',
      codeBtn: 'Código fuente',
    },
    experience: {
      eyebrow: 'TRAYECTORIA',
      title: 'Experiencia Profesional y Educación',
      educationTitle: 'Educación',
      languagesTitle: 'Idiomas',
      languages: [
        { name: 'Español', level: 'Nativo' },
        { name: 'Inglés', level: 'B2 — Intermedio Alto' },
      ],
    },
    skills: {
      eyebrow: 'STACK TÉCNICO',
      title: 'Tecnologías y Herramientas',
      subtitle: 'Tecnologías que utilizo activamente para diseñar, construir, probar y desplegar productos reales.',
    },
    certificates: {
      eyebrow: 'FORMACIÓN Y CREDENCIALES',
      title: 'Certificados',
      subtitle: 'Haz clic en cualquier certificado para ampliarlo.',
      close: 'Cerrar',
    },
    contact: {
      eyebrow: 'CONTACTO',
      title: 'Hablemos de tu próximo proyecto o equipo',
      subtitle:
        'Actualmente abierto a oportunidades como Full Stack Developer (remoto o internacional). Escríbeme por el formulario o directamente a mi correo.',
      directTitle: 'Contacto directo',
      copyEmail: 'Copiar correo',
      copied: '¡Copiado!',
      nameLabel: 'Nombre y apellido',
      namePlaceholder: 'Tu nombre completo',
      emailLabel: 'Correo electrónico',
      emailPlaceholder: 'tu@correo.com',
      subjectLabel: 'Asunto',
      subjectPlaceholder: 'Oportunidad Full Stack / Proyecto',
      messageLabel: 'Mensaje',
      messagePlaceholder: 'Cuéntame sobre el rol, equipo o proyecto...',
      submit: 'Enviar mensaje',
      sending: 'Enviando...',
      sentTitle: 'Mensaje enviado correctamente',
      sentSubtitle: 'Gracias por escribir. Te responderé a la brevedad.',
      errorTitle: 'No se pudo enviar el mensaje',
      errorSubtitle: 'Puedes escribirme directamente a profesorjand@gmail.com.',
      waitPrefix: 'Puedes enviar otro mensaje en',
      waitSuffix: 'segundos.',
    },
    footer: {
      builtWith: 'Diseñado y desarrollado por Jorge Andrade',
      rights: 'Todos los derechos reservados.',
    },
  },
  en: {
    nav: {
      about: 'About',
      projects: 'Projects',
      experience: 'Experience',
      skills: 'Tech Stack',
      certificates: 'Certificates',
      contact: 'Contact',
    },
    hero: {
      badge: 'Open to Full Stack Opportunities · Remote / International',
      role: 'Full Stack Developer',
      stackLine: 'TypeScript · React · Astro · Node.js · PHP 8 · MySQL / PostgreSQL',
      headline: 'Building fast, maintainable web platforms proven in production.',
      summary:
        'I engineer end-to-end web applications — from database schemas and REST APIs to responsive, SEO-tuned interfaces and CI/CD pipelines. My Industrial Engineering background reinforces my software work with structured root-cause analysis, process optimization, and pragmatic system design.',
      downloadEs: 'Download CV (ES)',
      downloadEn: 'Download CV (EN)',
      viewProjects: 'Explore projects',
      metrics: [
        { value: '1.6M+', label: 'Users Reached', sub: 'Production web traffic' },
        { value: '14M+', label: 'Page Views Served', sub: 'SEO & performance tuned' },
        { value: '5.5M+', label: 'Google Impressions/yr', sub: '374K+ organic clicks/yr' },
        { value: '360°', label: 'End-to-End Delivery', sub: 'UI · APIs · SQL · CI/CD' },
      ],
    },
    projects: {
      eyebrow: 'FEATURED WORK',
      title: 'Selected Production & R&D Projects',
      subtitle:
        'Four flagship projects spanning high-traffic consumer platforms, collaborative SaaS tooling, commercial client pipelines, and a decoupled TypeScript simulation engine.',
      liveBtn: 'Live Site',
      loginBtn: 'Live Login (Invite-Only)',
      codeBtn: 'Source Code',
    },
    experience: {
      eyebrow: 'CAREER',
      title: 'Professional Experience & Education',
      educationTitle: 'Education',
      languagesTitle: 'Languages',
      languages: [
        { name: 'Spanish', level: 'Native' },
        { name: 'English', level: 'B2 — Upper Intermediate' },
      ],
    },
    skills: {
      eyebrow: 'TECH STACK',
      title: 'Technologies & Tooling',
      subtitle: 'Core tools I actively use to architect, ship, test, and operate production web software.',
    },
    certificates: {
      eyebrow: 'CREDENTIALS',
      title: 'Certificates',
      subtitle: 'Click any certificate to inspect it in full size.',
      close: 'Close',
    },
    contact: {
      eyebrow: 'CONTACT',
      title: "Let's connect on your next role or project",
      subtitle:
        "I'm currently open to Full Stack Developer roles (remote or international). Send a message below or reach out directly via email or LinkedIn.",
      directTitle: 'Direct channels',
      copyEmail: 'Copy email',
      copied: 'Copied!',
      nameLabel: 'Full name',
      namePlaceholder: 'Your full name',
      emailLabel: 'Email',
      emailPlaceholder: 'you@company.com',
      subjectLabel: 'Subject',
      subjectPlaceholder: 'Full Stack role / Project inquiry',
      messageLabel: 'Message',
      messagePlaceholder: 'Tell me about the role, team, or project...',
      submit: 'Send message',
      sending: 'Sending...',
      sentTitle: 'Message sent successfully',
      sentSubtitle: 'Thanks for reaching out — I will reply shortly.',
      errorTitle: 'Message could not be sent',
      errorSubtitle: 'Please email me directly at profesorjand@gmail.com.',
      waitPrefix: 'You can send another message in',
      waitSuffix: 'seconds.',
    },
    footer: {
      builtWith: 'Designed & engineered by Jorge Andrade',
      rights: 'All rights reserved.',
    },
  },
};

export const FEATURED_PROJECTS = [
  {
    id: 'guiadeparche',
    name: 'Guiadeparche',
    image: guiadeparchePreview,
    accent: 'amber',
    status: {
      es: 'Producción',
      en: 'Production',
    },
    tagline: {
      es: 'Plataforma de Gaming y Meta de Alto Tráfico',
      en: 'High-Traffic Gaming & Meta Platform',
    },
    description: {
      es: 'La plataforma de Teamfight Tactics más utilizada en español (en línea desde 2019), diseñada para máxima velocidad, SEO técnico y actualizaciones automatizadas de parches.',
      en: 'The leading Spanish-language Teamfight Tactics platform (live since 2019), engineered for speed, technical SEO, and continuous automated patch updates.',
    },
    highlights: {
      es: [
        'Escala: 1.6M+ usuarios, 14M+ páginas vistas, 5.5M+ impresiones anuales en Google y 374K+ clics orgánicos/año.',
        'Arquitectura híbrida Astro + React alimentada por MySQL y APIs REST en PHP, CMS administrativo, suscripciones y reglas dinámicas de exclusión en sitemap.',
        'Pipelines automatizados en Node.js y Playwright para extraer y procesar datos e imágenes de cada parche y set.',
      ],
      en: [
        'Scale: 1.6M+ users, 14M+ page views, 5.5M+ annual Google impressions, and 374K+ organic clicks/year.',
        'Hybrid Astro + React frontend hydrated from MySQL & PHP REST APIs, admin CMS, auth/subscriptions, and dynamic sitemap exclusion rules.',
        'Automated Node.js & Playwright data pipelines parsing game assets and patch datasets automatically.',
      ],
    },
    stack: ['Astro', 'React', 'TypeScript', 'Redux Toolkit', 'Nanostores', 'Node.js', 'PHP', 'MySQL', 'Playwright'],
    liveUrl: 'https://guiadeparche.com',
    liveType: 'site',
    githubUrl: 'https://github.com/ProfesorJand/guiadeparche-tft',
  },
  {
    id: 'recordatorio-universal',
    name: 'Recordatorio Universal',
    image: recordatorioPreview,
    accent: 'emerald',
    status: {
      es: 'App Interna en Producción',
      en: 'Internal Production App',
    },
    tagline: {
      es: 'SaaS de Gestión de Tareas y Recordatorios Inteligentes',
      en: 'Team Task & Smart Reminder SaaS',
    },
    description: {
      es: 'Plataforma full-stack colaborativa de seguimiento de tareas y escalamiento automático diseñada para operaciones diarias de equipos distribuidos en distintas zonas horarias.',
      en: 'Full-stack collaborative task management and automated escalation platform built for real daily team operations across time zones.',
    },
    highlights: {
      es: [
        'Backend en PHP 8.2 sin dependencias externas: API REST propia, verificación JWT de Google OAuth con OpenSSL, mailer SMTP propio, invitaciones .ics y motor Cron cada 5 min.',
        'Seguridad y flujo: permisos RBAC granulares, tareas vinculadas bloqueantes, normalización UTC, cola por horario laboral y sincronización de solo lectura con Google Calendar/Tasks.',
        'Frontend PWA en Astro + React con gráficas analíticas en Canvas, desplegado automáticamente con GitHub Actions.',
      ],
      en: [
        'Zero-dependency PHP 8.2 backend: custom REST API, Google OAuth JWT verification via OpenSSL, custom SMTP mailer, .ics Google Calendar invites, and 5-min Cron reminder engine.',
        'Workflow & security: granular RBAC permissions, linked blocking tasks, UTC timezone normalization, working-hours queuing, and read-only Google Calendar/Tasks sync.',
        'Astro + React PWA frontend with Canvas analytics charts, deployed via GitHub Actions.',
      ],
    },
    stack: ['Astro 5', 'React 19', 'TypeScript', 'Nanostores', 'PHP 8.2', 'MySQL', 'Google OAuth', 'PWA', 'GitHub Actions'],
    liveUrl: 'https://profesorjand.github.io/recordatorio-universal/',
    liveType: 'login',
    githubUrl: 'https://github.com/ProfesorJand/recordatorio-universal',
  },
  {
    id: 'indus3',
    name: 'Indus3 Pro',
    image: indus3Preview,
    accent: 'indigo',
    status: {
      es: 'Producción · Cliente',
      en: 'Client Production',
    },
    tagline: {
      es: 'Plataforma Corporativa de Eventos y Booking de Artistas',
      en: 'Entertainment Agency & Booking Platform',
    },
    description: {
      es: 'Sitio comercial corporativo, archivo de eventos y directorio de talento construido desde cero para Indus3 Entertainment Group en Venezuela y Latinoamérica.',
      en: 'Commercial corporate platform and event/artist directory built from scratch for Indus3 Entertainment Group across Venezuela and Latin America.',
    },
    highlights: {
      es: [
        'Pipelines pre-build en Node.js que sincronizan eventos, biografías de artistas, sliders y blog desde MySQL y APIs REST.',
        'Arquitectura modular en Astro 6 + React 19 con hojas de estilo inlined, esquemas estructurados JSON-LD y generación automática de sitemap.',
        'Integración con Google APIs, automatización con Playwright y backend REST dedicado (api.indus3pro.com).',
      ],
      en: [
        'Pre-build Node.js ingestion pipelines syncing events, artist biographies, sliders, and blog content from MySQL & backend APIs.',
        'Modular Astro 6 + React 19 architecture with inlined stylesheets, structured JSON-LD schemas, and automated sitemap generation.',
        'Integrated with Google APIs, Playwright workflows, and a dedicated custom REST backend (api.indus3pro.com).',
      ],
    },
    stack: ['Astro 6', 'React 19', 'Nanostores', 'Node.js', 'PHP', 'MySQL', 'Google APIs', 'Playwright', 'JSON-LD SEO'],
    liveUrl: 'https://indus3pro.com',
    liveType: 'site',
    githubUrl: 'https://github.com/ProfesorJand/indus3',
  },
  {
    id: 'statshift',
    name: 'Statshift',
    image: statshiftPreview,
    accent: 'sky',
    status: {
      es: 'I+D Activo',
      en: 'Active R&D',
    },
    tagline: {
      es: 'RPG de Acción Web y Motor de Simulación',
      en: 'Browser Action RPG & Simulation Engine',
    },
    description: {
      es: 'RPG web side-scroller con reasignación de estadísticas en tiempo real («un héroe, todas las builds»), diseñado con separación estricta entre dominio, renderizado e interfaz.',
      en: 'Side-scrolling web RPG featuring real-time stat reallocation ("one hero, all builds"), engineered with clean separation between domain logic, rendering, and UI.',
    },
    highlights: {
      es: [
        'Arquitectura desacoplada: motor puro de combate y balance en TypeScript (src/core) completamente independiente de Phaser 4 y los paneles de React 19.',
        'Verificación automatizada: pruebas unitarias en Vitest que validan invariantes matemáticos de equilibrio + simulador headless de batallas por CLI (tsx).',
        'Pipeline procedural de arte: scripts en Python (Cairo, OpenCV, NumPy) que generan sprites animados de héroe, 8 enemigos y capas parallax de mazmorra por código.',
      ],
      en: [
        'Decoupled architecture: pure TypeScript combat/balance engine (src/core) completely separated from Phaser 4 rendering and React 19 UI panels.',
        'Automated verification: Vitest unit tests enforcing mathematical balance invariants plus a headless CLI battle simulator (tsx).',
        'Procedural asset pipeline: Python scripts (Cairo, OpenCV, NumPy) generating animated hero sprites, 8 enemies, and parallax dungeon layers via code.',
      ],
    },
    stack: ['TypeScript', 'React 19', 'Phaser 4', 'Vite', 'Vitest', 'Python', 'Cairo', 'OpenCV', 'NumPy'],
    liveUrl: null,
    liveType: null,
    githubUrl: 'https://github.com/ProfesorJand/Statshift',
  },
];

export const EXPERIENCE = [
  {
    id: 'indus3pro',
    role: {
      es: 'Full Stack Developer & Webmaster',
      en: 'Full Stack Developer & Webmaster',
    },
    company: 'Indus3pro (Indus3 Entertainment Group)',
    period: {
      es: 'Abril 2026 – Actualidad',
      en: 'April 2026 – Present',
    },
    bullets: {
      es: [
        'Diseñé y desarrollé la plataforma corporativa indus3pro.com desde cero con arquitectura modular en Astro 6 y React 19.',
        'Implementé pipelines pre-build en Node.js conectados a MySQL y al backend REST propio (api.indus3pro.com) para eventos, biografías de artistas, sliders y blog.',
        'Optimicé SEO técnico y performance mediante JSON-LD, sitemaps automatizados, estilos inlined y flujos de despliegue continuo.',
      ],
      en: [
        'Designed and built the indus3pro.com corporate platform from scratch using a modular Astro 6 & React 19 architecture.',
        'Built Node.js pre-build data ingestion pipelines connected to MySQL and a custom REST backend (api.indus3pro.com) for events, artist bios, sliders, and blog content.',
        'Engineered technical SEO and performance via structured JSON-LD schemas, automated sitemaps, inlined stylesheets, and reliable deployment workflows.',
      ],
    },
  },
  {
    id: 'globix',
    role: {
      es: 'Full Stack Developer',
      en: 'Full Stack Developer',
    },
    company: 'Globix',
    period: {
      es: 'Enero 2025 – Diciembre 2025',
      en: 'January 2025 – December 2025',
    },
    bullets: {
      es: [
        'Migré una aplicación web existente a Astro para mejorar modularidad, compatibilidad y mantenibilidad a largo plazo.',
        'Reestructuré componentes de frontend, backend y base de datos, resolviendo 76 conflictos críticos de dependencias e incompatibilidades de paquetes.',
        'Implementé mensajería en tiempo real mediante WebSockets y estabilicé el entorno productivo durante la migración.',
      ],
      en: [
        'Migrated an existing web application to Astro to improve integration, compatibility, and long-term maintainability.',
        'Restructured frontend, backend, and database layers, resolving 76 critical package and dependency incompatibility issues.',
        'Implemented real-time WebSocket messaging (send/receive) and hardened overall application stability during migration.',
      ],
    },
  },
  {
    id: 'guiadeparche',
    role: {
      es: 'Full Stack Developer & Webmaster',
      en: 'Full Stack Developer & Webmaster',
    },
    company: 'Guiadeparche.com',
    period: {
      es: 'Enero 2020 – Actualidad',
      en: 'January 2020 – Present',
    },
    bullets: {
      es: [
        'Arquitecté y opero la plataforma líder de Teamfight Tactics en español, superando 1.6M+ usuarios, 14M+ páginas vistas y 5.5M+ impresiones anuales en Google.',
        'Migré la infraestructura desde WordPress hacia un flujo moderno en Astro + React + GitHub Actions con APIs PHP y base de datos MySQL en GoDaddy.',
        'Desarrollé pipelines automatizados en Node.js y Playwright para actualización de parches, CMS administrativo, flujos de email transaccional y suscripciones premium.',
      ],
      en: [
        'Architected and operate the leading Spanish-language TFT platform, surpassing 1.6M+ users, 14M+ page views, and 5.5M+ annual Google impressions.',
        'Migrated site infrastructure from WordPress to a modern Astro + React + GitHub Actions pipeline backed by PHP REST APIs and MySQL.',
        'Built Node.js & Playwright patch automation scripts, admin CMS workflows, HTML/PHP email systems, and subscription-based features.',
      ],
    },
  },
  {
    id: 'henry',
    role: {
      es: 'Full Stack Developer (Líder de Equipo)',
      en: 'Full Stack Developer (Team Lead)',
    },
    company: 'Henry Bootcamp — Proyecto Final',
    period: {
      es: 'Octubre 2022 – Noviembre 2022',
      en: 'October 2022 – November 2022',
    },
    bullets: {
      es: [
        'Lideré un equipo de 7 desarrolladores en la construcción de un e-commerce full-stack con React, Node.js, Express y PostgreSQL.',
        'Integré la pasarela de pagos Mercado Pago, autenticación con Auth0 y modelado relacional de la base de datos.',
      ],
      en: [
        'Led a team of 7 developers building a full-stack e-commerce platform with React, Node.js, Express, and PostgreSQL.',
        'Integrated Mercado Pago checkout, Auth0 authentication, and relational database modeling.',
      ],
    },
  },
];

export const EDUCATION = [
  {
    degree: {
      es: 'Full Stack Web Developer',
      en: 'Full Stack Web Development',
    },
    institution: 'Henry Bootcamp',
    details: {
      es: 'Programa intensivo de 700 horas · Abril 2022 – Septiembre 2022',
      en: '700-hour intensive program · April 2022 – September 2022',
    },
  },
  {
    degree: {
      es: 'Ingeniería Industrial',
      en: 'Industrial Engineering (B.Sc.)',
    },
    institution: 'UNEXPO — Lara, Venezuela',
    details: {
      es: 'Marzo 2006 – Octubre 2015',
      en: 'March 2006 – October 2015',
    },
  },
];

export const SKILL_GROUPS = [
  {
    id: 'languages',
    title: { es: 'Lenguajes', en: 'Languages' },
    items: ['TypeScript', 'JavaScript (ES6+)', 'PHP 8', 'Python', 'SQL', 'HTML5', 'CSS3'],
  },
  {
    id: 'frontend',
    title: { es: 'Frontend & UI', en: 'Frontend & UI' },
    items: ['React 19', 'Astro 6', 'Redux Toolkit', 'Nanostores', 'Vite', 'PWA', 'Phaser 4', 'CSS Modules', 'Responsive Design', 'Figma'],
  },
  {
    id: 'backend',
    title: { es: 'Backend & APIs', en: 'Backend & APIs' },
    items: ['Node.js', 'Express.js', 'REST APIs', 'WebSockets', 'PHP 8.2 (Zero-Dep)', 'Cron Jobs', 'SMTP / .ics', 'Google APIs'],
  },
  {
    id: 'data',
    title: { es: 'Bases de Datos & Auth', en: 'Databases & Auth' },
    items: ['MySQL', 'PostgreSQL', 'Sequelize', 'Google OAuth 2.0', 'JWT / OpenSSL', 'Auth0', 'RBAC', 'Mercado Pago'],
  },
  {
    id: 'devops',
    title: { es: 'Testing, DevOps & SEO', en: 'Testing, DevOps & SEO' },
    items: ['Vitest', 'Playwright', 'Git & GitHub', 'GitHub Actions', 'CI/CD', 'Technical SEO', 'JSON-LD / Sitemaps', 'Core Web Vitals', 'Google Search Console', 'cPanel / Linux'],
  },
];

export const CERTIFICATES = [
  { name: 'Full Stack Web Developer — Henry', img: '/certificates/Full-Stack-Web-Developer.png' },
  { name: 'Ingeniero Industrial — UNEXPO', img: '/certificates/Ingeniero-Industrial.jpg' },
  { name: 'Scrum Foundation Professional (SFPC)', img: '/certificates/Scrum-foundation-profesional-certificate-SFPC-TM.jpg' },
  { name: 'JavaScript — SoloLearn', img: '/certificates/Javascript-Sololearn.png' },
  { name: 'SQL — SoloLearn', img: '/certificates/SQL-Sololearn.png' },
  { name: 'PHP — SoloLearn', img: '/certificates/PHP-Sololearn.png' },
  { name: 'Python — SoloLearn', img: '/certificates/Python-Sololearn.png' },
  { name: 'HTML — SoloLearn', img: '/certificates/HTML-Sololearn.png' },
  { name: 'CSS — SoloLearn', img: '/certificates/CSS-Sololearn.png' },
  { name: 'Java — SoloLearn', img: '/certificates/Java-Sololearn.png' },
  { name: 'Angular — SoloLearn', img: '/certificates/Angular-Sololearn.png' },
  { name: 'Game Development Industry Fundamentals', img: '/certificates/Fundamentos-de-la-Industria-del-Desarrollo-de-Videojuegos.png' },
];
