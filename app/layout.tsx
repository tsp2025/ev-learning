import "./globals.css";
import Link from "next/link";
import type { ReactNode } from "react";

export const metadata = { title: "EV Learning", description: "สื่อสอนรถยนต์ไฟฟ้าแบบโต้ตอบ" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="th">
      <body>
        <header className="top"><Link href="/">EV Learning</Link></header>
        <main>{children}</main>
      </body>
    </html>
  );
}
