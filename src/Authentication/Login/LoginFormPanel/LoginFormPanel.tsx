"use client";

import styles from "./LoginFormPanel.module.scss";
import useLoginFormPanelLogic from "./useLoginFormPanelLogic";

const LoginFormPanel = () => {
  const {
    emailOrPhone,
    setEmailOrPhone,
    password,
    setPassword,
    passwordVisible,
    togglePasswordVisibility,
    errorMessage,
    isSubmitting,
    handleLogin,
    goToSignUp,
  } = useLoginFormPanelLogic();
  return (
    <div className={styles.loginFormPanel} aria-labelledby="loginTitle">
      <div className={styles.modeSwitch}><button type="button">تسجيل الدخول ←</button><span>♙ إنشاء حساب جديد</span></div>
      <p className={styles.eyebrow}>◉ انضم لعشاق المغامرة والترحال</p>
      <h1 className={styles.loginTitle} id="loginTitle">
        أهلاً بك مجدداً في <b>GoFun Jordan</b>
      </h1>
      <div>
        <p className={styles.loginIntro}>
          سجّل دخولك لمتابعة مغامراتك القادمة، استعراض تذاكرك المحفوظة، وتخطيط مساراتك المخصصة في المملكة.
        </p>

        <div className={styles.socialButtons}><button type="button">🇬 Google &nbsp; المتابعة باستخدام</button><button type="button">● Apple &nbsp; المتابعة باستخدام</button></div>

        <form className={styles.loginForm} onSubmit={handleLogin}>
          <div className={styles.loginField}>
            <label className={styles.loginLabel} htmlFor="loginEmail">البريد الإلكتروني أو رقم الهاتف الأردني</label>
            <input
              className={styles.loginInput}
              id="loginEmail"
              name="emailOrPhone"
              type="text"
              autoComplete="username"
              placeholder="079name@example.com  ✉"
              value={emailOrPhone}
              onChange={(event) => setEmailOrPhone(event.currentTarget.value)}
              required
            />
          </div>
          <div className={styles.loginField}>
            <label className={styles.loginLabel} htmlFor="loginPassword">كلمة المرور</label>
            <div className={styles.passwordInputWrap}>
              <input
                className={styles.loginInput}
                id="loginPassword"
                name="password"
                type={passwordVisible ? "text" : "password"}
                placeholder="••••••••"
                autoComplete="current-password"
                value={password}
                onChange={(event) => setPassword(event.currentTarget.value)}
                required
              />
              <button
                className={styles.passwordVisibilityButton}
                type="button"
                onClick={togglePasswordVisibility}
                aria-label={`${passwordVisible ? "Hide" : "Show"} password`}
                aria-pressed={passwordVisible}
                aria-controls="loginPassword"
              >
                {passwordVisible ? "إخفاء" : "إظهار"}
              </button>
            </div>
          </div>
          <button className={styles.forgotPassword} type="button">
            نسيت كلمة المرور؟
          </button>
          <button
            className={styles.loginSubmit}
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? "جارٍ تسجيل الدخول..." : "تسجيل الدخول واستكشاف الأردن ←"}
          </button>
          {errorMessage && <p role="alert">{errorMessage}</p>}
        </form>

        <div className={styles.formDivider}>
          <span>لديك حساب بعد؟</span>
        </div>
        <button
          onClick={goToSignUp}
          className={styles.signupLink}
          type="button"
        >
          <span>انضم الآن مجاناً وأنشئ GoFun</span>
          <span className={styles.signupArrow} aria-hidden="true">
            &#8594;
          </span>
        </button>
      </div>
    </div>
  );
};

export default LoginFormPanel;
