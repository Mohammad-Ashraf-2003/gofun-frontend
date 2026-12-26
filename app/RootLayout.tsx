import type { Metadata } from "next";
import "../src/index.css";

export const metadata: Metadata = {
  title: "GoFun",
  description: "Plan your next adventure with GoFun.",
  icons: {
    icon: "/Authentication-Images/Sign-Up/basil_location-check-outline.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
