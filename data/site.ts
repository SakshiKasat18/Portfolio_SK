export type ProjectItem = {
  title: string;
  description: string;
  tags: string[];
  github: string;
  live?: string;
};

export type OpenSourceItem = {
  name: string;
  status: string;
  tags: string[];
  links: { label: string; href: string }[];
};

export const siteData = {
  name: "Sakshi Kasat",
  introHeading: "Hi, I am Sakshi Kasat",
  tagline: "Student developer exploring systems, web, and open source",
  terminalTitle: "terminal — sakshi@18.09.2007",
  focusLines: [
    "$ npm run intro",
    "+ sakshi@18.09.2007",
    "focus: open source + backend + systems",
    "building: Loci, CodeGalaxy",
    "status: learning by shipping..."
  ],
  about: `I’m a first-year computer science student also pursuing a BS in Data Science, focused on backend development and open source. I like understanding how interfaces connect to logic, how services communicate, and how real-world systems are structured.

Most of my learning comes from hands-on projects and reading production code — shipping small features, fixing bugs, and improving one piece at a time, alongside conversations around technology and building things with people.`,
  footerLine: "Built by Sakshi Kasat. Hosted on Vercel. Source on GitHub.",
  friendlyLine: "Always exploring better interfaces and cleaner code.",
  links: {
    github: "https://github.com/SakshiKasat18",
    linkedin: "https://www.linkedin.com/in/sakshi-swaprasad-kasat-3258202a6/",
    email: "mailto:sakshisamu18@gmail.com",
    instagram: "https://www.instagram.com/sakshi_kasat_18/",
    twitter: "https://x.com/SakshiKasat1809",
    codechef: "https://www.codechef.com/users/sakshi_k_18",
    resume: "/resume.pdf",
    audio: "/about.mp3"
  },
  skills: {
    languages: [
      "C",
      "C++",
      "Python",
      "JavaScript",
      "TypeScript",
      "Go",
      "Rust",
      "C#"
    ],
    frameworksWeb: ["React", "Next.js", "Flask", "Tailwind CSS", "HTML", "CSS"],
    databases: ["MySQL", "PostgreSQL", "MongoDB"],
    toolsSoftware: ["Git", "GitHub", "VS Code", "Docker", "Postman", "Slack", "Figma", "Canva", "Blender", "Unity"]
  },
  projects: [
    {
      title: "Issue Triage Dashboard",
      description: "A compact dashboard to filter, label, and prioritize engineering issues.",
      tags: ["Next.js", "TypeScript", "Tailwind", "Prisma"],
      github: "https://github.com/your-username/issue-triage-dashboard",
      live: "https://example.com"
    },
    {
      title: "Team Pulse",
      description: "A lightweight team check-in app with trend snapshots and status summaries.",
      tags: ["React", "Node.js", "PostgreSQL"],
      github: "https://github.com/your-username/team-pulse"
    },
    {
      title: "Snippet Shelf",
      description: "Searchable developer snippet manager with tag-based organization.",
      tags: ["Next.js", "MDX", "Fuse.js"],
      github: "https://github.com/your-username/snippet-shelf",
      live: "https://example.com"
    }
  ] as ProjectItem[],
  openSource: [
    {
      name: "Design Tokens CLI",
      status: "Maintaining docs and fixing parser edge-cases.",
      tags: ["Open Source", "CLI", "DX"],
      links: [
        { label: "Repository", href: "https://github.com/your-username/design-tokens-cli" },
        { label: "Recent PR", href: "https://github.com/your-username/design-tokens-cli/pulls" }
      ]
    },
    {
      name: "UI Components Kit",
      status: "Contributing accessibility improvements and keyboard navigation fixes.",
      tags: ["A11y", "React", "Components"],
      links: [
        { label: "Org", href: "https://github.com/your-username" },
        { label: "Issues", href: "https://github.com/your-username/ui-components-kit/issues" }
      ]
    }
  ] as OpenSourceItem[]
};

export const sectionIds = ["intro", "about", "skills", "projects", "footer"];
