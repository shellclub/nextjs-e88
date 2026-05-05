export type HighlightCard = {
  id: string;
  title: string;
  subtitle: string;
  badge?: string;
  gradient: string;
};

export const heroSlides = [
  {
    id: "1",
    title: "ยินดีต้อนรับสู่ E88 Portal",
    subtitle: "ศูนย์บริการสมาชิกแบบครบวงจร — โทนสีฟ้า-น้ำเงิน สะอาดตา ใช้งานง่าย",
    accent: "from-sky-500 to-blue-900",
  },
  {
    id: "2",
    title: "ดาวน์โหลดแอปพลิเคชัน",
    subtitle: "รับการแจ้งเตือนและข่าวสารล่าสุดจากเรา",
    accent: "from-blue-600 to-indigo-900",
  },
] as const;

export const popularItems: HighlightCard[] = [
  {
    id: "a",
    title: "เวิร์กช็อปออนไลน์",
    subtitle: "เรียนรู้ทักษะใหม่กับผู้เชี่ยวชาญ",
    badge: "แนะนำ",
    gradient: "from-sky-400/30 to-blue-900/40",
  },
  {
    id: "b",
    title: "กิจกรรมชุมชน",
    subtitle: "พบปะสมาชิกและแลกเปลี่ยนประสบการณ์",
    gradient: "from-blue-500/25 to-slate-900/35",
  },
  {
    id: "c",
    title: "คอร์สสุขภาพ",
    subtitle: "ดูแลร่างกายและจิตใจแบบยั่งยืน",
    badge: "พิเศษ",
    gradient: "from-cyan-400/25 to-blue-950/45",
  },
  {
    id: "d",
    title: "บริการสนับสนุน 24/7",
    subtitle: "ทีมงานพร้อมช่วยเหลือคุณตลอดเวลา",
    gradient: "from-indigo-400/20 to-blue-900/40",
  },
];

export const serviceProviders = [
  { id: "1", name: "พันธมิตร Alpha", category: "บริการทั่วไป" },
  { id: "2", name: "พันธมิตร Beta", category: "บริการทั่วไป" },
  { id: "3", name: "พันธมิตร Gamma", category: "กิจกรรม" },
  { id: "4", name: "พันธมิตร Delta", category: "กิจกรรม" },
] as const;

export const promotions = [
  {
    id: "p1",
    title: "สมาชิกใหม่รับคูปองส่วนลด",
    description: "ลงทะเบียนและรับสิทธิ์ใช้บริการคลังคอร์สออนไลน์",
    cta: "ดูรายละเอียด",
  },
  {
    id: "p2",
    title: "แคมเปญรีวิวรับของรางวัล",
    description: "แบ่งปันประสบการณ์จริง ลุ้นรับของรางวัลจากเรา",
    cta: "เข้าร่วม",
  },
] as const;
