import Link from "next/link";
import { redirect } from "next/navigation";
import { getSessionUser } from "../lib/dal";

export default async function AccountPage() {
  const user = await getSessionUser();
  if (!user) redirect("/Login");

  return (
    <main>
      <h1>Welcome, {user.name}</h1>
      <p>Signed in as {user.role}.</p>
      <Link href="/Logout">Log out</Link>
    </main>
  );
}
