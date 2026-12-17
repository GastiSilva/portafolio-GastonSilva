export const translations = {
  es: {
    nav: {
      home: 'Inicio',
      about: 'Sobre mí',
      projects: 'Proyectos',
      contact: 'Contacto',
      themeToLight: 'Cambiar al lado luminoso',
      themeToDark: 'Cambiar al lado oscuro',
    },
    home: {
      greeting: 'Hola, soy',
      name: 'Gastón Silva',
      role: 'Full Stack Developer · Tech Lead',
      location: 'Córdoba, Argentina',
      tagline:
        'Construyo productos de punta a punta: del modelo de datos a la interfaz que usa la gente. Me obsesiona tanto aprender tecnología nueva como seguir una buena remontada en la última fecha.',
      ctaProjects: 'Ver proyectos',
      ctaContact: 'Hablemos',
      downloadCv: 'Descargar CV',
    },
    about: {
      title: 'Sobre mí',
      downloadCv: 'Descargar CV',
      intro: [
        'Soy Full Stack Developer y Analista de Sistemas, con el backend como mi principal fortaleza. Actualmente soy Tech Lead de un equipo de 3 personas en el sector público, liderando el desarrollo de una plataforma geoespacial (GIS) para la Municipalidad de Córdoba.',
        'Lo que más disfruto de mi trabajo no es solo entregar features, sino encontrar el problema antes de que explote: esa vulnerabilidad que nadie reportó, el cuello de botella que iba a tirar abajo un sistema en producción, o ese bug fantasma que nadie más encontraba.',
        'Fuera del horario laboral sigo en la misma sintonía por puro gusto. Diseño y despliego proyectos de punta a punta, como un ERP completo para la industria alimenticia, o me dedico a migrar sistemas legacy enteros a arquitecturas modernas sin cortar el servicio un solo día.',
        'Y cuando apago la pantalla, el resto de mi cabeza lo ocupan el fútbol, Star Wars, Marvel y mis gatas: Malta, Niza y Moka, que ya no está pero sigue paseando conmigo. Las tres andan dando vueltas al pie de este sitio.',
      ],
      skillsTitle: 'Stack técnico',
      skills: {
        backend: { title: 'Backend', items: ['Python (FastAPI)', 'Node.js (Express)', 'PHP (Laravel)'] },
        frontend: { title: 'Frontend', items: ['React', 'Vue.js (Quasar)', 'TypeScript'] },
        gis: { title: 'GIS', items: ['GeoServer', 'PostGIS', 'QGIS', 'Leaflet / Mapbox / OpenLayers', 'OSRM'] },
        databases: { title: 'Bases de datos', items: ['PostgreSQL', 'SQL Server', 'Firebase / Firestore', 'Alembic (migraciones)'] },
        ai: { title: 'IA', items: ['LLMs (Groq, Gemini)', 'Whisper (voz a texto)'] },
        infra: { title: 'Infraestructura', items: ['Docker', 'Linux (Ubuntu)', 'Git', 'GitHub'] },
        architecture: {
          title: 'Arquitectura y prácticas',
          items: ['Migración de sistemas legacy', 'APIs RESTful', 'Principios SOLID', 'Patrones de diseño'],
        },
        languages: { title: 'Idiomas', items: ['Español (nativo)', 'Inglés (B1)'] },
      },
      experienceTitle: 'Experiencia laboral',
      personalProjectsCta: 'Lo que hago por gusto, fuera del trabajo, está en',
      personalProjectsLink: 'Proyectos personales',
      experience: {
        role: 'Programador Fullstack → Tech Lead',
        company: 'Municipalidad de Córdoba — Secretaría de Ciudad Inteligente y Transformación Digital',
        period: '2024 — Actualidad',
        projects: [
          {
            id: 'geoportal',
            name: 'Geoportal Municipal',
            tag: "Proyecto actual · Tech Lead de un equipo de 3 desarrolladores",
            summary:
              "Lo diseñé y lidero desde cero (Python/FastAPI + Vue 3/Quasar + PostGIS/GeoServer): hoy son 190+ capas publicadas y 237 endpoints REST en 29 módulos, usados por distintas áreas del gobierno y por vecinos desde el celular.",
            bullets: [
              "Buscador en lenguaje natural con IA: el vecino escribe o dicta lo que necesita (\"barberías en Alberdi\") y el mapa le muestra la capa, el filtro y la ubicación. El modelo solo interpreta y el backend valida todo contra el catálogo real, así que una alucinación nunca llega al mapa. Corre sobre cuentas gratuitas (Groq + Gemini), con búsqueda por voz y una pantalla para \"enseñarle\" respuestas.",
              "Editor colaborativo de trazas: cada área dibuja y corrige sus datos sobre el mapa sin tocar el dato oficial. Los cambios pasan por una bandeja de revisión y se publican recién cuando alguien los aprueba, con historial completo para volver atrás y control de ediciones simultáneas.",
              "Diseñé el DER de la base de datos en solitario e implementé el sistema de migraciones con Alembic sobre el entorno productivo.",
              "Construí todo el esquema de seguridad: gestión de usuarios, roles y grupos de trabajo, permisos para aplicaciones externas y control fino para compartir capas y grupos de capas. Además, el servidor de mapas (GeoServer) quedó detrás del backend, sin exposición directa al público.",
              "Antes de que se conviertan en incidentes: eliminé un patrón N+1 en datasets geográficos pesados y detecté por iniciativa propia vulnerabilidades de seguridad que nadie había reportado.",
              "Ruteo propio sobre OSRM y recorrido en vivo para el operativo de la visita papal, pensado para seguirlo desde el celular.",
              "Sumé un modo de accesibilidad pensado para adultos mayores y exportación a Excel/CSV/KML/GeoJSON.",
            ],
          },
          {
            id: 'panol',
            name: 'Sistema de Pañol — Dirección de Telecomunicaciones y Conectividad',
            tag: 'Nov – Dic 2026 · Tech Lead de un equipo de 4 desarrolladores',
            bullets: [
              'Web app (FastAPI + PostgreSQL + Vue 3/Quasar) que controla herramientas, materiales y equipos de red: cada retiro y devolución lo firma el técnico con su PIN, para cortar pérdidas y compras innecesarias.',
              'Hice el relevamiento con los usuarios, escribí el documento de reglas de negocio del equipo y diseñé el DER completo (3 versiones, 17+ iteraciones): auditoría inmutable con triggers y cadena de hashes HMAC, control de concurrencia y stock que solo cambia por movimientos.',
              'Desarrollé de punta a punta el módulo de Catálogo e Inventario: ~30 pantallas, importación desde Excel, facturas en AWS S3 y ~75 tests de integración.',
              'Lectura automática de facturas: extrae los renglones de PDFs y fotos con OCR local (RapidOCR + ONNX Runtime, sin servicios externos) y los cruza con el catálogo para que nunca quede con duplicados.',
              'Diseñé junto al personal del pañol el sistema de codificación del inventario: código por unidad o por producto según la trazabilidad que necesita cada tipo (cada taladro y cada switch tienen el suyo; los tornillos comparten uno), impreso con un generador propio de Code 128.',
            ],
          },
          {
            id: 'mbta',
            name: 'Sistema de Gestión de Trabajadores Municipales (MBTA) y Portal de Comunicaciones',
            tag: 'En paralelo',
            bullets: [
              'Migré backend y frontend de PHP/Laravel a FastAPI + Vue.js sin cortar el servicio, sumando funcionalidades nuevas que ideamos durante el proceso, no solo un traspaso 1 a 1.',
              'Participé en la restructuración del modelo de datos de MBTA: pasó de una base no relacional de 40 tablas sin mucho sentido a un esquema ordenado y pensado para las necesidades reales del sistema.',
            ],
          },
          {
            id: 'compras',
            name: 'Sistema de Compras Electrónicas',
            tag: null,
            bullets: [
              'Formé parte del equipo inicial que construyó el sistema de compras electrónicas de la ciudad, con APIs en FastAPI e interfaces reactivas en Vue.js (Quasar), hoy corriendo a escala de gobierno.',
            ],
          },
        ],
      },
      timelineTitle: 'Formación',
      timeline: [
        {
          period: '2022 — 2025',
          title: 'Analista de Sistemas',
          place: 'Colegio Universitario IES',
          description:
            'Formación técnica en desarrollo de software, bases de datos y arquitectura de sistemas. Proyecto de tesis: ERP / sistema de gestión full-stack para un negocio real de la industria alimenticia ("La Porteña"), desde el modelo de datos hasta el deploy.',
        },
        {
          period: '2019 — 2022',
          title: 'Licenciatura en Ciencias de la Computación (2° año)',
          place: 'Universidad Nacional de Córdoba',
          description: '',
        },
      ],
    },
    projects: {
      title: 'Proyectos personales',
      subtitle: 'Lo que construyo fuera del trabajo, por gusto: de un sistema de gestión para un negocio real a un par de apps que nacieron para resolver algo con amigos. Mi experiencia laboral está en Sobre mí.',
      brandLabel: 'Desarrollados bajo mi marca freelance',
      viewRepo: 'Ver repo',
      viewFrontRepo: 'Repo frontend',
      viewBackRepo: 'Repo backend',
      viewDemo: 'Ver demo',
      statusLive: 'Demo pública',
      statusPrivate: 'Cliente real · sin demo pública',
      items: {
        portenia: {
          name: 'La Porteña — Sistema de gestión',
          tagline: 'Proyecto de tesis, ERP full-stack para un negocio real',
          description:
            'ERP completo desarrollado como proyecto de tesis para un negocio real de la industria alimenticia: autenticación, generación de reportes en PDF/Excel y migración de un sistema legacy a una arquitectura moderna.',
        },
        yasta: {
          name: 'YASTA',
          tagline: 'PWA para organizar partidos de fútbol amateur',
          description:
            'Progressive Web App para armar y organizar partidos de fútbol amateur con amigos: grupos, convocatorias y disponibilidad, con sincronización en Firebase y soporte offline.',
        },
        album: {
          name: 'Álbum Mundial 2026',
          tagline: 'PWA del álbum de figuritas del Mundial, con sync en tiempo real',
          description:
            'PWA para llevar el álbum de figuritas del Mundial 2026 con 980 figuritas, sincronización en tiempo real vía Firestore, modo oscuro, soporte offline y una vista de intercambios con amigos.',
        },
      },
    },
    contact: {
      title: 'Hablemos',
      subtitle: '¿Tenés un proyecto en mente o una posición donde encaje? Escribime directamente, sin formularios de por medio.',
      email: 'Email',
      linkedin: 'LinkedIn',
      github: 'GitHub',
    },
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      projects: 'Projects',
      contact: 'Contact',
      themeToLight: 'Switch to the light side',
      themeToDark: 'Switch to the dark side',
    },
    home: {
      greeting: "Hi, I'm",
      name: 'Gastón Silva',
      role: 'Full Stack Developer · Tech Lead',
      location: 'Córdoba, Argentina',
      tagline:
        "I build products end to end: from the data model to the interface people actually use. I'm as obsessed with learning new tech as I am with a good last-minute comeback.",
      ctaProjects: 'View projects',
      ctaContact: "Let's talk",
      downloadCv: 'Download CV',
    },
    about: {
      title: 'About me',
      downloadCv: 'Download CV',
      intro: [
        "I'm a Full Stack Developer and Systems Analyst, with backend as my main strength. I'm currently Tech Lead of a team of 3 in the public sector, leading the development of a geospatial (GIS) platform for the Municipality of Córdoba.",
        "What I enjoy most about my job isn't just shipping features — it's finding the problem before it blows up: the vulnerability nobody reported, the bottleneck that would've taken down a production system, or the ghost bug nobody else could find.",
        'Outside working hours I stay in the same groove, just for fun. I design and deploy projects end to end, like a complete ERP for the food industry, or dive into migrating entire legacy systems to modern architectures without cutting the service for a single day.',
        'And when I turn off the screen, the rest of my head belongs to football, Star Wars, Marvel and my cats: Malta, Niza and Moka, who is no longer here but still walks with me. All three are wandering around the bottom of this site.',
      ],
      skillsTitle: 'Tech stack',
      skills: {
        backend: { title: 'Backend', items: ['Python (FastAPI)', 'Node.js (Express)', 'PHP (Laravel)'] },
        frontend: { title: 'Frontend', items: ['React', 'Vue.js (Quasar)', 'TypeScript'] },
        gis: { title: 'GIS', items: ['GeoServer', 'PostGIS', 'QGIS', 'Leaflet / Mapbox / OpenLayers', 'OSRM'] },
        databases: { title: 'Databases', items: ['PostgreSQL', 'SQL Server', 'Firebase / Firestore', 'Alembic (migrations)'] },
        ai: { title: 'AI', items: ['LLMs (Groq, Gemini)', 'Whisper (speech to text)'] },
        infra: { title: 'Infrastructure', items: ['Docker', 'Linux (Ubuntu)', 'Git', 'GitHub'] },
        architecture: {
          title: 'Architecture & practices',
          items: ['Legacy system migration', 'RESTful APIs', 'SOLID principles', 'Design patterns'],
        },
        languages: { title: 'Languages', items: ['Spanish (native)', 'English (B1)'] },
      },
      experienceTitle: 'Work experience',
      personalProjectsCta: 'What I build for fun, outside work, is in',
      personalProjectsLink: 'Personal projects',
      experience: {
        role: 'Fullstack Developer → Tech Lead',
        company: 'Municipality of Córdoba — Secretariat of Smart City & Digital Transformation',
        period: '2024 — Present',
        projects: [
          {
            id: 'geoportal',
            name: 'Municipal Geoportal',
            tag: "Current project · Tech Lead of a 3-developer team",
            summary:
              "I designed it from scratch and lead it (Python/FastAPI + Vue 3/Quasar + PostGIS/GeoServer): today it's 190+ published layers and 237 REST endpoints across 29 modules, used by multiple government areas and by citizens on their phones.",
            bullets: [
              "Natural-language search with AI: citizens type or say what they need (\"barbershops in Alberdi\") and the map shows them the right layer, filter and location. The model only interprets and the backend validates everything against the real catalog, so a hallucination never reaches the map. Runs on free tiers (Groq + Gemini), with voice search and an admin screen to \"teach\" it answers.",
              "Collaborative trace editor: each department draws and fixes its data on the map without touching the official data. Changes go through a review inbox and are published only once someone approves them, with full history to roll back and control over simultaneous edits.",
              "Designed the database ERD on my own and implemented the migrations system with Alembic on the production environment.",
              "Built the entire security layer: user, role and work-group management, permissions for external applications, and fine-grained control for sharing layers and layer groups. The map server (GeoServer) also sits behind the backend, never exposed directly to the public.",
              "Before they turn into incidents: I eliminated an N+1 pattern on heavy geographic datasets and proactively found security vulnerabilities nobody had reported.",
              "Custom routing on OSRM and a live route for the papal visit operation, built to follow from a phone.",
              "Added an accessibility mode designed for senior citizens and export to Excel/CSV/KML/GeoJSON.",
            ],
          },
          {
            id: 'panol',
            name: 'Tool Store Management System — Telecommunications & Connectivity Directorate',
            tag: 'Nov – Dec 2026 · Tech Lead of a 4-developer team',
            bullets: [
              'Web app (FastAPI + PostgreSQL + Vue 3/Quasar) that tracks tools, materials and network equipment: every check-out and return is signed by the technician with their PIN, to stop losses and unnecessary purchases.',
              'Ran the requirements survey with the users, wrote the business rules document the team works from, and designed the full ERD (3 major versions, 17+ iterations): immutable audit log with triggers and an HMAC hash chain, concurrency control, and stock that only changes through movements.',
              'Built the Catalog & Inventory module end to end: ~30 screens, Excel import, invoices stored on AWS S3 and ~75 integration tests.',
              'Automatic invoice reading: extracts line items from PDFs and photos with local OCR (RapidOCR + ONNX Runtime, no external services) and matches them against the catalog so it never ends up with duplicates.',
              'Designed the inventory coding system together with the tool store staff: one code per unit or per product depending on how much traceability each item type needs (every drill and switch gets its own; screws share one), printed with a custom Code 128 generator.',
            ],
          },
          {
            id: 'mbta',
            name: 'Municipal Workers Management System (MBTA) & Communications Portal',
            tag: 'In parallel',
            bullets: [
              "Migrated the backend and frontend from PHP/Laravel to FastAPI + Vue.js without cutting the service, adding new features we designed along the way — not just a 1-to-1 port.",
              'Contributed to restructuring the MBTA data model: it went from a non-relational, 40-table mess with little logic to an organized schema built around what the system actually needed.',
            ],
          },
          {
            id: 'compras',
            name: 'Electronic Procurement System',
            tag: null,
            bullets: [
              'Part of the founding team that built the city\'s electronic procurement system, with FastAPI APIs and reactive Vue.js (Quasar) interfaces, now running at government scale.',
            ],
          },
        ],
      },
      timelineTitle: 'Education',
      timeline: [
        {
          period: '2022 — 2025',
          title: 'Systems Analyst',
          place: 'Colegio Universitario IES',
          description:
            'Technical degree in software development, databases and systems architecture. Thesis project: full-stack ERP / management system for a real food industry business ("La Porteña"), from the data model to deployment.',
        },
        {
          period: '2019 — 2022',
          title: 'B.Sc. in Computer Science (2nd year)',
          place: 'Universidad Nacional de Córdoba',
          description: '',
        },
      ],
    },
    projects: {
      title: 'Personal projects',
      subtitle: 'What I build outside work, just for fun: from a management system for a real business to a couple of apps born to solve something with friends. My work experience is in About.',
      brandLabel: 'Built under my freelance brand',
      viewRepo: 'View repo',
      viewFrontRepo: 'Frontend repo',
      viewBackRepo: 'Backend repo',
      viewDemo: 'View demo',
      statusLive: 'Public demo',
      statusPrivate: 'Real client · no public demo',
      items: {
        portenia: {
          name: 'La Porteña — Management System',
          tagline: 'Thesis project, full-stack ERP for a real business',
          description:
            'Complete ERP built as a thesis project for a real food industry business: authentication, PDF/Excel report generation, and migration from a legacy system to a modern architecture.',
        },
        yasta: {
          name: 'YASTA',
          tagline: 'PWA to organize amateur football matches',
          description:
            'Progressive Web App to set up and organize amateur football matches with friends: groups, call-ups and availability, with Firebase sync and offline support.',
        },
        album: {
          name: 'World Cup 2026 Album',
          tagline: 'World Cup sticker album PWA with real-time sync',
          description:
            'PWA to track the World Cup 2026 sticker album — 980 stickers, real-time sync via Firestore, dark mode, offline support, and a trading view to swap stickers with friends.',
        },
      },
    },
    contact: {
      title: "Let's talk",
      subtitle: 'Got a project in mind or a role where I could fit in? Reach out directly, no forms in between.',
      email: 'Email',
      linkedin: 'LinkedIn',
      github: 'GitHub',
    },
  },
}
