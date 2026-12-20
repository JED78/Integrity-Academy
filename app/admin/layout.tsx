import { requireRoles } from "@/lib/auth";
import { AdminNav } from "@/components/admin-nav";
import { getLocale, translate } from "@/lib/i18n";

type NavLink = { href: string; label: string };

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireRoles(["ADMIN", "EDITOR", "REVIEWER"]);
  const locale = await getLocale();
  const t = (key: string) => translate(locale, key);

  const links: NavLink[] = [
    { href: "/admin", label: t("admin.nav.panel") },
    { href: "/admin/modules", label: t("admin.nav.modules") },
    { href: "/admin/questions", label: t("admin.nav.questions") },
    { href: "/admin/review", label: t("admin.nav.review") },
    { href: "/admin/users", label: t("admin.nav.users") },
  ];

  return (
    <div>
      <h1 style={{ fontSize: "1.6rem" }}>{t("admin.layout.title")}</h1>
      <p className="muted small">{t("admin.layout.subtitle")}</p>
      <AdminNav links={links} />
      {children}
    </div>
  );
}
