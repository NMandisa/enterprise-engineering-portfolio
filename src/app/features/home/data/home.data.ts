import { OverviewContent } from '../models/home.model';

export const OVERVIEW_DATA: OverviewContent = {
  engineerName: 'Noxolo Mandisa Mkhungo',
  headline: 'Senior Enterprise Java Engineer | SAP Commerce & Backend Systems',
  leadStatement:
    'Engineering enterprise Java backends, SAP Commerce (Hybris) platforms, and relational persistence systems across financial services, large-scale retail, and telecommunications.',
  supportingStatement:
    'Hands-on delivery spanning legacy XML-configured Spring, Java EE, and server-rendered web technologies (JSP, ZK Framework, FreeMarker, Thymeleaf) through modern Java 8–21, Spring Boot 3 modular backend systems, and standalone Angular platforms.',
  philosophy:
    'Strong software engineering starts with mastering the fundamentals. My approach combines sound object-oriented principles, explicit architectural boundaries, and continuous technological evolution to build maintainable, reliable enterprise systems.',
  careerStartYear: 2016,
  corePillars: [
    'Java 8 – 21',
    'Spring Framework & Boot',
    'SAP Commerce',
    'SAP HANA Certified',
    'Angular & REST APIs'
  ],
  industrySectors: [
    'Financial Services & Insurance',
    'Enterprise Retail & Digital Commerce',
    'Telecommunications'
  ],
  githubUrl: 'https://github.com/NMandisa',
  linkedinUrl: 'https://linkedin.com/in/NoxoloMkhungo',
  engineeringCapabilities: [
    {
      id: 'enterprise-backend',
      title: 'Enterprise Backend Engineering',
      domainTag: 'Core Java & Spring',
      description:
        'Designing and maintaining resilient, multi-layered backend services, declarative transaction boundaries, and domain models in high-availability environments.',
      icon: 'bi-cpu-fill'
    },
    {
      id: 'sap-commerce',
      title: 'SAP Commerce Implementations',
      domainTag: 'Digital Commerce',
      description:
        'Customising SAP Commerce (Hybris) platforms, Spring XML-wired service layers, FlexibleSearch queries, ImpEx data pipelines, and storefront extensions.',
      icon: 'bi-diagram-3-fill'
    },
    {
      id: 'enterprise-integration',
      title: 'Enterprise Integration Engineering',
      domainTag: 'System Integration',
      description:
        'System-to-system integration, API contract governance, authentication and authorisation flows, resilience/error handling, and structured data transformation.',
      icon: 'bi-hdd-network-fill'
    },
    {
      id: 'api-occ',
      title: 'API & OCC Service Design',
      domainTag: 'REST & OCC',
      description:
        'Building idempotent RESTful web services, Omni-Commerce Connect (OCC) extensions, DTO projections, and backward-compatible payload contracts.',
      icon: 'bi-arrow-left-right'
    },
    {
      id: 'relational-persistence',
      title: 'Relational Data & Persistence',
      domainTag: 'Data Engineering',
      description:
        'Relational schema normalisation, Hibernate/JPA query tuning, Flyway version-controlled migrations, and enterprise data modelling.',
      icon: 'bi-database-fill-gear'
    },
    {
      id: 'troubleshooting-modernisation',
      title: 'Production Reliability & Modernisation',
      domainTag: 'System Reliability',
      description:
        'Root-cause diagnostics across established enterprise stacks and incremental decoupling toward modular Spring Boot and SPA architectures.',
      icon: 'bi-wrench-adjustable-circle-fill'
    },
    {
      id: 'requirements-architecture',
      title: 'Technical Analysis & Solution Design',
      domainTag: 'Systems Thinking',
      description:
        'Translating complex enterprise business requirements into explicit technical specifications, state models, and maintainable component boundaries.',
      icon: 'bi-boxes'
    }
  ],
  education: [
    {
      id: 'cput-adv-dip',
      qualification: 'Advanced Diploma in ICT in Applications Development',
      institution: 'Cape Peninsula University of Technology (CPUT)',
      period: '2020, 2025 – Present',
      status: 'In Progress',
      qualificationCode: 'NQF 7 • ID 104714'
    },
    {
      id: 'mut-nat-dip',
      qualification: 'National Diploma: Information Technology',
      fieldOfStudy: 'Software Development',
      institution: 'Mangosuthu University of Technology (MUT)',
      period: 'Graduated 2016',
      status: 'Completed'
    }
  ],
  technologyEvolution: [
    {
      era: 'Enterprise Foundations & SSR',
      period: '2016 – 2021',
      title: 'Java EE, XML-Configured Spring & SAP Commerce',
      description:
        'Delivered enterprise digital commerce platforms and backend applications using Java EE, XML-configured Spring application contexts, FlexibleSearch, ImpEx, and server-side rendering engines.',
      technologies: [
        'Java 8',
        'Java EE',
        'Spring Framework (XML Config)',
        'SAP Commerce (Hybris)',
        'FlexibleSearch & ImpEx',
        'JSP & Servlets',
        'ZK Framework',
        'FreeMarker & Thymeleaf'
      ]
    },
    {
      era: 'Modern Backend & Distributed Systems Architecture',
      period: '2021 – Present',
      title: 'Modern Java, Spring Boot 3 & Modular Applications',
      description:
        'Engineering modular backend systems, RESTful integration APIs, and decoupled frontends using modern Java, annotation-driven Spring Boot, schema-versioned PostgreSQL, and standalone Angular.',
      technologies: [
        'Java 8 – 21',
        'Spring Boot 3',
        'Jakarta EE',
        'Spring Data JPA',
        'PostgreSQL & Flyway',
        'RESTful APIs',
        'Angular (v19)',
        'Docker'
      ]
    }
  ],
  skillGroups: [
    {
      id: 'backend',
      title: 'Backend Engineering & Enterprise Java',
      subtitle: 'Delivering transactional enterprise & digital commerce backends',
      icon: 'bi-hdd-stack-fill',
      skills: [
        { name: 'Java 8 – 21', icon: 'bi-cup-hot-fill', classification: 'Language Ecosystem' },
        { name: 'Spring Framework', icon: 'bi-diagram-2-fill', classification: 'Established' },
        { name: 'Spring Boot 3', icon: 'bi-layers-fill', classification: 'Modern' },
        { name: 'Spring XML Config', icon: 'bi-filetype-xml', classification: 'Configuration' },
        { name: 'SAP Commerce (Hybris)', icon: 'bi-diagram-3-fill', classification: 'Enterprise Platform' },
        { name: 'Java EE / Jakarta EE', icon: 'bi-building', classification: 'Enterprise Platform' }
      ]
    },
    {
      id: 'rendering-frontend',
      title: 'Rendering Strategies & Frontend',
      subtitle: 'Server-side rendering strategies to standalone client SPAs',
      icon: 'bi-layout-text-window-reverse',
      skills: [
        { name: 'Angular (v19)', icon: 'bi-code-slash', classification: 'SPA Framework' },
        { name: 'TypeScript / ES6+', icon: 'bi-filetype-ts', classification: 'Modern' },
        { name: 'Thymeleaf', icon: 'bi-file-code', classification: 'SSR' },
        { name: 'FreeMarker', icon: 'bi-filetype-html', classification: 'Templating' },
        { name: 'ZK Framework', icon: 'bi-window-sidebar', classification: 'Server-Centric UI' },
        { name: 'JSP / Servlets', icon: 'bi-file-earmark-code', classification: 'Java Web' }
      ]
    },
    {
      id: 'persistence',
      title: 'Data Platforms & Persistence',
      subtitle: 'Enterprise data platforms, relational modelling, and migrations',
      icon: 'bi-database-fill',
      skills: [
        { name: 'SAP HANA (Certified)', icon: 'bi-hdd-network', classification: 'Data Platform' },
        { name: 'PostgreSQL', icon: 'bi-database', classification: 'Modern' },
        { name: 'MySQL', icon: 'bi-server', classification: 'Established' },
        { name: 'Hibernate / JPA', icon: 'bi-box-arrow-in-right', classification: 'Established' },
        { name: 'Flyway Migrations', icon: 'bi-diagram-3', classification: 'Modern' },
        { name: 'Redis Caching', icon: 'bi-cpu-fill', classification: 'Modern' }
      ]
    },
    {
      id: 'delivery-devops',
      title: 'Build Tooling, CI/CD & Infrastructure',
      subtitle: 'Reproducible builds, containerisation, and automated pipelines',
      icon: 'bi-tools',
      skills: [
        { name: 'Maven', icon: 'bi-box-seam', classification: 'Established' },
        { name: 'Gradle', icon: 'bi-gear-wide-connected', classification: 'Modern' },
        { name: 'Docker', icon: 'bi-box', classification: 'Modern' },
        { name: 'GitHub Actions CI', icon: 'bi-arrow-repeat', classification: 'Modern' },
        { name: 'Git Workflows', icon: 'bi-git', classification: 'Established' },
        { name: 'Linux Environments', icon: 'bi-terminal', classification: 'Established' }
      ]
    }
  ],
 credentials: [
    {
      id: 'cred-sap-hana-2016',
      title: 'SAP HANA Certified Associate (Edition 2016)',
      category: 'SAP Certification',
      issuer: 'SAP (SAP Credential Manager)',
      issueDate: 'December 2016',
      status: 'Verified',
      credentialCode: 'C_HANAIMP_11',
      skillsCovered: [
        'SAP HANA Data Modelling',
        'SQLScript',
        'Information Views',
        'Relational Persistence'
      ]
    },
    {
      id: 'train-sap-hybris-courses',
      title: 'SAP Commerce (Hybris) — Developer & Integration Training',
      category: 'SAP Developer Training',
      issuer: 'SAP Training (HY100E, HY400, HY410, HY430)',
      issueDate: '2017',
      status: 'Completed Training',
      credentialCode: 'HY100E • HY400 • HY410 • HY430',
      skillsCovered: [
        'Hybris Commerce Fundamentals',
        'Commerce Development',
        'Integration & Data Hub',
        'Core Commerce Architecture'
      ]
    },
    {
      id: 'train-sap-erp-activate',
      title: 'SAP ERP, S/4HANA & Activate Methodology Training',
      category: 'SAP Technical Training',
      issuer: 'SAP Training (ACT100, ACT200, S4H01, SAPTEC, TERP10)',
      issueDate: '2016',
      status: 'Completed Training',
      credentialCode: 'ACT100 • ACT200 • S4H01 • SAPTEC • TERP10',
      skillsCovered: [
        'SAP Activate (Agile Delivery)',
        'SAP S/4HANA Overview',
        'NetWeaver / Technical Stack',
        'ERP Business Processes'
      ]
    },
    {
      id: 'arch-togaf',
      title: 'TOGAF® Enterprise Architecture Study — Foundation & Practitioner Pathway',
      category: 'Enterprise Architecture',
      issuer: 'The Open Group (Independent Study)',
      targetYear: 2027,
      status: 'Study Pathway',
      skillsCovered: [
        'Architecture Development Method (ADM)',
        'Enterprise Governance',
        'Solution Architecture'
      ]
    }
  ],
  featuredPocs: [
    {
      id: 'pcm-pim-core',
      domain: 'Master Data Management',
      title: 'PCM / PIM Core Engine',
      summary:
        'Product catalog master data service designed around hierarchical category trees, localised attribute inheritance, and Flyway-versioned PostgreSQL schemas.',
      implementationNote: 'Active: Domain model & Flyway schema. Designed: Redis cache invalidation strategy.',
      engineeringDecisions: [
        'Category & product aggregate boundaries',
        'Localised attribute resolution model',
        'PostgreSQL schema with Flyway migrations',
        'Designed Redis cache-aside strategy'
      ],
      status: 'In Progress',
      tags: ['Java 21', 'Spring Boot 3', 'PostgreSQL', 'Flyway', 'Redis (Designed)'],
      repoUrl: 'https://github.com/NMandisa'
    },
    {
      id: 'order-fulfilment',
      domain: 'Transactional Processing',
      title: 'Fulfilment & Order Processing Engine',
      summary:
        'Order orchestration blueprint focusing on explicit state machine transitions, idempotent REST endpoints, and optimistic database concurrency locking.',
      implementationNote: 'Defined: Architecture blueprint & state transition matrix. Next: Core implementation.',
      engineeringDecisions: [
        'Explicit order lifecycle state machine',
        'Idempotency keys for retry safety',
        'Optimistic locking via JPA @Version',
        'Transactional outbox boundary design'
      ],
      status: 'Designed',
      tags: ['Jakarta EE', 'Spring Boot 3', 'REST API', 'Docker'],
      repoUrl: 'https://github.com/NMandisa'
    }
  ],
  featuredArticles: [
    {
      slug: 'deconstructing-java-persistence-stack',
      title: 'Deconstructing the Java Persistence Stack',
      summary:
        'Examining HikariCP connection pool sizing, Hibernate first/second-level caching mechanics, and JDBC batching behaviour under load.',
      articleType: 'Technical Investigation',
      category: 'Persistence & Performance',
      publishedDate: '2026-03-15',
      readTime: '8 min read'
    },
    {
      slug: 'hierarchical-vs-flat-json-api-design',
      title: 'Hierarchical JSON vs. Flat JSON in RESTful Web Services',
      summary:
        'Evaluating payload structure, Jackson serialisation trade-offs, client coupling, and backward-compatible schema evolution in Spring MVC APIs.',
      articleType: 'Architectural Analysis',
      category: 'API Design',
      publishedDate: '2026-02-10',
      readTime: '6 min read'
    }
  ]
};