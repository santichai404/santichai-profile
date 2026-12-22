export type Experience = {
  start: string;
  end: string;
  company: string;
  position: string;
  summary: string;
  projects: string[];
  duties: string[];
};

export const experiences: Experience[] = [
  {
    start: "Aug 2024",
    end: "Present",
    company: "iBusiness Corporation Co., Ltd.",
    position: "Full Stack Developer",
    summary:
      "Develop and maintain full-stack web applications for healthcare, government, and corporate platforms.",
    projects: [
      "Persona Health (Thai Health)",
      "Media Collection System (Thai Health)",
      "MOC Event (Ministry of Commerce)",
      "GLAI KepKiao (TPSO)",
      "Company Website (SVOA)",
      "Company Website",
    ],
    duties: [
      "Build responsive user interfaces and server-side functionality to support business requirements.",
      "Collaborate with team members to analyze requirements, implement features, and resolve issues.",
      "Support database management, API integration, and ongoing enhancement of web applications.",
    ],
  },
  {
    start: "Oct 2021",
    end: "Jul 2024",
    company: "Me Group Enterprise Co., Ltd.",
    position: "Front-End Developer",
    summary:
      "Developed and maintained front-end web applications for business, education, research, and traceability platforms.",
    projects: [
      "Line OA (Lineliff)",
      "POS Laundry",
      "Institute of Research and Development (IRD)",
      "SUT UAV Drone",
      "Traceability Durio",
    ],
    duties: [
      "Built responsive, user-friendly interfaces and improved usability across multiple web-based systems.",
      "Collaborated with cross-functional teams to analyze requirements and enhance application performance.",
      "Supported front-end development, system integration, testing, and ongoing maintenance.",
    ],
  },
  {
    start: "Aug 2020",
    end: "Mar 2021",
    company: "Division of Academic Support at SUT",
    position: "Web Developer (Student Employment)",
    summary:
      "Developed and maintained academic support websites to improve access to university information and services.",
    projects: ["Academic Support Website (das-af.sut.ac.th/2020/)"],
    duties: [
      "Assisted in web development, database management, content updates, and website maintenance.",
      "Designed and implemented web pages using fundamental web technologies.",
      "Managed and updated website data to ensure accuracy and smooth system operation.",
    ],
  },
];
