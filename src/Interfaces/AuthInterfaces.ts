export type LoginRequest = {
  emailOrPhone: string;
  password: string;
};

export type AuthActionResult = {
  ok: boolean;
  message: string;
  errors?: Partial<Record<SignupField, string[]>>;
};

export type SignupField =
  | "firstName"
  | "lastName"
  | "email"
  | "gender"
  | "birthDate"
  | "password"
  | "confirmPassword";
