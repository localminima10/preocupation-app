"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale } from "@/components/LocaleProvider";

const linkKeys = [
  { href: "/", key: "nav.inbox" },
  { href: "/review", key: "nav.review" },
  { href: "/actions", key: "nav.actions" },
  { href: "/settings", key: "nav.settings" },
];

export default function NavBar() {
  const pathname = usePathname();
  const { t } = useLocale();

  return (
    <nav className="nav-bar">
      <strong style={{ marginRight: "auto" }}>{t("app.name")}</strong>
      {linkKeys.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={pathname === link.href ? "active" : ""}
        >
          {t(link.key)}
        </Link>
      ))}
    </nav>
  );
}
