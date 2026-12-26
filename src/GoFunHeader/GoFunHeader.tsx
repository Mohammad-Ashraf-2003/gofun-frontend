"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import styles from "./GoFunHeader.module.scss";
type GoFunHeaderProps = {
  showProfile?: boolean;
  setShowProfile?: (show: boolean) => void;
}
const HEADER_LINKS = [
  { href: "/", label: "الرئيسية" },
  { href: "/DestinationsAndGovernorates", label: "الوجهات والمحافظات" },
  { href: "/Experiences", label: "التجارب والأنشطة" },
  { href: "/Bookings", label: "حجوزاتي" },
  { href: "/AiRoute", label: "مسار الذكاء الاصطناعي" },
];

const GoFunHeader = ({ showProfile, setShowProfile }: GoFunHeaderProps) => {
  const pathname = usePathname();
  const [lang, setLang] = useState<"AR" | "EN">("AR");
  return (
    <header className={styles.topHeader}>
      <Link href="/" className={styles.headerBrand} aria-label="GoFun Jordan">
        <span className={styles.headerBrandMark} aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="8.5" />
            <polygon points="10,10 15.5,8.5 14,14 8.5,15.5" />
          </svg>
        </span>
        <span className={styles.headerBrandText}>
          <strong dir="ltr">GoFun Jordan</strong>
          <small>سياحة ومغامرات الأردن</small>
        </span>
      </Link>

      <nav className={styles.headerNav} aria-label="التنقل الرئيسي">
        {HEADER_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setShowProfile && setShowProfile(false)}
            className={pathname === link.href ? styles.active : ""}    >
            {link.label}
          </Link>
        ))}
      </nav>

      <div className={styles.headerTools}>
        <button
          type="button"
          className={styles.langPill}
          onClick={() => setLang((prev) => (prev === "AR" ? "EN" : "AR"))}
          aria-label="تبديل اللغة"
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
            <span className={styles.explorerName}>رزان</span>
            <span className={styles.explorerRole}>مستكشف</span>
          </div>
        ) : null}


        <Link href={showProfile ? "/Account" : "/Login"} className={styles.headerAccountBtn}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <circle cx="12" cy="9.5" r="2.7" />
            <path d="M7.5 17.5c1.2-2.2 2.8-3.2 4.5-3.2s3.3 1 4.5 3.2" />
          </svg>
          <span>حسابي / تسجيل الدخول</span>
        </Link>
      </div>
    </header>
  );
};

export default GoFunHeader;
