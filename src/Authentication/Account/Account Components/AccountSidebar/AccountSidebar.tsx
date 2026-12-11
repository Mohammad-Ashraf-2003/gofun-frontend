import styles from "./AccountSidebar.module.scss";
import { PREFERENCE_TAGS, type ProfileTab } from "../accountData";

interface AccountSidebarProps {
  activeTab: ProfileTab;
}

const AccountSidebar = ({ activeTab }: AccountSidebarProps) => (
  <aside className={styles.sidebarColumn}>
    {(activeTab === "overview" || activeTab === "account") && (
      <section className={styles.sideCard} aria-labelledby="accountInfoHeading">
        <div className={styles.sideCardHeader}>
          <h2 id="accountInfoHeading">معلومات الحساب</h2>
          <span className={styles.verifiedTag}>موثق</span>
        </div>

        <div className={styles.infoList}>
          <div className={styles.infoRow}>
            <span className={styles.infoIcon} aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3 7l9 6 9-6" />
              </svg>
            </span>
            <div className={styles.infoText}>
              <span>البريد الإلكتروني</span>
              <strong dir="ltr">razan.shami@example.jo</strong>
            </div>
            <span className={styles.rowCheck} aria-hidden="true">
              ✓
            </span>
          </div>

          <div className={styles.infoRow}>
            <span className={styles.infoIcon} aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M6 3h4l2 5-2.5 1.5a12 12 0 0 0 5 5L16 12l5 2v4a2 2 0 0 1-2 2C10.8 20 4 13.2 4 5a2 2 0 0 1 2-2z" />
              </svg>
            </span>
            <div className={styles.infoText}>
              <span>رقم الهاتف</span>
              <strong dir="ltr">+962 7 9821 4450</strong>
            </div>
            <span className={styles.rowCheck} aria-hidden="true">
              ✓
            </span>
          </div>

          <div className={styles.infoRow}>
            <span className={styles.infoIcon} aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" />
              </svg>
            </span>
            <div className={styles.infoText}>
              <span>جهة طوارئ (SOS) &bull; فادي عمر الشامي</span>
              <strong dir="ltr">+962 7 7610 8890</strong>
            </div>
          </div>
        </div>

        <button type="button" className={styles.securityButton}>
          إدارة الأمان وكلمات المرور
        </button>
      </section>
    )}

    {(activeTab === "overview" || activeTab === "preferences") && (
      <section className={styles.sideCard} aria-labelledby="preferencesHeading">
        <div className={styles.sideCardHeader}>
          <h2 id="preferencesHeading">تفضيلات المغامرة</h2>
          <button type="button" className={styles.textLinkButton}>
            تعديل
          </button>
        </div>

        <div className={styles.preferenceTags}>
          {PREFERENCE_TAGS.map((tag) => (
            <span key={tag} className={styles.preferenceTag}>
              {tag}
            </span>
          ))}
        </div>

        <div className={styles.budgetRow}>
          <span>الميزانية المفضلة</span>
          <strong>متوسطة إلى عالية</strong>
        </div>
      </section>
    )}

    <section className={styles.aiCard} aria-labelledby="aiSuggestHeading">
      <div className={styles.aiHeader}>
        <span className={styles.aiSparkle} aria-hidden="true">
          ✦
        </span>
        <h2 id="aiSuggestHeading">اقتراح الذكاء الاصطناعي</h2>
      </div>
      <p>
        خطة عطلة نهاية أسبوع مخصصة في محمية ضانا ووادي فينان بتوصية طقس الجنوب
        المثالي.
      </p>
      <button type="button" className={styles.aiActionButton}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2V6z" />
          <path d="M9 4v14M15 6v14" />
        </svg>
        <span>عرض المسار المقترح</span>
      </button>
    </section>

    <section className={styles.supportCard} aria-label="الدعم السياحي">
      <div className={styles.supportRight}>
        <span className={styles.supportIcon} aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path d="M4 12a8 8 0 0 1 16 0" />
            <rect x="3" y="12" width="4" height="6" rx="1.5" />
            <rect x="17" y="12" width="4" height="6" rx="1.5" />
            <path d="M17 18c0 2-2 3-5 3" />
          </svg>
        </span>
        <div>
          <strong>الدعم السياحي 24/7</strong>
          <span>جاهزون لمساعدتك</span>
        </div>
      </div>
      <a href="tel:911" className={styles.supportPhone}>
        طوارئ 911
      </a>
    </section>
  </aside>
);

export default AccountSidebar;
