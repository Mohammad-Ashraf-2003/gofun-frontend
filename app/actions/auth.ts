"use server";

import axios, { type AxiosError } from "axios";
import { createSession, deleteSession } from "../lib/session";
import type {
  AuthActionResult,
  LoginRequest,
  SignupField,
} from "../../src/Interfaces/AuthInterfaces";
import type {
  SignUpDTO,
  RegisterResponse,
  TokenResponse,
} from "../../src/Interfaces/Sign Up/SignUpInterfaces";

const backendUrl = process.env.BACKEND_API_URL || "http://localhost:5119";

function readError(error: unknown, fallback: string): string {
  if (axios.isAxiosError(error)) {
    const parsed: unknown = (error as AxiosError).response?.data;
    if (typeof parsed === "string") return parsed;
    if (parsed && typeof parsed === "object") {
      const details = parsed as {
        title?: unknown;
        message?: unknown;
        errors?: Record<string, unknown>;
      };
      if (typeof details.title === "string") return details.title;
      if (typeof details.message === "string") return details.message;
      const firstError = Object.values(details.errors ?? {}).flat()[0];
      if (typeof firstError === "string") return firstError;
    }
  }

  return fallback;
}

function tokenFromResponse(data: unknown, nested = false): string | null {
  if (!data || typeof data !== "object") return null;
  const record = data as Record<string, unknown>;
  const tokenData = record.tokenData ?? record.TokenData;
  if (!nested && tokenData) return tokenFromResponse(tokenData, true);
  const token = record.token ?? record.Token;
  return typeof token === "string" && token.length > 0 ? token : null;
}

function validateRegistration(
  form: SignUpDTO,
): Partial<Record<SignupField, string[]>> {
  const errors: Partial<Record<SignupField, string[]>> = {};
  const addError = (field: SignupField, message: string) => {
    errors[field] = [...(errors[field] ?? []), message];
  };

  if (!form.firstName.trim()) addError("firstName", "First name is required.");
  if (!form.lastName.trim()) addError("lastName", "Last name is required.");
  if (!form.email.trim()) addError("email", "Email is required.");
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    addError("email", "Please enter a valid email address.");
  }
  if (!form.gender) addError("gender", "Please select your gender.");
  if (!form.password) addError("password", "Password is required.");
  else if (form.password.length < 8)
    addError("password", "Password must be at least 8 characters.");
  if (!form.phoneNumber?.trim())
    addError("phoneNumber", "Phone number is required.");
  if (!form.confirmPassword)
    addError("confirmPassword", "Please confirm your password.");
  if (
    form.password &&
    form.confirmPassword &&
    form.password !== form.confirmPassword
  ) {
    addError("confirmPassword", "Passwords do not match.");
  }
  const date = new Date(form.birthYear, form.birthMonth - 1, form.birthDay);
  if (
    form.birthYear < 1900 ||
    date.getFullYear() !== form.birthYear ||
    date.getMonth() !== form.birthMonth - 1 ||
    date.getDate() !== form.birthDay
  ) {
    addError("birthDate", "Please enter a valid date of birth.");
  }
  return errors;
}

export async function signUpAction(form: SignUpDTO): Promise<AuthActionResult> {
  const errors = validateRegistration(form);
  if (Object.keys(errors).length > 0) {
    return {
      ok: false,
      message: "Please check the highlighted fields.",
      errors,
    };
  }

  try {
    const { data } = await axios.post<RegisterResponse>(
      new URL("/api/Auth/Register", backendUrl).toString(),
      form,
      { headers: { "Content-Type": "application/json" }, timeout: 15000 },
    );
    const token = tokenFromResponse(data);
    if (!token)
      return {
        ok: false,
        message: "The server did not return a session token.",
      };

    await createSession(token);
    return { ok: true, message: "Your account has been created successfully." };
  } catch (error) {
    return {
      ok: false,
      message: readError(
        error,
        "Could not connect to the server. Please try again.",
      ),
    };
  }
}

export async function loginAction(
  credentials: LoginRequest,
): Promise<AuthActionResult> {
  if (!credentials.emailOrPhone.trim() || !credentials.password) {
    return { ok: false, message: "Enter your email or phone and password." };
  }

  try {
    const { data } = await axios.post<TokenResponse>(
      new URL("/api/Auth/Login", backendUrl).toString(),
      credentials,
      { headers: { "Content-Type": "application/json" }, timeout: 15000 },
    );
    const token = tokenFromResponse(data);
    if (!token)
      return {
        ok: false,
        message: "The server did not return a session token.",
      };

    await createSession(token);
    return { ok: true, message: "You are now logged in." };
  } catch (error) {
    return {
      ok: false,
      message: readError(error, "Invalid email or password."),
    };
  }
}

export async function logoutAction(): Promise<void> {
  await deleteSession();
}
