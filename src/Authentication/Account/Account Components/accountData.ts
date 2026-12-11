export type ProfileTab =
  | "overview"
  | "account"
  | "wallet"
  | "saved"
  | "badges"
  | "preferences";

export type StatIconKind = "trail" | "compass" | "star" | "chat";
export type BadgeIconKind = "mountain" | "temple" | "leaf" | "wave";

export interface StatItem {
  value: string;
  label: string;
  tone: "teal" | "amber" | "mint" | "slate";
  icon: StatIconKind;
}

export interface BadgeItem {
  title: string;
  subtitle: string;
  tone: "amber" | "orange" | "mint" | "cyan";
  status: string;
  icon: BadgeIconKind;
}

export interface WishlistItem {
  region: string;
  title: string;
  price: string;
  buttonTone: "teal" | "amber";
  image: string;
}

export const TABS: { id: ProfileTab; label: string; count?: number }[] = [
  { id: "overview", label: "نظرة عامة" },
  { id: "account", label: "بيانات الحساب" },
  { id: "wallet", label: "المحفظة" },
  { id: "saved", label: "المحفوظات", count: 3 },
  { id: "badges", label: "الأوسمة" },
  { id: "preferences", label: "التفضيلات" },
];

export const STATS: StatItem[] = [
  { value: "14", label: "رحلة منجزة", tone: "teal", icon: "trail" },
  { value: "6 / 12", label: "محافظة مستكشفة", tone: "amber", icon: "compass" },
  { value: "1,450", label: "نقطة مكافآت", tone: "mint", icon: "star" },
  { value: "12", label: "مراجعة موثقة", tone: "slate", icon: "chat" },
];

export const BADGES: BadgeItem[] = [
  {
    title: "صقر رم",
    subtitle: "رسوم وتخييم",
    tone: "amber",
    status: "مكتمل ✓",
    icon: "mountain",
  },
  {
    title: "مستكشف البترا",
    subtitle: "آثار الوردية",
    tone: "orange",
    status: "مكتمل ✓",
    icon: "temple",
  },
  {
    title: "صديق البيئة",
    subtitle: "محمية ضانا",
    tone: "mint",
    status: "مكتمل ✓",
    icon: "leaf",
  },
  {
    title: "غواص العقبة",
    subtitle: "الشعب المرجانية",
    tone: "cyan",
    status: "مكتمل ✓",
    icon: "wave",
  },
];

export const WISHLIST: WishlistItem[] = [
  {
    region: "عجلون",
    title: "تلفريك عجلون وغابات البلوط",
    price: "12 دينار",
    buttonTone: "teal",
    image: "/Account-Images/ajloun-cable-car.jpg",
  },
  {
    region: "وادي رم",
    title: "تحليق المنطاد الهوائي",
    price: "130 دينار",
    buttonTone: "amber",
    image: "/Account-Images/wadi-rum-balloon.jpg",
  },
  {
    region: "البحر الميت",
    title: "تجربة الاسترخاء والعلاج الطيني",
    price: "35 دينار",
    buttonTone: "teal",
    image: "/Account-Images/dead-sea-salt.jpg",
  },
];

export const PREFERENCE_TAGS = [
  "تخييم ومغامرات جبلية",
  "تصوير ورصد فلكي",
  "استكشاف ومسارات طبيعية",
];

export const QUICK_LINKS = [
  { href: "#destinations", label: "الوجهات والمحافظات" },
  { href: "#trails", label: "مسارات المشي والأودية" },
  { href: "#ai-planner", label: "مخطط السفر الذكي AI" },
  { href: "#camping", label: "التخييم والمخيمات الصحراوية" },
  { href: "#bookings", label: "إدارة الحجوزات النشطة" },
];

export const POLICY_LINKS = [
  { href: "#safety", label: "إرشادات السلامة للمغامرين" },
  { href: "#terms", label: "الشروط والأحكام" },
  { href: "#privacy", label: "سياسة الخصوصية" },
  { href: "#refund", label: "سياسة الإلغاء والاسترداد" },
  { href: "#help", label: "مركز المساعدة والدعم" },
];
