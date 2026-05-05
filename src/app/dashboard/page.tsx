import { auth } from "@/auth";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  return (
    <div className="mx-auto max-w-3xl flex-1 px-4 py-10">
      <h1 className="text-2xl font-bold text-blue-950">แดชบอร์ดสมาชิก</h1>
      <p className="mt-2 text-slate-600">
        สวัสดี,{" "}
        <span className="font-semibold text-slate-900">{session.user.username}</span>
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <Link
          href="/services"
          className="rounded-2xl border border-sky-100 bg-white p-5 shadow-sm transition hover:border-sky-300"
        >
          <h2 className="font-semibold text-blue-900">บริการของฉัน</h2>
          <p className="mt-1 text-sm text-slate-600">ดูบริการและกิจกรรมที่เปิดให้ลงทะเบียน</p>
        </Link>
        <Link
          href="/promotions"
          className="rounded-2xl border border-sky-100 bg-white p-5 shadow-sm transition hover:border-sky-300"
        >
          <h2 className="font-semibold text-blue-900">โปรโมชั่น</h2>
          <p className="mt-1 text-sm text-slate-600">ติดตามข่าวสารและสิทธิพิเศษ</p>
        </Link>
      </div>
    </div>
  );
}
