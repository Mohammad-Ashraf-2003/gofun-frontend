"use client";

import styles from "./LoginFormPanel.module.scss";
import useLoginFormPanelLogic from "./useLoginFormPanelLogic";

type Language = "ar" | "en";
const googleIcon = "/Authentication-Images/Sign-Up/google.svg";
const appleIcon = "/Authentication-Images/Login/WhiteApple.svg";
const copy = {
  ar: { login: "تسجيل الدخول ←", signUp: "♙ إنشاء حساب جديد", eyebrow: "انضم لعشاق المغامرة والترحال", title: "أهلاً بك مجدداً في", intro: "سجّل دخولك لمتابعة مغامراتك القادمة، واستعراض تذاكرك المحفوظة، وتخطيط مساراتك المخصصة في المملكة.", google: "Google  المتابعة باستخدام", apple: "Apple  المتابعة باستخدام", via: "أو عبر البريد الإلكتروني / الهاتف", email: "البريد الإلكتروني أو رقم الهاتف الأردني", password: "كلمة المرور", show: "إظهار", hide: "إخفاء", forgot: "نسيت كلمة المرور؟", submit: "تسجيل الدخول واستكشاف الأردن ←", submitting: "جارٍ تسجيل الدخول...", noAccount: "ليس لديك حساب بعد؟", create: "انضم الآن مجاناً وأنشئ GoFun", placeholder: "name@example.com أو 0790000000" },
  en: { login: "Login →", signUp: "♙ Create an account", eyebrow: "Join adventure lovers and travellers", title: "Welcome back to", intro: "Sign in to follow your next adventures, view saved tickets, and plan your custom routes around Jordan.", google: "Continue with Google", apple: "Continue with Apple", via: "or continue with email / phone", email: "Email or Jordanian phone number", password: "Password", show: "Show", hide: "Hide", forgot: "Forgot your password?", submit: "Sign in and explore Jordan →", submitting: "Signing in...", noAccount: "Don't have an account?", create: "Join free and create your GoFun account", placeholder: "name@example.com or 0790000000" },
} as const;

const LoginFormPanel = ({ language }: { language: Language }) => {
  const text = copy[language];
  const form = useLoginFormPanelLogic();
  return <div className={styles.loginFormPanel} aria-labelledby="loginTitle">
    <h1 className={styles.loginTitle} id="loginTitle">{text.title} <b>GoFun Jordan</b></h1><p className={styles.loginIntro}>{text.intro}</p>
    <div className={styles.socialButtons}><button type="button"><img src={googleIcon} alt="" />{text.google}</button><button type="button"><img src={appleIcon} alt="" />{text.apple}</button></div>
    <form className={styles.loginForm} onSubmit={form.handleLogin} style={{ "--login-divider": `"${text.via}"` } as React.CSSProperties}>
      <div className={styles.loginField}><label className={styles.loginLabel} htmlFor="loginEmail">{text.email}</label><input className={styles.loginInput} id="loginEmail" name="emailOrPhone" type="text" autoComplete="username" placeholder={text.placeholder} value={form.emailOrPhone} onChange={(event) => form.setEmailOrPhone(event.currentTarget.value)} required /></div>
      <div className={styles.loginField}><label className={styles.loginLabel} htmlFor="loginPassword">{text.password}</label><div className={styles.passwordInputWrap}><input className={styles.loginInput} id="loginPassword" name="password" type={form.passwordVisible ? "text" : "password"} placeholder="••••••••" autoComplete="current-password" value={form.password} onChange={(event) => form.setPassword(event.currentTarget.value)} required /><button className={styles.passwordVisibilityButton} type="button" onClick={form.togglePasswordVisibility} aria-label={`${form.passwordVisible ? text.hide : text.show} ${text.password}`} aria-pressed={form.passwordVisible} aria-controls="loginPassword">{form.passwordVisible ? text.hide : text.show}</button></div></div>
      <button className={styles.forgotPassword} type="button">{text.forgot}</button><button className={styles.loginSubmit} type="submit" disabled={form.isSubmitting}>{form.isSubmitting ? text.submitting : text.submit}</button>{form.errorMessage && <p role="alert">{form.errorMessage}</p>}
    </form>
    <div className={styles.formDivider}><span>{text.noAccount}</span></div><button onClick={form.goToSignUp} className={styles.signupLink} type="button"><span>{text.create}</span><span className={styles.signupArrow} aria-hidden="true">→</span></button>
  </div>;
};

export default LoginFormPanel;
