import axios from "axios";
import {
  authenticatedBackendRequest,
  deleteSession,
  getSessionToken,
} from "./session";

export type SessionUser = {
  userId: string;
  name: string;
  role: string;
};

export async function getSessionUser(): Promise<SessionUser | null> {
  if (!(await getSessionToken())) return null;

  try {
    const data =
      await authenticatedBackendRequest<Partial<SessionUser>>("/api/Auth/Me");
    if (!data.userId || !data.name || !data.role) return null;
    return {
      userId: data.userId,
      name: data.name,
      role: data.role,
    };
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      await deleteSession();
      return null;
    }
    throw new Error("Could not verify the current session.", { cause: error });
  }
}
