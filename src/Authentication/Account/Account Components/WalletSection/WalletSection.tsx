import styles from "./WalletSection.module.scss";

const WalletSection = () => (
  <section className={styles.sectionCard} aria-labelledby="walletHeading">
    <div className={styles.sectionHeader}>
      <div className={styles.sectionTitleGroup}>
        <span className={styles.sectionIconBadge} aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <rect x="3" y="6" width="18" height="12" rx="3" />
            <path d="M15 12h6" />
          </svg>
        </span>
        <div>
          <h2 id="walletHeading">محفظة GoFun والامتيازات</h2>
          <p>نقاط الرصيد والعضوية المكتسبة</p>
        </div>
      </div>
      <button type="button" className={styles.textLinkButton}>
        سجل الحركات &larr;
      </button>
    </div>

    <div className={styles.walletGrid}>
      <div className={styles.gofunPassCard}>
        <div className={styles.passTop}>
          <span className={styles.passBrand}>GOFUN PASS</span>
          <span className={styles.passChip} aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <rect x="4" y="6" width="16" height="12" rx="2" />
              <path d="M4 11h16M9 6v12" />
            </svg>
          </span>
        </div>
        <div className={styles.passBalance}>
          <span className={styles.passBalanceLabel}>الرصيد المتاح للاستخدام</span>
          <div className={styles.passAmountRow}>
            <strong>85.00</strong>
            <span>دينار أردني</span>
          </div>
        </div>
        <div className={styles.passBottom}>
          <span>بطاقة العضو الفضي</span>
          <span dir="ltr">&bull;&bull;&bull;&bull; 4920</span>
        </div>
      </div>

      <div className={styles.pointsPanel}>
        <div className={styles.pointsHeader}>
          <span>نقاط المستكشف</span>
          <strong>1,450 نقطة</strong>
        </div>
        <div
          className={styles.pointsProgressTrack}
          role="progressbar"
          aria-valuenow={72}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <span className={styles.pointsProgressFill} style={{ width: "72%" }} />
        </div>
        <p className={styles.pointsNote}>
          تبقّى 550 نقطة للترقية للمستوى النجمي والحصول على خصم 20%
        </p>
        <div className={styles.pointsActions}>
          <button type="button" className={styles.primaryActionBtn}>
            + شحن الرصيد
          </button>
          <button type="button" className={styles.outlineActionBtn}>
            استبدال النقاط
          </button>
        </div>
      </div>
    </div>
  </section>
);

export default WalletSection;
