import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "pawnhero",
    name: "PawnHero",
    description:
      "Production pawnshop platform connecting customer services and internal operations. My work spans backend APIs, system integrations, MySQL, legacy maintenance, and cloud delivery.",
    image: "/images/projects/pawnhero-home.png",
    features: [
      "Customer Portal",
      "CMS",
      "Referral Management",
      "Dashboard",
      "Reports",
    ],
    technologies: [
      "React",
      "Elixir",
      "Phoenix",
      "Node.js",
      "MySQL",
      "AWS",
      "Google Cloud",
      "CI/CD",
    ],
    focus: [
      "Production REST APIs",
      "Internal integrations",
      "Legacy maintenance",
      "Cloud infrastructure",
    ],
    liveUrl: "https://www.pawnhero.ph",
    caseStudy: {
      overview:
        "PawnHero is a production business platform supporting customer and internal pawnshop workflows, including customer management, transactions, referrals, dashboards, and reporting.",
      problem:
        "Customer-facing services and internal teams depend on connected application workflows and data. Changes must account for existing business processes and the applications already used in day-to-day operations.",
      role: "I develop and maintain backend services and REST APIs, work on full stack features and internal integrations, and support production applications and cloud infrastructure. My responsibilities include maintaining legacy systems and investigating production issues.",
      technicalWork:
        "Develop and maintain services using Elixir/Phoenix and Node.js, integrate REST APIs with internal systems, and work with MySQL queries and application data. Frontend work connects React interfaces to those services for customer and administrative workflows.",
      engineeringContext:
        "The engineering work extends beyond new features: tracing issues through APIs and databases, maintaining existing behavior, and supporting changes in a live business system. It combines application development with ongoing operational responsibility.",
      deployment:
        "Support AWS and Google Cloud infrastructure and CI/CD deployment workflows, including hands-on work with EC2, S3, RDS, Amplify, Compute Engine, Cloud Run, and cloud storage and databases. Maintain environments and troubleshoot production applications.",
    },
  },
  {
    slug: "luxein",
    name: "LuxeIn",
    description:
      "Luxury e-commerce and inventory platform. Frontend and backend work connects the product catalog, authentication, and internal management workflows through APIs and MySQL.",
    image: "/images/projects/luxein-home.png",
    features: [
      "CMS",
      "Product Catalog",
      "Authentication",
      "Loan Management",
      "Inventory",
    ],
    technologies: ["Next.js", "Node.js", "React", "MySQL"],
    focus: [
      "E-commerce interfaces",
      "API integration",
      "Backend services",
      "Catalog & inventory workflows",
    ],
    liveUrl: "https://www.luxein.com",
    caseStudy: {
      overview:
        "LuxeIn is a luxury item marketplace with customer-facing commerce and internal tools for product catalogs, authentication, loan management, and inventory.",
      problem:
        "Commerce and inventory operations need connected interfaces and backend data so users can browse products and internal teams can manage the information behind them.",
      role: "My work covers frontend and backend development, including application interfaces, API integration, authentication, and backend services for commerce and management workflows.",
      technicalWork:
        "Work with React and Next.js interfaces, Node.js backend services, and MySQL data. Connect product and management screens to APIs, with attention to the relationship between catalog data, inventory, and application behavior.",
      engineeringContext:
        "This project brings customer-facing commerce and internal business tools together. The technical focus is on keeping interface behavior and backend workflows connected across the application.",
    },
  },
  {
    slug: "maildesk",
    name: "MailDesk",
    description:
      "An email service application with separate company workspaces, contact management, and HTML campaigns. I built the web interface, REST API, provider integrations, and persistent campaign queue, with deployment support for Vercel and Supabase.",
    image: "/images/projects/maildesk-app-login.png",
    imageFit: "contain",
    features: [
      "Company Workspaces",
      "SES / Gmail / SMTP",
      "HTML Campaigns",
      "Contact Imports",
      "Campaign Queue",
      "Unsubscribe Management",
      "Integration API",
    ],
    technologies: [
      "JavaScript",
      "Node.js",
      "Express",
      "PostgreSQL",
      "SQLite",
      "AWS SES",
      "SMTP",
      "Supabase",
      "Vercel",
    ],
    focus: [
      "Backend & REST APIs",
      "Email provider integrations",
      "Persistent queues",
      "Serverless deployment",
    ],
    caseStudy: {
      overview:
        "MailDesk is a standalone email service application for managing company workspaces, provider connections, contacts, campaigns, and sending activity. It supports AWS SES, Gmail, and custom SMTP, with a web interface and REST API for integration with other applications.",
      problem:
        "Email campaigns involve more than sending a message: teams need to manage audiences, protect provider credentials, preview content, respect unsubscribe requests, and understand send outcomes. MailDesk brings those steps into one workflow while keeping each company’s data separate.",
      role: "I built the JavaScript web interface and Node.js/Express backend, including contact imports, campaign editing, provider integrations, authentication, and company-scoped API access. I also implemented database persistence, campaign processing, and configuration for a Vercel/Supabase deployment.",
      technicalWork:
        "Developed REST endpoints for contacts and campaigns, with idempotent campaign creation and scoped API keys. Integrated AWS SES and SMTP providers, encrypted saved provider settings, and added Google/GitHub sign-in. HTML email support includes sanitization, isolated previews, and a generated plain-text alternative.",
      engineeringContext:
        "The database-backed queue tracks recipient outcomes, applies sending limits, and checks unsubscribe suppressions before sending. Transactions coordinate workers across instances. Interrupted or uncertain sends are held for review instead of automatically retried, reducing the risk of duplicate messages without treating provider acceptance as confirmed delivery.",
      deployment:
        "Implemented separate local and serverless runtime paths: SQLite with a local worker for development, and Supabase PostgreSQL with the Express application on Vercel. The deployment configuration uses Supabase Cron to invoke an authenticated worker for bounded processing, so sending does not depend on a continuously running server process.",
    },
  },
  {
    slug: "personal-portfolio",
    name: "Jervz Lab",
    description:
      "My personal engineering portfolio, built with Next.js, React, and TypeScript. It brings project case studies, career history, and a downloadable resume into a responsive, accessible interface.",
    image: "/images/projects/jervz-lab-home.png",
    features: [
      "Responsive UI",
      "Theme System",
      "SEO",
      "Reduced-motion Support",
      "Case Studies",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
    ],
    focus: [
      "Typed content models",
      "Reusable UI components",
      "Accessibility",
      "Search metadata",
    ],
    repository: "https://github.com/jervz09/jervy-portfolio",
    liveUrl: "https://jervz-lab.vercel.app/",
    caseStudy: {
      overview:
        "Jervz Lab is my portfolio for presenting professional application development, backend, and cloud/DevOps work alongside personal projects.",
      problem:
        "Recruiters need to understand my role, technical strengths, and project responsibilities quickly, while being able to explore individual projects and download a resume.",
      role: "I built and maintain the portfolio’s interface, reusable sections, typed content data, project routes, theme system, and search metadata.",
      technicalWork:
        "Use the Next.js App Router and TypeScript data models to generate project pages from centralized content. React components share Tailwind styling, while Framer Motion provides transitions with reduced-motion support. The site includes a PDF download route and a contact form backed by a Gmail SMTP endpoint.",
      engineeringContext:
        "Content and presentation are kept separate so career and project details can change without rebuilding the interface. Semantic sections, responsive layouts, light/dark themes, and reduced-motion support make the content usable across different devices and preferences.",
      deployment:
        "Hosted on Vercel, with page-specific metadata, canonical URLs, Person structured data, a sitemap, and robots configuration. The source is available on GitHub.",
    },
  },
  {
    slug: "classquest",
    name: "ClassQuest",
    description:
      "A classroom learning platform that connects teacher-led quests and content management with student quizzes, XP, achievements, and private class leaderboards.",
    image: "/images/projects/classquest-home.png",
    secondaryImage: "/images/projects/mathquest/integer-ace-story.png",
    secondaryImageFit: "cover",
    visualLabel: "ClassQuest · web",
    secondaryVisualLabel: "MathQuest · offline learning",
    features: [
      "Guided Teacher Authoring",
      "Versioned MathQuest Releases",
      "Asset Uploads & Previews",
      "Class Assignments",
      "Offline Student Learning",
      "Teacher Analytics",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "Flutter",
    ],
    focus: [
      "Teacher authoring & publishing",
      "Versioned offline content",
      "Student pairing & sync",
      "Learning analytics",
    ],
    liveUrl: "https://classquest-app.vercel.app",
    caseStudy: {
      overview:
        "ClassQuest is the teacher and classroom layer of a broader learning direction: teachers create structured, versioned MathQuest content, assign it to classes, and review synced learning results. Students participate through quizzes, XP, achievements, and private class leaderboards, with Integer Ace as the offline-first student module.",
      problem:
        "Teachers need to publish useful learning content without editing JSON, assign the right version to their classes, and understand synced results. Students need a focused learning client that can download lessons and assets once, then continue learning and queue attempts while offline.",
      role: "My project work spans the ClassQuest web experience and its MathQuest/Integer Ace integration: guided teacher authoring, release validation, asset uploads, class assignment controls, student pairing, offline sync, and teacher-facing result summaries.",
      technicalWork:
        "Use Next.js, React, TypeScript, Tailwind CSS, Supabase, and schema-versioned release manifests to organize classes, quizzes, guided content forms, asset uploads, assignments, analytics, and progress. Integer Ace is a Flutter client that downloads MathQuest lessons, PDFs/images, exercises, and quizzes into local storage, then queues quiz attempts for later sync.",
      engineeringContext:
        "The technical emphasis is keeping two products legible as one learning system: approachable teacher workflows, explicit versioning and access controls, privacy-aware teacher analytics, and reliable student learning when connectivity is intermittent.",
    },
  },
];

export const featuredProjects = projects.filter(
  (project) => project.featured !== false,
);
