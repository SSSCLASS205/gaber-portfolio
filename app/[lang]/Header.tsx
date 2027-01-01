"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Toggle from "../toggle";

export default function Header({ lang }: { lang: string }) {
  const ar = lang === "ar";
  const other = ar ? "en" : "ar";
  const path = usePathname().replace(/^\/(ar|en)/, `/${other}`);
  return (
    <header className="bar">
      <div className="wrap">
        <Link className="brand" href={`/${lang}/`}>{ar ? "جابر سعيد" : "Gaber Said"}</Link>
        <nav>
          <Link href={path} hrefLang={other} lang={other}>{ar ? "English" : "العربية"}</Link>
          <Toggle label={ar ? "تبديل المظهر" : "Toggle theme"} />
          <Link className="btn" href={`/${lang}/ContactUs/`}>{ar ? "تواصل معنا" : "Contact us"}</Link>
        </nav>
      </div>
    </header>
  );
}
