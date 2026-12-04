import { redirect } from "next/navigation";
import { getSessionUser } from "./lib/dal";

export default async function HomePage() {
  const user = await getSessionUser();
  redirect(user ? "/Account" : "/Login");
}
