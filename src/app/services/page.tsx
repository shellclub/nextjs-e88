import { serviceProviders } from "@/lib/content";

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-6xl flex-1 px-4 py-10">
      <h1 className="text-2xl font-bold text-blue-950">บริการ</h1>
      <p className="mt-2 max-w-2xl text-slate-600">
        เลือกพันธมิตรบริการตัวอย่าง — โครงสร้างพร้อมต่อยอดดึงข้อมูลจากฐานข้อมูลภายหลัง
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {serviceProviders.map((p) => (
          <div
            key={p.id}
            className="rounded-2xl border border-sky-100 bg-white p-6 shadow-sm"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-sky-600">
              {p.category}
            </p>
            <h2 className="mt-2 text-lg font-bold text-slate-900">{p.name}</h2>
            <p className="mt-2 text-sm text-slate-600">
              รายละเอียดบริการจะแสดงที่นี่ (รูปภาพ / ลิงก์ภายนอก / ฟอร์มลงทะเบียน)
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
