import { redirect } from "next/navigation";
import { getSessionToken } from "../lib/session";
import AccountPage from "./AccountPage";

export default async function AccountRoute() {
  if (!(await getSessionToken())) redirect("/Login");
  return <AccountPage />;
}
