"use client";

import { useState, type FormEvent } from "react";
import styles from "./GoFunFooter.module.scss";
import { POLICY_LINKS, QUICK_LINKS } from "../Authentication/Account/Account Components/accountData";

const GoFunFooter = () => {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSent, setNewsletterSent] = useState(false);

  const handleNewsletterSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterSent(true);
    setNewsletterEmail("");
  };

  return (
    <>
      <section className={styles.emergencyBanner} aria-label="طوارئ المغامرات">
        <p>
          <span className={styles.emergencyAlertMark} aria-hidden="true">
            ✸
          </span>
          <span>
            <strong>طوارئ المغامرات والمساعدة الميدانية:</strong> خدمات الاستجابة
            السريعة للدفاع المدني وسياحة الأردن، متاحة على مدار الساعة
          </span>
        </p>
        <a href="tel:911" className={styles.emergencyCallBtn}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 3h4l2 5-2.5 1.5a12 12 0 0 0 5 5L16 12l5 2v4a2 2 0 0 1-2 2C10.8 20 4 13.2 4 5a2 2 0 0 1 2-2z" />
          </svg>
          <span>اتصال طارئ 911</span>
        </a>
      </section>

      <footer className={styles.accountFooter}>
        <div className={styles.footerGrid}>
          <div className={styles.footerBrandCol}>
            <div className={styles.footerBrandTitle}>
              <span className={styles.footerBrandMark} aria-hidden="true">
                G
              </span>
              <strong dir="ltr">GoFun Jordan</strong>
            </div>
            <p className={styles.footerDescription}>
              المنصة الأردنية المتكاملة لاكتشاف سحر المملكة، من ممرات البتراء
              الوردية إلى أعماق البحر الميت وتراث القلاع والغابات، مع تجارب
              مدعومة بأحدث تقنيات التخطيط الذكي.
            </p>
            <div className={styles.partnerBadgeCard}>
              <span className={styles.partnerShield} aria-hidden="true">
                ✓
              </span>
              <div>
                <strong>شريك سياحي معتمد</strong>
                <span>هيئة تنشيط السياحة الأردنية (Jordan Tourism Board)</span>
              </div>
            </div>
          </div>

          <div className={styles.footerLinksCol}>
            <h3>روابط سريعة</h3>
            <ul>
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.footerLinksCol}>
            <h3>السياسات والسلامة</h3>
            <ul>
              {POLICY_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.footerNewsletterCol}>
            <h3>النشرة البريدية للمغامرات</h3>
            <p>
              اشترك ليصلك أحدث مسارات الهايكينج، رحلات التخييم، والعروض الموسمية
              في الأردن.
            </p>
            <form
              className={styles.newsletterForm}
              onSubmit={handleNewsletterSubmit}
            >
              <input
                type="email"
                value={newsletterEmail}
                onChange={(event) => {
                  setNewsletterEmail(event.target.value);
                  if (newsletterSent) setNewsletterSent(false);
                }}
                placeholder="بريدك الإلكتروني..."
                aria-label="البريد الإلكتروني للنشرة البريدية"
              />
              <button type="submit" aria-label="اشترك في النشرة البريدية">
                &gt;
              </button>
            </form>
            <small>
              {newsletterSent
                ? "تم تسجيل اشتراكك في النشرة بنجاح!"
                : "نحترم خصوصيتك بدون أي رسائل مزعجة."}
            </small>
          </div>
        </div>

        <div className={styles.footerBottomBar}>
          <p>
            &copy; 2025 GoFun Jordan. جميع الحقوق محفوظة لمنصة المغامرات السياحية
            في الأردن.
          </p>
          <div className={styles.socialRow}>
            <span>تابعنا:</span>
            <a href="#facebook" aria-label="Facebook">
              f
            </a>
            <a href="#instagram" aria-label="Instagram">
              ◎
            </a>
            <a href="#youtube" aria-label="YouTube">
              ▶
            </a>
            <a href="#x" aria-label="X">
              𝕏
            </a>
          </div>
        </div>
      </footer>
    </>
  );
};

export default GoFunFooter;
