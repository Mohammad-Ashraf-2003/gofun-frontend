import styles from "./DestinationGrid.module.scss";
import type { ExplorerProps } from "../../explorerTypes";

const DestinationGrid = ({ selectedCategory, selectedRegion, selectedGovernorate, selectedBudget, filteredDestinations, savedIds, toggleSaved, resetFilters, showAllHint, setShowAllHint }: Pick<ExplorerProps, "selectedCategory" | "selectedRegion" | "selectedGovernorate" | "selectedBudget" | "filteredDestinations" | "savedIds" | "toggleSaved" | "resetFilters" | "showAllHint" | "setShowAllHint">) => (
        <section
          className={styles.destinationsSection}
          aria-labelledby="recommendedHeading"
        >
          <div className={styles.sectionHeader}>
            <div>
              <span className={styles.sectionEyebrow}>أبرز الوجهات المختارة</span>
              <h2 id="recommendedHeading">
                أفضل 6 وجهات ساحرة موصى بها هذا الموسم
              </h2>
            </div>

            <div className={styles.sectionHeaderLeft}>
              <span>عرض:</span>
              <span className={styles.popularBadge}>الأكثر شعبية</span>
              {(selectedCategory !== "all" ||
                selectedRegion !== "all" ||
                selectedGovernorate !== "all" ||
                selectedBudget !== "all") && (
                <button
                  type="button"
                  className={styles.resetFilterBtn}
                  onClick={resetFilters}
                >
                  إعادة ضبط الفلاتر
                </button>
              )}
            </div>
          </div>

          <div className={styles.destinationsGrid}>
            {filteredDestinations.map((item) => {
              const isSaved = savedIds.includes(item.id);
              return (
                <article key={item.id} className={styles.destinationCard}>
                  <div className={styles.cardMedia}>
                    <img src={item.image} alt={item.title} />
                    <div className={styles.cardMediaGradient} aria-hidden="true" />

                    <div className={styles.cardTopBadges}>
                      <span
                        className={`${styles.cardCategoryBadge} ${styles[`badge_${item.badgeTone}`]}`}
                      >
                        {item.categoryBadge}
                      </span>
                      <span className={styles.cardLocationSubBadge}>
                        {item.locationBadge}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleSaved(item.id)}
                      className={`${styles.favoriteButton} ${
                        isSaved ? styles.favoriteActive : ""
                      }`}
                      aria-label={
                        isSaved ? "إزالة من المفضلة" : "حفظ في المفضلة"
                      }
                    >
                      {isSaved ? "♥" : "♡"}
                    </button>

                    <div className={styles.cardMediaBottom}>
                      <span className={styles.ratingBadge}>
                        <span className={styles.starGold}>★</span>{" "}
                        {item.rating} ({item.reviewsCount} تقييم)
                      </span>
                      <span className={styles.govBadge}>{item.governorate}</span>
                    </div>
                  </div>

                  <div className={styles.cardBody}>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>

                    <div className={styles.cardTags}>
                      {item.tags.map((tag) => (
                        <span key={tag} className={styles.cardTag}>
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className={styles.cardFooter}>
                      <div className={styles.cardPrice}>
                        <span>{item.priceLabel}</span>
                        <div>
                          <strong>{item.price} دينار</strong>
                          <small>/ للشخص</small>
                        </div>
                      </div>

                      <div className={styles.cardActions}>
                        <button type="button" className={styles.detailsButton}>
                          التفاصيل
                        </button>
                        <button type="button" className={styles.bookButton}>
                          {item.ctaLabel}
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {filteredDestinations.length === 0 && (
            <div className={styles.emptyState}>
              <p>لا توجد وجهات مطابقة للفلتر الحالي.</p>
              <button
                type="button"
                className={styles.bookButton}
                onClick={resetFilters}
              >
                عرض جميع الوجهات
              </button>
            </div>
          )}

          <div className={styles.showMoreWrap}>
            <button
              type="button"
              className={styles.showMoreButton}
              onClick={() => setShowAllHint((prev) => !prev)}
            >
              {showAllHint
                ? "تم عرض أبرز 6 وجهات مختارة — استخدم الفلاتر أعلاه لاستكشاف المزيد"
                : "عرض المزيد من الوجهات والأنشطة السياحية (كل المدن الأردنية)"}
            </button>
            <p className={styles.showMoreNote}>
              معروض 6 من أصل 180 وجهة سياحية في محافظات الأردن الـ 12
            </p>
          </div>
        </section>

);

export default DestinationGrid;
