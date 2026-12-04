import styles from "../SignUp.module.scss";
import type { FormFieldProps } from "../../../Interfaces/Sign Up/SignUpProps";

const FormField = ({
  id,
  label,
  value,
  placeholder,
  icon,
  type = "text",
  autoComplete,
  errors = [],
  onChange,
}: FormFieldProps) => (
  <div className={styles.field}>
    <label className={styles.fieldLabel} htmlFor={id}>
      {label}
    </label>
    <span className={styles.inputWrap}>
      <span className={styles.fieldIcon} aria-hidden="true">
        <img src={icon} alt="" />
      </span>
      <input
        id={id}
        name={id}
        type={type}
        autoComplete={autoComplete}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        aria-invalid={errors.length > 0}
        aria-describedby={errors.length > 0 ? `${id}-error` : undefined}
      />
    </span>
    {errors.length > 0 && (
      <ul className={styles.fieldErrors} id={`${id}-error`} aria-live="polite">
        {errors.map((error) => (
          <li key={error}>{error}</li>
        ))}
      </ul>
    )}
  </div>
);

export default FormField;
