import styles from "../SignUp.module.scss";
import type {
  DateOfBirthFieldProps,
  DateSelectProps,
} from "../../../Interfaces/Sign Up/SignUpProps";

const calendarIcon =
  "/Authentication-Images/Sign-Up/clarity_date-outline-badged.svg";

const DateSelect = ({
  name,
  label,
  value,
  children,
  onChange,
}: DateSelectProps) => (
  <label className={styles.inputWrap}>
    <span className={styles.fieldIcon} aria-hidden="true">
      <img src={calendarIcon} alt="" />
    </span>
    <select
      name={name}
      aria-label={label}
      value={value || ""}
      onChange={onChange}
      required
    >
      {children}
    </select>
  </label>
);

const DateOfBirthField = ({
  value,
  errors = [],
  onChange,
}: DateOfBirthFieldProps) => (
  <fieldset className={`${styles.formFieldset} ${styles.birthField}`}>
    <legend className={styles.fieldLabel}>Date of Birth</legend>
    <div className={styles.birthRow}>
      <DateSelect
        name="birthMonth"
        label="Birth month"
        value={value.birthMonth}
        onChange={onChange}
      >
        <option value="" disabled>
          Month
        </option>
        {Array.from({ length: 12 }, (_, i) => (
          <option key={i} value={i + 1}>
            {new Date(2000, i).toLocaleString("en", { month: "long" })}
          </option>
        ))}
      </DateSelect>
      <DateSelect
        name="birthDay"
        label="Birth day"
        value={value.birthDay}
        onChange={onChange}
      >
        <option value="" disabled>
          Day
        </option>
        {Array.from({ length: 31 }, (_, i) => (
          <option key={i} value={i + 1}>
            {i + 1}
          </option>
        ))}
      </DateSelect>
      <DateSelect
        name="birthYear"
        label="Birth year"
        value={value.birthYear}
        onChange={onChange}
      >
        <option value="" disabled>
          Year
        </option>
        {Array.from({ length: 100 }, (_, i) => {
          const year = new Date().getFullYear() - 10 - i;
          return (
            <option key={year} value={year}>
              {year}
            </option>
          );
        })}
      </DateSelect>
    </div>
    {errors.length > 0 && (
      <ul className={styles.fieldErrors} aria-live="polite">
        {errors.map((error) => (
          <li key={error}>{error}</li>
        ))}
      </ul>
    )}
  </fieldset>
);

export default DateOfBirthField;
