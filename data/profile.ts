export type Profile = {
  name: string;
  firstName: string;
  lastName: string;
  role: string;
  roles: string[];
  tagline: string;
  summary: string;
  email: string;
  phone: string;
  phoneHref: string;
  location: string;
  age: number;
  experience: string;
  nationality: string;
  availability: string;
  education: string;
  socials: {
    github: string;
    linkedin: string;
  };
};

export const profile: Profile = {
  name: "Santichai Yarasit",
  firstName: "Santichai",
  lastName: "Yarasit",
  role: "Full Stack Developer",
  roles: ["Full Stack Developer", "Frontend Engineer", "Backend Developer"],
  tagline:
    "5+ years building web applications that solve real problems across healthcare, government, and corporate platforms.",
  summary:
    "Full Stack Developer with over 5 years of experience in web, front-end, and back-end development. Skilled in building and maintaining web applications using modern technologies such as React.js, Next.js, Node.js, Express.js, MySQL, and MSSQL. Experienced in delivering projects across healthcare, government, research, POS, and corporate website platforms.",
  email: "santichai2959@gmail.com",
  phone: "09-1776-9353",
  phoneHref: "tel:+66917769353",
  location: "Bangkok, Thailand",
  age: 26,
  experience: "5+ years",
  nationality: "Thai",
  availability: "1 month notice",
  education: "B.Inf.Sc., Suranaree University of Technology",
  socials: {
    github: "https://github.com/santichai404",
    linkedin:
      "https://www.linkedin.com/in/santichai-yarasit-b5b037348",
  },
};
