"use client";

import styles from "./SignUp.module.scss";
import useSignUp from "./useSignUp";
import SignUpHeader from "./Components/SignUpHeader";
import FormField from "./Components/FormField";
import DateOfBirthField from "./Components/DateOfBirthField";
import GenderField from "./Components/GenderField";
import PasswordFields from "./Components/PasswordFields";
import type { SignUpPageProps } from "../../Interfaces/Sign Up/SignUpProps";

const personIcon = "/Authentication-Images/Sign-Up/bi_person-circle.svg";
const emailIcon = "/Authentication-Images/Sign-Up/clarity_email-solid.svg";
const phoneIcon = "/Authentication-Images/Sign-Up/bi_person-circle.svg";
const planeIcon = "/Authentication-Images/Sign-Up/clarity_airplane-line.svg";
const brandIcon =
  "/Authentication-Images/Sign-Up/basil_location-check-outline.svg";
const personTitleIcon =
  "/Authentication-Images/Sign-Up/persontitle.svg";
const googleIcon="/Authentication-Images/Sign-Up/google.svg";
const appleIcon="/Authentication-Images/Sign-Up/apple.svg";


const SignUp = ({ navigateTo }: SignUpPageProps) => {
  const {
    form,
    errorMessage,
    fieldErrors,
    isSubmitting,
    passwordVisible,
    confirmPasswordVisible,
    togglePasswordVisibility,
    toggleConfirmPasswordVisibility,
    goToLogin,
    handleTextChange,
    handleSelectChange,
    handleSignup,
  } = useSignUp(navigateTo);

  return (
    <main className={styles.signupPage} dir="rtl">
      <SignUpHeader goToLogin={goToLogin} />
      <section className={styles.signupContent} aria-labelledby="signupTitle">
        <div className={styles.accountIcon} aria-hidden="true"><img className={styles.accountIconTitle} src={personTitleIcon} alt="" /></div>
        <h1 className={styles.signupTitle} id="signupTitle">
          إنشاء حساب جديد
        </h1>
        <p className={styles.signupSubtitle}>
          ابدأ بتخطيط رحلتك القادمة بكل سهولة
        </p>

        <form className={styles.signupForm} onSubmit={handleSignup}>
          <div className={styles.socialRow}>
            <button className={styles.socialButton} type="button">
              <span className={styles.googleIcon}><img src={googleIcon} alt="" /></span>
              المتابعة باستخدام Google
            </button>
            <button className={styles.socialButton} type="button">
              <span className={styles.appleIcon}><img src={appleIcon} alt="" /></span>
              التسجيل بواسطة Apple
            </button>
          </div>
          <div className={styles.divider}><span>أو عبر البريد الإلكتروني</span></div>
          <div className={`${styles.formRow} ${styles.nameRow}`}>
            <FormField
              id="firstName"
              label="الاسم الأول"
              autoComplete="given-name"
              placeholder="مثال: أحمد"
              value={form.firstName}
              icon={personIcon}
              errors={fieldErrors.firstName}
              onChange={handleTextChange}
            />
            <FormField
              id="lastName"
              label="اسم العائلة"
              autoComplete="family-name"
              placeholder="مثال: العبداللات"
              value={form.lastName}
              icon={personIcon}
              errors={fieldErrors.lastName}
              onChange={handleTextChange}
            />
          </div>

          <DateOfBirthField
            value={{
              birthDay: form.birthDay,
              birthMonth: form.birthMonth,
              birthYear: form.birthYear,
            }}
            errors={fieldErrors.birthDate}
            onChange={handleSelectChange}
          />

          <FormField
            id="email"
            label="البريد الإلكتروني"
            type="email"
            autoComplete="email"
            placeholder="ahmad@example.com"
            value={form.email}
            icon={emailIcon}
            errors={fieldErrors.email}
            onChange={handleTextChange}
          />
          <FormField
            id="phoneNumber"
            label="رقم الهاتف"
            type="tel"
            autoComplete="tel"
            placeholder="0790000000"
            value={form.phoneNumber ?? ""}
            icon={phoneIcon}
            errors={fieldErrors.phoneNumber}
            onChange={handleTextChange}
          />
          <GenderField
            value={form.gender}
            errors={fieldErrors.gender}
            onChange={handleSelectChange}
          />
          <PasswordFields
            password={form.password}
            confirmPassword={form.confirmPassword}
            passwordVisible={passwordVisible}
            confirmPasswordVisible={confirmPasswordVisible}
            onTogglePasswordVisibility={togglePasswordVisibility}
            onToggleConfirmPasswordVisibility={toggleConfirmPasswordVisibility}
            passwordErrors={fieldErrors.password}
            confirmPasswordErrors={fieldErrors.confirmPassword}
            onChange={handleTextChange}
          />

          <label className={styles.terms}>
            <input type="checkbox" required />
            <span>أوافق على <a href="#terms">شروط الاستخدام وسياسة الخصوصية</a> وحماية البيانات.</span>
          </label>

          <div className={styles.submitRow}>
            <button
              className={styles.submitButton}
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "جاري إنشاء الحساب..." : "إنشاء الحساب"}
            </button>
            <span className={styles.paperPlane} aria-hidden="true">
              <img src={planeIcon} alt="" />
            </span>
          </div>
          {errorMessage && (
            <p className={styles.formError} role="alert">
              {errorMessage}
            </p>
          )}
          <p className={styles.loginPrompt}>
            لديك حساب بالفعل؟ <button type="button" onClick={goToLogin}><span>تسجيل الدخول</span></button>
          </p>
        </form>
      </section>
      <footer className={styles.signupFooter}>
        <nav className={styles.footerLinks} aria-label="روابط مفيدة">
          <a href="#ai-itinerary">AI Itinerary Guide</a>
          <a href="#heritage">Cultural Heritage</a>
          <a href="#dead-sea">Dead Sea Spa</a>
          <a href="#wadi-rum">Wadi Rum Camps</a>
          <a href="#petra">Petra Day Trips</a>
          <a href="#privacy">Privacy &amp; Terms</a>
        </nav>
        <div className={styles.footerBrand}>
          <p>© 2025 GoFun Jordan. Crafted with Karam &amp; AI Intelligence. All rights reserved.</p>
          <div className={styles.footerLogo}>
            <strong>GoFun</strong>
            <img src={brandIcon} alt="" aria-hidden="true" />
          </div>
        </div>
      </footer>
    </main>
  );
};

export default SignUp;
