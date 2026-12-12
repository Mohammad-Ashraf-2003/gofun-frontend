import styles from "./DestinationMap.module.scss";
import type { ExplorerProps } from "../../explorerTypes";
import { MAP_PINS } from "../../destinationData";

const DestinationMap = ({ activePin, setActivePinId }: Pick<ExplorerProps, "activePin" | "setActivePinId">) => (
        <section
          className={styles.mapHeroCard}
          aria-labelledby="interactiveMapHeading"
        >
          <div className={styles.mapInfoCol}>
            <span className={styles.mapEyebrow}>
              خريطة الأردن التفاعلية الرقمية
            </span>
            <h2 id="interactiveMapHeading">
              الخريطة السياحية التفاعلية لمملكة الحضارات
            </h2>
            <p className={styles.mapDescription}>
              تصفّح أكثر من 180 معلماً سياحياً ومحطات الإقامة ومسارات درب
              الأردن Jordan Trail ومواقع التخييم في جميع المحافظات الـ 12 مع
              تحديثات لحظية لحالة الطقس وتوفر الأدلاء.
            </p>

            <div className={styles.mapStatsRow}>
              <div className={styles.mapStatBox}>
                <strong>12</strong>
                <span>محافظة وموقع</span>
              </div>
              <div className={styles.mapStatBox}>
                <strong>650 كم</strong>
                <span>درب الأردن</span>
              </div>
              <div className={styles.mapStatBox}>
                <strong dir="ltr">+180</strong>
                <span>أبرز المعالم</span>
              </div>
            </div>

            <div className={styles.mapCtaRow}>
              <button type="button" className={styles.openMapBtn}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2V6z" />
                  <path d="M9 4v14M15 6v14" />
                </svg>
                <span>افتح الخريطة التفاعلية بالكامل</span>
              </button>
              <span className={styles.offlineNote}>
                <span className={styles.greenDot} aria-hidden="true" />
                متاحة للاستخدام بدون إنترنت
              </span>
            </div>
          </div>

          <div className={styles.mapCanvas}>
            <svg
              className={styles.mapTrailSvg}
              viewBox="0 0 400 280"
              aria-hidden="true"
            >
              <path
                d="M195 45 C175 85, 190 120, 170 155 C150 185, 145 215, 180 245"
                stroke="rgba(140, 235, 220, 0.35)"
                strokeWidth="2.5"
                strokeDasharray="6 6"
                fill="none"
              />
            </svg>

            <div className={styles.mapTopWeatherPill}>
              <span className={styles.greenDot} aria-hidden="true" />
              <span>{activePin.weather}</span>
            </div>

            {MAP_PINS.map((pin) => {
              const isSelected = pin.id === activePin.id;
              return (
                <button
                  key={pin.id}
                  type="button"
                  style={{ top: pin.top, left: pin.left }}
                  onClick={() => setActivePinId(pin.id)}
                  className={`${styles.mapPinButton} ${
                    isSelected ? styles.activeMapPin : ""
                  }`}
                  aria-label={pin.name}
                >
                  <span className={styles.mapPinPulse} />
                  <span className={styles.mapPinLabel}>{pin.name}</span>
                </button>
              );
            })}

            <div className={styles.mapFloatingCard}>
              <span className={styles.mapCardIcon} aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M6 3h4l2 5-2.5 1.5a12 12 0 0 0 5 5L16 12l5 2v4a2 2 0 0 1-2 2C10.8 20 4 13.2 4 5a2 2 0 0 1 2-2z" />
                </svg>
              </span>
              <div>
                <strong>{activePin.name}</strong>
                <span>{activePin.note}</span>
              </div>
            </div>
          </div>
        </section>

);

export default DestinationMap;
