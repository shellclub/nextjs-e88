"use client";

import { useEffect } from "react";

const languages = [
  { code: "th", label: "ไทย", flag: "🇹🇭" },
  { code: "en", label: "English", flag: "🇬🇧" },
  { code: "vi", label: "Tiếng Việt", flag: "🇻🇳" },
] as const;

type Props = {
  open: boolean;
  onClose: () => void;
};

export function LanguageModal({ open, onClose }: Props) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lang-title"
    >
      <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-slate-200">
        <div className="bg-gradient-to-r from-sky-600 to-blue-900 px-5 py-4">
          <h2 id="lang-title" className="text-lg font-semibold text-white">
            เลือกภาษา
          </h2>
        </div>
        <ul className="divide-y divide-slate-100 p-2">
          {languages.map((lang) => (
            <li key={lang.code}>
              <button
                type="button"
                className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-slate-800 transition hover:bg-sky-50"
                onClick={onClose}
              >
                <span className="flex items-center gap-3">
                  <span className="text-xl" aria-hidden>
                    {lang.flag}
                  </span>
                  {lang.label}
                </span>
                {lang.code === "th" ? (
                  <span className="text-sky-600" aria-label="เลือกแล้ว">
                    ✓
                  </span>
                ) : null}
              </button>
            </li>
          ))}
        </ul>
        <div className="border-t border-slate-100 p-4">
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-xl border border-slate-200 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            ยกเลิก
          </button>
        </div>
      </div>
    </div>
  );
}
