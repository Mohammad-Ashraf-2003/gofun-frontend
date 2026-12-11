import styles from "./BadgesSection.module.scss";
import { BADGES } from "../accountData";
import { BadgeGlyph } from "../AccountIcons";

const BadgesSection = () => (
  <section className={styles.sectionCard} aria-labelledby="badgesHeading">
    <div className={styles.sectionHeader}>
      <div>
        <h2 id="badgesHeading">شارات درب الأردن</h2>
        <p>4 من 6 شارات مكتملة للموسم الحالي</p>
      </div>
      <span className={styles.nextLevelLink}>
        المستوى التالي: الشمال الأخضر (4/6)
      </span>
    </div>

    <div className={styles.badgesGrid}>
      {BADGES.map((badge) => (
        <article key={badge.title} className={styles.badgeCard}>
          <span
            className={`${styles.badgeCircle} ${styles[`badge_${badge.tone}`]}`}
          >
            <BadgeGlyph kind={badge.icon} />
          </span>
          <h3>{badge.title}</h3>
          <p>{badge.subtitle}</p>
          <span className={styles.badgeStatus}>{badge.status}</span>
        </article>
      ))}
    </div>
  </section>
);

export default BadgesSection;
