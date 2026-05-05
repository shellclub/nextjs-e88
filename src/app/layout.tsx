import type { Metadata } from "next";
import { Noto_Sans_Thai } from "next/font/google";
import "./globals.css";
import { SessionProvider } from "@/components/session-provider";
import { FloatingRail } from "@/components/floating-rail";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const notoThai = Noto_Sans_Thai({
  subsets: ["thai", "latin"],
  variable: "--font-noto-thai",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "E88 Portal — สมาชิก",
  description: "พอร์ทัลสมาชิก — Next.js, Prisma, PostgreSQL",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th" className={`${notoThai.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-gradient-to-b from-sky-50/80 via-white to-slate-50 font-sans text-slate-900">
        <SessionProvider>
          <SiteHeader />
          <main className="relative flex flex-1 flex-col">{children}</main>
          <FloatingRail />
          <SiteFooter />
        </SessionProvider>
      </body>
    </html>
  );
}
