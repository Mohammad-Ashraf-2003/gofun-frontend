import styles from "../SignUp.module.scss";
import type { SignUpHeaderProps } from "../../../Interfaces/Sign Up/SignUpProps";

const arrowBack =
  "/Authentication-Images/Sign-Up/akar-icons_arrow-back-thick.svg";
const brandIcon =
  "/Authentication-Images/Sign-Up/basil_location-check-outline.svg";

const SignUpHeader = ({ goToLogin }: SignUpHeaderProps) => (
  <header className={styles.signupHeader}>
    <img
      className={styles.backButton}
      onClick={goToLogin}
      src={arrowBack}
      alt=""
    />

    <div className={styles.brand}>
      <img src={brandIcon} className={styles.brandIcon} alt="" />
      <span>GoFun</span>
    </div>
  </header>
);

export default SignUpHeader;
