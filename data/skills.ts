export type SkillCategory = {
  name: string;
  iconName: "Layout" | "Server" | "Database" | "Code" | "Wrench";
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    name: "Frontend",
    iconName: "Layout",
    skills: ["React.js", "Next.js", "Vue.js", "Angular", "HTML", "CSS", "JavaScript"],
  },
  {
    name: "Backend",
    iconName: "Server",
    skills: ["Node.js", "Express.js", "REST API"],
  },
  {
    name: "Database",
    iconName: "Database",
    skills: ["PostgreSQL", "MySQL", "MSSQL", "SQL"],
  },
  {
    name: "Languages",
    iconName: "Code",
    skills: ["JavaScript", "Python", "C++", "SQL"],
  },
  {
    name: "Tools",
    iconName: "Wrench",
    skills: ["Git", "Docker", "PM2", "VS Code", "Visual Studio"],
  },
];
