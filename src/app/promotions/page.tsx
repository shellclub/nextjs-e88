import { promotions } from "@/lib/content";

export default function PromotionsPage() {
  return (
    <div className="mx-auto max-w-6xl flex-1 px-4 py-10">
      <h1 className="text-2xl font-bold text-blue-950">โปรโมชั่น</h1>
      <div className="mt-8 flex gap-2 border-b border-slate-200 text-sm font-medium text-slate-600">
        <span className="border-b-2 border-sky-600 pb-2 text-blue-950">ทั้งหมด</span>
        <span className="pb-2">ทั่วไป</span>
        <span className="pb-2">รีวอร์ด</span>
      </div>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {promotions.map((p) => (
          <article
            key={p.id}
            className="overflow-hidden rounded-2xl border border-sky-100 bg-white shadow-md"
          >
            <div className="h-36 bg-gradient-to-r from-sky-200 to-blue-300" />
            <div className="p-5">
              <h2 className="font-bold text-slate-900">{p.title}</h2>
              <p className="mt-2 text-sm text-slate-600">{p.description}</p>
              <button
                type="button"
                className="mt-4 w-full rounded-xl bg-gradient-to-r from-sky-600 to-blue-900 py-2.5 text-sm font-semibold text-white"
              >
                {p.cta}
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
