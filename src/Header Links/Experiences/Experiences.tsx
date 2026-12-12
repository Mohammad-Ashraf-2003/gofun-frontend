"use client";

import { useMemo, useState } from "react";
import styles from "./Experiences.module.scss";
import GoFunHeader from "@/GoFunHeader/GoFunHeader";
import GoFunFooter from "@/GoFunFooter/GoFunFooter";

const categories = ["الكل", "مائية وشلالات", "مغامرات وإنزال جبلي", "رصد فلكي وتخييم صحراوي", "طيران ومناطيد", "طهي وضيافة قروية"];
const experiences = [
    { id: 1, title: "رحلة غوص الشعاب المرجانية والطائرة الحربية الغارقة في العقبة", description: "شامل كامل المعدات المعتمدة ومدرب محترف، تصوير تذكاري تحت الماء مع وجبة بحرية.", location: "العقبة", category: categories[1], difficulty: "متوسط", price: 40, unit: "للشخص", rating: "4.9", reviews: 120, duration: "3.5 ساعات", badge: "متبقي 3 مقاعد", tags: ["شامل المعدات", "تصوير مجاني", "مبتدئ ومحترف"], image: "https://images.unsplash.com/photo-1546026423-cc4642628d2b?auto=format&fit=crop&w=800&q=80" },
    { id: 2, title: "سياحة المغامرة وإنزال شلالات وادي الموجب المائية", description: "تسلق الصخور والسباحة عبر الممر المائي الخلاب بين الجبال الشاهقة، مع دليل إنقاذ أردني.", location: "وادي الموجب", category: categories[2], difficulty: "متقدم", price: 25, unit: "شامل الدخول", rating: "5.0", reviews: 340, duration: "4 ساعات", badge: "الأكثر حماساً 🔥", tags: ["مائي وعالي المغامرة", "سترة نجاة مجاناً", "+18 سنة"], image: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=800&q=80" },
    { id: 3, title: "التخييم الفلكي ورصد درب التبانة والتلسكوب في وادي رم", description: "شرح فلكي مع عالم متخصص عبر أحدث التلسكوبات، وجلسة سمر بدوية أصيلة حول النار.", location: "وادي رم", category: categories[3], difficulty: "سهل", price: 35, unit: "شامل العشاء", rating: "4.9", reviews: 420, duration: "ليلة فلكية كاملة", badge: "تجربة ساحرة ✨", tags: ["تلسكوبات فلكية", "عشاء زرب فاخر", "عائلي وممتع"], image: "/Account-Images/wadi-rum-cover.jpg" },
    { id: 4, title: "تلفريك عجلون ومسار غابات برقش وفطور السنديان الريفي", description: "جولة هوائية عبر التلفريك فوق أحراش الصنوبر، ومسار هايكينج سهل مع فطور بلدي.", location: "عجلون", category: categories[2], difficulty: "سهل", price: 18, unit: "شامل الإفطار", rating: "4.8", reviews: 98, duration: "5 ساعات", badge: "فطور بلدي 🌲", tags: ["تذكرة التلفريك", "فطور قروي طازج", "هايكينج ميسر"], image: "/Account-Images/ajloun-cable-car.jpg" },
    { id: 5, title: "ركوب منطاد الهواء الساخن فوق صحراء وادي رم عند الشروق", description: "تحليق ساحر في سماء وادي رم مع شروق الشمس والتقاط مناظر وادي القمر الخلابة.", location: "وادي رم", category: categories[4], difficulty: "سهل", price: 110, unit: "للفرد", rating: "4.9", reviews: 185, duration: "ساعتان (شروق)", badge: "شروق خيالي 🎈", tags: ["طيران 60 دقيقة", "قهوة استقبال", "شهادة طيران"], image: "/Account-Images/wadi-rum-balloon.jpg" },
    { id: 6, title: "مسار وادي غوير ومحمية ضانا مع مبيت في نزل بيئي", description: "أحد أجمل المسارات الطبيعية بين الحدائق المعلقة وأشجار النخيل البرية، ومبيت بموقع صديق للبيئة.", location: "ضانا / الشوبك", category: categories[2], difficulty: "متقدم", price: 45, unit: "شامل الإرشاد", rating: "4.8", reviews: 76, duration: "يوم كامل", badge: "طبيعة نقية 🌿", tags: ["إقامة بيئية فاخرة", "دليل محلي", "هايكينج 14 كم"], image: "https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=800&q=80" },
    { id: 7, title: "صنع خبز الشراك وقلاية البندورة والمنسف في أم قيس", description: "في بيت ريفي مطل على طبريا وهضبة الجولان، تعلّم خبز الصاج وإعداد المنسف الأصيل.", location: "أم قيس", category: categories[5], difficulty: "سهل", price: 22, unit: "للشخص", rating: "5.0", reviews: 112, duration: "3 ساعات", badge: "ضيافة نشميات ☕", tags: ["ورشة طهي حية", "خبز شراك يدوي", "غداء منسف كامل"], image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80" },
    { id: 8, title: "الطفو على البحر الميت وجلسة الطين الأسود والمساج الطبيعي", description: "دخول شاطئ خاص، وتجربة الطفو الأسطورية، وقناع طين البحر الميت الغني بالمعادن.", location: "البحر الميت", category: categories[1], difficulty: "سهل", price: 30, unit: "للشخص", rating: "4.9", reviews: 210, duration: "دخول يومي كامل", badge: "استرخاء وعلاج 🌊", tags: ["مساج طين نقي", "شاطئ خاص وبرك", "مناشف ودوش"], image: "/Account-Images/dead-sea-salt.jpg" },
];

export default function Experiences() {
    const [category, setCategory] = useState("الكل");
    const [search, setSearch] = useState("");
    const [location, setLocation] = useState("الكل");
    const [difficulty, setDifficulty] = useState("الكل");
    const [budget, setBudget] = useState("الكل");
    const [sort, setSort] = useState("default");
    const results = useMemo(() => experiences.filter(item =>
        (category === "الكل" || item.category === category) &&
        (location === "الكل" || item.location === location) &&
        (difficulty === "الكل" || item.difficulty === difficulty) &&
        (budget === "الكل" || (budget === "low" ? item.price < 30 : budget === "mid" ? item.price >= 30 && item.price <= 50 : item.price > 50)) &&
        `${item.title} ${item.description} ${item.location}`.includes(search.trim())
    ).sort((a, b) => sort === "priceLow" ? a.price - b.price : sort === "priceHigh" ? b.price - a.price : sort === "rating" ? Number(b.rating) - Number(a.rating) : a.id - b.id), [category, search, location, difficulty, budget, sort]);

    return <main className={styles.page} dir="rtl">
        <GoFunHeader />
        <div className={styles.heroBackground}><div className={styles.container}>
            <nav className={styles.breadcrumb} aria-label="مسار الصفحة"><a href="/">⌂ الرئيسية</a><span>/</span><strong>التجارب والأنشطة الحصرية</strong></nav>
            <div className={styles.hero}><div className={styles.intro}><span className={styles.eyebrow}>🟠 +25 تجربة ونشاط معتمد من نشامى الأردن</span><h1>عِش روح المغامرة والأصالة في ربوع الأردن</h1><p>اكتشف واحجز تجارب محلية موثوقة يقودها نخبة من المرشدين والخبراء المحليين: غوص في أعماق البحر الأحمر، إنزال جبلي في الوديان المائية، سماء وادي رم المفتوحة، وتجارب الطهي التراثي الأصيل.</p></div><div className={styles.stats}><div><small>مرشدون معتمدون</small><strong>♢ 100% نشامي</strong></div><div><small>متوسط التقييم</small><strong>☆ 4.92 / 5.0</strong></div></div></div>
            <section className={styles.filters} aria-label="البحث عن التجارب">
                <div className={styles.searchRow}><label className={styles.search}><span>⌕</span><input aria-label="ابحث عن نشاط أو مغامرة" value={search} onChange={event => setSearch(event.target.value)} placeholder="ابحث عن نشاط أو مغامرة (غوص، إنزال مائي، رصد نجوم، طيران منطاد...)" /></label><label className={styles.sortLabel}>الترتيب حسب:<select value={sort} onChange={event => setSort(event.target.value)}><option value="default">الأكثر طلباً وتقييماً</option><option value="rating">الأعلى تقييماً</option><option value="priceLow">السعر: الأقل أولاً</option><option value="priceHigh">السعر: الأعلى أولاً</option></select></label></div>
                <div className={styles.categories}>{categories.map((item, index) => <button type="button" key={item} onClick={() => setCategory(item)} className={category === item ? styles.selectedCategory : ""}>{item} ({[25, 7, 8, 5, 2, 3][index]})</button>)}</div>
                <div className={styles.filterGrid}><label>المحافظة / الموقع الجغرافي<select value={location} onChange={event => setLocation(event.target.value)}><option value="الكل">كافة المحافظات والمناطق</option>{[...new Set(experiences.map(item => item.location))].map(item => <option key={item}>{item}</option>)}</select></label><label>مستوى الصعوبة<select value={difficulty} onChange={event => setDifficulty(event.target.value)}><option value="الكل">جميع المستويات</option><option>سهل</option><option>متوسط</option><option>متقدم</option></select></label><label>الميزانية للفرد<select value={budget} onChange={event => setBudget(event.target.value)}><option value="الكل">أي سعر</option><option value="low">أقل من 30 دينار</option><option value="mid">30 إلى 50 دينار</option><option value="high">أكثر من 50 دينار</option></select></label></div>
            </section>
        </div></div>
        <section className={`${styles.container} ${styles.results}`} aria-labelledby="experiences-heading"><div className={styles.resultsHeading}><h2 id="experiences-heading">التجارب المتاحة للحجز المباشر <span>{results.length} مغامرات مميزة</span></h2><p><i /> تأكيد فوري ودفع آمن معتمد بالدينار الأردني</p></div>
            <div className={styles.grid}>{results.map(item => <article className={styles.card} key={item.id}><div className={styles.media} style={{ backgroundImage: `linear-gradient(0deg, rgba(0,0,0,.65), transparent 42%), url("${item.image}")` }}><div className={styles.cardBadges}><span>♧ {item.location}</span><span className={styles.highlightBadge}>{item.badge}</span></div><div className={styles.mediaBottom}><span>★ {item.rating} <small>({item.reviews})</small></span><span>◷ {item.duration}</span></div></div><div className={styles.cardBody}><h3>{item.title}</h3><p>{item.description}</p><div className={styles.tags}>{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div><div className={styles.price}><small>السعر الإجمالي</small><div><strong>{item.price}</strong> د.أ / {item.unit}</div></div><div className={styles.actions}><button type="button" disabled title="التفاصيل قريباً">التفاصيل</button><button type="button" disabled title="الحجز قريباً">احجز الآن</button></div></div></article>)}</div>
            {results.length === 0 && <p className={styles.empty}>لا توجد تجارب تطابق بحثك. جرّب تغيير الفلاتر.</p>}<div className={styles.more}><p>تم عرض {results.length} من أصل {experiences.length} تجارب متاحة حالياً</p></div>
        </section>
        <section className={styles.benefits}><div className={`${styles.container} ${styles.benefitGrid}`}><article><span>♢</span><div><h3>أمان وضمان 100%</h3><p>جميع المعدات مفحوصة والمرشدون مرخصون من وزارة السياحة والآثار وهيئة تنشيط السياحة.</p></div></article><article><span>♧</span><div><h3>مرافقة ميدانية مستمرة</h3><p>فريق متابعة حي على مدار الساعة متصل بنظام الطوارئ السياحي وغرفة عمليات الميدان.</p></div></article><article><span>↻</span><div><h3>إلغاء مرن واسترداد سريع</h3><p>إمكانية تعديل المواعيد أو الإلغاء المجاني حتى 48 ساعة قبل انطلاق أي نشاط أو مغامرة.</p></div></article></div></section>
        <section className={styles.container}><div className={styles.cta}><div><span>للنشامى ونشميات الوطن</span><h2>هل أنت دليل سياحي أو صاحب تجربة في الأردن؟</h2><p>سجّل نشاطك المحلي معنا وابدأ باستقبال المغامرين والسيّاح من كافة أنحاء العالم عبر منصة GoFun Jordan الرسمية.</p></div><div className={styles.ctaActions}><button type="button" disabled title="التسجيل قريباً">انضم إلى نخبة النشامى الآن ◇</button><button type="button" disabled title="التفاصيل قريباً">تعرف على المزايا والشروط</button></div></div></section>
        <GoFunFooter />
    </main>;
}
