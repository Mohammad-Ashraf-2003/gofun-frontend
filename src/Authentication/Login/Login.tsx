"use client";

import { useState } from "react";
import styles from "./Login.module.scss";
import LoginFormPanel from "./LoginFormPanel/LoginFormPanel";
import GoFunHeader from "@/GoFunHeader/GoFunHeader";

type Language = "ar" | "en";
const exploreIcon= "/Authentication-Images/Login/ExploreIcon.svg"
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
    community: " مجتمع مستكشفي الأردن",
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
    community: "Jordan Explorers Community",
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
       <GoFunHeader/>
        <section className={styles.content}>
          <div className={styles.breadcrumb}>{text.home}</div>
          <button type="button" onClick={toggleLanguage}>
            {text.alternativeLanguage}
          </button>
          <div className={styles.columns}>
            <section className={styles.authColumn} id="login">
              <LoginFormPanel language={language} />
            </section>
            <aside className={styles.communityColumn}>
              <div className={styles.communityTop}>
                <span><img src={exploreIcon} alt="" />{text.community}</span>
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
