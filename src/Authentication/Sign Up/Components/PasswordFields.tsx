import styles from "../SignUp.module.scss";
import type { PasswordFieldsProps } from "../../../Interfaces/Sign Up/SignUpProps";
const passwordIcon = "/Authentication-Images/Sign-Up/arcticons_password.svg";

const PasswordFields = ({
  password,
  confirmPassword,
  passwordVisible,
  confirmPasswordVisible,
  onTogglePasswordVisibility,
  onToggleConfirmPasswordVisibility,
  passwordErrors = [],
  confirmPasswordErrors = [],
  onChange,
}: PasswordFieldsProps) => (
  <div className={`${styles.formRow} ${styles.passwordRow}`}>
    <PasswordField
      id="password"
      label="كلمة المرور"
      value={password}
      visible={passwordVisible}
      errors={passwordErrors}
      onToggle={onTogglePasswordVisibility}
      onChange={onChange}
    />
    <PasswordField
      id="confirmPassword"
      label="تأكيد كلمة المرور"
      value={confirmPassword}
      visible={confirmPasswordVisible}
      errors={confirmPasswordErrors}
      onToggle={onToggleConfirmPasswordVisibility}
      onChange={onChange}
    />
  </div>
);

type PasswordFieldProps = {
  id: "password" | "confirmPassword";
  label: string;
  value: string;
  visible: boolean;
  errors: string[];
  onToggle: () => void;
  onChange: PasswordFieldsProps["onChange"];
};

function PasswordField({
  id,
  label,
  value,
  visible,
  errors,
  onToggle,
  onChange,
}: PasswordFieldProps) {
  const labelId = `${id}-label`;
  const errorId = `${id}-error`;

  return (
    <div className={styles.field}>
      <label className={styles.fieldLabel} id={labelId} htmlFor={id}>
        {label}
      </label>
      <span className={styles.inputWrap}>
        <span className={styles.fieldIcon} aria-hidden="true">
          <img src={passwordIcon} alt="" />
        </span>
        <input
          id={id}
          name={id}
          type={visible ? "text" : "password"}
          autoComplete="new-password"
          placeholder={
            id === "password" ? "8 رموز على الأقل" : "أعد إدخال كلمة المرور"
          }
          value={value}
          onChange={onChange}
          required
          aria-invalid={errors.length > 0}
          aria-describedby={errors.length > 0 ? errorId : undefined}
        />
        <button
          className={styles.passwordVisibilityButton}
          type="button"
          onClick={onToggle}
          aria-label={`${visible ? "Hide" : "Show"} ${label.toLowerCase()}`}
          aria-pressed={visible}
          aria-controls={id}
        >
          {visible ? "Hide" : "Show"}
        </button>
      </span>
      {errors.length > 0 && (
        <ul className={styles.fieldErrors} id={errorId} aria-live="polite">
          {errors.map((error) => (
            <li key={error}>{error}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default PasswordFields;
