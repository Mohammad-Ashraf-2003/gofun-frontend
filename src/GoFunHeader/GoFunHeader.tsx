"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import styles from "./GoFunHeader.module.scss";
type GoFunHeaderProps = {
  showProfile?: boolean;
  setShowProfile?: (show: boolean) => void;
  lang?: "AR" | "EN";
  onLanguageToggle?: () => void;
};
const HEADER_LINKS = [
  { href: "/", AR: "الرئيسية", EN: "Home" },
  { href: "/DestinationsAndGovernorates", AR: "الوجهات والمحافظات", EN: "Destinations & Governorates" },
  { href: "/Experiences", AR: "التجارب والأنشطة", EN: "Experiences & Activities" },
  { href: "/Bookings", AR: "حجوزاتي", EN: "My Bookings" },
  { href: "/AiRoute", AR: "مسار الذكاء الاصطناعي", EN: "AI Route" },
];

const GoFunHeader = ({
  showProfile,
  setShowProfile,
  lang: controlledLang,
  onLanguageToggle,
}: GoFunHeaderProps) => {
  const pathname = usePathname();
  const [internalLang, setInternalLang] = useState<"AR" | "EN">("AR");
  const lang = controlledLang ?? internalLang;
  const toggleLanguage = () => {
    if (onLanguageToggle) {
      onLanguageToggle();
      return;
    }

    setInternalLang((previous) => (previous === "AR" ? "EN" : "AR"));
  };
  return (
    <header className={styles.topHeader} lang={lang.toLowerCase()} dir={lang === "AR" ? "rtl" : "ltr"}>
      <Link href="/" className={styles.headerBrand} aria-label="GoFun Jordan">
        <span className={styles.headerBrandMark} aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="8.5" />
            <polygon points="10,10 15.5,8.5 14,14 8.5,15.5" />
          </svg>
        </span>
        <span className={styles.headerBrandText}>
          <strong dir="ltr">GoFun Jordan</strong>
          <small>{lang === "AR" ? "سياحة ومغامرات الأردن" : "Jordan Tourism & Adventures"}</small>
        </span>
      </Link>

      <nav className={styles.headerNav} aria-label={lang === "AR" ? "التنقل الرئيسي" : "Main navigation"}>
        {HEADER_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setShowProfile && setShowProfile(false)}
            className={pathname === link.href ? styles.active : ""}    >
            {link[lang]}
          </Link>
        ))}
      </nav>

      <div className={styles.headerTools}>
        <button
          type="button"
          className={styles.langPill}
          onClick={toggleLanguage}
          aria-label={lang === "AR" ? "تبديل اللغة إلى الإنجليزية" : "Switch language to Arabic"}
        >
          <span className={lang === "AR" ? styles.langActive : undefined}>
            AR
          </span>
          <span className={styles.langDivider}>/</span>
          <span className={lang === "EN" ? styles.langActive : undefined}>
            EN
          </span>
        </button>

        <span className={styles.currencyPill}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3" y="6" width="18" height="12" rx="2" />
            <circle cx="12" cy="12" r="2.2" />
          </svg>
          <span dir="ltr">JOD</span>
        </span>

        <span className={styles.toolsDivider} aria-hidden="true" />
        {showProfile ? (
          <div className={styles.explorerPill}>
            <span className={styles.explorerName}>{lang === "AR" ? "رزان" : "Razan"}</span>
            <span className={styles.explorerRole}>{lang === "AR" ? "مستكشف" : "Explorer"}</span>
          </div>
        ) : null}


        <Link href={showProfile ? "/Account" : "/Login"} className={styles.headerAccountBtn}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <circle cx="12" cy="9.5" r="2.7" />
            <path d="M7.5 17.5c1.2-2.2 2.8-3.2 4.5-3.2s3.3 1 4.5 3.2" />
          </svg>
          <span>{lang === "AR" ? "حسابي / تسجيل الدخول" : "My Account / Log In"}</span>
        </Link>
      </div>
    </header>
  );
};

export default GoFunHeader;
