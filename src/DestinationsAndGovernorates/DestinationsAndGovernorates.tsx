"use client";

import { useMemo, useState } from "react";
import styles from "./DestinationsAndGovernorates.module.scss";

type CategoryId =
  | "all"
  | "history"
  | "desert"
  | "nature"
  | "sea"
  | "wellness";

type RegionId = "all" | "south" | "center" | "north";

interface DestinationItem {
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
  image: string;
}

const CATEGORY_FILTERS: {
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

const REGION_FILTERS: { id: RegionId; label: string }[] = [
  { id: "south", label: "جنوب المملكة: العقبة، معان، الكرك، الطفيلة" },
  { id: "center", label: "وسط المملكة: عمّان، البلقاء، مأدبا، الزرقاء" },
  { id: "north", label: "شمال المملكة: إربد، عجلون، جرش، المفرق" },
];

const TRENDING_CHIPS = [
  { label: "سحر البترا ليلاً", query: "petra" },
  { label: "قبة النجوم برم", query: "wadi-rum" },
  { label: "مغامرة وادي الموجب", query: "wadi-mujib" },
  { label: "تلفريك عجلون والقلعة", query: "jerash-ajloun" },
];

const MAP_PINS = [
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

const DESTINATIONS: DestinationItem[] = [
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
    image: "/Destinations-Images/aqaba-reef.jpg",
  },
];

const TESTIMONIALS = [
  {
    initials: "ط ك",
    tone: "teal",
    name: "طارق كيوان",
    trip: "مسار البترا • مارس 2025",
    quote:
      "تجربتي في البترا الخلابة عبر السيق كانت لا تُنسى، والأدلاء أبدعوا في شرح التاريخ. التخطيط لكل مسار وتذكرة كان واضحاً وسريعاً عبر GoFun مع توصيات غداء محلية رائعة.",
  },
  {
    initials: "س ح",
    tone: "amber",
    name: "سارة الحوراني",
    trip: "مخيم رم الفلكي • فبراير 2025",
    quote:
      "الليلة الصحراوية في وادي رم مع القبة الفلكية وتجربة الزرب لا تُوصف بالكلمات. كل شيء تم تنسيقه بدقة حتى قبل الوصول، وكان من أروع ما جربت في الأردن بفضل التنظيم الدقيق.",
  },
  {
    initials: "م خ",
    tone: "mint",
    name: "محمد الخطيب",
    trip: "مسار وادي الموجب • أبريل 2025",
    quote:
      "أديفنتشر وادي الموجب كان فيه أدرينالين عالي جداً وشلالات منعشة. أدوات السلامة والخوذات كانت متوفرة وخدمة النقل من عمّان سهلّت يومي من البداية للنهاية.",
  },
] as const;

const DestinationsAndGovernorates = () => {
  const [selectedGovernorate, setSelectedGovernorate] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>("all");
  const [selectedRegion, setSelectedRegion] = useState<RegionId>("all");
  const [selectedSeason, setSelectedSeason] = useState("spring");
  const [selectedBudget, setSelectedBudget] = useState("all");
  const [activePinId, setActivePinId] = useState("rum");
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [showAllHint, setShowAllHint] = useState(false);

  const activePin =
    MAP_PINS.find((pin) => pin.id === activePinId) ?? MAP_PINS[3];

  const filteredDestinations = useMemo(() => {
    return DESTINATIONS.filter((item) => {
      if (selectedCategory !== "all") {
        if (!item.categories.includes(selectedCategory)) return false;
      }
      if (selectedRegion !== "all" && item.region !== selectedRegion) {
        return false;
      }
      if (
        selectedGovernorate !== "all" &&
        item.id !== selectedGovernorate &&
        !item.governorate.includes(selectedGovernorate)
      ) {
        return false;
      }
      if (selectedBudget === "low" && item.price >= 30) return false;
      if (selectedBudget === "mid" && (item.price < 30 || item.price > 50))
        return false;
      if (selectedBudget === "high" && item.price <= 50) return false;
      return true;
    });
  }, [
    selectedCategory,
    selectedRegion,
    selectedGovernorate,
    selectedBudget,
  ]);

  const toggleSaved = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const resetFilters = () => {
    setSelectedGovernorate("all");
    setSelectedCategory("all");
    setSelectedRegion("all");
    setSelectedBudget("all");
  };

  return (
    <main className={styles.pageRoot} dir="rtl">
      <div className={styles.pageShell}>
        {/* Hero & Search Section */}
        <section className={styles.heroSection} aria-labelledby="heroHeading">
          <div className={styles.heroTopBadge}>
            <span aria-hidden="true">✦</span>
            <span>وجهة المملكة 2025 • دليلك الرسمي للأردن</span>
          </div>

          <h1 id="heroHeading" className={styles.heroTitle}>
            <span>استكشف سحر الأردن من </span>
            <span className={styles.heroHighlight}>شماله لجنوبه</span>
            <span className={styles.joTag} dir="ltr">
              JO
            </span>
          </h1>

          <p className={styles.heroSubtitle}>
            من خزنة البترا الوردية وتألق وادي رم الساحر إلى غابات عجلون ومياه
            البحر الميت ووادي الموجب... خطّط رحلتك، استكشف دروب النشامى، وعِش
            تجارب أصيلة لا تُنسى.
          </p>

          <div className={styles.searchCard}>
            <div className={styles.searchGrid}>
              <label className={styles.searchField}>
                <span className={styles.fieldLabel}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10z" />
                    <circle cx="12" cy="11" r="2.2" />
                  </svg>
                  <span>المحافظة أو المنطقة</span>
                </span>
                <select
                  value={selectedGovernorate}
                  onChange={(event) =>
                    setSelectedGovernorate(event.target.value)
                  }
                >
                  <option value="all">عمّان، إربد، وادي رم، البترا...</option>
                  <option value="petra">البترا - معان</option>
                  <option value="wadi-rum">وادي رم - العقبة</option>
                  <option value="wadi-mujib">وادي الموجب - مأدبا</option>
                  <option value="dana">محمية ضانا - الطفيلة</option>
                  <option value="jerash-ajloun">جرش وعجلون</option>
                  <option value="aqaba">شواطئ العقبة</option>
                </select>
              </label>

              <label className={styles.searchField}>
                <span className={styles.fieldLabel}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M3 19l6.5-11 4.5 7 3-4.5L21 19H3z" />
                  </svg>
                  <span>نوع السياحة والمغامرة</span>
                </span>
                <select
                  value={selectedCategory}
                  onChange={(event) =>
                    setSelectedCategory(event.target.value as CategoryId)
                  }
                >
                  <option value="all">جميع المغامرات</option>
                  <option value="history">معالم تاريخية وحضارية</option>
                  <option value="desert">سفاري وتخييم صحراوي</option>
                  <option value="nature">غابات ومحميات طبيعية</option>
                  <option value="sea">شواطئ وغوص وبحيرات</option>
                  <option value="wellness">تراث وتأمل علاجي</option>
                </select>
              </label>

              <label className={styles.searchField}>
                <span className={styles.fieldLabel}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="16" rx="2.5" />
                    <path d="M16 3v4M8 3v4M3 10h18" />
                  </svg>
                  <span>موعد الزيارة المقترح</span>
                </span>
                <select
                  value={selectedSeason}
                  onChange={(event) => setSelectedSeason(event.target.value)}
                >
                  <option value="spring">أبريل - مايو 2025</option>
                  <option value="summer">يونيو - أغسطس 2025</option>
                  <option value="autumn">سبتمبر - نوفمبر 2025</option>
                </select>
              </label>

              <label className={styles.searchField}>
                <span className={styles.fieldLabel}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="3" y="6" width="18" height="12" rx="2.5" />
                    <circle cx="12" cy="12" r="2.2" />
                  </svg>
                  <span>الميزانية للشخص</span>
                </span>
                <select
                  value={selectedBudget}
                  onChange={(event) => setSelectedBudget(event.target.value)}
                >
                  <option value="all">أي ميزانية</option>
                  <option value="low">أقل من 30 دينار</option>
                  <option value="mid">30 - 50 دينار</option>
                  <option value="high">أكثر من 50 دينار</option>
                </select>
              </label>

              <button
                type="button"
                className={styles.searchSubmitBtn}
                onClick={() => {
                  const el = document.getElementById("recommendedHeading");
                  el?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="11" cy="11" r="7" />
                  <path d="M20 20l-3.5-3.5" />
                </svg>
                <span>ابحث عن الوجهة</span>
              </button>
            </div>

            <div className={styles.trendingRow}>
              <span className={styles.trendingTitle}>✦ الأكثر رواجاً الآن:</span>
              <div className={styles.trendingChips}>
                {TRENDING_CHIPS.map((chip) => (
                  <button
                    key={chip.query}
                    type="button"
                    className={styles.trendingChip}
                    onClick={() => {
                      setSelectedCategory("all");
                      setSelectedRegion("all");
                      setSelectedBudget("all");
                      setSelectedGovernorate(chip.query);
                    }}
                  >
                    <span>{chip.label}</span>
                    <span aria-hidden="true">&#8599;</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Category & Region Filter Bar */}
        <section className={styles.filtersBar} aria-label="تصفية الوجهات">
          <div className={styles.categoryTopRow}>
            <div className={styles.categoryPills}>
              {CATEGORY_FILTERS.map((cat) => {
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`${styles.categoryPill} ${
                      active ? styles.activeCategoryPill : ""
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span className={styles.categoryCount}>{cat.count}</span>
                  </button>
                );
              })}
            </div>

            <span className={styles.sortHint}>
              ترتيب حسب: <strong>الأكثر تقييماً</strong>
            </span>
          </div>

          <div className={styles.governorateRow}>
            <span className={styles.governorateLabel}>المحافظات:</span>
            <button
              type="button"
              onClick={() => setSelectedRegion("all")}
              className={`${styles.regionChip} ${
                selectedRegion === "all" ? styles.activeRegionChip : ""
              }`}
            >
              جميع محافظات المملكة (12)
            </button>
            {REGION_FILTERS.map((reg) => {
              const active = selectedRegion === reg.id;
              return (
                <button
                  key={reg.id}
                  type="button"
                  onClick={() =>
                    setSelectedRegion((prev) =>
                      prev === reg.id ? "all" : reg.id,
                    )
                  }
                  className={`${styles.regionChip} ${
                    active ? styles.activeRegionChip : ""
                  }`}
                >
                  {reg.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* Interactive Map Showcase */}
        <section
          className={styles.mapHeroCard}
          aria-labelledby="interactiveMapHeading"
        >
          <div className={styles.mapInfoCol}>
            <span className={styles.mapEyebrow}>
              خريطة الأردن التفاعلية الرقمية
            </span>
            <h2 id="interactiveMapHeading">
              الخريطة السياحية التفاعلية لمملكة الحضارات
            </h2>
            <p className={styles.mapDescription}>
              تصفّح أكثر من 180 معلماً سياحياً ومحطات الإقامة ومسارات درب
              الأردن Jordan Trail ومواقع التخييم في جميع المحافظات الـ 12 مع
              تحديثات لحظية لحالة الطقس وتوفر الأدلاء.
            </p>

            <div className={styles.mapStatsRow}>
              <div className={styles.mapStatBox}>
                <strong>12</strong>
                <span>محافظة وموقع</span>
              </div>
              <div className={styles.mapStatBox}>
                <strong>650 كم</strong>
                <span>درب الأردن</span>
              </div>
              <div className={styles.mapStatBox}>
                <strong dir="ltr">+180</strong>
                <span>أبرز المعالم</span>
              </div>
            </div>

            <div className={styles.mapCtaRow}>
              <button type="button" className={styles.openMapBtn}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2V6z" />
                  <path d="M9 4v14M15 6v14" />
                </svg>
                <span>افتح الخريطة التفاعلية بالكامل</span>
              </button>
              <span className={styles.offlineNote}>
                <span className={styles.greenDot} aria-hidden="true" />
                متاحة للاستخدام بدون إنترنت
              </span>
            </div>
          </div>

          <div className={styles.mapCanvas}>
            <svg
              className={styles.mapTrailSvg}
              viewBox="0 0 400 280"
              aria-hidden="true"
            >
              <path
                d="M195 45 C175 85, 190 120, 170 155 C150 185, 145 215, 180 245"
                stroke="rgba(140, 235, 220, 0.35)"
                strokeWidth="2.5"
                strokeDasharray="6 6"
                fill="none"
              />
            </svg>

            <div className={styles.mapTopWeatherPill}>
              <span className={styles.greenDot} aria-hidden="true" />
              <span>{activePin.weather}</span>
            </div>

            {MAP_PINS.map((pin) => {
              const isSelected = pin.id === activePin.id;
              return (
                <button
                  key={pin.id}
                  type="button"
                  style={{ top: pin.top, left: pin.left }}
                  onClick={() => setActivePinId(pin.id)}
                  className={`${styles.mapPinButton} ${
                    isSelected ? styles.activeMapPin : ""
                  }`}
                  aria-label={pin.name}
                >
                  <span className={styles.mapPinPulse} />
                  <span className={styles.mapPinLabel}>{pin.name}</span>
                </button>
              );
            })}

            <div className={styles.mapFloatingCard}>
              <span className={styles.mapCardIcon} aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M6 3h4l2 5-2.5 1.5a12 12 0 0 0 5 5L16 12l5 2v4a2 2 0 0 1-2 2C10.8 20 4 13.2 4 5a2 2 0 0 1 2-2z" />
                </svg>
              </span>
              <div>
                <strong>{activePin.name}</strong>
                <span>{activePin.note}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Top 6 Destinations Grid */}
        <section
          className={styles.destinationsSection}
          aria-labelledby="recommendedHeading"
        >
          <div className={styles.sectionHeader}>
            <div>
              <span className={styles.sectionEyebrow}>أبرز الوجهات المختارة</span>
              <h2 id="recommendedHeading">
                أفضل 6 وجهات ساحرة موصى بها هذا الموسم
              </h2>
            </div>

            <div className={styles.sectionHeaderLeft}>
              <span>عرض:</span>
              <span className={styles.popularBadge}>الأكثر شعبية</span>
              {(selectedCategory !== "all" ||
                selectedRegion !== "all" ||
                selectedGovernorate !== "all" ||
                selectedBudget !== "all") && (
                <button
                  type="button"
                  className={styles.resetFilterBtn}
                  onClick={resetFilters}
                >
                  إعادة ضبط الفلاتر
                </button>
              )}
            </div>
          </div>

          <div className={styles.destinationsGrid}>
            {filteredDestinations.map((item) => {
              const isSaved = savedIds.includes(item.id);
              return (
                <article key={item.id} className={styles.destinationCard}>
                  <div className={styles.cardMedia}>
                    <img src={item.image} alt={item.title} />
                    <div className={styles.cardMediaGradient} aria-hidden="true" />

                    <div className={styles.cardTopBadges}>
                      <span
                        className={`${styles.cardCategoryBadge} ${styles[`badge_${item.badgeTone}`]}`}
                      >
                        {item.categoryBadge}
                      </span>
                      <span className={styles.cardLocationSubBadge}>
                        {item.locationBadge}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleSaved(item.id)}
                      className={`${styles.favoriteButton} ${
                        isSaved ? styles.favoriteActive : ""
                      }`}
                      aria-label={
                        isSaved ? "إزالة من المفضلة" : "حفظ في المفضلة"
                      }
                    >
                      {isSaved ? "♥" : "♡"}
                    </button>

                    <div className={styles.cardMediaBottom}>
                      <span className={styles.ratingBadge}>
                        <span className={styles.starGold}>★</span>{" "}
                        {item.rating} ({item.reviewsCount} تقييم)
                      </span>
                      <span className={styles.govBadge}>{item.governorate}</span>
                    </div>
                  </div>

                  <div className={styles.cardBody}>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>

                    <div className={styles.cardTags}>
                      {item.tags.map((tag) => (
                        <span key={tag} className={styles.cardTag}>
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className={styles.cardFooter}>
                      <div className={styles.cardPrice}>
                        <span>{item.priceLabel}</span>
                        <div>
                          <strong>{item.price} دينار</strong>
                          <small>/ للشخص</small>
                        </div>
                      </div>

                      <div className={styles.cardActions}>
                        <button type="button" className={styles.detailsButton}>
                          التفاصيل
                        </button>
                        <button type="button" className={styles.bookButton}>
                          {item.ctaLabel}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {filteredDestinations.length === 0 && (
            <div className={styles.emptyState}>
              <p>لا توجد وجهات مطابقة للفلتر الحالي.</p>
              <button
                type="button"
                className={styles.bookButton}
                onClick={resetFilters}
              >
                عرض جميع الوجهات
              </button>
            </div>
          )}

          <div className={styles.showMoreWrap}>
            <button
              type="button"
              className={styles.showMoreButton}
              onClick={() => setShowAllHint((prev) => !prev)}
            >
              {showAllHint
                ? "تم عرض أبرز 6 وجهات مختارة — استخدم الفلاتر أعلاه لاستكشاف المزيد"
                : "عرض المزيد من الوجهات والأنشطة السياحية (كل المدن الأردنية)"}
            </button>
            <p className={styles.showMoreNote}>
              معروض 6 من أصل 180 وجهة سياحية في محافظات الأردن الـ 12
            </p>
          </div>
        </section>

        {/* AI Planner Section */}
        <section
          className={styles.aiPlannerBanner}
          aria-labelledby="aiPlannerHeading"
        >
          <div className={styles.aiPlannerContent}>
            <span className={styles.aiPlannerPill}>
              ✦ مخطط الذكاء الاصطناعي السياحي الذكي • GoFun AI Guide
            </span>
            <h2 id="aiPlannerHeading">مش عارف وين تروح اليوم في الأردن؟</h2>
            <p className={styles.aiPlannerDescription}>
              دع الذكاء الاصطناعي يرسم لك برنامج رحلة متكامل ومفصل حسب
              ميزانيتك، عدد الأيام، واهتماماتك (طعام، هايكينج، سفاري، استجمام، أو
              جولات تاريخية) خلال ثوانٍ فقط!
            </p>

            <div className={styles.aiQuickParams}>
              <div className={styles.aiParamBox}>
                <span>1. حدد المدة</span>
                <strong>يوم واحد أو عطلة أسبوع</strong>
              </div>
              <div className={styles.aiParamBox}>
                <span>2. نوع المغامرة</span>
                <strong>أجواء ومغامرة جبلية</strong>
              </div>
              <div className={styles.aiParamBox}>
                <span>3. نقطة الانطلاق</span>
                <strong>العاصمة عمّان</strong>
              </div>
            </div>

            <div className={styles.aiCtaRow}>
              <button type="button" className={styles.aiPlanBtn}>
                ✦ خطّط رحلتك بالذكاء الاصطناعي الآن
              </button>
              <span className={styles.aiFreeNote}>
                مجاني 100% ومصمم تبعاً لحالة الطقس والزحام
              </span>
            </div>
          </div>

          <aside className={styles.aiPreviewCard} aria-label="نموذج مسار مقترح">
            <div className={styles.aiPreviewHeader}>
              <div className={styles.aiPreviewTitle}>
                <span className={styles.aiPreviewIcon} aria-hidden="true">
                  ✦
                </span>
                <div>
                  <strong>مسار مقترح ليوم واحد</strong>
                  <span>4 فترات على مسافة واحدة</span>
                </div>
              </div>
              <span className={styles.aiBudgetBadge}>بأقل من 45 دينار</span>
            </div>

            <ul className={styles.aiTimeline}>
              <li>
                <strong>09:00 ص - الانطلاق من البترا الشمالي، مسكون</strong>
                <span>المرور على وادي القناطر ثم النزول نحو البحر الميت</span>
              </li>
              <li>
                <strong>12:30 م - وادي الهيدان ومحمية الغابات</strong>
                <span>تناول غداء محلي وسط طبيعة ريف مأدبا</span>
              </li>
              <li>
                <strong>05:00 م - طلة القلعة غروب وادي عربة</strong>
                <span>شاي أردني على الحطب وإطلالة ذهبية بانورامية</span>
              </li>
            </ul>

            <div className={styles.aiPreviewFooter}>
              <span>التكلفة التقديرية: 35 ديناراً للفرد</span>
              <button type="button" className={styles.aiEditLink}>
                تعديل المسار &larr;
              </button>
            </div>
          </aside>
        </section>

        {/* Explorer Testimonials */}
        <section
          className={styles.testimonialsSection}
          aria-labelledby="testimonialsHeading"
        >
          <div className={styles.testimonialsHeader}>
            <span>قصص حقيقية من الدروب</span>
            <h2 id="testimonialsHeading">
              تجارب المستكشفين والنشامى في الأردن
            </h2>
            <p>
              شاهد ما قال المسافرون وعشّاق الطبيعة حول تجاربهم مع مرشدي GoFun
              Jordan المعتمدين.
            </p>
          </div>

          <div className={styles.testimonialsGrid}>
            {TESTIMONIALS.map((review) => (
              <article key={review.name} className={styles.testimonialCard}>
                <div className={styles.reviewStars} aria-label="تقييم 5 نجوم">
                  ★★★★★
                </div>
                <blockquote>&ldquo;{review.quote}&rdquo;</blockquote>
                <div className={styles.reviewerRow}>
                  <span
                    className={`${styles.reviewerAvatar} ${styles[`avatar_${review.tone}`]}`}
                  >
                    {review.initials}
                  </span>
                  <div>
                    <strong>{review.name}</strong>
                    <span>{review.trip}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Bottom Safety Banner */}
        <section className={styles.safetyBanner} aria-label="ضمان السلامة">
          <div className={styles.safetyRight}>
            <span className={styles.safetyShieldIcon} aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" />
                <path d="M9 12l2 2 4-4" />
              </svg>
            </span>
            <div>
              <strong>ضمان سياحة المغامرات الأردنية الآمنة</strong>
              <p>
                جميع الأدلة مؤهلون ومرخصون مع اتصال مباشر بالطوارئ والدفاع
                المدني لحضور آمن ومطمئن للسياحة البيئية.
              </p>
            </div>
          </div>

          <div className={styles.safetyActions}>
            <a href="tel:911" className={styles.safetyEmergencyLink}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 3h4l2 5-2.5 1.5a12 12 0 0 0 5 5L16 12l5 2v4a2 2 0 0 1-2 2C10.8 20 4 13.2 4 5a2 2 0 0 1 2-2z" />
              </svg>
              <span>دعم الطوارئ 24/7 للأردن</span>
            </a>
            <button type="button" className={styles.safetyCriteriaBtn}>
              عرض معايير السلامة
            </button>
          </div>
        </section>
      </div>
    </main>
  );
};

export default DestinationsAndGovernorates;
