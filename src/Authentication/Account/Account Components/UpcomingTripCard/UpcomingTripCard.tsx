import styles from "./UpcomingTripCard.module.scss";

const UpcomingTripCard = () => (
  <article className={styles.upcomingTripCard}>
    <div className={styles.upcomingTripInfo}>
      <div className={styles.upcomingThumb} aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <path d="M4 17c3-4 6-6 9-6s5 2 7 6" />
          <circle cx="9" cy="7" r="2.5" />
        </svg>
      </div>
      <div className={styles.upcomingDetails}>
        <div className={styles.upcomingMetaTop}>
          <span className={styles.upcomingPill}>الرحلة القادمة</span>
          <span className={styles.upcomingDate}>السبت، 18 أكتوبر</span>
        </div>
        <h2>مغامرة مسار وادي الموجب المائي والسير</h2>
        <p>
          <span>07:30 صباحاً</span>
          <span aria-hidden="true">&bull;</span>
          <span>محمية الموجب</span>
        </p>
      </div>
    </div>
    <button type="button" className={styles.qrTicketButton}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 4h6v6H4V4zm10 0h6v6h-6V4zM4 14h6v6H4v-6zm11 1h2v2h-2v-2zm3 3h2v2h-2v-2zm-4 1h2v1h-2v-1zm4-5h2v2h-2v-2z" />
      </svg>
      <span>التذكرة برمز QR</span>
    </button>
  </article>
);

export default UpcomingTripCard;
