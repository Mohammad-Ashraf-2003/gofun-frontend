import styles from "./WishlistSection.module.scss";
import { WISHLIST } from "../accountData";

const WishlistSection = () => (
  <section className={styles.sectionCard} aria-labelledby="wishlistHeading">
    <div className={styles.sectionHeader}>
      <div>
        <h2 id="wishlistHeading">قائمة أمنياتي</h2>
        <p>تجارب مفضلة للزيارة</p>
      </div>
      <button type="button" className={styles.textLinkButton}>
        عرض الكل (3)
      </button>
    </div>

    <div className={styles.wishlistGrid}>
      {WISHLIST.map((item) => (
        <article key={item.title} className={styles.wishlistCard}>
          <div className={styles.wishlistImageWrap}>
            <img src={item.image} alt={item.title} />
            <span className={styles.wishlistRegionTag}>{item.region}</span>
          </div>
          <div className={styles.wishlistBody}>
            <h3>{item.title}</h3>
            <div className={styles.wishlistFooter}>
              <strong
                className={
                  item.buttonTone === "amber"
                    ? styles.priceAmber
                    : styles.priceTeal
                }
              >
                {item.price}
              </strong>
              <button
                type="button"
                className={
                  item.buttonTone === "amber"
                    ? styles.bookBtnAmber
                    : styles.bookBtnTeal
                }
              >
                حجز
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default WishlistSection;
