"use client";

import { useState } from "react";
import styles from "./AiRoute.module.scss";
import GoFunHeader from "@/GoFunHeader/GoFunHeader";
import GoFunFooter from "@/GoFunFooter/GoFunFooter";

const interests = ["🏕️ مغامرات وهايكينج", "🏛️ تاريخ وحضارة أنباط", "🌊 استرخاء وعلاج مياه", "🌌 تخييم وفلك وادي رم", "🍲 ضيافة وطعام قروي"];
const stops = [
    { title: "المحطة الأولى: غابات عجلون ومحمية اليرموك", label: "السبت صباحاً", time: "08:30 - 12:30", description: "انطلاق صباحي باتجاه مرتفعات عجلون وتناول فطور قروي بلدي، ثم خوض مسار مشي عائلي آمن ومظلل بين أشجار البلوط والبطم.", tags: ["مجهز لعربات الأطفال", "إطلالة على جبال فلسطين", "مسار سهل (1.8 كم)"] },
    { title: "المحطة الثانية: بحيرة سد الملك طلال ومطل جرش", label: "استراحة ظهيرة", time: "01:00 - 04:00", description: "جلسة غداء أو طعام محلي على ضفاف تلال الصنوبر المطلة على البحيرة مع فنجان شاي على الحطب ومساحات مفتوحة للمرح والتقاط الصور التذكارية.", tags: ["إطلالة مائية", "أكشاك شاي حطب", "منطقة ألعاب أطفال"] },
    { title: "المحطة الثالثة: غروب أم قيس وضيافة بيت البركة", label: "مساء ومبيت ريفي", time: "05:30 - 09:30", description: "مشاهدة غروب الشمس فوق بحيرة طبريا وهضبة الجولان من داخل المدينة الرومانية الأثرية، يعقبها عشاء أردني تقليدي في نزل ريفي حميم.", tags: ["طعام بيتوتي", "مبيت صديق للبيئة", "غروب بانورامي"] },
];
const moods = [
    { tag: "🌊 استجمام ومياه", title: "أجواء البحر والأملاح", location: "العقبة والبحر الميت ووادي الهيدان", description: "طفو علاجي في مياه البحر الميت، ومغامرات مائية بين أجمل المناظر الطبيعية.", count: "14 تجربة نشطة", image: "/Account-Images/dead-sea-salt.jpg" },
    { tag: "🌌 سحر الصحراء", title: "تخييم وفلك وادي رم", location: "وادي رم والديسة وقاع الديسة", description: "مراقبة درب التبانة بالتلسكوب وركوب سيارات الدفع الرباعي وعشاء بدوي أصيل.", count: "22 مخيماً معتمداً", image: "/Account-Images/wadi-rum-cover.jpg" },
    { tag: "🏛️ آثار وتراث", title: "عبق التاريخ والأنباط", location: "البتراء، جرش، وقلعة الكرك", description: "استكشاف عجائب الأردن الأثرية ومسارات درب الأردن مع مرشدين محليين.", count: "19 مساراً وثائقياً", image: "/Account-Images/wadi-rum-balloon.jpg" },
    { tag: "🌲 طبيعة وهايكينج", title: "خضار الطبيعة والمحميات", location: "ضانا، عجلون، ودبين", description: "مسارات المشي في أودية ضانا الساحرة وتلفريك عجلون وبيوت الضيافة القروية.", count: "31 مساراً جبلياً", image: "/Account-Images/ajloun-cable-car.jpg" },
];

function ChoiceGroup({ label, options, value, onChange }: { label: string; options: string[]; value: string; onChange: (value: string) => void }) {
    return <fieldset className={styles.choiceGroup}><legend>{label}</legend><div>{options.map(option => <button type="button" key={option} aria-pressed={value === option} className={value === option ? styles.choiceActive : ""} onClick={() => onChange(option)}>{option}</button>)}</div></fieldset>;
}

export default function AiRoute() {
    const [interest, setInterest] = useState(interests[0]);
    const [duration, setDuration] = useState("يومان مع مبيت");
    const [company, setCompany] = useState("عائلة وأطفال");
    const [budget, setBudget] = useState("متوسطة (~50 د.أ)");
    const [prompt, setPrompt] = useState("بدي رحلة هادية نهاية الأسبوع في الشمال الأردني (عجلون وأم قيس) مع إطلالات طبيعية وأكلات ريفية أصيلة.");

    return <main className={styles.page} dir="rtl">
        <GoFunHeader />
        <div className={styles.heroBackground}><div className={styles.container}>
            <header className={styles.hero}><span className={styles.heroBadge}>✨ الجيل الجديد من تخطيط السفر الذكي في الأردن • GoFun AI Engine</span><h1>خطط لمغامرتك القادمة في الأردن<br /><span>بلمسة ذكاء اصطناعي ✧</span></h1><p>احكيلنا شو ببالك، شو جوك، ومين معك.. ومساعد GoFun الذكي يرسم لك مسار رحلتك المتكامل، ويختار أفضل الوجهات الخفية والمطاعم مع مسار زمني دقيق وتكلفة تقديرية بضغطة واحدة!</p><div className={styles.interests}>{interests.map(item => <button type="button" key={item} aria-pressed={interest === item} className={interest === item ? styles.interestActive : ""} onClick={() => setInterest(item)}>{item}</button>)}</div></header>
            <div className={styles.layout}>
                <div className={styles.side}>
                    <section className={styles.panel}><div className={styles.formHeading}><div><h2>◉ شو بدك تعمل؟</h2><p>اكتب بلغتك العادية ومساعدنا يفهم طلبك</p></div><span>● جاهز للتحليل</span></div>
                        <label className={styles.promptLabel} htmlFor="trip-prompt">وصف الرحلة</label><textarea id="trip-prompt" value={prompt} onChange={event => setPrompt(event.target.value)} placeholder="احكيلنا شو ببالك..." /><div className={styles.promptHint}><span>💡 يمكنك إضافة تفاصيل الطقس أو نوع سيارتك</span><button type="button" onClick={() => setPrompt("")}>مسح النص</button></div>
                        <ChoiceGroup label="◷ مدة الرحلة" options={["يوم واحد سريع", "يومان مع مبيت", "3 أيام فأكثر"]} value={duration} onChange={setDuration} />
                        <ChoiceGroup label="♧ برفقة مين؟" options={["لحالي (Solo)", "عائلة وأطفال", "أصدقاء ومغامرة", "ثنائي هادئ"]} value={company} onChange={setCompany} />
                        <ChoiceGroup label="▣ مستوى الميزانية للشخص" options={["اقتصادية (~25 د.أ)", "متوسطة (~50 د.أ)", "فاخرة ومميزة"]} value={budget} onChange={setBudget} />
                        <button type="button" className={styles.generate} disabled>✧ ارسم لي خطة الرحلة بالذكاء الاصطناعي 🪄</button><p className={styles.notice}>إنشاء الخطط بالذكاء الاصطناعي سيكون متاحاً قريباً.</p>
                    </section>
                    <section className={styles.how}><h2>❔ كيف بشتغل GoFun AI؟</h2>{[{ title: "احكيلنا شو ببالك", text: "خبرنا وين حاب تروح، مين طالع معك، ونوع الأجواء اللي بتفضلها بكل بساطة." }, { title: "الذكاء الاصطناعي بحلل وبفكر", text: "يختار المسارات والخيارات المناسبة لتفضيلاتك." }, { title: "اختار خطتك وانطلق!", text: "راجع المحطات وشارك خطتك مع أصحابك وعائلتك." }].map((step, index) => <div className={styles.step} key={step.title}><span>{index + 1}</span><div><h3>{step.title}</h3><p>{step.text}</p></div></div>)}</section>
                </div>
                <section className={styles.route}><div className={styles.routeHeading}><h2><i /> مسار الرحلة المقترح بالذكاء الاصطناعي</h2><span>مثال توضيحي</span></div>
                    <div className={styles.metrics}><div><small>المدة</small><strong>▣ عطلة نهاية الأسبوع<br />(يومان)</strong></div><div><small>التكلفة التقديرية</small><strong>▣ 48 د.أ / شخص</strong></div><div><small>مسافة القيادة</small><strong>♧ 164 كم إجمالي</strong></div><div><small>حالة الطقس</small><strong>☼ معتدل ومشمس<br />(23°C)</strong></div></div>
                    <div className={styles.snapshots}><div><strong>▧ لقطات من محطات رحلتك المقترحة</strong><small>يلا نشوف وين بنوديك! 🗺️</small></div><div className={styles.snapshotGrid}>{[{ name: "غابات وقلعة عجلون", time: "09:30 AM", image: "/Account-Images/ajloun-cable-car.jpg" }, { name: "البتراء والسيق العظيم", time: "خيار بديل", image: "/Account-Images/wadi-rum-cover.jpg" }, { name: "غروب وادي رم", time: "ليلة تخييم", image: "/Account-Images/wadi-rum-balloon.jpg" }].map(item => <div className={styles.snapshot} key={item.name}><div style={{ backgroundImage: `url("${item.image}")` }} /><p><b>{item.name}</b><span>{item.time}</span></p></div>)}</div></div>
                    <h3 className={styles.timelineTitle}>الجدول الزمني التفاعلي للمسار:</h3><div className={styles.timeline}>{stops.map((stop, index) => <article key={stop.title} className={styles.stop}><span className={styles.stopNumber}>{index + 1}</span><div><div className={styles.stopHeading}><h3>{stop.title}</h3><span>{stop.label}</span><time>{stop.time}</time></div><p>{stop.description}</p><div className={styles.tags}>{stop.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div></article>)}</div>
                    <div className={styles.routeFooter}><div><strong>✧ مسار تجريبي لاستكشاف طريقة العرض</strong><p>التفاصيل والأسعار المعروضة للتوضيح.</p></div><button type="button" disabled>اعتماد الخطة وحجز التجارب</button></div>
                </section>
            </div>
        </div></div>
        <section className={`${styles.container} ${styles.explore}`}><div className={styles.exploreHeading}><div><span>⊙ مو بس وجهات.. تجارب أردنية حقيقية</span><h2>شو جوك اليوم؟ استكشف حسب المود 🎈</h2></div><p>اختر الطابع اللي بتفضله، واكتشف أنشطة ومسارات تناسب اهتماماتك.</p></div><div className={styles.moodGrid}>{moods.map(mood => <article key={mood.title} className={styles.moodCard}><div className={styles.moodImage} style={{ backgroundImage: `linear-gradient(0deg, #111827cf, transparent 65%), url("${mood.image}")` }}><span>{mood.tag}</span><div><h3>{mood.title}</h3><p>{mood.location}</p></div></div><div className={styles.moodBody}><p>{mood.description}</p><div><strong>{mood.count}</strong><a href="/Experiences" aria-label={`استكشف ${mood.title}`}>←</a></div></div></article>)}</div></section>
        <section className={`${styles.container} ${styles.mapSection}`}><div className={styles.mapText}><span>♧ خريطة المسار الذكي</span><h2>خريطتك التفاعلية تتحرك معك خطوة بخطوة 📍</h2><p>اكتشف المسارات المقترحة ومواقع المحطات على خريطة رحلتك.</p><div className={styles.mapFeatures}><span>✓ مسارات مقترحة</span><span>➤ استكشف المحطات</span><span>♧ أماكن تستحق الزيارة</span><span>▣ خطط لرحلتك</span></div></div><div className={styles.mapPreview}><div className={styles.mapLabels}><span>عجلون</span><span>جرش</span><span>أم قيس</span></div><div className={styles.mapCaption}><div><strong>⌖ مسار الشمال (عجلون - أم قيس)</strong><small>معاينة توضيحية للمسار</small></div><a href="https://www.openstreetmap.org/search?query=Ajloun%2C%20Jordan" target="_blank" rel="noreferrer">فتح الخريطة</a></div></div></section>
        <GoFunFooter />
    </main>;
}
