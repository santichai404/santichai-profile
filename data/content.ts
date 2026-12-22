import { profile, type Profile } from "./profile";
import { experiences, type Experience } from "./experiences";
import { experiencesTh } from "./experiences.th";
import { projects, type Project } from "./projects";
import { projectsTh } from "./projects.th";
import { skillCategories, type SkillCategory } from "./skills";

export type Locale = "en" | "th";

/** Where each language lives. English is the default. */
export const localePaths: Record<Locale, string> = { en: "/", th: "/th" };

const uiEn = {
  mainNav: "Main",
  about: "About",
  stack: "Stack",
  work: "Work",
  projects: "Projects",
  contact: "Contact",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  language: "Language",
  backToTop: "Back to top",
  close: "Close",
  portraitOf: "Portrait of",
  downloadCv: "Download CV",
  designCv: "Design CV",
  designCvHint: "Dark, best on screen",
  printCv: "Black and white CV",
  printCvHint: "White page, best for printing",
  getInTouch: "Get in touch",
  emailMe: "Email me",
  email: "Email",
  phone: "Phone",
  location: "Location",
  experience: "Experience",
  basedIn: "Based in",
  education: "Education",
  availability: "Availability",
  nationality: "Nationality",
  age: "Age",
  programmingLanguages: "Programming languages",
  contactHeading: "Open to new opportunities.",
  contactText:
    "Whether you have a question about a role, a project, or just want to say hi, I'll get back to you.",
};

export type Ui = typeof uiEn;

const uiTh: Ui = {
  mainNav: "เมนูหลัก",
  about: "เกี่ยวกับ",
  stack: "ทักษะ",
  work: "ประสบการณ์",
  projects: "ผลงาน",
  contact: "ติดต่อ",
  openMenu: "เปิดเมนู",
  closeMenu: "ปิดเมนู",
  language: "ภาษา",
  backToTop: "กลับขึ้นด้านบน",
  close: "ปิด",
  portraitOf: "ภาพถ่ายของ",
  downloadCv: "ดาวน์โหลด CV",
  designCv: "CV แบบดีไซน์",
  designCvHint: "ภาษาอังกฤษ พื้นดำ เหมาะกับดูบนจอ",
  printCv: "CV แบบขาวดำ",
  printCvHint: "ภาษาอังกฤษ พื้นขาว เหมาะกับพิมพ์",
  getInTouch: "ติดต่อผม",
  emailMe: "ส่งอีเมล",
  email: "อีเมล",
  phone: "โทรศัพท์",
  location: "ที่อยู่",
  experience: "ประสบการณ์",
  basedIn: "อยู่ที่",
  education: "การศึกษา",
  availability: "เริ่มงานได้",
  nationality: "สัญชาติ",
  age: "อายุ",
  programmingLanguages: "ภาษาโปรแกรม",
  contactHeading: "เปิดรับโอกาสใหม่ๆ",
  contactText:
    "สอบถามเรื่องตำแหน่งงาน โปรเจกต์ หรือแค่อยากทักทาย ติดต่อมาได้เลย ผมจะตอบกลับครับ",
};

const profileTh: Profile = {
  ...profile,
  name: "สันติชัย ยะระสิทธิ์",
  firstName: "สันติชัย",
  lastName: "ยะระสิทธิ์",
  tagline:
    "พัฒนาเว็บแอปพลิเคชันที่แก้ปัญหาจริงมากว่า 5 ปี ทั้งงานด้านสุขภาพ ภาครัฐ และองค์กร",
  summary:
    "Full Stack Developer ที่มีประสบการณ์กว่า 5 ปี ทั้งงาน frontend และ backend ถนัดพัฒนาและดูแลเว็บแอปพลิเคชันด้วยเทคโนโลยีสมัยใหม่ เช่น React.js, Next.js, Node.js, Express.js, MySQL และ MSSQL มีผลงานทั้งด้านสุขภาพ ภาครัฐ งานวิจัย ระบบ POS และเว็บไซต์องค์กร",
  location: "กรุงเทพฯ",
  experience: "5 ปีขึ้นไป",
  nationality: "ไทย",
  availability: "แจ้งล่วงหน้า 1 เดือน",
  education: "วิทยาการสารสนเทศบัณฑิต ม.เทคโนโลยีสุรนารี",
};

const categoryNamesTh: Record<string, string> = {
  Database: "ฐานข้อมูล",
  Languages: "ภาษาโปรแกรม",
  Tools: "เครื่องมือ",
};

/** The programming-languages category has its own card, in either language. */
const splitSkills = (all: SkillCategory[]) => ({
  stack: all.filter((c) => c.iconName !== "Code"),
  languages: all.find((c) => c.iconName === "Code")?.skills ?? [],
});

export type Content = {
  locale: Locale;
  ui: Ui;
  profile: Profile;
  experiences: Experience[];
  projects: Project[];
  stack: SkillCategory[];
  languages: string[];
};

export const content: Record<Locale, Content> = {
  en: {
    locale: "en",
    ui: uiEn,
    profile,
    experiences,
    projects,
    ...splitSkills(skillCategories),
  },
  th: {
    locale: "th",
    ui: uiTh,
    profile: profileTh,
    experiences: experiencesTh,
    projects: projectsTh,
    ...splitSkills(
      skillCategories.map((c) => ({ ...c, name: categoryNamesTh[c.name] ?? c.name }))
    ),
  },
};
