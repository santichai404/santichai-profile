export type Project = {
  name: string;
  category: string;
  company: string;
  description: string;
  details: string;
  techStack: string[];
};

export const projects: Project[] = [
  {
    name: "Persona Health",
    category: "Healthcare",
    company: "iBusiness Corporation (Thai Health)",
    description: "Full-stack healthcare platform supporting patient-facing services.",
    details:
      "Contributed to full-stack development of a healthcare platform under the Thai Health initiative. Implemented responsive user interfaces and server-side functionality to support patient services and business workflows.",
    techStack: ["React.js", "Next.js", "Node.js", "MySQL"],
  },
  {
    name: "Media Collection System",
    category: "Healthcare",
    company: "iBusiness Corporation (Thai Health)",
    description: "System for collecting and managing media assets for the Thai Health initiative.",
    details:
      "Built and maintained a media collection and management system. Worked across the stack to deliver reliable content handling and integration with upstream services.",
    techStack: ["React.js", "Node.js", "Express.js", "MSSQL"],
  },
  {
    name: "MOC Event",
    category: "Government",
    company: "iBusiness Corporation (Ministry of Commerce)",
    description: "Event management platform for the Ministry of Commerce.",
    details:
      "Developed an event management web application for a government client. Implemented features to support event registration, scheduling, and administration.",
    techStack: ["Next.js", "Node.js", "MySQL"],
  },
  {
    name: "GLAI KepKiao",
    category: "Agriculture",
    company: "iBusiness Corporation (Trade Policy and Strategy Office)",
    description: "Platform for managing the price stability of Thai farm products.",
    details:
      "A platform for the Trade Policy and Strategy Office (TPSO), Ministry of Commerce. It brings together data on planting areas, production, markets, and prices, with AI-based forecasts, so agencies can prepare before harvest. It starts with in-season rice.",
    techStack: ["Next.js", "Node.js", "PostgreSQL"],
  },
  {
    name: "Line OA (Lineliff)",
    category: "Business",
    company: "Me Group Enterprise",
    description: "Line Official Account platform with chatbot and service integration.",
    details:
      "Developed the front-end for a Line Official Account (Lineliff) platform, focusing on user experience and integration with Line's messaging services.",
    techStack: ["Vue.js", "JavaScript", "Node.js"],
  },
  {
    name: "POS Laundry",
    category: "Point of Sale",
    company: "Me Group Enterprise",
    description: "Point-of-sale system for laundry services.",
    details:
      "Built a responsive front-end for a point-of-sale system used by laundry service operators. Focused on usability and reliability for high-volume daily operations.",
    techStack: ["React.js", "JavaScript", "Node.js"],
  },
  {
    name: "Institute of Research and Development (IRD)",
    category: "Education",
    company: "Me Group Enterprise",
    description: "Research and development institute management platform.",
    details:
      "Developed the front-end for an institute management platform supporting research operations. Implemented responsive interfaces and integrated with backend APIs.",
    techStack: ["Vue.js", "JavaScript", "Node.js"],
  },
  {
    name: "SUT UAV Drone",
    category: "Research",
    company: "Me Group Enterprise",
    description: "Drone (UAV) data management interface for Suranaree University of Technology.",
    details:
      "Built a web interface for managing and visualizing UAV drone data. Focused on clear data presentation and responsive controls for research use cases.",
    techStack: ["Angular", "JavaScript", "Node.js"],
  },
  {
    name: "Traceability Durio",
    category: "Traceability",
    company: "Me Group Enterprise",
    description: "Traceability platform for durian supply chain tracking.",
    details:
      "Developed a traceability web application for tracking durian products through the supply chain. Implemented responsive interfaces and integration with data-collection services.",
    techStack: ["Vue.js", "JavaScript", "Node.js"],
  },
  {
    name: "Company Website (SVOA)",
    category: "Corporate",
    company: "iBusiness Corporation (SVOA)",
    description: "Corporate website for SVOA.",
    details:
      "Maintained and enhanced the corporate website. Implemented responsive layouts and updated content to reflect company services and branding.",
    techStack: ["Next.js", "React.js", "Tailwind CSS"],
  },
];
