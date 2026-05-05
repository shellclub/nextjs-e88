import Link from "next/link";

const items = [
  {
    href: "/dashboard",
    label: "โปรไฟล์",
    icon: (
      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Zm0 2c-4 0-7 2-7 4v1h14v-1c0-2-3-4-7-4Z"
          fill="url(#g1)"
        />
        <defs>
          <linearGradient id="g1" x1="5" y1="4" x2="19" y2="20">
            <stop stopColor="#38bdf8" />
            <stop offset="1" stopColor="#1e3a8a" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    href: "/support",
    label: "ช่วยเหลือ",
    icon: (
      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M4 6h16v10H4V6Zm2 12h12v2H6v-2Zm4-8h4v2h-4v-2Z"
          fill="url(#g2)"
        />
        <defs>
          <linearGradient id="g2" x1="4" y1="6" x2="20" y2="18">
            <stop stopColor="#0ea5e9" />
            <stop offset="1" stopColor="#172554" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    href: "/contact",
    label: "ติดต่อ",
    icon: (
      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M4 5h16v14H4V5Zm2 2v10h12V7H6Zm2 2h8v2H8V9Zm0 3h5v2H8v-2Z"
          fill="url(#g3)"
        />
        <defs>
          <linearGradient id="g3" x1="4" y1="5" x2="20" y2="19">
            <stop stopColor="#7dd3fc" />
            <stop offset="1" stopColor="#1e40af" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
  {
    href: "/membership",
    label: "สมาชิก",
    icon: (
      <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M12 3 15 9l6 1-4 4 1 6-6-3-6 3 1-6-4-4 6-1 3-6Z"
          fill="url(#g4)"
        />
        <defs>
          <linearGradient id="g4" x1="5" y1="3" x2="19" y2="21">
            <stop stopColor="#38bdf8" />
            <stop offset="1" stopColor="#312e81" />
          </linearGradient>
        </defs>
      </svg>
    ),
  },
] as const;

export function FloatingRail() {
  return (
    <aside
      className="pointer-events-none fixed right-3 top-1/2 z-50 hidden -translate-y-1/2 md:block"
      aria-label="ทางลัด"
    >
      <nav className="pointer-events-auto flex flex-col gap-3 rounded-2xl bg-white/95 p-3 shadow-xl ring-1 ring-slate-200/80 backdrop-blur">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex w-[4.5rem] flex-col items-center gap-1 rounded-xl px-1 py-2 text-center text-[11px] font-medium text-slate-800 transition hover:bg-sky-50"
          >
            {item.icon}
            <span className="leading-tight">{item.label}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
}
