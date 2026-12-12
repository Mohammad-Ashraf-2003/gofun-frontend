import styles from "./SafetyBanner.module.scss";

const SafetyBanner = () => (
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
    );

export default SafetyBanner;
