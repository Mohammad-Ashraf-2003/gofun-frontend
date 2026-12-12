import styles from "./DestinationHero.module.scss";
import type { ExplorerProps } from "../../explorerTypes";
import { TRENDING_CHIPS } from "../../destinationData";
import type { CategoryId } from "../../destinationData";

const DestinationHero = ({ selectedGovernorate, setSelectedGovernorate, selectedCategory, setSelectedCategory, selectedSeason, setSelectedSeason, selectedBudget, setSelectedBudget, setSelectedRegion }: Pick<ExplorerProps, "selectedGovernorate" | "setSelectedGovernorate" | "selectedCategory" | "setSelectedCategory" | "selectedSeason" | "setSelectedSeason" | "selectedBudget" | "setSelectedBudget" | "setSelectedRegion">) => (
        <section className={styles.heroSection} aria-labelledby="heroHeading">
          <div className={styles.heroTopBadge}>
            <span aria-hidden="true">✦</span>
            <span>وجهة المملكة 2025 • دليلك الرسمي للأردن</span>
          </div>

          <h1 id="heroHeading" className={styles.heroTitle}>
            <span>استكشف سحر الأردن من </span>
            <span className={styles.heroHighlight}>شماله لجنوبه</span>
            <span className={styles.joTag} dir="ltr">
              JO
            </span>
          </h1>

          <p className={styles.heroSubtitle}>
            من خزنة البترا الوردية وتألق وادي رم الساحر إلى غابات عجلون ومياه
            البحر الميت ووادي الموجب... خطّط رحلتك، استكشف دروب النشامى، وعِش
            تجارب أصيلة لا تُنسى.
          </p>

          <div className={styles.searchCard}>
            <div className={styles.searchGrid}>
              <label className={styles.searchField}>
                <span className={styles.fieldLabel}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10z" />
                    <circle cx="12" cy="11" r="2.2" />
                  </svg>
                  <span>المحافظة أو المنطقة</span>
                </span>
                <select
                  value={selectedGovernorate}
                  onChange={(event) =>
                    setSelectedGovernorate(event.target.value)
                  }
                >
                  <option value="all">عمّان، إربد، وادي رم، البترا...</option>
                  <option value="petra">البترا - معان</option>
                  <option value="wadi-rum">وادي رم - العقبة</option>
                  <option value="wadi-mujib">وادي الموجب - مأدبا</option>
                  <option value="dana">محمية ضانا - الطفيلة</option>
                  <option value="jerash-ajloun">جرش وعجلون</option>
                  <option value="aqaba">شواطئ العقبة</option>
                </select>
              </label>

              <label className={styles.searchField}>
                <span className={styles.fieldLabel}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M3 19l6.5-11 4.5 7 3-4.5L21 19H3z" />
                  </svg>
                  <span>نوع السياحة والمغامرة</span>
                </span>
                <select
                  value={selectedCategory}
                  onChange={(event) =>
                    setSelectedCategory(event.target.value as CategoryId)
                  }
                >
                  <option value="all">جميع المغامرات</option>
                  <option value="history">معالم تاريخية وحضارية</option>
                  <option value="desert">سفاري وتخييم صحراوي</option>
                  <option value="nature">غابات ومحميات طبيعية</option>
                  <option value="sea">شواطئ وغوص وبحيرات</option>
                  <option value="wellness">تراث وتأمل علاجي</option>
                </select>
              </label>

              <label className={styles.searchField}>
                <span className={styles.fieldLabel}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="3" y="5" width="18" height="16" rx="2.5" />
                    <path d="M16 3v4M8 3v4M3 10h18" />
                  </svg>
                  <span>موعد الزيارة المقترح</span>
                </span>
                <select
                  value={selectedSeason}
                  onChange={(event) => setSelectedSeason(event.target.value)}
                >
                  <option value="spring">أبريل - مايو 2025</option>
                  <option value="summer">يونيو - أغسطس 2025</option>
                  <option value="autumn">سبتمبر - نوفمبر 2025</option>
                </select>
              </label>

              <label className={styles.searchField}>
                <span className={styles.fieldLabel}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="3" y="6" width="18" height="12" rx="2.5" />
                    <circle cx="12" cy="12" r="2.2" />
                  </svg>
                  <span>الميزانية للشخص</span>
                </span>
                <select
                  value={selectedBudget}
                  onChange={(event) => setSelectedBudget(event.target.value)}
                >
                  <option value="all">أي ميزانية</option>
                  <option value="low">أقل من 30 دينار</option>
                  <option value="mid">30 - 50 دينار</option>
                  <option value="high">أكثر من 50 دينار</option>
                </select>
              </label>

              <button
                type="button"
                className={styles.searchSubmitBtn}
                onClick={() => {
                  const el = document.getElementById("recommendedHeading");
                  el?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="11" cy="11" r="7" />
                  <path d="M20 20l-3.5-3.5" />
                </svg>
                <span>ابحث عن الوجهة</span>
              </button>
            </div>

            <div className={styles.trendingRow}>
              <span className={styles.trendingTitle}>✦ الأكثر رواجاً الآن:</span>
              <div className={styles.trendingChips}>
                {TRENDING_CHIPS.map((chip) => (
                  <button
                    key={chip.query}
                    type="button"
                    className={styles.trendingChip}
                    onClick={() => {
                      setSelectedCategory("all");
                      setSelectedRegion("all");
                      setSelectedBudget("all");
                      setSelectedGovernorate(chip.query);
                    }}
                  >
                    <span>{chip.label}</span>
                    <span aria-hidden="true">&#8599;</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

);

export default DestinationHero;
