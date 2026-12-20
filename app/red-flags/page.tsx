import type { Metadata } from "next";
import { getLocale, translate } from "@/lib/i18n";
import { RED_FLAGS } from "@/lib/content/red-flags";
import { RED_FLAGS_EN } from "@/lib/content/red-flags.en";

export const metadata: Metadata = {
  title: "Red flags · Academia de Integridad",
};

export default async function RedFlagsPage() {
  const locale = await getLocale();
  const t = (key: string) => translate(locale, key);
  const flags = locale === "en" ? RED_FLAGS_EN : RED_FLAGS;

  return (
    <div className="content-narrow">
      <h1>{t("redFlags.heading")}</h1>
      <p className="small muted" style={{ marginBottom: "1rem" }}>{t("redFlags.emptyDesc")}</p>

      <div className="stack" style={{ gap: "0.75rem" }}>
        {flags.map((flag) => (
          <section key={flag.id} className="card" style={{ padding: "1rem" }}>
            <div className="row-between" style={{ alignItems: "flex-start", marginBottom: "0.5rem" }}>
              <div>
                <h2 style={{ margin: 0, fontSize: "1.1rem" }}>{flag.title}</h2>
                <p className="small muted" style={{ margin: "0.25rem 0 0" }}>
                  {flag.moduleTitle} · {flag.category}
                </p>
              </div>
              <span className={`badge severity-${flag.severity}`}>{flag.severity}</span>
            </div>
            <p style={{ margin: "0.5rem 0" }}>{flag.description}</p>
            <div className="field">
              <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, marginBottom: "0.25rem" }}>
                {t("redFlags.whatToDo")}
              </label>
              <p className="small" style={{ margin: 0 }}>{flag.whatToDo}</p>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
