export default function LivePage() {
  return (
    <div className="mx-auto max-w-6xl flex-1 px-4 py-10">
      <h1 className="text-2xl font-bold text-blue-950">กิจกรรมสด</h1>
      <p className="mt-2 text-slate-600">
        หน้าตัวอย่างสำหรับรายการถ่ายทอด / ไลฟ์อีเวนต์ของชุมชน (ไม่เกี่ยวกับการพนัน)
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {["เวิร์กช็อปสด", "เสวนาผู้เชี่ยวชาญ"].map((title) => (
          <div
            key={title}
            className="min-h-[180px] rounded-2xl bg-gradient-to-br from-sky-100 to-blue-100 p-6 shadow-inner ring-1 ring-sky-100"
          >
            <h2 className="text-lg font-semibold text-blue-950">{title}</h2>
            <p className="mt-2 text-sm text-slate-700">เร็ว ๆ นี้</p>
          </div>
        ))}
      </div>
    </div>
  );
}
