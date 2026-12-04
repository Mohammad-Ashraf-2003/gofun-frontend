"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { logoutAction } from "../actions/auth";

export default function LogoutPage() {
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    await logoutAction();
    router.replace("/Login");
    router.refresh();
  };

  return (
    <main>
      <button type="button" onClick={handleLogout} disabled={isLoggingOut}>
        {isLoggingOut ? "Logging out..." : "Log out"}
      </button>
    </main>
  );
}
