"use client";

import Link from "next/link";
import { useActionState } from "react";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  registerUser,
  type RegisterState,
} from "@/app/actions/register";

const initial: RegisterState = { ok: false };

export default function RegisterPage() {
  const router = useRouter();
  const [state, formAction, pending] = useActionState(registerUser, initial);

  useEffect(() => {
    if (state.ok) {
      const t = setTimeout(() => router.push("/login"), 1200);
      return () => clearTimeout(t);
    }
  }, [state.ok, router]);

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-5xl flex-col justify-center px-4 py-12 lg:flex-row lg:items-stretch lg:gap-0">
      <div className="hidden overflow-hidden rounded-l-3xl bg-gradient-to-br from-sky-400 to-indigo-950 lg:flex lg:w-2/5 lg:flex-col lg:justify-end lg:p-10">
        <p className="text-sm font-medium text-white/85">สมัครสมาชิก</p>
        <h1 className="mt-2 text-3xl font-bold text-white">เริ่มต้นใช้งาน E88 Portal</h1>
        <p className="mt-3 text-sm text-sky-100">
          กรอกข้อมูลให้ครบ แล้วเข้าสู่ระบบเพื่อใช้งานฟีเจอร์ทั้งหมด
        </p>
      </div>
      <div className="flex flex-1 flex-col justify-center rounded-3xl border border-sky-100 bg-white p-8 shadow-xl lg:rounded-l-none lg:rounded-r-3xl lg:border-l-0">
        <div className="mx-auto w-full max-w-md">
          <h2 className="text-center text-2xl font-bold text-blue-950">ลงทะเบียน</h2>
          <p className="mt-1 text-center text-sm text-slate-600">
            มีบัญชีแล้ว?{" "}
            <Link href="/login" className="font-semibold text-sky-700 hover:underline">
              เข้าสู่ระบบ
            </Link>
          </p>

          <form action={formAction} className="mt-8 space-y-4">
            <div>
              <label className="text-sm font-medium text-slate-700" htmlFor="username">
                ชื่อผู้ใช้
              </label>
              <input
                id="username"
                name="username"
                autoComplete="username"
                className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none ring-sky-200 focus:ring-2"
                required
              />
              {state.fieldErrors?.username?.[0] ? (
                <p className="mt-1 text-xs text-red-600">{state.fieldErrors.username[0]}</p>
              ) : null}
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700" htmlFor="password">
                รหัสผ่าน
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none ring-sky-200 focus:ring-2"
                required
              />
              {state.fieldErrors?.password?.[0] ? (
                <p className="mt-1 text-xs text-red-600">{state.fieldErrors.password[0]}</p>
              ) : null}
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700" htmlFor="confirm">
                ยืนยันรหัสผ่าน
              </label>
              <input
                id="confirm"
                name="confirm"
                type="password"
                autoComplete="new-password"
                className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none ring-sky-200 focus:ring-2"
                required
              />
              {state.fieldErrors?.confirm?.[0] ? (
                <p className="mt-1 text-xs text-red-600">{state.fieldErrors.confirm[0]}</p>
              ) : null}
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700" htmlFor="phone">
                หมายเลขโทรศัพท์ <span className="font-normal text-slate-400">(ไม่บังคับ)</span>
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder="เช่น 812345678"
                className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none ring-sky-200 focus:ring-2"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700" htmlFor="referralFrom">
                รหัสผู้แนะนำ <span className="font-normal text-slate-400">(ไม่บังคับ)</span>
              </label>
              <input
                id="referralFrom"
                name="referralFrom"
                className="mt-1 w-full rounded-xl border border-slate-200 px-4 py-3 outline-none ring-sky-200 focus:ring-2"
              />
            </div>
            <label className="flex items-start gap-2 text-sm text-slate-700">
              <input
                type="checkbox"
                name="acceptTerms"
                className="mt-1 h-4 w-4 rounded border-slate-300 text-sky-600"
              />
              <span>
                ฉันได้อ่านและยอมรับข้อกำหนดและเงื่อนไขและนโยบายความเป็นส่วนตัว
              </span>
            </label>
            {state.fieldErrors?.acceptTerms?.[0] ? (
              <p className="text-xs text-red-600">{state.fieldErrors.acceptTerms[0]}</p>
            ) : null}

            {state.message ? (
              <p
                className={`rounded-lg px-3 py-2 text-sm ${
                  state.ok ? "bg-emerald-50 text-emerald-800" : "bg-red-50 text-red-700"
                }`}
                role="status"
              >
                {state.message}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={pending}
              className="w-full rounded-xl bg-gradient-to-r from-sky-600 to-blue-900 py-3 text-sm font-semibold text-white shadow hover:brightness-110 disabled:opacity-60"
            >
              {pending ? "กำลังส่งข้อมูล…" : "ลงทะเบียน"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
