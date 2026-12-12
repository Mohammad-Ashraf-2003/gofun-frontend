import styles from "./Testimonials.module.scss";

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

const Testimonials = () => (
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

);

export default Testimonials;
