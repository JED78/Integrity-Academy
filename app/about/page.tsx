import type { Metadata } from "next";
import { getLocale, translate } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Acerca de · Academia de Integridad",
};

export default async function AboutPage() {
  const locale = await getLocale();
  const t = (key: string) => translate(locale, key);

  return (
    <div className="content-narrow">
      <h1>{t("about.heading")}</h1>

      <div className="note" role="note">
        <strong>{t("about.independent")}</strong> {t("about.desc1")}
      </div>

      <h2>{t("about.whatIs")}</h2>
      <p>{t("about.whatIsDesc")}</p>

      <h2>{t("about.whatNot")}</h2>
      <ul>
        <li>{t("about.notOfficial")}</li>
        <li>{t("about.notLegal")}</li>
        <li>{t("about.notCertify")}</li>
        <li>{t("about.noReportChannel")}</li>
      </ul>

      <h2>{t("about.editorialStatus")}</h2>
      <p>{t("about.editorialDesc")}</p>
      <p className="small muted">{t("about.editorialHint")}</p>

      <h2>{t("about.privacy")}</h2>
      <p>{t("about.privacyDesc")}</p>

      <h2>{t("about.pendingDecisions")}</h2>
      <ul className="small">
        <li>{t("about.decision1")}</li>
        <li>{t("about.decision2")}</li>
        <li>{t("about.decision3")}</li>
        <li>{t("about.decision4")}</li>
      </ul>

      <p className="small muted">
        <a href="/privacy">{t("about.privacyLink")}</a> · <a href="/terms">{t("about.termsLink")}</a>
      </p>
    </div>
  );
}
