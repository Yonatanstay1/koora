"use client";
import { usePathname } from "next/navigation";
// English lives at the root, Spanish at /es (a second build, see scripts/build-es.sh).
// Plain link on purpose: the two languages are separate builds. Keeps the guest on the same page.
const SPANISH = process.env.NEXT_PUBLIC_BASE_PATH === "/es";
export default function LangSwitch({ className = "" }: { className?: string }) {
  const path = usePathname() || "/";
  const page = path.endsWith("/") ? path : path + "/";
  const label = SPANISH ? "English" : "Español";
  return (
    <a
      href={SPANISH ? page : "/es" + page}
      hrefLang={SPANISH ? "en" : "es"}
      lang={SPANISH ? "en" : "es"}
      data-lang-switch=""
      onClick={(e) => {
        e.currentTarget.href = e.currentTarget.pathname + window.location.search;
      }}
      className={`inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full border border-white/60 px-3.5 text-sm font-medium text-white transition-colors hover:bg-white hover:text-ink ${className}`}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.6 2.5 3.9 5.5 3.9 9s-1.3 6.500-3.900 9c-2.600-2.500-3.900-5.500-3.900-9s1.300-6.500 3.900-9Z" />
      </svg>
      {label}
    </a>
  );
}
