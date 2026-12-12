import { LocalizedText, ThemeId } from "@/context/LanguageContext";

/**
 * ============================================================================
 * KATIB PORTFOLIO DATA — "THE CREATION OF KATIB" (3 PERSONAS)
 * ============================================================================
 * รองรับ 3 โทนภาษาที่ผูกกับ 3 ธีมอัตโนมัติ:
 *   - en       : Theme 1 — The Exterior (Personality / Body) โทนสุภาพ เรียบหรู
 *   - th       : Theme 2 — The Creator (Mind / Thoughts) โทนตรรกะ วิเคราะห์ ไม่ดราม่า
 *   - th_heart : Theme 3 — The Real Me (Heart / Emotions) ตอนนี้ใส่ภาษาไทยมาตรฐานเป็น Placeholder
 *                (คุณสามารถแก้ช่อง th_heart เป็นภาษาอีสาน/เสียงในใจได้ทีหลังทันที!)
 * รูปภาพทั้งหมดวางไว้ในโฟลเดอร์ public/images/
 */

export interface ThemeMeta {
  id: ThemeId;
  shortCode: string;
  langBadge: string;
  name: LocalizedText;
  subtitle: LocalizedText;
  roleLabel: string;
}

export const THEME_META: Record<ThemeId, ThemeMeta> = {
  exterior: {
    id: "exterior",
    shortCode: "I",
    langBadge: "EN / TH",
    name: {
      en: "The Exterior",
      th: "The Exterior (เปลือกนอก)",
      th_heart: "The Exterior (ภาพลักษณ์ภายนอก)",
    },
    subtitle: {
      en: "Personality & Form · EN / TH",
      th: "บุคลิกภาพและโครงสร้าง · เลือก EN / TH ได้",
      th_heart: "ตัวตนด้านที่คนทั่วไปเห็น · เลือก EN / TH ได้",
    },
    roleLabel: "EN / TH · Exterior",
  },
  creator: {
    id: "creator",
    shortCode: "II",
    langBadge: "TH",
    name: {
      en: "The Creator",
      th: "The Creator (ความคิด)",
      th_heart: "The Creator (สมองและตรรกะ)",
    },
    subtitle: {
      en: "Mind & Systems · Thai Only (TH)",
      th: "ตรรกะ ระบบเกม และภาพสเก็ตช์ · ภาษาไทย",
      th_heart: "ฝั่งความคิดและการวิเคราะห์ระบบ · ภาษาไทย",
    },
    roleLabel: "TH · Creator",
  },
  realme: {
    id: "realme",
    shortCode: "III",
    langBadge: "IS",
    name: {
      en: "The Real Me",
      th: "The Real Me (ตัวตนจริง)",
      th_heart: "The Real Me (เสียงในใจ)",
    },
    subtitle: {
      en: "Heart & Raw Impulse · Isan Only (IS)",
      th: "อารมณ์และความดิบ · ภาษาอีสาน (IS)",
      th_heart: "ตัวตนข้างในที่แท้จริง · ภาษาอีสาน (IS)",
    },
    roleLabel: "IS · Real Me",
  },
};

export type ProjectCategory =
  | "All"
  | "Character"
  | "Game Design"
  | "2D Art"
  | "3D"
  | "UI/UX"
  | "Game Jam";

export interface ProjectItem {
  id: string;
  featured?: boolean;
  title: string;
  subtitle: LocalizedText;
  primaryCategory: Exclude<ProjectCategory, "All">;
  categories: Exclude<ProjectCategory, "All">[];
  timeline: string;
  summary: LocalizedText;
  role: LocalizedText[];
  teamSize: LocalizedText;
  award?: LocalizedText;
  tools: string[];
  whatILearned: LocalizedText;
  hashtags: string[];
  coverImage: string;
  gallery: string[];
}

export interface AchievementItem {
  id: string;
  type: LocalizedText;
  date: string;
  award: LocalizedText;
  event: LocalizedText;
  description: LocalizedText;
  linkedProjectId?: string;
}

export interface EducationItem {
  id: string;
  monogram: string;
  accent: "green" | "purple";
  school: LocalizedText;
  program: LocalizedText;
  period: string;
  badges: LocalizedText[];
}

export interface ToolGroup {
  id: string;
  title: LocalizedText;
  accent: "green" | "purple" | "cyan" | "fuchsia" | "emerald" | "violet";
  tools: {
    name: string;
    short: string;
    categoryNote?: string;
  }[];
}

export interface HowIWorkStep {
  number: string;
  title: LocalizedText;
  description: LocalizedText;
  accent: "green" | "purple";
}

export interface BeyondItem {
  id: string;
  year: string;
  orgBadge: string;
  title: LocalizedText;
  role: LocalizedText;
  description: LocalizedText;
  images: string[];
}

export const SITE_PROFILE = {
  nickname: "Katib",
  fullName: "Itsada Jiangphukhaio",
  email: "katibpbk@gmail.com",
  location: {
    en: "Bangkok, Thailand",
    th: "กรุงเทพฯ, ประเทศไทย",
    th_heart: "กรุงเทพฯ, ประเทศไทย",
  },
  statusBadge: {
    en: "THE CREATION OF KATIB // ACT I: THE EXTERIOR",
    th: "THE CREATOR // โหมดตรรกะและโครงสร้างความคิด",
    th_heart: "THE REAL ME // เสียงในใจ (IS)",
  },
  heroGreeting: {
    en: "Hello\nI'm Katib\nItsada Jiangphukhaio",
    th: "สวัสดี\nฉันกะติบ\nอิษฎา เจียงภูเขียว",
    th_heart: "หวัดดีงับอ้วง\nกะติบน่าาาา",
  },
  heroRoles: [
    { en: "Game Designer", th: "Game Designer", th_heart: "Game Designer" },
    { en: "Game Artist", th: "Game Artist", th_heart: "Game Artist" },
    { en: "Character Designer", th: "Character Designer", th_heart: "Character Designer" },
  ] as LocalizedText[],
  heroBio: {
    en: "",
    th: "",
    th_heart: "",
  },
  resumeSummary: {
    en: "First-year Games & Interactive Media student specializing in Game Design, Game Art, and Character Design.",
    th: "นักศึกษาปี 1 สาขา Games & Interactive Media เชี่ยวชาญด้าน Game Design, Game Artist และ Character Design",
    th_heart: "นักศึกษาปี 1 สาขา Games & Interactive Media — Game Designer, Game Artist, Character Designer",
  },
  heroAvatar: "/images/profile-exterior.jpg",
  heroAvatars: {
    exterior: "/images/profile-exterior.jpg",
    creator: "/images/profile-creator.jpg",
    realme: "/images/profile-realme.jpg",
  } as Record<ThemeId, string>,
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/katib_b_", key: "instagram" },
    { label: "ArtStation", href: "https://www.artstation.com/polarisstrange5", key: "artstation" },
    { label: "Plooming", href: "#", key: "plooming" }, // ใส่ลิงก์ Plooming ของคุณตรงนี้
    { label: "GitHub", href: "https://github.com/katibB5", key: "github" },
    { label: "Email", href: "mailto:katibpbk@gmail.com", key: "email" },
  ],
  resumePdfUrl: "/resume.pdf",
};

export const UI_LABELS = {
  nav: {
    projects: { en: "Projects", th: "ผลงาน" },
    achievements: { en: "Achievements", th: "รางวัล & กิจกรรม" },
    education: { en: "Education", th: "การศึกษา" },
    tools: { en: "Tools", th: "เครื่องมือ" },
    howIWork: { en: "How I Work", th: "แนวทางการทำงาน" },
    beyond: { en: "Beyond", th: "นอกห้องเรียน" },
    resume: { en: "Resume", th: "เรซูเม่" },
  },
  hero: {
    scroll: { en: "SCROLL", th: "เลื่อนลง" },
    exploreBtn: { en: "Explore Projects", th: "ดูผลงานทั้งหมด" },
    quickSearch: { en: "Quick Search", th: "ค้นหาด่วน" },
    yearBadge: { en: "LV.01 // YEAR 1", th: "LV.01 // ปี 1" },
    classBadge: { en: "GAME & CHAR DESIGN", th: "ออกแบบเกม & ตัวละคร" },
  },
  projects: {
    title: { en: "Projects", th: "ผลงาน (Projects)" },
    subtitle: {
      en: "Selected character concepts, playable prototypes, UI systems, and game jam builds. Click any card to inspect the full breakdown.",
      th: "รวมงานออกแบบตัวละคร โปรโตไทป์เกม ระบบ UI และผลงาน Game Jam — คลิกที่การ์ดเพื่อดูรายละเอียดและภาพทั้งหมดได้เลย",
    },
    featuredTag: { en: "FEATURED SHOWCASE", th: "ผลงานไฮไลต์" },
    viewProject: { en: "View project", th: "ดูรายละเอียด" },
    viewMore: { en: "View more", th: "ดูเพิ่มเติม" },
    showLess: { en: "Show less", th: "ย่อรายการ" },
    categories: {
      All: { en: "All", th: "ทั้งหมด" },
      Character: { en: "Character", th: "ตัวละคร" },
      "Game Design": { en: "Game Design", th: "ออกแบบเกม" },
      "2D Art": { en: "2D Art", th: "ภาพ 2D" },
      "3D": { en: "3D", th: "งาน 3D" },
      "UI/UX": { en: "UI/UX", th: "UI/UX เกม" },
      "Game Jam": { en: "Game Jam", th: "Game Jam" },
    } as Record<ProjectCategory, LocalizedText>,
    modal: {
      role: { en: "Role", th: "บทบาท" },
      team: { en: "Team", th: "ขนาดทีม" },
      timeline: { en: "Timeline", th: "ช่วงเวลา" },
      tools: { en: "Tools Used", th: "เครื่องมือที่ใช้" },
      learned: { en: "What I Learned", th: "สิ่งที่ได้เรียนรู้" },
      highlight: { en: "Highlight / Context", th: "ไฮไลต์ / บริบท" },
      close: { en: "Close", th: "ปิด" },
    },
  },
  achievements: {
    title: { en: "Achievements", th: "รางวัล & การแข่งขัน" },
    subtitle: {
      en: "Game jams, design showcases, and creative milestones along my Year-1 journey. (Sample entries — ready to replace with yours!)",
      th: "ประสบการณ์แข่ง Game Jam โชว์เคสงานออกแบบ และก้าวสำคัญในช่วงปี 1 (ข้อมูลตัวอย่าง — สามารถแก้เป็นข้อมูลจริงได้ทันที)",
    },
    viewProject: { en: "View project", th: "ดูโปรเจกต์" },
    swipeHint: { en: "← Swipe to explore →", th: "← ปัดซ้าย-ขวาเพื่อดูเพิ่มเติม →" },
  },
  education: {
    title: { en: "Education", th: "ประวัติการศึกษา" },
    subtitle: {
      en: "Building a strong foundation in game mechanics, visual storytelling, and interactive media.",
      th: "วางรากฐานด้านการออกแบบระบบเกม การเล่าเรื่องผ่านภาพ และสื่อเชิงโต้ตอบ",
    },
  },
  tools: {
    title: { en: "Tools & Capabilities", th: "เครื่องมือและทักษะ" },
    subtitle: {
      en: "Software and pipelines I use to turn rough sketches into playable characters and worlds.",
      th: "โปรแกรมและกระบวนการทำงานที่ใช้เปลี่ยนไอเดียในหัวให้กลายเป็นตัวละครและเกมที่เล่นได้จริง",
    },
    quote: {
      en: "“A great character tells a story before the player even presses Start.”",
      th: "“ตัวละครที่ออกแบบอย่างมีตรรกะ จะสื่อสารบทบาทได้ตั้งแต่ก่อนผู้เล่นกด Start”",
      th_heart: "“ตัวละครที่ดีมันต้องมีชีวิต มีความรู้สึก ตั้งแต่ก่อนคนเล่นจะกดเริ่มเกมด้วยซ้ำ”",
    },
  },
  howIWork: {
    title: { en: "How I Work", th: "แนวทางการทำงาน" },
    subtitle: {
      en: "My creative loop for designing characters and gameplay systems that feel memorable.",
      th: "วิธีคิดและขั้นตอนการออกแบบตัวละครกับระบบเกมให้เชื่อมโยงกันอย่างลงตัว",
    },
  },
  beyond: {
    title: { en: "Beyond the Work", th: "กิจกรรมนอกห้องเรียน" },
    subtitle: {
      en: "Tap any card to expand the story — game dev communities, sketchbook sessions, and creative fuel.",
      th: "คลิกที่การ์ดเพื่อเปิดอ่านเรื่องราวเต็มๆ — ชุมชนนักพัฒนาเกม เวิร์กชอป และแรงบันดาลใจนอกคลาสเรียน",
    },
    outsideTitle: { en: "Outside the calendar", th: "ความสนใจและงานอดิเรก" },
    tapToExpand: { en: "Tap to read more", th: "แตะเพื่ออ่านเพิ่ม" },
    tapToCollapse: { en: "Tap to collapse", th: "แตะเพื่อย่อ" },
  },
  resume: {
    title: { en: "Resume", th: "เรซูเม่ (Resume)" },
    subtitle: {
      en: "Click a page to zoom in — download when you need the PDF version.",
      th: "คลิกที่หน้าเอกสารเพื่อซูมดูรายละเอียด — หรือกดดาวน์โหลดเป็นไฟล์ PDF ได้เลย",
    },
    downloadPdf: { en: "Download PDF", th: "ดาวน์โหลด PDF" },
    page: { en: "Resume Page", th: "เรซูเม่ หน้า" },
    sampleNotice: {
      en: "Template preview — replace public/resume.pdf with your final PDF anytime",
      th: "ตัวอย่างพรีวิว — สามารถนำไฟล์จริงมาแทนที่ public/resume.pdf ได้ตลอดเวลา",
    },
  },
  footer: {
    heading: {
      en: "Let’s connect",
      th: "ติดต่อและแลกเปลี่ยนไอเดีย",
      th_heart: "แวะมาคุยกันได้นะ",
    },
    subheading: {
      en: "Always open to thoughtful conversations around character design, interactive media, and game systems.",
      th: "ยินดีแลกเปลี่ยนมุมมองเรื่องระบบเกม การออกแบบตัวละคร และโปรเจกต์ทดลองต่างๆ",
      th_heart: "อยากคุยเรื่องเกม อาร์ต ตัวละคร หรือชวนลง Game Jam ทักมาได้เลย (แก้เป็นภาษาอีสานได้ตรงนี้)",
    },
    copied: { en: "Email copied!", th: "คัดลอกอีเมลแล้ว!", th_heart: "ก๊อปอีเมลให้แล้ว!" },
    copyHint: { en: "Click to copy email", th: "คลิกเพื่อคัดลอกอีเมล", th_heart: "กดเพื่อคัดลอกอีเมล" },
  },
  commandPalette: {
    placeholder: {
      en: "Search projects, jump to sections, or run actions...",
      th: "ค้นหาผลงาน ข้ามไปแต่ละหมวด หรือสั่งงานด่วน...",
    },
    navigate: { en: "Navigate", th: "ไปยังหมวดหมู่" },
    actions: { en: "Quick Actions", th: "คำสั่งด่วน" },
    projects: { en: "Projects", th: "ผลงาน" },
    social: { en: "Social", th: "ช่องทางติดต่อ" },
    downloadResume: { en: "Download Resume PDF", th: "ดาวน์โหลด Resume PDF" },
    copyEmail: { en: "Copy Email Address", th: "คัดลอกอีเมล" },
    switchLang: { en: "Switch to Thai (ภาษาไทย)", th: "สลับเป็นภาษาอังกฤษ (English)" },
    noResults: { en: "No matching results found.", th: "ไม่พบรายการที่ค้นหา" },
  },
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "neon-drifter",
    featured: true,
    title: "NEON DRIFTER",
    subtitle: {
      en: "Cyberpunk Protagonist Concept & Combat Silhouette",
      th: "ออกแบบตัวละครเอกแนว Cyberpunk พร้อมชุดและอาวุธพลังงาน",
    },
    primaryCategory: "Character",
    categories: ["Character", "2D Art", "Game Design"],
    timeline: "2026 · Year 1",
    summary: {
      en: "Original cyberpunk street-runner hero designed for a fast-paced melee action game set in rain-soaked futuristic Bangkok.",
      th: "โปรเจกต์ออกแบบตัวละครออริจินัลสายแอ็กชันความเร็วสูง ในฉากหลังกรุงเทพฯ ยุคอนาคต เน้นซิลลูเอตที่อ่านง่ายในฉากมืดด้วยแสงนีออนเขียว-ม่วง",
    },
    role: [
      { en: "Character Designer", th: "ออกแบบตัวละคร" },
      { en: "Concept Artist", th: "คอนเซปต์อาร์ต" },
    ],
    teamSize: { en: "Solo Project", th: "ทำเดี่ยว (Solo)" },
    award: {
      en: "Featured Year-1 Character Showcase · Concept Art Study",
      th: "ผลงานเด่นวิชา Character Concept Study ชั้นปีที่ 1",
    },
    tools: ["Clip Studio Paint", "Photoshop", "Figma", "PureRef"],
    whatILearned: {
      en: "Learned how neon rim-lighting and high-contrast silhouette shapes make a character instantly readable during rapid combat animations on dark cyberpunk backgrounds.",
      th: "ได้เรียนรู้การใช้คู่สีนีออนเขียว-ม่วงและรูปทรงซิลลูเอตที่คมชัด เพื่อให้ผู้เล่นมองเห็นท่าทางตัวละครได้ทันทีแม้ในฉากต่อสู้ที่มืดและเคลื่อนไหวเร็ว",
    },
    hashtags: ["#CharacterDesign", "#Cyberpunk", "#ConceptArt", "#Silhouette"],
    coverImage: "/images/project-neon-drifter.jpg",
    gallery: [
      "/images/project-neon-drifter.jpg",
      "/images/project-boss-concept.jpg",
      "/images/project-hud-system.jpg",
    ],
  },
  {
    id: "void-circuit",
    featured: true,
    title: "VOID CIRCUIT",
    subtitle: {
      en: "Tactical Arena Level Design & Core Loop Prototype",
      th: "ออกแบบด่าน Tactical Arena และระบบ Core Loop ของเกม",
    },
    primaryCategory: "Game Design",
    categories: ["Game Design", "3D", "UI/UX"],
    timeline: "2026 · Year 1",
    summary: {
      en: "A 3v3 isometric cyber-arena concept focused on territory control via glowing data lanes, high-risk power cores, and vertical dash choke points.",
      th: "คอนเซปต์เกมแนว Tactical Arena 3v3 ที่เน้นการยึดพื้นที่ผ่านเส้นทางข้อมูลเรืองแสง ออกแบบจุดปะทะ (Choke Points) และระยะการมองเห็นของผู้เล่นอย่างเป็นระบบ",
    },
    role: [
      { en: "Game Designer", th: "ออกแบบระบบเกม" },
      { en: "Level Designer", th: "ออกแบบด่าน" },
    ],
    teamSize: { en: "3 Members", th: "ทีม 3 คน" },
    award: {
      en: "Best Level Flow Prototype · Campus Mini-Jam",
      th: "รางวัลโปรโตไทป์การไหลของด่านยอดเยี่ยม · Campus Mini-Jam",
    },
    tools: ["Unity", "Blender", "Miro", "Figma"],
    whatILearned: {
      en: "Lighting isn’t just decoration — neon green pathways naturally guide players toward objectives while purple hazard cores signal danger without needing walls of tutorial text.",
      th: "แสงสีในฉากไม่ใช่แค่ความสวยงาม แต่เป็นเครื่องมือนำสายตา เส้นแสงสีเขียวช่วยนำผู้เล่นไปยังเป้าหมาย และแกนพลังงานสีม่วงสื่อถึงเขตอันตรายได้โดยไม่ต้องอธิบายยาว",
    },
    hashtags: ["#GameDesign", "#LevelDesign", "#Unity", "#TacticalArena"],
    coverImage: "/images/project-cyber-arena.jpg",
    gallery: [
      "/images/project-cyber-arena.jpg",
      "/images/project-hud-system.jpg",
      "/images/project-mech-companion.jpg",
    ],
  },
  {
    id: "k09-spectre",
    featured: true,
    title: "K-09 SPECTRE",
    subtitle: {
      en: "Bio-Mechanical Companion Creature & 3D Asset Concept",
      th: "ออกแบบคู่หูจักรกลชีวภาพ (Cyber-Panther) สำหรับเกมแอ็กชัน",
    },
    primaryCategory: "3D",
    categories: ["Character", "3D", "Game Design"],
    timeline: "2026 · Year 1",
    summary: {
      en: "An agile stealth-recon cyber-panther companion designed with modular matte carbon armor, glowing optic visors, and clear animation joint landmarks.",
      th: "ออกแบบสัตว์คู่หูสายลอบเร้น K-09 Spectre เน้นโครงสร้างเกราะคาร์บอนด้าน ตัดกับท่อพลังงานสีเขียวนีออนและไอพ่นสีม่วง พร้อมวางข้อต่อให้เหมาะกับการทำ Rig 3D",
    },
    role: [
      { en: "Creature Designer", th: "ออกแบบสิ่งมีชีวิต/หุ่นยนต์" },
      { en: "3D Lookdev", th: "จัดแสงและพื้นผิว 3D" },
    ],
    teamSize: { en: "Solo Project", th: "ทำเดี่ยว (Solo)" },
    tools: ["Blender", "Substance Painter", "Clip Studio Paint"],
    whatILearned: {
      en: "Designing non-human companions taught me to balance mechanical believability with expressive body language so players feel emotionally attached to their AI partner.",
      th: "การออกแบบคู่หูที่ไม่ใช่มนุษย์ทำให้เข้าใจสมดุลระหว่างความสมจริงของกลไกกับภาษากายที่น่ารักและสื่ออารมณ์ได้ เพื่อให้ผู้เล่นผูกพันกับตัวละคร",
    },
    hashtags: ["#CreatureDesign", "#Mecha", "#3DConcept", "#Blender"],
    coverImage: "/images/project-mech-companion.jpg",
    gallery: [
      "/images/project-mech-companion.jpg",
      "/images/project-neon-drifter.jpg",
      "/images/project-cyber-arena.jpg",
    ],
  },
  {
    id: "glitch-runner-2099",
    featured: true,
    title: "GLITCH RUNNER 2099",
    subtitle: {
      en: "48-Hour Game Jam 2D Action Platformer",
      th: "เกม 2D Action Platformer สร้างเสร็จภายใน 48 ชั่วโมง (Game Jam)",
    },
    primaryCategory: "Game Jam",
    categories: ["Game Jam", "Game Design", "2D Art", "Character"],
    timeline: "Jan 2026 · 48h Jam",
    summary: {
      en: "Fast-paced rooftop dash platformer where players phase-shift between Neon Green (Speed) and Violet (Gravity) layers to escape a collapsing megacity.",
      th: "เกมวิ่งกระโดดบนดาดฟ้าเมืองไซเบอร์พังก์ที่ผู้เล่นสลับมิติสีเขียวนีออน (เร่งความเร็ว) กับสีม่วง (กลับแรงโน้มถ่วง) เพื่อฝ่าอุปสรรคให้ทันเวลา",
    },
    role: [
      { en: "Game Designer", th: "ออกแบบเกม" },
      { en: "2D Character Artist", th: "วาดตัวละคร 2D" },
    ],
    teamSize: { en: "4 Members", th: "ทีม 4 คน" },
    award: {
      en: "Top 5 Crowd Favorite · Local 48h Game Jam",
      th: "ติดอันดับ Top 5 ขวัญใจผู้เล่น · Local 48h Game Jam",
    },
    tools: ["Unity", "Aseprite", "Clip Studio Paint", "Trello"],
    whatILearned: {
      en: "Scope discipline saves jams! Focusing on one tight mechanic—color-coded phase dashing—let our team polish game feel, hit-stop, and visual feedback in just 48 hours.",
      th: "การคุมขอบเขตงานคือหัวใจของ Game Jam การโฟกัสเพียงระบบเดียว (การสลับสีพุ่งตัว) ทำให้ทีมมีเวลาขัดเกลาฟีลลิ่งการกดและเอฟเฟกต์ให้สนุกที่สุดใน 48 ชม.",
    },
    hashtags: ["#GameJam", "#2DPlatformer", "#GameFeel", "#IndieDev"],
    coverImage: "/images/project-pixel-jam.jpg",
    gallery: [
      "/images/project-pixel-jam.jpg",
      "/images/project-neon-drifter.jpg",
      "/images/project-hud-system.jpg",
    ],
  },
  {
    id: "synapse-os",
    featured: true,
    title: "SYNAPSE OS HUD",
    subtitle: {
      en: "Diegetic Cyberpunk RPG Interface & Skill Tree UX",
      th: "ออกแบบระบบ UI/HUD เกม RPG และผังสกิลสไตล์ Cyberpunk",
    },
    primaryCategory: "UI/UX",
    categories: ["UI/UX", "Game Design"],
    timeline: "2026 · Year 1",
    summary: {
      en: "A translucent glassmorphic combat HUD and modular cyberware skill tree built for zero-clutter peripheral readability during intense firefights.",
      th: "ระบบหน้าต่างสถานะการต่อสู้และผังอัปเกรดไซเบอร์แวร์แบบกระจกโปร่งแสง ออกแบบลำดับความสำคัญของข้อมูลให้ผู้เล่นกวาดสายตาอ่านค่า HP/Radar ได้ในเสี้ยววินาที",
    },
    role: [
      { en: "Game UI/UX Designer", th: "ออกแบบ UI/UX เกม" },
      { en: "Motion Prototype", th: "ทำต้นแบบแอนิเมชัน UI" },
    ],
    teamSize: { en: "Solo Project", th: "ทำเดี่ยว (Solo)" },
    tools: ["Figma", "Photoshop", "After Effects"],
    whatILearned: {
      en: "Good game UI disappears when you’re in flow. Separating vital combat stats (neon green) from tactical upgrades (neon purple) reduced eye-travel time dramatically in playtests.",
      th: "UI เกมที่ดีต้องไม่รบกวนสมาธิ การแยกสีค่าสถานะสำคัญ (เขียวนีออน) ออกจากระบบเสริม/สกิล (ม่วงนีออน) ช่วยให้ผู้เล่นตัดสินใจได้เร็วขึ้นมากตอนทดสอบเล่น",
    },
    hashtags: ["#GameUI", "#HUDDesign", "#CyberpunkUI", "#Figma"],
    coverImage: "/images/project-hud-system.jpg",
    gallery: [
      "/images/project-hud-system.jpg",
      "/images/project-cyber-arena.jpg",
    ],
  },
  {
    id: "archon-v",
    featured: true,
    title: "ARCHON-V",
    subtitle: {
      en: "Endgame Raid Boss Concept & Multi-Phase Attack Design",
      th: "ออกแบบบอสใหญ่ประจำเกมพร้อมท่าโจมตีหลายเฟส",
    },
    primaryCategory: "Character",
    categories: ["Character", "2D Art", "Game Design"],
    timeline: "2025 · Year 1",
    summary: {
      en: "Armored cyber-seraph boss featuring holographic violet energy wings and a plasma halberd, complete with visual telegraph cues for Phase 1 & Phase 2 combat.",
      th: "ออกแบบบอสไซเบอร์เซราฟพร้อมปีกพลังงานโฮโลแกรมสีม่วงและง้าวพลาสมาสีเขียว โดยออกแบบการเปลี่ยนสีของปีกเป็นสัญญาณเตือนท่าโจมตี (Visual Telegraph) ให้ผู้เล่นหลบได้",
    },
    role: [
      { en: "Boss & Combat Designer", th: "ออกแบบบอสและระบบต่อสู้" },
      { en: "Concept Artist", th: "คอนเซปต์อาร์ต" },
    ],
    teamSize: { en: "2 Members", th: "ทีม 2 คน" },
    tools: ["Clip Studio Paint", "Photoshop", "Google Docs (GDD)"],
    whatILearned: {
      en: "Boss design is half character art and half fairness. Tying the halberd’s neon glow intensity directly to attack wind-up frames makes hard fights feel fair and thrilling.",
      th: "การออกแบบบอสคือศิลปะที่ต้องคู่กับความยุติธรรม การผูกความสว่างของอาวุธเข้ากับจังหวะง้างโจมตี ทำให้บอสที่ยากยังคงสนุกและผู้เล่นเรียนรู้การหลบได้",
    },
    hashtags: ["#BossDesign", "#CharacterConcept", "#CombatDesign", "#2DArt"],
    coverImage: "/images/project-boss-concept.jpg",
    gallery: [
      "/images/project-boss-concept.jpg",
      "/images/project-neon-drifter.jpg",
      "/images/project-cyber-arena.jpg",
    ],
  },
  {
    id: "cyber-cards-gdd",
    featured: false,
    title: "OVERCLOCK DECK",
    subtitle: {
      en: "Tabletop-to-Digital Cyberpunk Deckbuilder Ruleset",
      th: "ออกแบบระบบเกมการ์ด Deckbuilder แนว Cyberpunk จากบอร์ดเกมสู่ดิจิทัล",
    },
    primaryCategory: "Game Design",
    categories: ["Game Design", "UI/UX"],
    timeline: "2025 · Year 1",
    summary: {
      en: "Paper-prototyped roguelite card battler exploring risk-reward 'Overclock' heat mechanics, balanced across 36 custom cards and 3 starter archetypes.",
      th: "โปรโตไทป์เกมการ์ด Roguelite ที่เริ่มทดสอบบนกระดาษจริง ใช้ระบบ 'Overclock' ที่ยิ่งเร่งพลังการ์ดยิ่งเสี่ยงเครื่องร้อน ปรับสมดุลการ์ดทั้งหมด 36 ใบและสายการเล่น 3 สาย",
    },
    role: [
      { en: "Systems Designer", th: "ออกแบบระบบและสมดุล" },
      { en: "Card UI Designer", th: "ออกแบบหน้าการ์ด" },
    ],
    teamSize: { en: "2 Members", th: "ทีม 2 คน" },
    tools: ["Figma", "Google Sheets", "Miro"],
    whatILearned: {
      en: "Paper prototyping saved weeks of coding—watching classmates play physical cards immediately revealed broken combos and boring turns.",
      th: "การทำโปรโตไทป์กระดาษช่วยประหยัดเวลาเขียนโค้ดไปได้หลายสัปดาห์ แค่ลองให้เพื่อนเล่นจริงก็เห็นจุดที่การ์ดโกงเกินไปหรือเทิร์นที่น่าเบื่อได้ทันที",
    },
    hashtags: ["#SystemsDesign", "#CardGame", "#PaperPrototype", "#Balancing"],
    coverImage: "/images/project-hud-system.jpg",
    gallery: [
      "/images/project-hud-system.jpg",
      "/images/project-pixel-jam.jpg",
    ],
  },
  {
    id: "night-market-npcs",
    featured: false,
    title: "NEON SOI NPC CAST",
    subtitle: {
      en: "Cyberpunk Bangkok NPC Cast & Expression Sheet",
      th: "ชุดออกแบบตัวละคร NPC และสีหน้าอารมณ์ในตลาดกลางคืนอนาคต",
    },
    primaryCategory: "2D Art",
    categories: ["Character", "2D Art"],
    timeline: "2025 · Year 1",
    summary: {
      en: "A lively cast of 5 futuristic street-market NPCs—from a holographic noodle vendor to a drone mechanic—exploring shape language and silhouette contrast.",
      th: "ออกแบบกลุ่มตัวละคร NPC 5 ตัวในตลาดกลางคืนยุคอนาคต ตั้งแต่แม่ค้าก๋วยเตี๋ยวโฮโลแกรมไปจนถึงช่างซ่อมโดรน ฝึกการใช้ Shape Language (วงกลม-สี่เหลี่ยม-สามเหลี่ยม) สื่อนิสัยตัวละคร",
    },
    role: [{ en: "Character Artist", th: "วาดและออกแบบตัวละคร" }],
    teamSize: { en: "Solo Project", th: "ทำเดี่ยว (Solo)" },
    tools: ["Procreate", "Clip Studio Paint"],
    whatILearned: {
      en: "Varying head-to-body proportions and geometric base shapes lets players instantly guess an NPC’s personality and shop role from across the street.",
      th: "การเล่นกับสัดส่วนร่างกายและรูปทรงเรขาคณิตพื้นฐานทำให้ผู้เล่นเดานิสัยและบทบาทของ NPC แต่ละตัวได้ทันทีตั้งแต่แรกเห็น",
    },
    hashtags: ["#ShapeLanguage", "#NPCDesign", "#2DArt", "#CharacterSheet"],
    coverImage: "/images/project-neon-drifter.jpg",
    gallery: [
      "/images/project-neon-drifter.jpg",
      "/images/project-boss-concept.jpg",
    ],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "ach-jam-2026",
    type: { en: "Game Jam", th: "Game Jam" },
    date: "Jan 2026",
    award: { en: "Top 5 Crowd Favorite", th: "ติด Top 5 ขวัญใจผู้เล่น" },
    event: { en: "48h Indie Cyberpunk Game Jam", th: "การแข่งขัน 48h Indie Cyberpunk Game Jam" },
    description: {
      en: "Designed core phase-dash mechanics and 2D protagonist sprites for Glitch Runner 2099 with a 4-person student team.",
      th: "รับหน้าที่ออกแบบระบบสลับมิติและวาดตัวละคร 2D ให้เกม Glitch Runner 2099 ร่วมกับทีมนักศึกษา 4 คนภายใน 48 ชั่วโมง",
    },
    linkedProjectId: "glitch-runner-2099",
  },
  {
    id: "ach-char-showcase",
    type: { en: "Showcase", th: "นิทรรศการ" },
    date: "Feb 2026",
    award: { en: "Featured Freshman Artist", th: "ผลงานคัดเลือกนักศึกษาปี 1" },
    event: { en: "Games & Interactive Media Open House", th: "งาน Open House สาขาเกมและสื่อเชิงโต้ตอบ" },
    description: {
      en: "Exhibited original cyberpunk character sheets and silhouette studies from the Neon Drifter project.",
      th: "จัดแสดงแผ่นออกแบบตัวละครและงานศึกษาซิลลูเอตจากโปรเจกต์ Neon Drifter ให้ผู้เยี่ยมชมงาน",
    },
    linkedProjectId: "neon-drifter",
  },
  {
    id: "ach-level-jam",
    type: { en: "Competition", th: "การแข่งขัน" },
    date: "Nov 2025",
    award: { en: "Best Level Flow Award", th: "รางวัลออกแบบการไหลของด่านดีเด่น" },
    event: { en: "Campus Mini Game Jam #1", th: "Campus Mini Game Jam ครั้งที่ 1" },
    description: {
      en: "Created greybox arena layouts and lighting navigation landmarks for Void Circuit in Unity.",
      th: "ออกแบบโครงสร้างด่านและจุดนำสายตาด้วยแสงสีสำหรับเกม Void Circuit บน Unity",
    },
    linkedProjectId: "void-circuit",
  },
  {
    id: "ach-ui-workshop",
    type: { en: "Workshop", th: "เวิร์กชอป" },
    date: "Oct 2025",
    award: { en: "Best Visual Polish", th: "รางวัลงานภาพและการจัดวางดีเด่น" },
    event: { en: "Game UI/UX Sprint Workshop", th: "เวิร์กชอปออกแบบ Game UI/UX" },
    description: {
      en: "Prototyped the Synapse OS combat HUD and skill-tree interaction flow in Figma within one weekend.",
      th: "ออกแบบต้นแบบหน้าจอต่อสู้และผังสกิล Synapse OS ใน Figma เสร็จสมบูรณ์ภายในสุดสัปดาห์เดียว",
    },
    linkedProjectId: "synapse-os",
  },
  {
    id: "ach-boardgame",
    type: { en: "Challenge", th: "กิจกรรม" },
    date: "Sep 2025",
    award: { en: "Playtester’s Choice", th: "รางวัลเกมที่ผู้ทดสอบชอบที่สุด" },
    event: { en: "Freshman Tabletop Prototype Day", th: "วันทดสอบบอร์ดเกมนักศึกษาปี 1" },
    description: {
      en: "Ran 15+ live playtest sessions for Overclock Deck and iterated card balance in real time.",
      th: "เปิดโต๊ะทดสอบเกม Overclock Deck กว่า 15 รอบ และปรับสมดุลการ์ดตามฟีดแบ็กผู้เล่นแบบเรียลไทม์",
    },
    linkedProjectId: "cyber-cards-gdd",
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: "edu-uni",
    monogram: "GM",
    accent: "green",
    school: {
      en: "University — Faculty of Information Technology & Innovation",
      th: "มหาวิทยาลัย — คณะเทคโนโลยีสารสนเทศและนวัตกรรม (แก้เป็นชื่อมหาวิทยาลัยจริงได้)",
    },
    program: {
      en: "B.Sc. Games & Interactive Media (Year 1 · Game Design & Character Art Focus)",
      th: "หลักสูตร Games & Interactive Media (ชั้นปีที่ 1 · เน้นออกแบบเกมและออกแบบตัวละคร)",
    },
    period: "2025 — Present",
    badges: [
      { en: "Year 1 Student", th: "นักศึกษาชั้นปีที่ 1" },
      { en: "Game & Character Track", th: "สายออกแบบเกม & ตัวละคร" },
      { en: "Expected 2029", th: "คาดว่าจะจบปี 2029" },
    ],
  },
  {
    id: "edu-highschool",
    monogram: "HS",
    accent: "purple",
    school: {
      en: "High School Diploma (Sample — Edit with your school)",
      th: "ระดับมัธยมศึกษาตอนปลาย (ข้อมูลตัวอย่าง — แก้เป็นชื่อโรงเรียนจริงได้)",
    },
    program: {
      en: "Upper Secondary · Art, Digital Media & Creative Club Member",
      th: "มัธยมปลาย · สมาชิกชมรมศิลปะและสื่อดิจิทัล",
    },
    period: "2022 — 2025",
    badges: [
      { en: "Digital Illustration", th: "วาดภาพดิจิทัล" },
      { en: "Game Dev Club", th: "ชมรมพัฒนาเกม" },
    ],
  },
];

export const TOOL_GROUPS: ToolGroup[] = [
  {
    id: "engines",
    title: { en: "Game Engines", th: "เอนจินพัฒนาเกม" },
    accent: "green",
    tools: [
      { name: "Unity", short: "UN" },
      { name: "Unreal Engine 5", short: "UE5" },
      { name: "Godot", short: "GD" },
    ],
  },
  {
    id: "character-2d",
    title: { en: "Character & 2D Art", th: "วาดและออกแบบตัวละคร 2D" },
    accent: "purple",
    tools: [
      { name: "Clip Studio Paint", short: "CSP" },
      { name: "Procreate", short: "PR" },
      { name: "Photoshop", short: "Ps" },
      { name: "Aseprite", short: "AS" },
    ],
  },
  {
    id: "3d-sculpt",
    title: { en: "3D Art & Sculpting", th: "ปั้นโมเดลและงาน 3D" },
    accent: "cyan",
    tools: [
      { name: "Blender", short: "BL" },
      { name: "ZBrush", short: "ZB" },
      { name: "Substance Painter", short: "SP" },
    ],
  },
  {
    id: "ui-graphic",
    title: { en: "Game UI & Graphic", th: "ออกแบบ UI และกราฟิก" },
    accent: "fuchsia",
    tools: [
      { name: "Figma", short: "Fg" },
      { name: "Illustrator", short: "Ai" },
      { name: "Canva", short: "Cv" },
    ],
  },
  {
    id: "design-docs",
    title: { en: "Game Design & Docs", th: "ออกแบบระบบและเอกสารเกม" },
    accent: "emerald",
    tools: [
      { name: "Notion", short: "No" },
      { name: "Miro", short: "Mi" },
      { name: "PureRef", short: "PRf" },
      { name: "Google Sheets", short: "GS" },
    ],
  },
  {
    id: "motion-video",
    title: { en: "Motion & Showcase", th: "ตัดต่อและพรีเซนต์ผลงาน" },
    accent: "violet",
    tools: [
      { name: "After Effects", short: "Ae" },
      { name: "Premiere Pro", short: "Pr" },
      { name: "CapCut", short: "CC" },
    ],
  },
];

export const HOW_I_WORK: HowIWorkStep[] = [
  {
    number: "01",
    accent: "green",
    title: {
      en: "Silhouette & Story First",
      th: "เริ่มจากเรื่องราวและซิลลูเอต",
    },
    description: {
      en: "Before adding neon details, I sketch bold thumbnails to make sure every character’s posture, shape language, and personality read clearly in one glance.",
      th: "ก่อนลงรายละเอียดแสงสี ผมจะเริ่มจากภาพร่างเล็กๆ เพื่อให้มั่นใจว่าบุคลิก ท่าทาง และรูปทรงของตัวละครเล่าเรื่องได้ชัดเจนตั้งแต่แวบแรกที่เห็น",
    },
  },
  {
    number: "02",
    accent: "purple",
    title: {
      en: "Prototype Fast, Playtest Early",
      th: "ทำต้นแบบให้ไว แล้วลองเล่นจริง",
    },
    description: {
      en: "Ideas on paper can lie. I love building quick playable greyboxes or card mockups early so real player reactions guide every design tweak.",
      th: "ไอเดียบนกระดาษอาจไม่เหมือนตอนเล่นจริง การรีบสร้างโปรโตไทป์ให้ลองจับและลองเล่นได้ไวที่สุด ช่วยให้เห็นจุดสนุกและจุดที่ต้องแก้ได้ตรงเป้า",
    },
  },
  {
    number: "03",
    accent: "green",
    title: {
      en: "Bridge Art & Mechanics",
      th: "เชื่อมงานภาพเข้ากับระบบเกม",
    },
    description: {
      en: "Visuals and gameplay belong together — from glowing attack cues on a boss’s armor to color-coded HUD feedback that keeps players in flow.",
      th: "งานศิลปะและเกมเพลย์ต้องเดินไปด้วยกัน ตั้งแต่แสงเตือนท่าโจมตีบนเกราะบอส ไปจนถึงการใช้สีใน UI ที่ช่วยให้ผู้เล่นตัดสินใจได้ลื่นไหล",
    },
  },
];

export const BEYOND_ITEMS: BeyondItem[] = [
  {
    id: "beyond-jam",
    year: "2026",
    orgBadge: "JAM",
    title: {
      en: "Late-Night Game Jam Crew",
      th: "ทีมลุย Game Jam โต้รุ่ง",
    },
    role: {
      en: "Designer & Concept Artist · Indie Student Team",
      th: "นักออกแบบเกม & คอนเซปต์อาร์ต · ทีมนักศึกษา",
    },
    description: {
      en: "Nothing beats the energy of brainstorming wild mechanics at 2 AM, drinking iced coffee, and shipping a playable build with teammates before the countdown hits zero.",
      th: "บรรยากาศการระดมไอเดียระบบเกมสุดปั่นตอนตีสอง จิบกาแฟเย็น และช่วยกันปั้นเกมให้เสร็จทันเส้นตายกับเพื่อนร่วมทีม เป็นช่วงเวลาที่สนุกและได้เรียนรู้เร็วที่สุด",
    },
    images: ["/images/beyond-gamejam.jpg", "/images/project-pixel-jam.jpg"],
  },
  {
    id: "beyond-sketch",
    year: "2025–26",
    orgBadge: "ART",
    title: {
      en: "Daily Cyberpunk Sketchbooks",
      th: "สมุดสเก็ตช์ตัวละครประจำวัน",
    },
    role: {
      en: "Character Studies & Techwear Anatomy",
      th: "ฝึกวาดอนาโตมี ชุด Techwear และสีหน้าตัวละคร",
    },
    description: {
      en: "Filling sketchbooks with outfit silhouettes, cyberpunk headgear, weapon thumbnails, and expression sheets to sharpen visual vocabulary every single week.",
      th: "จดและสเก็ตช์ไอเดียชุด Techwear หมวกไซเบอร์ อาวุธ และสีหน้าอารมณ์ตัวละครลงสมุดอย่างสม่ำเสมอ เพื่อสะสมคลังภาพไว้ต่อยอดในโปรเจกต์เกม",
    },
    images: ["/images/beyond-sketchbook.jpg", "/images/project-neon-drifter.jpg"],
  },
  {
    id: "beyond-club",
    year: "2025",
    orgBadge: "DEV",
    title: {
      en: "Game Dev Community & Playtest Nights",
      th: "ชมรมพัฒนาเกมและคืนทดสอบเกม",
    },
    role: {
      en: "Active Freshman Member · Playtester",
      th: "สมาชิกชมรมชั้นปีที่ 1 · นักทดสอบและแลกเปลี่ยนฟีดแบ็ก",
    },
    description: {
      en: "Joining senior-led critique nights, testing student indie builds, and sharing constructive feedback on character readability and game feel.",
      th: "เข้าร่วมกิจกรรมวิจารณ์ผลงานกับรุ่นพี่ ลองเล่นเกมของเพื่อนต่างทีม และแลกเปลี่ยนมุมมองเรื่องความชัดเจนของตัวละครกับความสนุกของระบบเกม",
    },
    images: ["/images/project-cyber-arena.jpg", "/images/beyond-gamejam.jpg"],
  },
];

export const INTEREST_PILLS: LocalizedText[] = [
  { en: "Character Sketching", th: "วาดออกแบบตัวละคร" },
  { en: "Cyberpunk & Sci-Fi", th: "ไซเบอร์พังก์ & ไซไฟ" },
  { en: "Indie Games", th: "เกมอินดี้" },
  { en: "Worldbuilding", th: "สร้างโลกและเนื้อเรื่อง" },
  { en: "Tabletop & Card Games", th: "บอร์ดเกม & การ์ดเกม" },
  { en: "Synthwave Music", th: "ดนตรี Synthwave" },
];
