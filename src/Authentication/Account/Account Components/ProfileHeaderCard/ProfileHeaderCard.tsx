import styles from "./ProfileHeaderCard.module.scss";
import { STATS, TABS, type ProfileTab } from "../accountData";
import { StatIcon, TabIcon } from "../AccountIcons";

interface ProfileHeaderCardProps {
  activeTab: ProfileTab;
  onSelectTab: (tab: ProfileTab) => void;
}

const ProfileHeaderCard = ({
  activeTab,
  onSelectTab,
}: ProfileHeaderCardProps) => (
  <section className={styles.profileHeaderCard} aria-label="ملف المستكشف">
    <div className={styles.coverBanner}>
      <img
        src="/Account-Images/wadi-rum-cover.jpg"
        alt="مشهد غروب الشمس في صحراء وادي رم بالأردن"
        className={styles.coverImage}
      />
      <div className={styles.coverOverlay} aria-hidden="true" />
      <div className={styles.coverControls}>
        <button type="button" className={styles.coverEditButton}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 7h3l2-2h6l2 2h3v12H4V7z" />
            <circle cx="12" cy="13" r="3" />
          </svg>
          <span>تبديل الغلاف</span>
        </button>
        <span className={styles.coverLocationBadge}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 18l5.5-9 4 6 3-4.5L21 18H3z" />
          </svg>
          <span>صحراء وادي رم، الأردن</span>
        </span>
      </div>
    </div>

    <div className={styles.profileMain}>
      <div className={styles.identityBlock}>
        <div className={styles.avatarWrap}>
          <img
            src="/Account-Images/avatar-razan.jpg"
            alt="رزان عاصم الشامي"
            className={styles.avatarImage}
          />
          <span className={styles.avatarVerified} aria-label="حساب موثق">
            ✓
          </span>
        </div>

        <div className={styles.identityText}>
          <span className={styles.tierBadge}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 3l2.6 5.3 5.9.8-4.2 4.1 1 5.8-5.3-2.8-5.3 2.8 1-5.8-4.2-4.1 5.9-.8z" />
            </svg>
            <span>المستوى الذهبي</span>
          </span>
          <h1 className={styles.profileName}>رزان عاصم الشامي</h1>
          <p className={styles.profileMeta}>
            عمّان، الأردن &bull; مغامرة معتمدة &bull; عضو منذ مارس 2023
          </p>
        </div>
      </div>

      <div className={styles.profileActions}>
        <button type="button" className={styles.outlineActionBtn}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 20h4l10.5-10.5-4-4L4 16v4z" />
            <path d="M13.5 6.5l4 4" />
          </svg>
          <span>تعديل الحساب</span>
        </button>
        <button type="button" className={styles.primaryActionBtn}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="18" cy="5" r="2.5" />
            <circle cx="6" cy="12" r="2.5" />
            <circle cx="18" cy="19" r="2.5" />
            <path d="M8.3 10.9l7.4-4.6M8.3 13.1l7.4 4.6" />
          </svg>
          <span>مشاركة الملف</span>
        </button>
      </div>
    </div>

    <div className={styles.statsGrid}>
      {STATS.map((item) => (
        <article key={item.label} className={styles.statCard}>
          <span
            className={`${styles.statIconBox} ${styles[`tone_${item.tone}`]}`}
          >
            <StatIcon kind={item.icon} />
          </span>
          <div className={styles.statInfo}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </div>
        </article>
      ))}
    </div>

    <nav className={styles.profileTabs} aria-label="أقسام الملف الشخصي">
      {TABS.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onSelectTab(tab.id)}
            className={`${styles.tabButton} ${
              isActive ? styles.activeTabButton : ""
            }`}
            aria-current={isActive ? "page" : undefined}
          >
            <span>
              <TabIcon id={tab.id} />
            </span>
            <span>{tab.label}</span>
            {typeof tab.count === "number" && (
              <span className={styles.tabCountBadge}>{tab.count}</span>
            )}
          </button>
        );
      })}
    </nav>
  </section>
);

export default ProfileHeaderCard;
