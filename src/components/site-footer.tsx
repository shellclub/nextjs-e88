import Link from "next/link";

const partners = [
  "PlayAce",
  "Lucky365",
  "Monkey King",
  "Pragmatic",
  "JILI",
  "BNG",
  "Relax",
  "Habanero",
] as const;

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-slate-800 bg-gradient-to-b from-slate-950 to-blue-950 text-slate-200">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <p className="mb-6 text-center text-xs uppercase tracking-[0.2em] text-sky-200/80">
          พันธมิตร / แบรนด์ตัวอย่าง
        </p>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-8">
          {partners.map((name) => (
            <div
              key={name}
              className="flex h-12 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-xs font-semibold text-slate-400"
            >
              {name}
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-sky-100/90">
          <Link href="/privacy" className="hover:text-white">
            การคุ้มครองความเป็นส่วนตัว
          </Link>
          <Link href="/terms" className="hover:text-white">
            ข้อกำหนดและเงื่อนไข
          </Link>
          <Link href="/contact" className="hover:text-white">
            ติดต่อเรา
          </Link>
          <Link href="/app" className="hover:text-white">
            ดาวน์โหลดแอป
          </Link>
        </div>
        <p className="mt-6 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} E88 Portal — สงวนลิขสิทธิ์
        </p>
      </div>
    </footer>
  );
}
