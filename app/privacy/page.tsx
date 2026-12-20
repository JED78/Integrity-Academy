import type { Metadata } from "next";
import { getLocale, translate } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Privacidad · Academia de Integridad",
};

export default async function PrivacyPage() {
  const locale = await getLocale();
  const t = (key: string) => translate(locale, key);

  return (
    <div className="content-narrow">
      <h1>{t("privacy.heading")}</h1>

      <div className="note" role="note">
        {t("privacy.disclaimer")}
      </div>

      <h2>{t("privacy.dataTypes")}</h2>
      <ul>
        <li>{t("privacy.data1")}</li>
        <li>{t("privacy.data2")}</li>
        <li>{t("privacy.data3")}</li>
        <li>{t("privacy.data4")}</li>
      </ul>

      <h2>{t("privacy.purpose")}</h2>
      <p>{t("privacy.purposeDesc")}</p>

      <h2>{t("privacy.noSensitive")}</h2>
      <p>{t("privacy.noSensitiveDesc")}</p>

      <h2>{t("privacy.retention")}</h2>
      <p>{t("privacy.retentionDesc")}</p>

      <h2>{t("privacy.security")}</h2>
      <p>{t("privacy.securityDesc")}</p>

      <p className="small muted">
        <a href="/about">{t("privacy.aboutLink")}</a> · <a href="/terms">{t("privacy.termsLink")}</a>
      </p>
    </div>
  );
}
