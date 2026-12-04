import type { ChangeEvent, ReactNode } from "react";

export type SignUpPageProps = {
  navigateTo: (path: string) => void;
};

export type SignUpHeaderProps = {
  goToLogin: () => void;
};

export type FormFieldProps = {
  id: string;
  label: string;
  value: string;
  placeholder: string;
  icon: string;
  type?: string;
  autoComplete?: string;
  errors?: string[];
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
};

export type DateFieldName = "birthDay" | "birthMonth" | "birthYear";

export type DateOfBirthFieldProps = {
  value: Record<DateFieldName, number>;
  errors?: string[];
  onChange: (event: ChangeEvent<HTMLSelectElement>) => void;
};

export type DateSelectProps = {
  name: DateFieldName;
  label: string;
  value: number;
  children: ReactNode;
  onChange: DateOfBirthFieldProps["onChange"];
};

export type GenderFieldProps = {
  value: string;
  errors?: string[];
  onChange: (event: ChangeEvent<HTMLSelectElement>) => void;
};

export type PasswordFieldsProps = {
  password: string;
  confirmPassword: string;
  passwordVisible: boolean;
  confirmPasswordVisible: boolean;
  onTogglePasswordVisibility: () => void;
  onToggleConfirmPasswordVisibility: () => void;
  passwordErrors?: string[];
  confirmPasswordErrors?: string[];
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
};
