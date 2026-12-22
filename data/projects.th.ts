import type { Project } from "./projects";

export const projectsTh: Project[] = [
  {
    name: "Persona Health",
    category: "สุขภาพ",
    company: "iBusiness Corporation (สสส.)",
    description: "แพลตฟอร์มด้านสุขภาพแบบ full-stack สำหรับให้บริการผู้ป่วย",
    details:
      "ร่วมพัฒนาแพลตฟอร์มด้านสุขภาพภายใต้โครงการของ สสส. ทั้งฝั่ง frontend และ backend ทำหน้าจอที่รองรับทุกขนาดอุปกรณ์ และระบบฝั่งเซิร์ฟเวอร์ที่รองรับบริการผู้ป่วยและขั้นตอนการทำงาน",
    techStack: ["React.js", "Next.js", "Node.js", "MySQL"],
  },
  {
    name: "Media Collection System",
    category: "สุขภาพ",
    company: "iBusiness Corporation (สสส.)",
    description: "ระบบรวบรวมและจัดการสื่อสำหรับโครงการของ สสส.",
    details:
      "พัฒนาและดูแลระบบรวบรวมและจัดการสื่อ ทำงานทั้งฝั่ง frontend และ backend เพื่อให้จัดการเนื้อหาได้อย่างเสถียร และเชื่อมต่อกับบริการต้นทางได้",
    techStack: ["React.js", "Node.js", "Express.js", "MSSQL"],
  },
  {
    name: "MOC Event",
    category: "ภาครัฐ",
    company: "iBusiness Corporation (กระทรวงพาณิชย์)",
    description: "แพลตฟอร์มจัดการกิจกรรมของกระทรวงพาณิชย์",
    details:
      "พัฒนาเว็บแอปพลิเคชันจัดการกิจกรรมให้หน่วยงานภาครัฐ รองรับการลงทะเบียน การจัดตารางเวลา และการบริหารจัดการกิจกรรม",
    techStack: ["Next.js", "Node.js", "MySQL"],
  },
  {
    name: "GLAI KepKiao (ใกล้เก็บเกี่ยว)",
    category: "เกษตร",
    company: "iBusiness Corporation (สำนักงานนโยบายและยุทธศาสตร์การค้า)",
    description: "ระบบบริหารเสถียรภาพราคาสินค้าเกษตร",
    details:
      "ระบบของสำนักงานนโยบายและยุทธศาสตร์การค้า (สนค.) กระทรวงพาณิชย์ เชื่อมโยงข้อมูลพื้นที่เพาะปลูก ผลผลิต ตลาด และราคา พร้อมการคาดการณ์ด้วย AI เพื่อให้หน่วยงานเตรียมการได้ก่อนถึงช่วงเก็บเกี่ยว เริ่มนำร่องที่ข้าวนาปี",
    techStack: ["Next.js", "Node.js", "PostgreSQL"],
  },
  {
    name: "Line OA (Lineliff)",
    category: "ธุรกิจ",
    company: "Me Group Enterprise",
    description: "แพลตฟอร์ม Line Official Account พร้อมแชตบอตและการเชื่อมต่อบริการ",
    details:
      "พัฒนา frontend ของแพลตฟอร์ม Line Official Account (Lineliff) โดยเน้นประสบการณ์ผู้ใช้และการเชื่อมต่อกับบริการส่งข้อความของ Line",
    techStack: ["Vue.js", "JavaScript", "Node.js"],
  },
  {
    name: "POS Laundry",
    category: "ระบบขายหน้าร้าน",
    company: "Me Group Enterprise",
    description: "ระบบขายหน้าร้านสำหรับธุรกิจซักรีด",
    details:
      "พัฒนา frontend ของระบบขายหน้าร้านสำหรับผู้ให้บริการซักรีด โดยเน้นให้ใช้งานง่ายและเสถียร รองรับงานปริมาณมากในแต่ละวัน",
    techStack: ["React.js", "JavaScript", "Node.js"],
  },
  {
    name: "Institute of Research and Development (IRD)",
    category: "การศึกษา",
    company: "Me Group Enterprise",
    description: "แพลตฟอร์มบริหารจัดการสถาบันวิจัยและพัฒนา",
    details:
      "พัฒนา frontend ของแพลตฟอร์มบริหารจัดการสถาบันที่สนับสนุนงานวิจัย ทำหน้าจอที่รองรับทุกขนาดอุปกรณ์ และเชื่อมต่อกับ API ฝั่ง backend",
    techStack: ["Vue.js", "JavaScript", "Node.js"],
  },
  {
    name: "SUT UAV Drone",
    category: "งานวิจัย",
    company: "Me Group Enterprise",
    description: "ระบบจัดการข้อมูลโดรน (UAV) ของมหาวิทยาลัยเทคโนโลยีสุรนารี",
    details:
      "พัฒนาเว็บสำหรับจัดการและแสดงผลข้อมูลโดรน UAV โดยเน้นการนำเสนอข้อมูลที่ชัดเจนและการควบคุมที่ตอบสนองดี เหมาะกับงานวิจัย",
    techStack: ["Angular", "JavaScript", "Node.js"],
  },
  {
    name: "Traceability Durio",
    category: "การตรวจสอบย้อนกลับ",
    company: "Me Group Enterprise",
    description: "แพลตฟอร์มตรวจสอบย้อนกลับในห่วงโซ่อุปทานทุเรียน",
    details:
      "พัฒนาเว็บแอปพลิเคชันสำหรับติดตามผลผลิตทุเรียนตลอดห่วงโซ่อุปทาน ทำหน้าจอที่รองรับทุกขนาดอุปกรณ์ และเชื่อมต่อกับบริการเก็บข้อมูล",
    techStack: ["Vue.js", "JavaScript", "Node.js"],
  },
  {
    name: "Company Website (SVOA)",
    category: "เว็บไซต์องค์กร",
    company: "iBusiness Corporation (SVOA)",
    description: "เว็บไซต์องค์กรของ SVOA",
    details:
      "ดูแลและปรับปรุงเว็บไซต์องค์กร ทำ layout ที่รองรับทุกขนาดหน้าจอ และอัปเดตเนื้อหาให้สอดคล้องกับบริการและแบรนด์ของบริษัท",
    techStack: ["Next.js", "React.js", "Tailwind CSS"],
  },
];
