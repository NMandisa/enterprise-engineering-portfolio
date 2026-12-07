import { OverviewContent } from '../models/home.model';

export const OVERVIEW_DATA: OverviewContent = {
  engineerName: 'Noxolo Mandisa Mkhungo',
  headline: 'Senior Enterprise Java Engineer | SAP Commerce & Backend Systems',
  leadStatement:
    'Engineering enterprise Java backends, SAP Commerce (Hybris) platforms, and relational persistence systems across financial services, large-scale retail, and telecommunications.',
  supportingStatement:
    'Hands-on delivery across legacy XML-configured Spring, Java EE, and server-side rendering (JSP, ZK Framework, FreeMarker, Thymeleaf) through modern Java 21, Spring Boot 3 microservices, and standalone Angular platforms.',
  philosophy:
    'Strong software engineering starts with mastering the fundamentals. My approach combines sound object-oriented principles, explicit architectural boundaries, and continuous technological evolution to build maintainable, reliable enterprise systems.',
  careerStartYear: 2016,
  corePillars: [
    'Java 8 – 21',
    'Spring Framework & Boot',
    'SAP Commerce (Hybris)',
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
        'Designing and maintaining resilient, multi-layered backend services, transactional business logic, and domain boundaries in high-availability environments.',
      icon: 'bi-cpu-fill'
    },
    {
      id: 'sap-commerce',
      title: 'SAP Commerce Implementations',
      domainTag: 'Digital Commerce',
      description:
        'Customising SAP Commerce (Hybris) platforms, Spring XML-wired service layers, FlexibleSearch queries, ImpEx data pipelines, and storefront architectures.',
      icon: 'bi-diagram-3-fill'
    },
    {
      id: 'api-integration',
      title: 'API Development & System Integration',
      domainTag: 'REST & OCC',
      description:
        'Building idempotent RESTful web services, Omni-Commerce Connect (OCC) extensions, structured error contracts, and cross-system integrations.',
      icon: 'bi-arrow-left-right'
    },
    {
      id: 'relational-persistence',
      title: 'Relational Data & Persistence',
      domainTag: 'Data Engineering',
      description:
        'Schema normalisation, ORM query optimisation, Flyway version-controlled migrations, and high-performance relational modelling.',
      icon: 'bi-database-fill-gear'
    },
    {
      id: 'troubleshooting-modernisation',
      title: 'Production Troubleshooting & Modernisation',
      domainTag: 'System Reliability',
      description:
        'Root-cause diagnostics across legacy enterprise stacks and incremental migration toward modular Spring Boot and SPA architectures.',
      icon: 'bi-wrench-adjustable-circle-fill'
    },
    {
      id: 'requirements-architecture',
      title: 'Technical Analysis & Solution Design',
      domainTag: 'Systems Thinking',
      description:
        'Translating complex enterprise business requirements into clean technical specifications, state models, and maintainable service contracts.',
      icon: 'bi-boxes'
    }
  ],
  education: [
    {
      id: 'cput-adv-dip',
      qualification: 'Advanced Diploma in Information Technology',
      institution: 'Cape Peninsula University of Technology (CPUT)',
      period: '2020 – 2021'
    },
    {
      id: 'mut-nat-dip',
      qualification: 'National Diploma in Information Technology',
      fieldOfStudy: 'Software Development',
      institution: 'Mangosuthu University of Technology (MUT)',
      period: '2012 – 2015'
    }
  ],
  technologyEvolution: [
    {
      era: 'Enterprise Foundations & SSR',
      period: '2016 – 2021',
      title: 'Java EE, XML-Configured Spring, SAP Commerce & Server-Side Rendering',
      description:
        'Delivered enterprise digital commerce platforms and backend applications using Java EE, XML-configured Spring application contexts, FlexibleSearch, and server-side view engines.',
      technologies: [
        'Java 8',
        'Java EE',
        'Spring Framework (XML Config)',
        'SAP Commerce (Hybris)',
        'JSP & Servlets',
        'ZK Framework',
        'FreeMarker',
        'Thymeleaf'
      ]
    },
    {
      era: 'Modern Backend & Cloud-Native Architecture',
      period: '2021 – Present',
      title: 'Modern Java, Spring Boot 3, Microservices & Standalone Angular',
      description:
        'Engineering modular backend systems and RESTful services across financial and enterprise domains using modern Java, annotation-driven Spring Boot, Flyway migrations, and Angular.',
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
        { name: 'Java 8 – 21', icon: 'bi-cup-hot-fill', role: 'Established' },
        { name: 'Spring Framework', icon: 'bi-diagram-2-fill', role: 'Established' },
        { name: 'Spring Boot 3', icon: 'bi-layers-fill', role: 'Modern' },
        { name: 'Spring XML Config', icon: 'bi-filetype-xml', role: 'Legacy' },
        { name: 'SAP Commerce (Hybris)', icon: 'bi-diagram-3-fill', role: 'Established' },
        { name: 'Java EE / Jakarta EE', icon: 'bi-building', role: 'Established' }
      ]
    },
    {
      id: 'rendering-frontend',
      title: 'Rendering Strategies & Frontend',
      subtitle: 'Server-side rendering templates to standalone Angular SPAs',
      icon: 'bi-layout-text-window-reverse',
      skills: [
        { name: 'Angular (v19)', icon: 'bi-code-slash', role: 'Modern' },
        { name: 'TypeScript / ES6+', icon: 'bi-filetype-ts', role: 'Modern' },
        { name: 'Thymeleaf', icon: 'bi-file-code', role: 'SSR' },
        { name: 'FreeMarker', icon: 'bi-filetype-html', role: 'SSR' },
        { name: 'ZK Framework', icon: 'bi-window-sidebar', role: 'Legacy' },
        { name: 'JSP / Servlets', icon: 'bi-file-earmark-code', role: 'Legacy' }
      ]
    },
    {
      id: 'persistence',
      title: 'Data Persistence & Schema Evolution',
      subtitle: 'Relational modelling, ORM tuning, and versioned migrations',
      icon: 'bi-database-fill',
      skills: [
        { name: 'SAP HANA (Certified)', icon: 'bi-hdd-network', role: 'Established' },
        { name: 'PostgreSQL', icon: 'bi-database', role: 'Modern' },
        { name: 'MySQL', icon: 'bi-server', role: 'Established' },
        { name: 'Hibernate / JPA', icon: 'bi-box-arrow-in-right', role: 'Established' },
        { name: 'Flyway Migrations', icon: 'bi-diagram-3', role: 'Modern' },
        { name: 'Redis Caching', icon: 'bi-cpu-fill', role: 'Modern' }
      ]
    },
    {
      id: 'delivery-devops',
      title: 'Build Tooling, CI/CD & Infrastructure',
      subtitle: 'Reproducible builds, containerisation, and automated pipelines',
      icon: 'bi-tools',
      skills: [
        { name: 'Maven', icon: 'bi-box-seam', role: 'Established' },
        { name: 'Gradle', icon: 'bi-gear-wide-connected', role: 'Modern' },
        { name: 'Docker', icon: 'bi-box', role: 'Modern' },
        { name: 'GitHub Actions CI', icon: 'bi-arrow-repeat', role: 'Modern' },
        { name: 'Git Workflows', icon: 'bi-git', role: 'Established' },
        { name: 'Linux Environments', icon: 'bi-terminal', role: 'Established' }
      ]
    }
  ],
  credentials: [
    {
      id: 'cred-sap-hana-2016',
      title: 'SAP Certified Application Associate – SAP HANA (Edition 2016)',
      category: 'SAP Certification',
      issuer: 'SAP (SAP Credential Manager)',
      issueDate: 'December 2016',
      status: 'Verified',
      credentialCode: 'C_HANAIMP_11',
      skillsCovered: ['SAP HANA Data Modelling', 'SQLScript', 'Information Views', 'Relational Persistence']
    },
    {
      id: 'train-sap-hana-modeling',
      title: 'SAP HANA Modeling & Architecture Curriculum',
      category: 'SAP Technical Training',
      issuer: 'SAP Education (HA100_11 & HA300_11)',
      issueDate: '2016',
      status: 'Completed Training',
      credentialCode: 'HA100_11 / HA300_11',
      skillsCovered: ['Calculation Views', 'Analytic Privileges', 'Performance Optimisation', 'Data Provisioning']
    },
    {
      id: 'arch-togaf',
      title: 'TOGAF® Enterprise Architecture Foundation & Practitioner',
      category: 'Enterprise Architecture',
      issuer: 'The Open Group (Architecture Study)',
      targetYear: 2027,
      status: 'In Progress',
      skillsCovered: ['Architecture Development Method (ADM)', 'Enterprise Governance', 'Solution Architecture']
    }
  ],
  featuredPocs: [
    {
      id: 'pcm-pim-core',
      domain: 'Master Data Management',
      title: 'PCM / PIM Core Engine',
      summary:
        'Product catalog master data service designed around hierarchical category trees, localised attribute inheritance, and Flyway-versioned PostgreSQL schemas.',
      implementationNote: 'Domain model & Flyway schema active; Redis cache layer designed for next iteration.',
      status: 'In Progress',
      tags: ['Java 21', 'Spring Boot 3', 'PostgreSQL', 'Flyway', 'Redis (Planned)'],
      repoUrl: 'https://github.com/NMandisa'
    },
    {
      id: 'order-fulfilment',
      domain: 'Transactional Processing',
      title: 'Fulfilment & Order Processing Engine',
      summary:
        'Order orchestration blueprint focusing on explicit state machine transitions, idempotent REST endpoints, and optimistic database concurrency locking.',
      implementationNote: 'Architecture blueprint & state transition matrix defined; implementation scheduled.',
      status: 'Planned',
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