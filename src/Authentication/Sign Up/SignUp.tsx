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
const planeIcon = "/Authentication-Images/Sign-Up/clarity_airplane-line.svg";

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
    <main className={styles.signupPage}>
      <SignUpHeader goToLogin={goToLogin} />
      <section className={styles.signupContent} aria-labelledby="signupTitle">
        <h1 className={styles.signupTitle} id="signupTitle">
          Create New Account
        </h1>
        <p className={styles.signupSubtitle}>
          Join GoFun and start planning your next adventure!
        </p>

        <form className={styles.signupForm} onSubmit={handleSignup} noValidate>
          <div className={`${styles.formRow} ${styles.nameRow}`}>
            <FormField
              id="firstName"
              label="First Name"
              autoComplete="given-name"
              placeholder="Enter your first name"
              value={form.firstName}
              icon={personIcon}
              errors={fieldErrors.firstName}
              onChange={handleTextChange}
            />
            <FormField
              id="lastName"
              label="Last Name"
              autoComplete="family-name"
              placeholder="Enter your last name"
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
            label="Email"
            type="email"
            autoComplete="email"
            placeholder="Enter your email"
            value={form.email}
            icon={emailIcon}
            errors={fieldErrors.email}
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

          <div className={styles.submitRow}>
            <button
              className={styles.submitButton}
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Creating account..." : "Create Account"}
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
        </form>
      </section>
    </main>
  );
};

export default SignUp;
