import Link from "next/link";
import { AnnouncementBar } from "@/components/announcement-bar";
import { HeroCarousel } from "@/components/hero-carousel";
import { popularItems } from "@/lib/content";

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-6xl flex-1 space-y-8 px-4 py-8">
      <HeroCarousel />
      <AnnouncementBar />

      <section className="space-y-4">
        <div className="inline-flex rounded-lg bg-gradient-to-r from-slate-900 to-blue-900 px-4 py-1.5 text-sm font-semibold text-white shadow">
          รายการยอดนิยม
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {popularItems.map((item) => (
            <article
              key={item.id}
              className="group relative overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-slate-100 transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              <div
                className={`h-36 bg-gradient-to-br ${item.gradient} flex items-end justify-between p-4`}
              >
                {item.badge ? (
                  <span className="rounded-full bg-white/90 px-2 py-0.5 text-xs font-bold text-blue-900 shadow">
                    {item.badge}
                  </span>
                ) : (
                  <span />
                )}
              </div>
              <div className="space-y-1 p-4">
                <h3 className="font-semibold text-slate-900">{item.title}</h3>
                <p className="text-sm text-slate-600">{item.subtitle}</p>
                <Link
                  href="/services"
                  className="inline-flex text-sm font-medium text-sky-700 hover:text-blue-900"
                >
                  ดูรายละเอียด →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl bg-gradient-to-br from-sky-500 to-blue-900 p-[1px] shadow-lg">
          <div className="h-full rounded-2xl bg-white p-6">
            <h3 className="text-lg font-bold text-blue-950">แอปพลิเคชัน E88</h3>
            <p className="mt-2 text-sm text-slate-600">
              รับการแจ้งเตือนกิจกรรมและจัดการโปรไฟล์ได้สะดวกบนมือถือ
            </p>
            <Link
              href="/app"
              className="mt-4 inline-flex rounded-full bg-gradient-to-r from-sky-600 to-blue-900 px-5 py-2.5 text-sm font-semibold text-white shadow hover:brightness-110"
            >
              ดาวน์โหลด
            </Link>
          </div>
        </div>
        <div className="rounded-2xl border border-sky-100 bg-white p-6 shadow-md">
          <h3 className="text-lg font-bold text-sky-700">เสียงจากสมาชิก</h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-700">
            “ใช้งานง่าย โทนสีสบายตา ทีมสนับสนุนตอบไว — เหมาะกับการเป็นศูนย์กลางข้อมูลสมาชิกจริง ๆ”
          </p>
          <p className="mt-4 text-amber-500" aria-label="ให้คะแนน 5 ดาว">
            ★★★★★
          </p>
        </div>
      </section>
    </div>
  );
}
