"use client";
import { usePathname } from "next/navigation";
// English lives at the root, Spanish at /es (a second build, see scripts/build-es.sh).
// Plain links on purpose: the two languages are separate builds. Keeps the guest on the same page.
const LANG = process.env.NEXT_PUBLIC_BASE_PATH === "/es" ? "es" : "en";
export default function LangSwitch({ className = "" }: { className?: string }) {
  const path = usePathname() || "/";
  const page = path.endsWith("/") ? path : path + "/";
  const keep = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.currentTarget.href = e.currentTarget.pathname + window.location.search;
  };
  return (
    <div className={`flex items-center gap-1 text-xs ${className}`}>
      <a href={page} onClick={keep} hrefLang="en" aria-label="English" aria-current={LANG === "en" ? "true" : undefined} className={`px-1.5 py-3 ${LANG === "en" ? "font-semibold underline underline-offset-4" : "opacity-70"}`}>
        EN
      </a>
      <span aria-hidden="true">|</span>
      <a href={"/es" + page} onClick={keep} hrefLang="es" aria-label="Español" aria-current={LANG === "es" ? "true" : undefined} className={`px-1.5 py-3 ${LANG === "es" ? "font-semibold underline underline-offset-4" : "opacity-70"}`}>
        ES
      </a>
    </div>
  );
}
