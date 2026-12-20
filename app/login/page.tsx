import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { loginAction } from "@/lib/actions/auth";
import { devAutoAdminAction } from "@/lib/actions/dev";
import { isDevAdminLoginEnabled } from "@/lib/dev-auth";
import { getSessionUser } from "@/lib/session";
import { getLocale, translate } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Iniciar sesión · Academia de Integridad",
};

const MESSAGES: Record<string, string> = {
  invalid: "auth.invalid",
  account: "auth.disabled",
  forbidden: "auth.forbidden",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; next?: string }>;
}) {
  const user = await getSessionUser();
  if (user) redirect("/");

  const { error, next } = await searchParams;
  const locale = await getLocale();
  const t = (key: string) => translate(locale, key);
  const devLogin = isDevAdminLoginEnabled();
  const message =
  error === "locked"
    ? "Demasiados intentos. Espera unos minutos e inténtalo de nuevo."
    : error === "dev"
      ? "El acceso rápido de desarrollo no está habilitado."
      : error && MESSAGES[error]
      ? t(MESSAGES[error])
      : "";

  return (
    <div className="login-wrap">
      <div className="card login-card">
        <h1>{t("app.name")}</h1>
        <p className="muted">Formación en ética, integridad y cumplimiento.</p>

        {message && (
          <div className="error" role="alert">
            {message}
          </div>
        )}

        <form action={loginAction}>
          <input type="hidden" name="next" value={next ?? "/"} />
          <div className="field">
            <label htmlFor="email">{t("auth.email")}</label>
            <input id="email" name="email" type="email" autoComplete="username" required />
          </div>
          <div className="field">
            <label htmlFor="password">{t("auth.password")}</label>
            <input id="password" name="password" type="password" autoComplete="current-password" required />
          </div>
          <button type="submit" className="btn btn-primary">
            {t("auth.signIn")}
          </button>
        </form>

        {devLogin && (
          <div className="note dev-login" role="note">
            <strong>Acceso rápido para pruebas.</strong>{" "}
            <span className="small">
              Crea o reutiliza <code>admin@hotmail.com</code> con la contraseña de prueba{" "}
              <code>1234</code> y entra como administrador. Solo para desarrollo; no usar en producción.
            </span>
            <form action={devAutoAdminAction}>
              <button type="submit" className="btn btn-primary">
                Entrar como administrador
              </button>
            </form>
          </div>
        )}

        <p className="hint">{t("auth.demo")}</p>
        <p className="tiny muted">
          <a href="/about">Qué es y qué no es esta plataforma</a>
        </p>
      </div>
    </div>
  );
}