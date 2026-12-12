import styles from "./DestinationFilters.module.scss";
import type { ExplorerProps } from "../../explorerTypes";
import { CATEGORY_FILTERS, REGION_FILTERS } from "../../destinationData";

const DestinationFilters = ({ selectedCategory, setSelectedCategory, selectedRegion, setSelectedRegion }: Pick<ExplorerProps, "selectedCategory" | "setSelectedCategory" | "selectedRegion" | "setSelectedRegion">) => (
        <section className={styles.filtersBar} aria-label="تصفية الوجهات">
          <div className={styles.categoryTopRow}>
            <div className={styles.categoryPills}>
              {CATEGORY_FILTERS.map((cat) => {
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`${styles.categoryPill} ${
                      active ? styles.activeCategoryPill : ""
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span className={styles.categoryCount}>{cat.count}</span>
                  </button>
                );
              })}
            </div>

            <span className={styles.sortHint}>
              ترتيب حسب: <strong>الأكثر تقييماً</strong>
            </span>
          </div>

          <div className={styles.governorateRow}>
            <span className={styles.governorateLabel}>المحافظات:</span>
            <button
              type="button"
              onClick={() => setSelectedRegion("all")}
              className={`${styles.regionChip} ${
                selectedRegion === "all" ? styles.activeRegionChip : ""
              }`}
            >
              جميع محافظات المملكة (12)
            </button>
            {REGION_FILTERS.map((reg) => {
              const active = selectedRegion === reg.id;
              return (
                <button
                  key={reg.id}
                  type="button"
                  onClick={() =>
                    setSelectedRegion((prev) =>
                      prev === reg.id ? "all" : reg.id,
                    )
                  }
                  className={`${styles.regionChip} ${
                    active ? styles.activeRegionChip : ""
                  }`}
                >
                  {reg.label}
                </button>
              );
            })}
          </div>
        </section>

);

export default DestinationFilters;
