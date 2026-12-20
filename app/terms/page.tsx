import type { Metadata } from "next";
import { getLocale, translate } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Términos de uso · Academia de Integridad",
};

export default async function TermsPage() {
  const locale = await getLocale();
  const t = (key: string) => translate(locale, key);

  return (
    <div className="content-narrow">
      <h1>{t("terms.heading")}</h1>

      <div className="note" role="note">
        {t("terms.disclaimer")}
      </div>

      <h2>{t("terms.educational")}</h2>
      <p>{t("terms.educationalDesc")}</p>

      <h2>{t("terms.accounts")}</h2>
      <p>{t("terms.accountsDesc")}</p>

      <h2>{t("terms.content")}</h2>
      <p>{t("terms.contentDesc")}</p>

      <h2>{t("terms.evaluations")}</h2>
      <p>{t("terms.evaluationsDesc")}</p>

      <h2>{t("terms.limits")}</h2>
      <p>{t("terms.limitsDesc")}</p>

      <h2>{t("terms.changes")}</h2>
      <p>{t("terms.changesDesc")}</p>

      <p className="small muted">
        <a href="/about">{t("terms.aboutLink")}</a> · <a href="/privacy">{t("terms.privacyLink")}</a>
      </p>
    </div>
  );
}
