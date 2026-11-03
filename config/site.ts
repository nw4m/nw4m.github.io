import type { NavLink, Social, Stat, Card, Tech } from "@/types";

export const profile = {
  name: "Wisky",
  title: "Xonen",
  tagline: "DEVELOPER · Software Engineer",
  heading: "Portfolio",
  about:
    "I'm Wisky, a developer focused on building Discord bots and backend systems. I work mainly in JavaScript and Python to create feature-rich, scalable bots, and use C++ when performance and low-level control matter. I have a solid understanding of systems development — from designing efficient architectures to handling concurrency and memory. I care about writing clean, maintainable code and building tools that actually solve problems.",
} as const;

export const meta = {
  url: "https://nw4m.github.io",
  title: "Wisky / Dev",
  description: "I love pancakes",
  thumbnail: "/banner.gif",
  thumbnailSize: { width: 498, height: 280 },
} as const;

export const assets = {
  background: "/bg.jpg",
  avatar: "/avatar.png",
} as const;

export const navLinks: NavLink[] = [];

export const socials: Social[] = [
  { name: "Discord", href: "https://discord.com/users/1037400038629965854", handle: "Wisky" },
  { name: "Github", href: "https://github.com/nw4m", handle: "github.com/nw4m" },
];

export const callToAction = {
  label: "Projects",
  mobileLabel: "View Projects",
  href: "https://github.com/nw4m",
} as const;

export const stats: Stat[] = [
  { label: "Experience", value: "2+ Years" },
  { label: "Projects", value: "1" },
  { label: "Family", value: "30K+" },
  { label: "Age", value: "16 Years" },
];

export const techStack: Tech[] = [
  { name: "JavaScript", icon: "javascript" },
  { name: "Python", icon: "python" },
  { name: "C++", icon: "cplusplus" },
  { name: "TypeScript", icon: "typescript" },
  { name: "Node.js", icon: "node" },
  { name: "Discord", icon: "discord" },
];

export const skills: Card[] = [
  {
    title: "Discord Bot Development",
    body: "Building feature-rich Discord bots with JavaScript and Python — command handling, event systems, slash commands, permissions, database integration, and deployment on Linux servers.",
    icon: "bot",
  },
  {
    title: "Systems Development",
    body: "Designing and building efficient systems with a focus on architecture, performance, and reliability. Comfortable with low-level concepts, memory management, and concurrency using C++.",
    icon: "systems",
  },
  {
    title: "Backend & Automation",
    body: "Node.js APIs and services plus Python scripting for automation, data processing, and tooling that removes repetitive work from the pipeline.",
    icon: "server",
  },
];

export const tools: Card[] = [
  {
    title: "Jira",
    body: "Project tracking and agile workflow management — planning sprints, managing issues, and keeping development organized across teams.",
    icon: "jira",
  },
  {
    title: "Postman",
    body: "API development and testing — building, documenting, and debugging HTTP requests and automated test collections.",
    icon: "postman",
  },
  {
    title: "Docker",
    body: "Containerizing applications and services for consistent, reproducible deployments across dev and production environments.",
    icon: "docker",
  },
  {
    title: "Arch Linux",
    body: "I use Arch btw. Primary development environment — minimal, fast, and fully customized. Deep familiarity with Linux internals, package management, and system configuration.",
    icon: "arch",
  },
];

export const sections = {
  about: "About Me",
  techStack: "Tech Stack",
  skills: "Skills",
  tools: "Tools",
  connect: "Connect",
} as const;

export const footer = {
  copyright: `© ${profile.name} 2026`,
} as const;
