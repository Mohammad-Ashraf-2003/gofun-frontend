import styles from "./AiPlanner.module.scss";

const AiPlanner = () => (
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

);

export default AiPlanner;
