import axios from "axios";
import { cookies } from "next/headers";

const SESSION_COOKIE = "gofun_session";
const SESSION_MAX_AGE = 60 * 60 * 24 * 30;

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  maxAge: SESSION_MAX_AGE,
};

export async function createSession(token: string): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, cookieOptions);
}

export async function deleteSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, "", { ...cookieOptions, maxAge: 0 });
}

export async function getSessionToken(): Promise<string | null> {
  const cookieStore = await cookies();
  return cookieStore.get(SESSION_COOKIE)?.value || null;
}

export async function authenticatedBackendRequest<T = unknown>(
  path: string,
): Promise<T> {
  if (
    !path.startsWith("/api/") ||
    path.startsWith("//") ||
    path.includes("..")
  ) {
    throw new Error("Invalid backend API path");
  }

  const token = await getSessionToken();
  if (!token) throw new Error("Authentication required");

  const backendUrl = process.env.BACKEND_API_URL || "http://localhost:5227";
  const response = await axios.get<T>(new URL(path, backendUrl).toString(), {
    headers: { Authorization: `Bearer ${token}` },
    timeout: 15000,
  });
  return response.data;
}
