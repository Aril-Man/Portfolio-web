// All portfolio content, taken from "CV - Azriel Fauzi Hermansyah.pdf" (also served as /cv.pdf).
// Text that differs per language is { en, id }; names, companies and tech stay as-is.
import type { StaticImageData } from "next/image";
import type { IconType } from "react-icons";
import { FaAws, FaJava } from "react-icons/fa";
import {
  LuBookOpen,
  LuBriefcase,
  LuCode,
  LuCodeXml,
  LuGauge,
  LuGraduationCap,
  LuLayers,
  LuPenTool,
  LuPlug,
  LuRocket,
  LuSearch,
  LuServer,
  LuTrendingUp,
  LuWorkflow,
} from "react-icons/lu";
import {
  SiDigitalocean,
  SiDocker,
  SiElasticsearch,
  SiExpress,
  SiFlask,
  SiGin,
  SiGit,
  SiGo,
  SiJavascript,
  SiJenkins,
  SiLaravel,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiPhp,
  SiPostgresql,
  SiPython,
  SiRabbitmq,
  SiReact,
  SiRedis,
  SiSpringboot,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import type { L } from "./i18n";
import nhsShot from "@/assets/projects/nhs.png";
import pulstarShot from "@/assets/projects/pulstar.png";
import rjuShot from "@/assets/projects/rumah-jahit-ummi.png";
import simapShot from "@/assets/projects/simap-tu.png";
import snjShot from "@/assets/projects/snj.png";

export const profile = {
  firstName: "Azriel",
  lastName: "Fauzi",
  fullName: "Azriel Fauzi Hermansyah",
  headline: "Backend Engineer & Full-Stack Developer",
  email: "azrielfauzi23@gmail.com",
  phone: "+62 89654591193", // TODO: replace with the real number before deploying
  github: "https://github.com/Aril-Man",
  linkedin: "https://www.linkedin.com/in/azriel-fauzi-hermansyah/",
  cv: "/cv.pdf",
};

export const nav = [
  { id: "home", label: { en: "Home", id: "Beranda" } },
  { id: "about", label: { en: "About", id: "Tentang" } },
  { id: "skills", label: { en: "Skills", id: "Keahlian" } },
  { id: "work", label: { en: "Work", id: "Karya" } },
  { id: "experience", label: { en: "Experience", id: "Pengalaman" } },
  { id: "contact", label: { en: "Contact", id: "Kontak" } },
] satisfies { id: string; label: L }[];

export const ui = {
  letsTalk: { en: "Let's Talk", id: "Ayo Ngobrol" },
  openMenu: { en: "Open menu", id: "Buka menu" },
  closeMenu: { en: "Close menu", id: "Tutup menu" },
  hi: { en: "Hi, I'm", id: "Halo, saya" },
  heroText: {
    en: "I build scalable and efficient web applications — robust APIs, microservices, and seamless integrations, from idea to deployment.",
    id: "Saya membangun aplikasi web yang scalable dan efisien — API yang andal, microservices, dan integrasi yang mulus, dari ide hingga deployment.",
  },
  viewWork: { en: "View My Work", id: "Lihat Karya Saya" },
  downloadCv: { en: "Download CV", id: "Unduh CV" },
  aboutTitle: { en: "About Me", id: "Tentang Saya" },
  aboutText: {
    en: "A Backend Developer passionate about building scalable and efficient web applications. With expertise in JavaScript, TypeScript, Golang, PHP and Java, I specialize in creating robust systems, optimizing performance, and integrating APIs seamlessly. Open to new opportunities, I am eager to collaborate and craft innovative digital solutions.",
    id: "Backend Developer yang bersemangat membangun aplikasi web yang scalable dan efisien. Dengan keahlian di JavaScript, TypeScript, Golang, PHP, dan Java, saya fokus membuat sistem yang andal, mengoptimalkan performa, dan mengintegrasikan API dengan mulus. Terbuka untuk peluang baru, saya siap berkolaborasi dan menghadirkan solusi digital yang inovatif.",
  },
  skillsTitle: { en: "Skills & Technologies", id: "Keahlian & Teknologi" },
  more: { en: "More", id: "Lainnya" },
  less: { en: "Less", id: "Tutup" },
  workTitle: { en: "Selected Work", id: "Karya Pilihan" },
  viewAll: { en: "View All Projects", id: "Lihat Semua Project" },
  experienceTitle: { en: "Experience", id: "Pengalaman" },
  showMore: { en: "Show more", id: "Lihat lainnya" },
  showLess: { en: "Show less", id: "Sembunyikan" },
  educationTitle: { en: "Education", id: "Pendidikan" },
  processTitle: { en: "My Process", id: "Proses Kerja" },
  contactTitle: { en: "Let's build something meaningful", id: "Mari bangun sesuatu yang bermakna" },
  contactAccent: { en: "together.", id: "bersama." },
  connect: { en: "Let's Connect", id: "Mari Terhubung" },
  rights: { en: "All rights reserved.", id: "Hak cipta dilindungi." },
  switchLang: { en: "Switch language", id: "Ganti bahasa" },
} satisfies Record<string, L>;

export const traits: { icon: IconType; label: L }[] = [
  { icon: LuLayers, label: { en: "Scalable Systems", id: "Sistem Scalable" } },
  { icon: LuGauge, label: { en: "Performance Tuning", id: "Optimasi Performa" } },
  { icon: LuPlug, label: { en: "API Integration", id: "Integrasi API" } },
  { icon: LuCodeXml, label: { en: "Clean Architecture", id: "Clean Architecture" } },
  { icon: LuWorkflow, label: { en: "CI/CD & DevOps", id: "CI/CD & DevOps" } },
  { icon: LuBookOpen, label: { en: "Always Learning", id: "Terus Belajar" } },
];

export type Skill = { name: string; icon: IconType; color: string };

const s = (name: string, icon: IconType, color: string): Skill => ({ name, icon, color });

export const skillGroups: { title: L; items: Skill[] }[] = [
  {
    title: { en: "Languages", id: "Bahasa Pemrograman" },
    items: [
      s("Golang", SiGo, "#00ADD8"),
      s("JavaScript", SiJavascript, "#E5C100"),
      s("PHP", SiPhp, "#777BB4"),
      s("TypeScript", SiTypescript, "#3178C6"),
      s("Python", SiPython, "#3776AB"),
      s("Java", FaJava, "#E76F00"),
    ],
  },
  {
    title: { en: "Frameworks", id: "Framework" },
    items: [
      s("Echo", LuServer, "#00A0D2"),
      s("Gin", SiGin, "#008ECF"),
      s("Express", SiExpress, "#111111"),
      s("Laravel", SiLaravel, "#FF2D20"),
      s("Flask", SiFlask, "#111111"),
      s("Spring Boot", SiSpringboot, "#6DB33F"),
      s("Next.js", SiNextdotjs, "#111111"),
      s("React.js", SiReact, "#14B8D9"),
      s("Tailwind CSS", SiTailwindcss, "#06B6D4"),
    ],
  },
  {
    title: { en: "Tools", id: "Tools" },
    items: [
      s("Git", SiGit, "#F05032"),
      s("Docker", SiDocker, "#2496ED"),
      s("AWS", FaAws, "#FF9900"),
      s("DigitalOcean", SiDigitalocean, "#0080FF"),
      s("Jenkins", SiJenkins, "#D24939"),
      s("CI/CD", LuWorkflow, "#F26B1F"),
      s("RabbitMQ", SiRabbitmq, "#FF6600"),
    ],
  },
  {
    title: { en: "Database", id: "Database" },
    items: [
      s("MySQL", SiMysql, "#4479A1"),
      s("PostgreSQL", SiPostgresql, "#4169E1"),
      s("MongoDB", SiMongodb, "#47A248"),
      s("Redis", SiRedis, "#DC382D"),
      s("Elasticsearch", SiElasticsearch, "#00A9A5"),
    ],
  },
];

const allSkills = skillGroups.flatMap((g) => g.items);
export const featuredSkills = [
  "Golang",
  "TypeScript",
  "PHP",
  "Java",
  "PostgreSQL",
  "Redis",
  "Docker",
  "RabbitMQ",
].map((name) => allSkills.find((x) => x.name === name)!);

export type Project = {
  name: string;
  subtitle: L;
  description: L;
  stack: string[];
  image: StaticImageData; // screenshot (agent-browser, 1440x900) or project cover
  url?: string; // no links yet
};

export const projects: Project[] = [
  {
    name: "Rumah Jahit Ummi",
    subtitle: { en: "Online Tailoring Order Platform", id: "Platform Pemesanan Jahit Online" },
    description: {
      en: "Full-stack ordering platform for a Muslim fashion tailor in Bogor: online orders, order tracking, and QRIS/VA payments.",
      id: "Platform pemesanan full-stack untuk penjahit busana muslim di Bogor: pesan online, lacak pesanan, dan pembayaran QRIS/VA.",
    },
    stack: ["Go (Gin)", "Next.js", "MySQL"],
    image: rjuShot,
  },
  {
    name: "NHS",
    subtitle: { en: "School Finance & Payment System", id: "Sistem Keuangan & Pembayaran Sekolah" },
    description: {
      en: "Backend for an Islamic boarding school: tuition billing, prepaid card transactions, payment gateway, and POS.",
      id: "Backend untuk pondok pesantren: tagihan SPP, transaksi kartu prabayar, payment gateway, dan POS.",
    },
    stack: ["Go", "MySQL", "Docker"],
    image: nhsShot,
  },
  {
    name: "Pulstar",
    subtitle: { en: "Chat-Based QRIS & PPOB Platform", id: "Platform QRIS & PPOB Berbasis Chat" },
    description: {
      en: "Fintech platform at Wetalk letting SMEs accept QRIS payments and sell PPOB right inside WhatsApp & Telegram. Top contributor (1,300+ commits) across 13 microservices.",
      id: "Platform fintech di Wetalk untuk UMKM: terima pembayaran QRIS dan jual PPOB langsung di WhatsApp & Telegram. Kontributor terbesar (1.300+ commit) di 13 microservice.",
    },
    stack: ["Go", "Node.js", "RabbitMQ"],
    image: pulstarShot,
  },
  {
    name: "SNJ Order Bot",
    subtitle: { en: "WhatsApp Meat Ordering Bot", id: "Bot Pemesanan Daging via WhatsApp" },
    description: {
      en: "WhatsApp chatbot for Suri Nusantara Jaya at Wetalk: browse the meat catalog, order by the box, pay via Xendit or cash, and get a PDF pickup ticket.",
      id: "Chatbot WhatsApp untuk Suri Nusantara Jaya di Wetalk: lihat katalog daging, pesan per box, bayar via Xendit atau tunai, dan terima tiket pengambilan PDF.",
    },
    stack: ["Go", "Node.js", "Xendit"],
    image: snjShot,
  },
  {
    name: "SIMAP-TU",
    subtitle: { en: "School Administration System", id: "Sistem Administrasi Sekolah" },
    description: {
      en: "Digitized a school admin office: employee data, archives, and correspondence. Team of 8, 225+ commits.",
      id: "Digitalisasi kantor tata usaha sekolah: data pegawai, arsip, dan surat-menyurat. Tim 8 orang, 225+ commit.",
    },
    stack: ["Laravel", "MySQL", "Tailwind"],
    image: simapShot,
  },
];

const jobType = {
  fulltime: { icon: LuBriefcase, label: { en: "Full-time", id: "Penuh waktu" } },
  freelance: { icon: LuCode, label: { en: "Freelance", id: "Freelance" } },
  intern: { icon: LuGraduationCap, label: { en: "Intern", id: "Magang" } },
} satisfies Record<string, { icon: IconType; label: L }>;

export type Job = {
  role: string;
  company: string;
  type: (typeof jobType)[keyof typeof jobType];
  start: string; // "YYYY-MM"
  end: string | null; // null = present
  summary: L;
};

export const experience: Job[] = [
  {
    role: "Backend Engineer",
    company: "Inilah.com",
    type: jobType.fulltime,
    start: "2025-03",
    end: null,
    summary: {
      en: "Migrated a national news portal from Strapi & Laravel to Go microservices (CQRS); lead contributor to api-service with 600+ commits.",
      id: "Memigrasikan backend portal berita nasional dari Strapi & Laravel ke microservices Go (CQRS); kontributor utama api-service dengan 600+ commit.",
    },
  },
  {
    role: "Back End Developer",
    company: "Vascomm",
    type: jobType.freelance,
    start: "2024-04",
    end: "2025-11",
    summary: {
      en: "Built an email blast system, mobile billing, a merchant dashboard, and online residence registration.",
      id: "Membangun sistem email blast, mobile billing, dashboard merchant, dan pendaftaran domisili online.",
    },
  },
  {
    role: "Back End Developer",
    company: "Wetalk.id",
    type: jobType.fulltime,
    start: "2022-07",
    end: "2024-04",
    summary: {
      en: "Integrated payment gateways (Xendit, Digiflazz), built AI chatbots, and designed API microservices for fintech.",
      id: "Mengintegrasikan payment gateway (Xendit, Digiflazz), membangun chatbot AI, dan merancang API microservices untuk fintech.",
    },
  },
  {
    role: "Full Stack Developer",
    company: "PT. Bangunindo Teknusa Jaya",
    type: jobType.intern,
    start: "2021-07",
    end: "2021-11",
    summary: {
      en: "Built letter type, billing, and office asset management features.",
      id: "Membangun fitur jenis surat, penagihan, dan manajemen aset kantor.",
    },
  },
  {
    role: "Web Developer",
    company: "Kejar.id",
    type: jobType.intern,
    start: "2021-01",
    end: "2021-03",
    summary: {
      en: "Developed real-time APIs, topic pages, and a teacher interface for an e-learning platform.",
      id: "Mengembangkan API real-time, halaman topik, dan antarmuka guru untuk platform e-learning.",
    },
  },
];

export const education: { school: string; degree: L; start: string; end: string }[] = [
  {
    school: "Institut Teknologi Bisnis Swadarma",
    degree: { en: "Engineer's Degree, Information Technology", id: "S1 Teknologi Informasi" },
    start: "2022-09",
    end: "2026-11",
  },
  {
    school: "SMK Wikrama Bogor",
    degree: { en: "Software Engineering", id: "Rekayasa Perangkat Lunak" },
    start: "2019-10",
    end: "2022-06",
  },
];

export const process: { icon: IconType; title: L; text: L }[] = [
  {
    icon: LuSearch,
    title: { en: "Discover", id: "Temukan" },
    text: { en: "Understand the problem deeply.", id: "Pahami masalah secara mendalam." },
  },
  {
    icon: LuPenTool,
    title: { en: "Design", id: "Rancang" },
    text: { en: "Plan the architecture & DB schema.", id: "Rencanakan arsitektur & skema DB." },
  },
  {
    icon: LuCodeXml,
    title: { en: "Develop", id: "Kembangkan" },
    text: { en: "Write clean, tested code.", id: "Tulis kode yang rapi dan teruji." },
  },
  {
    icon: LuRocket,
    title: { en: "Deploy", id: "Rilis" },
    text: { en: "Ship through CI/CD pipelines.", id: "Rilis lewat pipeline CI/CD." },
  },
  {
    icon: LuTrendingUp,
    title: { en: "Improve", id: "Tingkatkan" },
    text: { en: "Monitor, measure, and iterate.", id: "Pantau, ukur, dan iterasi." },
  },
];
