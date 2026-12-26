export type CategoryId =
  | "all"
  | "history"
  | "desert"
  | "nature"
  | "sea"
  | "wellness";

export type RegionId = "all" | "south" | "center" | "north";

export interface DestinationItem {
  id: string;
  title: string;
  governorate: string;
  locationBadge: string;
  categoryBadge: string;
  badgeTone: "amber" | "teal" | "slate" | "emerald" | "cyan";
  region: Exclude<RegionId, "all">;
  categories: Exclude<CategoryId, "all">[];
  rating: string;
  reviewsCount: string;
  description: string;
  tags: string[];
  priceLabel: string;
  price: number;
  ctaLabel: string;
  seasons: ("spring" | "summer" | "autumn")[];
  image: string;
}

export const CATEGORY_FILTERS: {
  id: CategoryId;
  label: string;
  count: string;
}[] = [
  { id: "all", label: "الكل", count: "180 وجهة" },
  { id: "history", label: "معالم تاريخية وحضارية", count: "45" },
  { id: "desert", label: "مغامرات وسفاري صحراوية", count: "32" },
  { id: "nature", label: "غابات ومحميات طبيعية", count: "28" },
  { id: "sea", label: "شواطئ وغوص وبحيرات", count: "24" },
  { id: "wellness", label: "تراث وتأمل علاجي", count: "20" },
];

export const REGION_FILTERS: { id: RegionId; label: string }[] = [
  { id: "south", label: "جنوب المملكة: العقبة، معان، الكرك، الطفيلة" },
  { id: "center", label: "وسط المملكة: عمّان، البلقاء، مأدبا، الزرقاء" },
  { id: "north", label: "شمال المملكة: إربد، عجلون، جرش، المفرق" },
];

export const TRENDING_CHIPS = [
  { label: "سحر البترا ليلاً", query: "petra" },
  { label: "قبة النجوم برم", query: "wadi-rum" },
  { label: "مغامرة وادي الموجب", query: "wadi-mujib" },
  { label: "تلفريك عجلون والقلعة", query: "jerash-ajloun" },
];

export const MAP_PINS = [
  {
    id: "ajloun",
    name: "جرش وعجلون",
    weather: "جرش وعجلون: معتدل ومناسب للهايكينج 22°",
    note: "أجواء خضراء مثالية للمسارات الجبلية",
    top: "20%",
    left: "48%",
  },
  {
    id: "amman",
    name: "عمّان والموجب",
    weather: "وادي الموجب: تدفق مائي معتدل 26°",
    note: "مسار السيق المائي مفتوح بالكامل اليوم",
    top: "40%",
    left: "44%",
  },
  {
    id: "petra",
    name: "البترا وضانا",
    weather: "البترا: سماء صافية ونسيم لطيف 23°",
    note: "إضاءة الشموع المسائية في الخزنة متاحة",
    top: "66%",
    left: "36%",
  },
  {
    id: "rum",
    name: "وادي رم - القضاء المثالي",
    weather: "وادي رم: سماء صحراوية صافية 24°",
    note: "درجة الحرارة الآن 24°، صافية تماماً",
    top: "82%",
    left: "45%",
  },
];

export const DESTINATIONS: DestinationItem[] = [
  {
    id: "petra",
    title: "البترا الوردية وعاصمة الأنباط العريقة",
    governorate: "محافظة معان",
    locationBadge: "معان، جنوب الأردن",
    categoryBadge: "أشهر وجهة عالمية",
    badgeTone: "amber",
    region: "south",
    categories: ["history"],
    rating: "4.9",
    reviewsCount: "2,450",
    description:
      "استكشف جمال الخزنة المنحوتة في الصخر الوردي، وممر السيق الأسطوري، والدير، ومسارات المشي الجبلية الساحرة في المدينة الوردية.",
    tags: ["مسار السيق", "الخزنة والدير", "البترا ليلاً", "تراث عالمي"],
    priceLabel: "تبدأ التذكرة من",
    price: 35,
    ctaLabel: "احجز المسار",
    seasons: ["spring", "autumn"],
    image: "/Destinations-Images/petra-treasury.jpg",
  },
  {
    id: "wadi-rum",
    title: "وادي رم وصحراء المريخ الفاتنة",
    governorate: "محافظة العقبة",
    locationBadge: "الجنوب الصحراوي، الأردن",
    categoryBadge: "وادي السحاب ومغامرة النجوم",
    badgeTone: "amber",
    region: "south",
    categories: ["desert"],
    rating: "4.9",
    reviewsCount: "1,890",
    description:
      "تجربة تخييم فاخر بين الرمال الحمراء والصخور الشاهقة مع جولات الدفع الرباعي وجلسات رصد النجوم تحت سماء صافية لا مثيل لها.",
    tags: ["رصد النجوم", "جولات جيب", "تخييم فاخر", "شاي الحطب"],
    priceLabel: "تبدأ الإقامة من",
    price: 65,
    ctaLabel: "اختر المخيم",
    seasons: ["spring", "summer", "autumn"],
    image: "/Destinations-Images/wadi-rum-camp.jpg",
  },
  {
    id: "wadi-mujib",
    title: "مغامرات وادي الموجب والبحر الميت",
    governorate: "محافظة مأدبا",
    locationBadge: "الأغوار الوسطى، الأردن",
    categoryBadge: "تحدي ومغامرة مائية",
    badgeTone: "teal",
    region: "center",
    categories: ["nature", "sea", "wellness"],
    rating: "4.8",
    reviewsCount: "1,420",
    description:
      "مسار السيق المائي الحماسي بين الشلالات والصخور المتعرجة، يليه استجمام علاجي بالطين الطبيعي في أخفض نقطة على سطح الأرض.",
    tags: ["السيق المائي", "طين البحر الميت", "إنزال الحبال", "مرشد معتمد"],
    priceLabel: "تبدأ المغامرة من",
    price: 21,
    ctaLabel: "حدد المغامرة",
    seasons: ["summer"],
    image: "/Destinations-Images/wadi-mujib-hike.jpg",
  },
  {
    id: "dana",
    title: "محمية ضانا ونزل فينان البيئي",
    governorate: "محافظة الطفيلة",
    locationBadge: "الطفيلة، جنوب الأردن",
    categoryBadge: "طبيعة ومحمية بيئية",
    badgeTone: "emerald",
    region: "south",
    categories: ["nature", "wellness"],
    rating: "4.8",
    reviewsCount: "910",
    description:
      "سحر الطبيعة البكر والتنوع الحيوي في أوسع محمية جبلية في المملكة، مع إقامة على ضوء الشموع في نزل بيئي فريد.",
    tags: ["مسارات هايكينج", "نزل بيئي", "مراقبة طيور", "سياحة مستدامة"],
    priceLabel: "يبدأ المسار من",
    price: 38,
    ctaLabel: "استكشف ضانا",
    seasons: ["spring", "autumn"],
    image: "/Destinations-Images/dana-feynan.jpg",
  },
  {
    id: "jerash-ajloun",
    title: "أعمدة جرش وتلفريك غابات عجلون",
    governorate: "محافظتا جرش وعجلون",
    locationBadge: "الشمال الأخضر، الأردن",
    categoryBadge: "تراث وغابات الشمال",
    badgeTone: "amber",
    region: "north",
    categories: ["history", "nature"],
    rating: "4.7",
    reviewsCount: "1,160",
    description:
      "أكبر وأجمل مدينة رومانية محفوظة في الشرق الأوسط متصلة بجولة هوائية خلابة فوق أشجار البلوط والصنوبر وقلعة صلاح الدين الأيوبي.",
    tags: ["الساحة البيضاوية", "المدرج الروماني", "تلفريك عجلون", "قلعة عجلون"],
    priceLabel: "التذكرة والنشاط من",
    price: 15,
    ctaLabel: "احجز اليوم الكامل",
    seasons: ["spring", "summer"],
    image: "/Destinations-Images/jerash-oval-plaza.jpg",
  },
  {
    id: "aqaba",
    title: "شواطئ العقبة ومتحف الأعماق العسكري",
    governorate: "محافظة العقبة",
    locationBadge: "ساحل البحر الأحمر، الأردن",
    categoryBadge: "بحرية وغوص حر",
    badgeTone: "cyan",
    region: "south",
    categories: ["sea"],
    rating: "4.9",
    reviewsCount: "1,670",
    description:
      "اكتشف الشعاب المرجانية الخلابة ومحمية العقبة البحرية حيث تختلط الحياة البحرية والدبابات في مياه البحر الأحمر الدافئة طوال العام.",
    tags: ["غوص وشعاب", "رحلات قوارب زجاجية", "مياه دافئة", "مرجان محمي"],
    priceLabel: "رحلة القارب من",
    price: 30,
    ctaLabel: "عشاق البحر",
    seasons: ["summer", "autumn"],
    image: "/Destinations-Images/aqaba-reef.jpg",
  },
];

