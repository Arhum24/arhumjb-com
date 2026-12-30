export const profile = {
  name: "Arhum Bashir",
  title: "Senior Software Engineer / Tech Lead",
  tagline:
    "I build the telemetry, monitoring and alerting that help healthcare teams fix critical problems before they reach the people giving and receiving care.",
  about: [
    "I'm a senior software engineer and tech lead at Providence Health and Services in the Seattle area. My team owns telemetry, monitoring and alerting for enterprise operational systems, helping teams identify and resolve issues quickly.",
    "I like building things from the ground up. Away from the keyboard I'm usually watching Formula 1 (Mercedes, always), chasing a good coffee or a good meal, or heading for the mountains.",
  ],
  resume: {
    pdf: "/Arhum-Bashir-Resume.pdf",
    docx: "/Arhum-Bashir-Resume.docx",
  },
  links: {
    github: "https://github.com/Arhum24",
    linkedin: "https://www.linkedin.com/in/arhum-bashir-88a9b7156/",
    email: "arhumj.b@gmail.com",
    source: "https://github.com/Arhum24/arhumjb-com",
  },
};

export type Role = {
  role: string;
  org: string;
  place?: string;
  period: string;
  points: string[];
  stack?: string[];
};

export const experience: Role[] = [
  {
    role: "Senior Software Engineer / Tech Lead",
    org: "Providence Health and Services",
    place: "Seattle area",
    period: "March 2024 – Present (Tech Lead since January 2025)",
    points: [
      "Own an enterprise observability platform built on Observe that centralizes operational telemetry from collaboration, synthetic-monitoring and network sources through OpenTelemetry collectors, HTTP APIs and Azure Functions with Managed Identity.",
      "Run 8 production data pipelines ingesting about 200 GB per day, onboard roughly three teams per quarter, and extend coverage to cybersecurity datasets.",
      "Built a cross-dataset correlation engine that surfaces service degradation and compliance breaches enterprise-wide and opens ServiceNow incidents for major events.",
      "Set the ingestion strategy for each onboarding team and publish the guides, standards and best practices that make platform adoption consistent.",
      "Promoted to Tech Lead in January 2025: provide technical direction and strategic alignment, and mentor senior engineers on delivery automation, debugging strategy and pull request review.",
      "Build Harness automations that increase delivery velocity across the pillar, and lead moonshot efforts that use provisioned LLMs to save time, money and resources in unexplored domains.",
      "Built and productionized an in-house dashboarding, data-shaping and alerting app within six months, delivering more than $1M in organizational savings.",
      "Delivered invoice-processing workflows with PDF parsing and anomaly detection for the invoice payments team.",
    ],
    stack: [
      "Go", "Azure", "AKS", "Key Vault", "Azure Functions", "Application Insights",
      "OpenTelemetry", "Observe", "ServiceNow", "Snowflake", "Argo CD",
      "JFrog Artifactory", "Harness", "GitHub Actions", "React", "Vite",
    ],
  },
  {
    role: "Senior Software Engineer",
    org: "Tkxel",
    period: "September 2023 – March 2024",
    points: [
      "Contributed to a legacy application porting and transformation project.",
      "Analyzed fintech development work for UAE clients, reducing operational costs by 40% and improving system efficiency by 20%.",
      "Supported pre-sales and managed projects in Jira.",
    ],
  },
  {
    role: "Full Stack Software Engineer",
    org: "Replenium Inc.",
    period: "October 2020 – September 2023",
    points: [
      "Built the UI and backend microservices for a grocery-retail application plug-in that automates replenishment.",
      "Handled client integrations and on-call support for the application.",
    ],
  },
];

export type Project = { name: string; href?: string; blurb: string; stack: string[] };

export const projects: Project[] = [
  {
    name: "NightShift: Local AI Agent Lab",
    href: "https://github.com/Arhum24/nightshift",
    blurb:
      "A local-first AI automation stack that combines scheduled RSS and OpenAlex research briefs, Telegram health alerts, and a chat-driven prototype workflow. n8n orchestrates local Ollama models, Qdrant memory, and containerized demos. Planned: integrate Pitwall race schedules and qualifying/race-day updates.",
    stack: ["n8n", "Ollama", "OpenAlex", "Qdrant", "FastAPI", "Docker", "Telegram"],
  },
  {
    name: "pit-wall",
    href: "https://github.com/Arhum24/pit-wall",
    blurb:
      "A Go CLI and replay engine for historical Formula 1 telemetry from OpenF1, built as repeatable input for observability experiments. Planned: track past, current, and upcoming races with dates and venues, then route qualifying and race-day stats through NightShift for scheduled updates and concise AI summaries.",
    stack: ["Go", "OpenF1", "GitHub Actions"],
  },
  {
    name: "arhumjb.com",
    href: "https://github.com/Arhum24/arhumjb-com",
    blurb:
      "This site. A single page built with Vite, React and GSAP, where scrolling drives a car across the finish line. Deployed on Cloudflare.",
    stack: ["TypeScript", "React", "GSAP", "Cloudflare"],
  },
  {
    name: "BioAI: Medical Imaging Prototype",
    blurb:
      "A 2020 three-person university prototype combining patient and appointment workflows with biopsy and chest X-ray analysis. My focus was medical-lab image preparation and augmentation, custom biopsy-model training, and UI, with contributions across the stack. The team recalls about 85% validation accuracy on a 100-image biopsy set; the repository contains no evaluation report. The demo showed X-ray conditions with heatmaps. React and Node.js ran on free-tier Heroku, with Django inference tunneled through ngrok. An academic prototype, not clinically validated.",
    stack: ["React", "React Native", "Node.js", "Django", "Python", "Keras", "Heroku", "ngrok"],
  },
];

export type Article = { title: string; venue: string; date: string; href: string };

export const writing: Article[] = [
  {
    title: "Add ARIA roles to the month-view grid",
    venue: "angular-calendar, merged PR #1498",
    date: "2021",
    href: "https://github.com/mattlewis92/angular-calendar/pull/1498",
  },
  {
    title: "Add listbox semantics to the dropdown panel",
    venue: "ng-select, merged PR #2199",
    date: "2023",
    href: "https://github.com/ng-select/ng-select/pull/2199",
  },
];
