export const translations = {
  es: {
    nav: {
      home: "Inicio",
      about: "Sobre mí",
      skills: "Habilidades",
      projects: "Experiencia",
      contact: "Contacto"
    },
    hero: {
      greeting: "Hola, soy",
      name: "Mateo Persich",
      title: "Software Engineer",
      subtitle: "TypeScript, Node.js y AWS",
      description: "Tengo 6 años de experiencia construyendo productos con TypeScript, Node.js y AWS. Me interesan el transporte, los viajes y la localización. Fuera del trabajo estoy muy metido en la música y la mezcla, y comparto mis días con mi gata Mandarina, que siempre anda cerca mientras trabajo.",
      viewProjects: "Ver Experiencia",
      contactMe: "Contáctame"
    },
about: {
  title: "Sobre Mí",
  paragraph1: "Software Engineer con 6 años de experiencia profesional. La programación cambió mi vida durante la cuarentena y, desde entonces, estoy profundamente enganchado con la tecnología, especialmente con la inteligencia artificial.",
  paragraph2: "He trabajado en software de transporte sanitario, monitoreo de vehículos y localización en tiempo real, con trayectoria también en fintech y banca.",
  paragraph3: "Al final del día me gusta desconectar y probar recetas nuevas, aunque no es raro que se prenda el foquito y me den ganas de codear en horarios poco convencionales, cuando me siento más productivo. Me interesa conocer nuevas ciudades, por lo que prefiero el trabajo remoto o con posibilidad de relocalización.",
  location: "Córdoba, Argentina",
  status: "Buscando oportunidades remotas o con relocalización"
},

    clients: {
      title: "Clientes"
    },
    skills: {
      title: "Habilidades & Tecnologías",
      description: "Experiencia en metodologías ágiles, diseño de arquitectura, documentación técnica, API REST, GraphQL, microservicios, arquitectura hexagonal, desarrollo móvil y buenas prácticas de desarrollo.",
      categories: {
        languages: "Lenguajes & Frameworks",
        databases: "Bases de Datos & ORM",
        devops: "DevOps & Cloud",
        tools: "Herramientas & Monitoreo"
      },
      items: {
        languages: ["JavaScript", "TypeScript", "Python", "Node.js", "Express", "NestJS", "React", "React Native", "Next.js", "Serverless"],
        databases: ["PostgreSQL", "MongoDB", "MySQL", "DynamoDB", "TypeORM", "Mongoose", "Redis"],
        devops: ["AWS", "Google Cloud", "Azure DevOps", "Docker", "GitHub", "GitHub Actions", "GitLab", "CI/CD", "Backstage", "AWS Lambda", "Step Functions"],
        tools: ["Jest", "DataDog", "CloudWatch", "WebSockets", "Android Studio", "Figma", "VS Code", "IntelliJ IDEA", "Cursor", "Claude Code", "GitHub Copilot", "ChatGPT"]
      }
    },
    experience: {
      title: "Experiencia Laboral",
      jobs: [
        {
          company: "AVENGA LATAM",
          position: "Software Engineer (Contractor)",
          period: "JUN 2023 - PRESENTE",
          linkedIn: "https://www.linkedin.com/company/avenga",
          industry: "Transporte sanitario",
          description: [
            "Servicios serverless en TypeScript sobre AWS para un sistema de logística de transporte sanitario con requisitos de alta disponibilidad.",
            "Integración de localización en tiempo real para el sistema de transporte.",
            "Aplicación móvil con React Native y Android Studio, siguiendo prototipos de Figma.",
            "Frontend en React para el monitoreo de vehículos eléctricos, consumiendo scripts de Python sobre Raspberry Pi.",
            "Mantenimiento de una aplicación de gestión de importaciones para clientes en Polonia.",
            "Decisiones de arquitectura y diseño junto a producto y gerencia de tecnología."
          ],
          tags: ["TypeScript", "AWS", "Serverless", "React Native", "Android Studio", "Figma", "Azure DevOps", "Python", "CI/CD"]
        },
        {
          company: "NIZTECH",
          position: "Software Engineer",
          period: "FEB 2026 - NOV 2026",
          linkedIn: "",
          industry: "Banca",
          description: [
            "Decisiones de arquitectura y escalabilidad en sistemas serverless para un banco privado.",
            "Workflows de orquestación que integran funciones y servicios internos, priorizando disponibilidad y trazabilidad."
          ],
          tags: ["AWS Lambda", "Step Functions", "DynamoDB", "TypeScript", "NestJS", "Serverless"]
        },
        {
          company: "CHUBUT IT",
          position: "Software Engineer",
          period: "SEP 2023 - SEP 2024",
          linkedIn: "https://www.linkedin.com/company/chubutit",
          industry: "DevOps & Gestión de Permisos",
          description: [
            "Desarrollo de una Internal Development Platform (IDP) utilizando Backstage para NaranjaX.",
            "Implementación de integraciones cloud para gestión de repositorios, permisos y servicios internos.",
            "Trabajo con arquitectura serverless usando AWS Lambda y Google Cloud.",
            "Gestión de despliegues y pipelines CI/CD con GitLab."
          ],
          tags: ["Backstage", "AWS Lambda", "Google Cloud", "GitLab", "Serverless"]
        },
        {
          company: "PERSONAL PAY",
          position: "Software Engineer",
          period: "JUL 2022 - ABR 2023",
          linkedIn: "https://www.linkedin.com/company/personal-pay",
          industry: "Fintech",
          description: [
            "Microservicios para una billetera digital con más de 1 millón de usuarios activos.",
            "Testing automatizado y tests de integración.",
            "Observabilidad con CloudWatch y DataDog, y guardias on-call."
          ],
          tags: ["NestJS", "Node.js", "Microservices", "DataDog", "GitLab", "Testing"]
        },
        {
          company: "ACCELEANATION",
          position: "Software Engineer",
          period: "NOV 2021 - NOV 2022",
          linkedIn: "https://www.linkedin.com/company/acceleanation",
          industry: "Acelerador de Ventas",
          description: [
            "Desarrollo de una herramienta interna para generación dinámica de documentos financieros y fiscales para importadores en Uruguay.",
            "Construcción del MVP con trato directo con clientes y ciclos de feedback intensivos.",
            "Stack completo con Express y JavaScript en backend, React en frontend."
          ],
          tags: ["Express", "JavaScript", "React", "REST API", "GitHub"]
        },
        {
          company: "CTRADING",
          position: "Software Engineer",
          period: "OCT 2021 - MAR 2022",
          linkedIn: "https://www.linkedin.com/company/ctradingio",
          industry: "Exchanges & Criptomonedas",
          description: [
            "Desarrollo de plataforma de arbitraje de criptomonedas con integración de múltiples exchanges.",
            "Implementación de capas de caché y scripts de migración SQL con TypeORM.",
            "Desarrollo de web scraping para obtención de datos de mercado y WebSockets para notificaciones en tiempo real."
          ],
          tags: ["NestJS", "TypeScript", "TypeORM", "WebSockets", "GitHub"]
        },
        {
          company: "INTERMEDIA IT",
          position: "Software Engineer",
          period: "JUN 2021 - SEP 2021",
          linkedIn: "https://www.linkedin.com/company/intermedia-interactive-labs",
          industry: "Mobile & Streaming",
          description: [
            "Creación y mantenimiento de contenedores Docker para servicios de la plataforma.",
            "Resolución de errores críticos en Cablevisión Flow para la versión iOS."
          ],
          tags: ["Docker", "iOS", "Debugging", "GitHub"]
        },
        {
          company: "REPLACE IT",
          position: "Software Engineer",
          period: "DIC 2020 - MAY 2021",
          linkedIn: "https://www.linkedin.com/company/replaceit",
          industry: "Casino & Gaming",
          description: [
            "Primera experiencia laboral formal, desarrollando una plataforma de apuestas presencial con sistema de monedas virtuales.",
            "Trabajo colaborativo en equipo integrando juegos de casino con ReactJS, Phaser.io y backend en Node.js.",
            "Desarrollo de habilidades blandas: comunicación con diseñadores externos y participación en reuniones con clientes."
          ],
          tags: ["React", "Node.js", "Phaser.io", "GitHub", "SQL"]
        }
      ]
    },
    contact: {
      title: "Contacto",
      description: "¿Interesado en colaborar? No dudes en contactarme para discutir oportunidades o simplemente charlar sobre tecnología.",
      email: "Email",
      github: "GitHub",
      linkedin: "LinkedIn",
      phone: "Teléfono",
      location: "Ubicación"
    },
    footer: {
      rights: "Todos los derechos reservados."
    }
  },
  en: {
    nav: {
      home: "Home",
      about: "About",
      skills: "Skills",
      projects: "Experience",
      contact: "Contact"
    },
    hero: {
      greeting: "Hi, I'm",
      name: "Mateo Persich",
      title: "Software Engineer",
      subtitle: "TypeScript, Node.js & AWS",
      description: "I have 6 years of experience building products with TypeScript, Node.js and AWS. I am interested in transport, travel and location. Outside work I am really into music and mixing, and I share my days with my cat, Mandarina, who often keeps me company while I work.",
      viewProjects: "View Experience",
      contactMe: "Contact Me"
    },
about: {
  title: "About Me",
  paragraph1: "Software Engineer with 6 years of professional experience. Programming changed my life during the lockdown, and since then I have been deeply engaged with technology, especially artificial intelligence.",
  paragraph2: "I have worked on medical transport software, vehicle monitoring and real-time location, with a background in fintech and banking too.",
  paragraph3: "At the end of the day, I enjoy disconnecting and trying new recipes, although it’s quite common for a spark to hit and make me want to code at unusual hours, when I feel most productive. I’m especially interested in discovering new cities, which is why I prefer remote work or relocation opportunities.",
  location: "Córdoba, Argentina",
  status: "Open to remote or relocation opportunities"
},
    clients: {
      title: "Clients"
    },
    skills: {
      title: "Skills & Technologies",
      description: "Experience in agile methodologies, architecture design, technical documentation, REST APIs, GraphQL, microservices, hexagonal architecture, mobile development, and best development practices.",
      categories: {
        languages: "Languages & Frameworks",
        databases: "Databases & ORM",
        devops: "DevOps & Cloud",
        tools: "Tools & Monitoring"
      },
      items: {
        languages: ["JavaScript", "TypeScript", "Python", "Node.js", "Express", "NestJS", "React", "React Native", "Next.js", "Serverless"],
        databases: ["PostgreSQL", "MongoDB", "MySQL", "DynamoDB", "TypeORM", "Mongoose", "Redis"],
        devops: ["AWS", "Google Cloud", "Azure DevOps", "Docker", "GitHub", "GitHub Actions", "GitLab", "CI/CD", "Backstage", "AWS Lambda", "Step Functions"],
        tools: ["Jest", "DataDog", "CloudWatch", "WebSockets", "Android Studio", "Figma", "VS Code", "IntelliJ IDEA", "Cursor", "Claude Code", "GitHub Copilot", "ChatGPT"]
      }
    },
    experience: {
      title: "Work Experience",
      jobs: [
        {
          company: "AVENGA LATAM",
          position: "Software Engineer (Contractor)",
          period: "JUN 2023 - PRESENT",
          linkedIn: "https://www.linkedin.com/company/avenga",
          industry: "Medical transport",
          description: [
            "Serverless TypeScript services on AWS for a high-availability medical transport logistics system.",
            "Real-time location integrations for the transport system.",
            "Mobile application with React Native and Android Studio, following Figma prototypes.",
            "React front end for electric vehicle monitoring, consuming Python scripts running on Raspberry Pi.",
            "Maintenance of an import management application for clients in Poland.",
            "Architecture and design decisions with product and technology management."
          ],
          tags: ["TypeScript", "AWS", "Serverless", "React Native", "Android Studio", "Figma", "Azure DevOps", "Python", "CI/CD"]
        },
        {
          company: "NIZTECH",
          position: "Software Engineer",
          period: "FEB 2026 - NOV 2026",
          linkedIn: "",
          industry: "Banking",
          description: [
            "Architecture and scalability decisions for serverless systems at a private bank.",
            "Orchestration workflows across functions and internal services, prioritising availability and traceability."
          ],
          tags: ["AWS Lambda", "Step Functions", "DynamoDB", "TypeScript", "NestJS", "Serverless"]
        },
        {
          company: "CHUBUT IT",
          position: "Software Engineer",
          period: "SEP 2023 - SEP 2024",
          linkedIn: "https://www.linkedin.com/company/chubutit",
          industry: "DevOps & Permissions Management",
          description: [
            "Development of an Internal Development Platform (IDP) using Backstage for NaranjaX.",
            "Implementation of cloud integrations for repository management, permissions, and internal services.",
            "Work with serverless architecture using AWS Lambda and Google Cloud.",
            "Deployment management and CI/CD pipelines with GitLab."
          ],
          tags: ["Backstage", "AWS Lambda", "Google Cloud", "GitLab", "Serverless"]
        },
        {
          company: "PERSONAL PAY",
          position: "Software Engineer",
          period: "JUL 2022 - APR 2023",
          linkedIn: "https://www.linkedin.com/company/personal-pay",
          industry: "Fintech",
          description: [
            "Microservices for a digital wallet with over 1 million active users.",
            "Automated and integration testing.",
            "Observability with CloudWatch and DataDog, and on-call shifts."
          ],
          tags: ["NestJS", "Node.js", "Microservices", "DataDog", "GitLab", "Testing"]
        },
        {
          company: "ACCELEANATION",
          position: "Software Engineer",
          period: "NOV 2021 - NOV 2022",
          linkedIn: "https://www.linkedin.com/company/acceleanation",
          industry: "Sales Accelerator",
          description: [
            "Development of an internal tool for dynamic generation of financial and tax documents for importers in Uruguay.",
            "MVP construction with direct client interaction and intensive feedback cycles.",
            "Full stack with Express and JavaScript on backend, React on frontend."
          ],
          tags: ["Express", "JavaScript", "React", "REST API", "GitHub"]
        },
        {
          company: "CTRADING",
          position: "Software Engineer",
          period: "OCT 2021 - MAR 2022",
          linkedIn: "https://www.linkedin.com/company/ctradingio",
          industry: "Exchanges & Cryptocurrency",
          description: [
            "Development of cryptocurrency arbitrage platform with multiple exchange integration.",
            "Implementation of caching layers and SQL migration scripts with TypeORM.",
            "Development of web scraping for market data retrieval and WebSockets for real-time notifications."
          ],
          tags: ["NestJS", "TypeScript", "TypeORM", "WebSockets", "GitHub"]
        },
        {
          company: "INTERMEDIA IT",
          position: "Software Engineer",
          period: "JUN 2021 - SEP 2021",
          linkedIn: "https://www.linkedin.com/company/intermedia-interactive-labs",
          industry: "Mobile & Streaming",
          description: [
            "Creation and maintenance of Docker containers for platform services.",
            "Resolution of critical bugs in Cablevisión Flow for the iOS version."
          ],
          tags: ["Docker", "iOS", "Debugging", "GitHub"]
        },
        {
          company: "REPLACE IT",
          position: "Software Engineer",
          period: "DEC 2020 - MAY 2021",
          linkedIn: "https://www.linkedin.com/company/replaceit",
          industry: "Casino & Gaming",
          description: [
            "First formal work experience, developing an on-site betting platform with virtual currency system.",
            "Collaborative teamwork integrating casino games with ReactJS, Phaser.io, and Node.js backend.",
            "Soft skills development: communication with external designers and participation in client meetings."
          ],
          tags: ["React", "Node.js", "Phaser.io", "GitHub", "SQL"]
        }
      ]
    },
    contact: {
      title: "Get In Touch",
      description: "Interested in collaborating? Feel free to reach out to discuss opportunities or simply chat about technology.",
      email: "Email",
      github: "GitHub",
      linkedin: "LinkedIn",
      phone: "Phone",
      location: "Location"
    },
    footer: {
      rights: "All rights reserved."
    }
  }
};

export type Language = 'es' | 'en';
export type TranslationKeys = typeof translations.es;
