export function AnnouncementBar() {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-sky-100 bg-white px-4 py-3 text-sm text-slate-700 shadow-sm">
      <span className="text-lg" aria-hidden>
        📢
      </span>
      <p className="flex-1 truncate">
        ยินดีต้อนรับสู่พอร์ทัลสมาชิก — อัปเดตกิจกรรมและสิทธิประโยชน์ใหม่ทุกสัปดาห์
      </p>
      <button
        type="button"
        className="shrink-0 rounded-full border border-sky-200 px-3 py-1 text-xs font-semibold text-blue-900 hover:bg-sky-50"
      >
        เพิ่มเติม
      </button>
    </div>
  );
}
