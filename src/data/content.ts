// All the words on the site live here. Search for TODO and replace each one.

export const profile = {
  name: "Arhum Bashir",
  title: "Senior Software Engineer and tech lead",
  tagline:
    "I build the telemetry, monitoring and alerting that help healthcare teams fix critical problems before they reach the people giving and receiving care.",
  about: [
    "I'm a senior software engineer and tech lead at Providence in the Seattle area. My team owns telemetry, monitoring and alerting for cross-relational data across the enterprise, so mission-critical systems can be reported on and dealt with quickly, before a caregiver or a patient feels the impact.",
    "I like building things from the ground up. Away from the keyboard I'm usually watching Formula 1 (Mercedes, always), chasing a good coffee or a good meal, or heading for the mountains.",
  ],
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
  place: string;
  period: string;
  points: string[];
};

export const experience: Role[] = [
  {
    role: "Senior Software Engineer and Tech Lead",
    org: "Providence",
    place: "Seattle area",
    period: "2024-present",
    points: [
      "Lead telemetry, monitoring and alerting for data that spans systems across the enterprise.",
      "Built an in-house observability platform and brought it to production within six months, avoiding renewal of $1M+ in third-party platform contracts and saving the organization money.",
      "Lead automation and harness initiatives using internally provisioned LLMs to increase velocity across teams in the pillar, and own moonshot efforts in previously unexplored domains focused on saving organizational time, money, and resources.",
    ],
  },
  {
    role: "Software Engineer",
    org: "Replenium Inc",
    place: "",
    period: "2020-2024",
    points: [
      "Built UI and backend microservices for a grocery retail application plug-in that enables automatic replenishment.",
      "Handled retail client integrations and on-call support for the application.",
    ],
  },
];

export type Project = { name: string; href?: string; blurb: string; stack: string[] };

export const projects: Project[] = [
  {
    name: "pit-wall: F1 Telemetry Replay",
    href: "https://github.com/Arhum24/pit-wall",
    blurb:
      "A Go CLI and replay engine for historical Formula 1 telemetry. Queries the OpenF1 API and emits timestamp-ordered JSON samples at adjustable playback speeds, providing repeatable input for observability experiments.",
    stack: ["Go", "OpenF1 API", "JSON", "GitHub Actions"],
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

export type OpenSourceContribution = {
  title: string;
  project: string;
  year: string;
  href: string;
  blurb: string;
};

export const openSourceContributions: OpenSourceContribution[] = [
  {
    title: "Add ARIA roles to the month-view grid",
    project: "angular-calendar",
    year: "2021",
    href: "https://github.com/mattlewis92/angular-calendar/pull/1498",
    blurb:
      "Added row and gridcell semantics to calendar month views to help assistive technologies interpret the grid structure.",
  },
  {
    title: "Add listbox semantics to the dropdown panel",
    project: "ng-select",
    year: "2023",
    href: "https://github.com/ng-select/ng-select/pull/2199",
    blurb:
      "Added the listbox ARIA role to the dropdown items container, improving how assistive technologies identify the options list.",
  },
];

export type Article = { title: string; venue: string; date: string; href: string };

// Add articles, publications and open-source contributions here.
// Example: { title: "Title", venue: "Where it appeared", date: "2026", href: "https://..." }
export const writing: Article[] = [];
