export interface IProject  {
  name: string;
  description: string;
  tags: string[];

  href?: string;
};

export const projects: IProject[] = [

  {
    name: "ResolveAI",
    description:
      "An AI ticket-resolution platform with an agent workflow and operations dashboard that triages and resolves support tickets.",
    tags: ["Agent Workflow", "AI Assistant", "Customer Agent"],
    href: "",
  },


  {
    name: "Baandy",
    description:
      "A landing page for a  home-swapping platform",
    tags: ["Next.js", "Branding", "Web"],
    href: "",
  },

    {
    name: "Chrome Extension",
    description:
      "A landing page for a  home-swapping platform",
    tags: ["Next.js", "Branding", "Web"],
    href: "",
  },
];
