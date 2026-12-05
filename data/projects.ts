
export interface IProject {
  name: string;
  description: string;
  tags: string[];
  href?: string;
  year?: string;
  role?: string;
  image?: string;
  actionLabel?: string;
  download?: boolean;
}

export const projects: IProject[] = [
  {
    name: "ZuriaAI",
    description:
      "An AI ticket-resolution platform with an agent workflow and operations dashboard that triages and resolves support tickets.",
    tags: ["Agent Workflow", "AI Assistant", "Customer Agent"],
    year: "2025",
    href: "https://zuria.stack.me.uk/",
    image: "/screengrabs/zuria-ai.png",
    actionLabel: "Visit Live Project",
  },
  {
    name: "Baandy",
    description: "A landing page for a home-swapping platform.",
    tags: ["Next.js", "Branding", "Web"],
    year: "2025",
    href: "https://baandy.stack.me.uk/",
    image: "/screengrabs/baandy.png",
    actionLabel: "Visit Live Project",
  },
  {
    name: "Chrome Extension",
    description:
      "A browser extension that exposes console logs and network requests of a website/webapp.",
    tags: ["Chrome Extension", "TypeScript", "React"],
    year: "2026",
    href: "/downloads/chrome-extension-dist.zip",
    image: "/screengrabs/logger-extension.png",
    actionLabel: "Download Extension",
    download: true,
  },
];
