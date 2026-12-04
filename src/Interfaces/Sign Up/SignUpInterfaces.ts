export type RegisterRequest = {
  firstName: string;
  lastName: string;
  birthDay: number;
  birthMonth: number;
  birthYear: number;
  phoneNumber?: string | null;
  email: string;
  gender: string;
  password: string;
  confirmPassword: string;
};

export type SignUpDTO = RegisterRequest;

export const initialForm: SignUpDTO = {
  firstName: "",
  lastName: "",
  birthDay: 0,
  birthMonth: 0,
  birthYear: 0,
  phoneNumber: null,
  email: "",
  gender: "",
  password: "",
  confirmPassword: "",
};

export type TokenResponse = {
  token: string;
  role: string;
};

export type RegisterResponse = {
  message: string;
  tokenData: TokenResponse;
};
