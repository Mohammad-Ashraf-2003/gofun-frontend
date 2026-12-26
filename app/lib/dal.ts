import axios from "axios";
import {
  authenticatedBackendRequest,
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
    // Server Components may read cookies, but Next.js does not permit them to
    // mutate cookies during rendering.  Expired sessions are cleared by the
    // logout route/action instead of turning the page render into a 500.
    if (axios.isAxiosError(error) && error.response?.status === 401) {
      return null;
    }
    // Some backend versions do not expose a "Me" endpoint. A missing profile
    // must not crash the home page merely because a session cookie exists.
    if (axios.isAxiosError(error) && error.response?.status === 404) return null;
    throw new Error("Could not verify the current session.", { cause: error });
  }
}
