import type { Metadata } from "next";
import { getLocale, translate } from "@/lib/i18n";
import { SIMULATOR_SCENARIOS } from "@/lib/content/simulator";
import { SIMULATOR_SCENARIOS_EN } from "@/lib/content/simulator.en";

export const metadata: Metadata = {
  title: "Simulador · Academia de Integridad",
};

export default async function SimulatorPage({
  searchParams,
}: {
  searchParams: Promise<{ scenario?: string; node?: string }>;
}) {
  const locale = await getLocale();
  const t = (key: string) => translate(locale, key);
  const { scenario: scenarioId, node: nodeId } = await searchParams;

  const scenarios = locale === "en" ? SIMULATOR_SCENARIOS_EN : SIMULATOR_SCENARIOS;
  const scenario = scenarios.find((s) => s.id === scenarioId);

  if (!scenario) {
    return (
      <div className="content-narrow">
        <h1>{t("simulator.heading")}</h1>
        <p className="small muted">{t("simulator.emptyDesc")}</p>

        <section className="card" style={{ marginTop: "1.5rem", padding: "1rem" }}>
          <h2 style={{ fontSize: "1.1rem", marginBottom: "0.75rem" }}>{t("simulator.scenarios")}</h2>
          <div className="stack" style={{ gap: "0.5rem" }}>
            {scenarios.map((s) => (
              <a
                key={s.id}
                href={`/simulator?scenario=${s.id}&node=${s.startNodeId}`}
                className="btn btn-secondary btn-block"
              >
                {s.title}
              </a>
            ))}
          </div>
        </section>
      </div>
    );
  }

  const currentNode =
    scenario.nodes.find((n) => n.id === nodeId) ?? scenario.nodes.find((n) => n.id === scenario.startNodeId)!;

  if (!currentNode) {
    return (
      <div className="content-narrow">
        <h1>{t("simulator.heading")}</h1>
        <p className="small muted">{t("simulator.emptyDesc")}</p>
      </div>
    );
  }

  return (
    <div className="content-narrow">
      <h1>{t("simulator.heading")}</h1>
      <p className="small muted" style={{ marginBottom: "1rem" }}>{scenario.description}</p>

      <section className="card" style={{ padding: "1rem" }}>
        <div className="row-between" style={{ alignItems: "flex-start", marginBottom: "0.75rem" }}>
          <div>
            <h2 style={{ margin: 0, fontSize: "1.1rem" }}>{currentNode.title}</h2>
          </div>
          <a
            href="/simulator"
            className="btn btn-sm btn-secondary"
          >
            {t("simulator.changeScenario")}
          </a>
        </div>

        <p style={{ margin: "0 0 1rem 0", lineHeight: 1.6 }}>{currentNode.description}</p>

        {currentNode.isEnding ? (
          <div className="note" role="note">
            {t("simulator.scenarioEnded")}
          </div>
        ) : (
          <div className="stack" style={{ gap: "0.5rem" }}>
            {currentNode.options.map((opt) => (
              <a
                key={opt.id}
                href={`/simulator?scenario=${scenario.id}&node=${opt.nextNodeId}`}
                className="btn btn-primary btn-block"
              >
                {opt.text}
              </a>
            ))}
          </div>
        )}

        {currentNode.options.length > 0 && currentNode.isEnding === false && (
          <div style={{ marginTop: "1rem" }}>
            <p className="small muted">{t("simulator.chooseOption")}</p>
          </div>
        )}
      </section>

      <p style={{ marginTop: "1.5rem" }}>
        <a href="/" className="btn btn-sm btn-secondary">{t("common.back")}</a>
      </p>
    </div>
  );
}
