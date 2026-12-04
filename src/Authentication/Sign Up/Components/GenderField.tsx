import styles from "../SignUp.module.scss";
import type { GenderFieldProps } from "../../../Interfaces/Sign Up/SignUpProps";

const genderIcon = "/Authentication-Images/Sign-Up/bi_gender-ambiguous.svg";

const GenderField = ({ value, errors = [], onChange }: GenderFieldProps) => (
  <div className={`${styles.field} ${styles.genderField}`}>
    <label className={styles.fieldLabel} htmlFor="gender">
      Gender
    </label>
    <span className={styles.inputWrap}>
      <span className={styles.fieldIcon} aria-hidden="true">
        <img src={genderIcon} alt="" />
      </span>
      <select
        id="gender"
        name="gender"
        value={value}
        onChange={onChange}
        required
        aria-invalid={errors.length > 0}
        aria-describedby={errors.length > 0 ? "gender-error" : undefined}
      >
        <option value="" disabled>
          Select your gender
        </option>
        <option value="female">Female</option>
        <option value="male">Male</option>
        <option value="other">Other</option>
      </select>
    </span>
    {errors.length > 0 && (
      <ul className={styles.fieldErrors} id="gender-error" aria-live="polite">
        {errors.map((error) => (
          <li key={error}>{error}</li>
        ))}
      </ul>
    )}
  </div>
);

export default GenderField;
