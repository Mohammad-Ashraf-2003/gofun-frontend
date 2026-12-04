"use client";

import { useRouter } from "next/navigation";
import SignUp from "../../src/Authentication/Sign Up/SignUp";

export default function SignUpPage() {
  const router = useRouter();
  return <SignUp navigateTo={(path) => router.push(path)} />;
}
