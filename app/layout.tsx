import "./globals.css";

import type { Metadata } from "next";
import Link from "next/link";
import { getLocale, translate } from "@/lib/i18n";
import { getSessionUser } from "@/lib/session";
import { LocaleToggle } from "@/components/locale-toggle";
import { MainNav } from "@/components/main-nav";
import { LogoutButton } from "@/components/logout-button";
import { ThemeToggle } from "@/components/theme-toggle";

export const metadata: Metadata = {
  title: "Academia de Integridad",
  description:
    "Independent ethics, integrity and compliance training platform. Original educational material, not legal advice.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();
  const t = (key: string) => translate(locale, key);
  const user = await getSessionUser();

  const links = [
    { href: "/", label: t("nav.home") },
    { href: "/modules", label: t("nav.modules") },
  ];

  if (user) {
    links.push({ href: "/test", label: t("nav.test") });
  }
  links.push({ href: "/red-flags", label: t("nav.redFlags") });
  links.push({ href: "/simulator", label: t("nav.simulator") });
  if (user && (user.roles.includes("ADMIN") || user.roles.includes("EDITOR") || user.roles.includes("REVIEWER"))) {
    links.push({ href: "/admin", label: t("nav.admin") });
  }
  links.push({ href: "/about", label: t("nav.about") });

  return (
    <html lang={locale} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var s=localStorage.getItem('ia-theme');var d=s==='dark'||(!s&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.dataset.theme=d?'dark':'light';}catch(e){}`,
          }}
        />
      </head>
      <body>
        <a className="skip-link" href="#contenido">
          {t("skip.link")}
        </a>
        <div className="app">
          <aside className="sidebar">
            <Link className="brand" href="/">
              <span>INTEGRITY ACADEMY</span>
              <small>{t("app.tagline")}</small>
            </Link>
            <MainNav links={links} />
            <div className="sidebar-footer">
              {t("app.independent")}
            </div>
          </aside>

          <div className="main">
            <header className="topbar">
              <span className="muted small">{t("app.tagline")}</span>
              <div className="topbar-right">
                {user && <span className="user-chip">{user.displayName}</span>}
                <LocaleToggle />
                <ThemeToggle />
                {user ? (
                  <LogoutButton />
                ) : (
                  <Link className="btn btn-sm btn-primary" href="/login">
                    {t("common.login")}
                  </Link>
                )}
              </div>
            </header>

            <main id="contenido">{children}</main>

            <footer className="small muted" style={{ marginTop: "2rem", borderTop: "1px solid var(--border)", paddingTop: "1rem" }}>
              <p>
                {t("app.tagline")}. {t("app.independent")}
              </p>
              <p className="tiny">
                {t("footer.draftUntilReview")}
              </p>
            </footer>
          </div>
        </div>
      </body>
    </html>
  );
}
