"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { signIn } from "next-auth/react";
import { useState } from "react";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") ?? "/dashboard";
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const res = await signIn("credentials", {
      username: username.trim(),
      password,
      redirect: false,
    });
    setLoading(false);
    if (res?.error) {
      setError("ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง");
      return;
    }
    router.push(callbackUrl);
    router.refresh();
  }

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-5xl flex-col justify-center px-4 py-12 lg:flex-row lg:items-stretch lg:gap-0">
      <div className="hidden overflow-hidden rounded-l-3xl bg-gradient-to-br from-sky-500 to-blue-950 lg:flex lg:w-2/5 lg:flex-col lg:justify-end lg:p-10">
        <p className="text-sm font-medium text-white/80">E88 Portal</p>
        <h1 className="mt-2 text-3xl font-bold text-white">ยินดีต้อนรับกลับ</h1>
        <p className="mt-3 text-sm text-sky-100">
          เข้าสู่ระบบเพื่อจัดการโปรไฟล์ กิจกรรม และสิทธิประโยชน์ของคุณ
        </p>
      </div>
      <div className="flex flex-1 flex-col justify-center rounded-3xl border border-sky-100 bg-white p-8 shadow-xl lg:rounded-l-none lg:rounded-r-3xl lg:border-l-0">
        <div className="mx-auto w-full max-w-md">
          <h2 className="text-center text-2xl font-bold text-blue-950">เข้าสู่ระบบ</h2>
          <p className="mt-1 text-center text-sm text-slate-600">
            ยังไม่มีบัญชี?{" "}
            <Link href="/register" className="font-semibold text-sky-700 hover:underline">
              ลงทะเบียน
            </Link>
          </p>
          <form onSubmit={onSubmit} className="mt-8 space-y-4">
            <div>
              <label className="text-sm font-medium text-slate-700" htmlFor="username">
                ชื่อผู้ใช้
              </label>
              <input
                id="username"
                name="username"
                autoComplete="username"
                className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-900 outline-none ring-sky-200 transition focus:ring-2"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700" htmlFor="password">
                รหัสผ่าน
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-900 outline-none ring-sky-200 transition focus:ring-2"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            {error ? (
              <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">
                {error}
              </p>
            ) : null}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-gradient-to-r from-sky-600 to-blue-900 py-3 text-sm font-semibold text-white shadow hover:brightness-110 disabled:opacity-60"
            >
              {loading ? "กำลังเข้าสู่ระบบ…" : "เข้าสู่ระบบ"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
