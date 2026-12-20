"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type LinkItem = { href: string; label: string };

export function AdminNav() {
  const pathname = usePathname();
  const links = [
    { href: "/admin", label: "Panel" },
    { href: "/admin/modules", label: "Módulos" },
    { href: "/admin/questions", label: "Preguntas" },
    { href: "/admin/review", label: "Revisión" },
    { href: "/admin/users", label: "Usuarios" },
  ];

  return (
    <nav className="admin-subnav" aria-label="Administración">
      {links.map((link) => {
        const active = link.href === "/admin" ? pathname === "/admin" : pathname.startsWith(link.href);
        return (
          <Link key={link.href} href={link.href} aria-current={active ? "page" : undefined}>
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}