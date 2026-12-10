import { useState } from "react";
import styles from "./Login.module.scss";
import LoginFormPanel from "./LoginFormPanel/LoginFormPanel";

type Language = "ar" | "en";

const copy = {
  ar: {
    brandSubtitle: "جو فن الأردن",
    navigation: "التنقل الرئيسي",
    trips: "المسارات والرحلات",
    destinations: "الوجهات السياحية",
    plan: "صمّم رحلتك",
    home: "⌂ الرئيسية / بوابة المستكشف",
    security: "● خوادم مؤمنة بتشفير",
    licensed: "مرخص من هيئة تنشيط السياحة",
    language: "عربي",
    alternativeLanguage: "EN",
    login: "تسجيل الدخول",
    community: "◉ مجتمع مستكشفي الأردن",
    adventurers: "+25,000 مغامر نشط",
    trails: "مسار موثق",
    ratings: "تقييم الأدلاء",
    fee: "رسوم انضمام",
    headline: "عش تفاصيل وادي رم، جبال البتراء وعمّان ووادي الموجب.",
    initials: "ر ش",
    testimonial:
      "منصة GoFun غيرت طريقتنا في استكشاف دروب عجلون ومخيمات وادي رم، كل الحجوزات والخرائط بدون إنترنت سهّلت الرحلة!",
    author: "رزان الشامي · مستكشفة معتمدة 2024",
  },
  en: {
    brandSubtitle: "GoFun Jordan",
    navigation: "Main navigation",
    trips: "Trips & Routes",
    destinations: "Destinations",
    plan: "Plan Your Trip",
    home: "⌂ Home / Explorer Portal",
    security: "● Secure servers with",
    licensed: "licensed by the Tourism Authority",
    language: "EN",
    alternativeLanguage: "عربي",
    login: "Login",
    community: "◉ Jordan Explorers Community",
    adventurers: "+25,000 Active Adventurers",
    trails: "Documented Trails",
    ratings: "Guide Ratings",
    fee: "Joining Fee",
    headline: "Experience Wadi Rum, Petra Mountains, Amman, and Wadi Mujib.",
    initials: "R S",
    testimonial:
      "GoFun changed how we explore Ajloun trails and Wadi Rum camps. Offline maps and bookings made every trip easier!",
    author: "Razan Al-Shami · Certified Explorer 2024",
  },
} as const;

const Login = () => {
  const [language, setLanguage] = useState<Language>("ar");
  const text = copy[language];
  const toggleLanguage = () =>
    setLanguage((value) => (value === "ar" ? "en" : "ar"));

  return (
    <main className={styles.loginPage} dir={language === "ar" ? "rtl" : "ltr"}>
      <div className={styles.siteShell}>
        <header className={styles.header}>
          <a className={styles.brand} href="/" aria-label="GoFun Jordan">
            <span className={styles.brandMark}>G</span>
            <span>
              <strong>GoFun Jordan</strong>
              <small>{text.brandSubtitle}</small>
            </span>
          </a>
          <nav className={styles.nav} aria-label={text.navigation}>
            <a href="#trips">{text.trips}</a>
            <a href="#destinations">{text.destinations}</a>
            <a href="#plan">{text.plan}</a>
          </nav>
          <div className={styles.headerTools}>
            <button
              className={styles.language}
              type="button"
              aria-label="Change language"
            >
              <b>{text.language}</b>
              <span>|</span>
              <span  className={styles.alternativeLanguage} onClick={toggleLanguage}>{text.alternativeLanguage}</span>
            </button>
            <span className={styles.currency}>
              ▣&nbsp; {language === "ar" ? "(د.أ JOD)" : "(JOD)"}
            </span>
            <a className={styles.headerLogin} href="#login">
              {text.login}
            </a>
            <span className={styles.userIcon} aria-hidden="true">
              ♙
            </span>
          </div>
        </header>
        <section className={styles.content}>
          <div className={styles.breadcrumb}>{text.home}</div>
          <div className={styles.security}>
            {text.security} <b>256-bit</b> {text.licensed}
          </div>
          <div className={styles.columns}>
            <section className={styles.authColumn} id="login">
              <LoginFormPanel language={language} />
            </section>
            <aside className={styles.communityColumn}>
              <div className={styles.communityTop}>
                <span>{text.community}</span>
                <b>{text.adventurers}</b>
              </div>
              <div className={styles.stats}>
                <span>
                  <b>120+</b> {text.trails}
                </span>
                <span>
                  <b>★ 4.9</b> {text.ratings}
                </span>
                <span>
                  <b>{language === "ar" ? "0 د.أ" : "0 JOD"}</b> {text.fee}
                </span>
              </div>
              <h2>{text.headline}</h2>
              <blockquote>
                <b>{text.initials}</b>
                {text.testimonial}
                <footer>{text.author}</footer>
              </blockquote>
            </aside>
          </div>
        </section>
      </div>
    </main>
  );
};

export default Login;
