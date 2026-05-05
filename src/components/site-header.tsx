"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { signOut, useSession } from "next-auth/react";
import { mainNav } from "@/lib/nav";
import { LanguageModal } from "@/components/language-modal";

export function SiteHeader() {
  const pathname = usePathname();
  const { data: session, status } = useSession();
  const [langOpen, setLangOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-sky-100/80 bg-white/90 shadow-sm backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <Link href="/" className="flex items-center gap-2 font-bold tracking-tight text-blue-950">
            <span className="relative text-2xl">
              E<span className="text-sky-600">8</span>8
            </span>
            <span className="hidden text-xs font-normal text-slate-500 sm:inline">
              Member Portal
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {mainNav.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative px-3 py-2 text-sm font-medium transition ${
                    active
                      ? "text-blue-900 after:absolute after:bottom-0 after:left-3 after:right-3 after:h-0.5 after:rounded-full after:bg-gradient-to-r after:from-sky-500 after:to-blue-800"
                      : "text-slate-600 hover:text-blue-900"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLangOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition hover:border-sky-300 hover:text-blue-900"
              aria-label="เลือกภาษา"
            >
              <span className="text-lg">🌐</span>
            </button>

            {status === "authenticated" ? (
              <>
                <Link
                  href="/dashboard"
                  className="hidden rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-800 transition hover:border-sky-400 hover:text-blue-900 sm:inline-flex"
                >
                  แดชบอร์ด
                </Link>
                <button
                  type="button"
                  onClick={() => signOut({ callbackUrl: "/" })}
                  className="hidden rounded-full bg-gradient-to-r from-sky-600 to-blue-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:brightness-110 sm:inline-flex"
                >
                  ออกจากระบบ
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/register"
                  className="hidden rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-800 transition hover:border-sky-400 hover:text-blue-900 sm:inline-flex"
                >
                  ลงทะเบียน
                </Link>
                <Link
                  href="/login"
                  className="hidden rounded-full bg-gradient-to-r from-sky-600 to-blue-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:brightness-110 sm:inline-flex"
                >
                  เข้าสู่ระบบ
                </Link>
              </>
            )}

            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 lg:hidden"
              onClick={() => setMobileOpen((v) => !v)}
              aria-expanded={mobileOpen}
              aria-label="เปิดเมนู"
            >
              <span className="text-xl">☰</span>
            </button>
          </div>
        </div>

        {mobileOpen ? (
          <div className="border-t border-sky-50 bg-white px-4 py-3 lg:hidden">
            <nav className="flex flex-col gap-1">
              {mainNav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-sky-50"
                >
                  {item.label}
                </Link>
              ))}
              <hr className="my-2 border-slate-100" />
              {status === "authenticated" ? (
                <>
                  <Link
                    href="/dashboard"
                    className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-sky-50"
                    onClick={() => setMobileOpen(false)}
                  >
                    แดชบอร์ด
                  </Link>
                  <button
                    type="button"
                    className="rounded-lg px-3 py-2 text-left text-sm font-medium text-red-600 hover:bg-red-50"
                    onClick={() => {
                      setMobileOpen(false);
                      void signOut({ callbackUrl: "/" });
                    }}
                  >
                    ออกจากระบบ
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/register"
                    className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-sky-50"
                    onClick={() => setMobileOpen(false)}
                  >
                    ลงทะเบียน
                  </Link>
                  <Link
                    href="/login"
                    className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-sky-50"
                    onClick={() => setMobileOpen(false)}
                  >
                    เข้าสู่ระบบ
                  </Link>
                </>
              )}
            </nav>
          </div>
        ) : null}
      </header>
      <LanguageModal open={langOpen} onClose={() => setLangOpen(false)} />
    </>
  );
}
