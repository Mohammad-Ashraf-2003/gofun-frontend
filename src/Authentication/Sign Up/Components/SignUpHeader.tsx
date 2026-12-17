import styles from "../SignUp.module.scss";
import type { SignUpHeaderProps } from "../../../Interfaces/Sign Up/SignUpProps";

const personIcon = "/Authentication-Images/Sign-Up/personheader.svg";
const brandIcon =
  "/Authentication-Images/Sign-Up/basil_location-check-outline.svg";
const languageIcon =
  "/Authentication-Images/Sign-Up/Language.svg";
const aiIcon =
  "/Authentication-Images/Sign-Up/AI-Bot-Account-Icon.svg";

const SignUpHeader = ({ goToLogin }: SignUpHeaderProps) => (
  <header className={styles.signupHeader}>
    <div className={styles.headerActions}>
      <a className={styles.planningButton} href="#plan">Start Planning</a>
      <button className={styles.iconButton} type="button" onClick={goToLogin} aria-label="تسجيل الدخول"><img src={personIcon} alt="" /></button>
      <button className={styles.iconButton} type="button" aria-label="المساعد الذكي"><img src={aiIcon} alt="" /></button>
      <button className={styles.language} type="button" aria-label="تغيير اللغة">
        <span>عربي</span><span aria-hidden="true"><img src={languageIcon} alt="" /></span>
      </button>
    </div>

    <nav className={styles.navLinks} aria-label="التنقل الرئيسي">
      <a className={styles.activeNavLink} href="#my-trips">My Trips</a>
      <a href="#explore-jordan">Explore Jordan</a>
      <a href="#how-it-works">How It Works</a>
      <a href="/">Home</a>
    </nav>

    <div className={styles.brand}>
      <span>GoFun</span>
      <img src={brandIcon} className={styles.brandIcon} alt="" />
    </div>
  </header>
);

export default SignUpHeader;
