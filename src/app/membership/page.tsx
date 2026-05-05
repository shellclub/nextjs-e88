const tiers = [
  { level: "พื้นฐาน", note: "เข้าถึงเนื้อหาทั่วไป", color: "from-slate-200 to-slate-400" },
  { level: "เงิน", note: "กิจกรรมพิเศษรายเดือน", color: "from-sky-200 to-blue-400" },
  { level: "ทอง", note: "ที่ปรึกษาเฉพาะทาง", color: "from-amber-200 to-amber-500" },
] as const;

export default function MembershipPage() {
  return (
    <div className="mx-auto max-w-6xl flex-1 px-4 py-10">
      <h1 className="text-2xl font-bold text-blue-950">สมาชิกพรีเมียม</h1>
      <p className="mt-2 text-slate-600">
        ระดับสมาชิกตัวอย่าง — ปรับเงื่อนไขและสิทธิประโยชน์ได้ตามธุรกิจจริง
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {tiers.map((t) => (
          <div
            key={t.level}
            className={`rounded-2xl bg-gradient-to-br ${t.color} p-[1px] shadow-lg`}
          >
            <div className="h-full rounded-2xl bg-white/95 p-6 backdrop-blur">
              <h2 className="text-lg font-bold text-blue-950">{t.level}</h2>
              <p className="mt-2 text-sm text-slate-700">{t.note}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
