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
    linkedin: "", // TODO: paste your LinkedIn profile URL
    email: "", // TODO: optional, e.g. "hello@arhumjb.com" once email routing is set up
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
    period: "TODO: start year to present",
    points: [
      "Lead telemetry, monitoring and alerting for data that spans systems across the enterprise.",
      "Make mission-critical services observable so problems are reported and handled quickly, before they affect caregivers or the people in their care.",
      "Set technical direction for the team and build new capabilities from the ground up. TODO: add one measurable result you can share publicly.",
    ],
  },
];

export type Project = { name: string; href: string; blurb: string; stack: string[] };

export const projects: Project[] = [
  {
    name: "arhumjb.com",
    href: "https://github.com/Arhum24/arhumjb-com",
    blurb:
      "This site. A single page built with Vite, React and GSAP, where scrolling drives a car across the finish line. Deployed on Cloudflare.",
    stack: ["TypeScript", "React", "GSAP", "Cloudflare"],
  },
  {
    name: "TODO: your next project",
    href: "https://github.com/Arhum24",
    blurb: "TODO: one or two sentences on what it does and why you built it.",
    stack: ["TODO"],
  },
];

export type Article = { title: string; venue: string; date: string; href: string };

// Add articles, publications and open-source contributions here.
// Example: { title: "Title", venue: "Where it appeared", date: "2026", href: "https://..." }
export const writing: Article[] = [];
