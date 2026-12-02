export interface IProject {
  name: string;
  description: string;
  tags: string[];
  href?: string;
  year?: string;
  role?: string;
  image?: string; 
}

export const projects: IProject[] = [
  {
    name: "ZuriaAI",
    description:
      "An AI ticket-resolution platform with an agent workflow and operations dashboard that triages and resolves support tickets.",
    tags: ["Agent Workflow", "AI Assistant", "Customer Agent"],
    role: "",
    year: "2025",
    href: "",
    image: "/screengrabs/zuria-ai.png",
  },
  {
    name: "Baandy",
    description: "A landing page for a home-swapping platform.",
    tags: ["Next.js", "Branding", "Web"],
    role: "",
    year: "2025",
    href: "",
    image: "/screengrabs/baandy.png",
  },
  {
    name: "Chrome Extension",
    description:
      "A browser extension that exposes console logs and network requests of a website/webapp", 
    tags: ["Chrome Extension", "TypeScript", "React"],
    role: "",
    year: "2026",
    href: "",
    image: "/screengrabs/logger-extension.png",
  },
];