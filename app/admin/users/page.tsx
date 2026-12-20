import { requireRoles } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import {
  createUserAction,
  toggleUserStatusAction,
  updateUserRolesAction,
} from "@/lib/actions/admin";

const ROLES = ["ADMIN", "EDITOR", "REVIEWER", "STUDENT"] as const;

const MESSAGES: Record<string, string> = {
  invalid: "Completa los campos correctamente. La contraseña debe tener al menos 12 caracteres y al menos un rol.",
  exists: "Ya existe un usuario con ese correo.",
  self: "No puedes modificar tu propia cuenta o roles.",
  notFound: "El usuario no existe.",
  updated: "Usuario actualizado.",
  created: "Usuario creado.",
};

export default async function AdminUsersPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; created?: string; updated?: string }>;
}) {
  const currentUser = await requireRoles(["ADMIN"]);
  const params = await searchParams;

  const message = params.error
    ? MESSAGES[params.error]
    : params.created
      ? MESSAGES.created
      : params.updated
        ? MESSAGES.updated
        : "";

  const users = await prisma.user.findMany({
    include: { roles: { include: { role: true } } },
    orderBy: { createdAt: "asc" },
  });

  return (
    <div>
      {message && (
        <div className={params.error ? "error" : "success"} role="status" style={{ marginBottom: "1rem" }}>
          {message}
        </div>
      )}

      <section className="card">
        <h2 style={{ fontSize: "1.1rem" }}>Nuevo usuario</h2>
        <p className="small muted">La contraseña se almacena con hash. No se guarda en texto claro.</p>
        <form action={createUserAction} className="form-grid">
          <div className="field">
            <label htmlFor="email">Correo</label>
            <input id="email" name="email" type="email" required />
          </div>
          <div className="field">
            <label htmlFor="displayName">Nombre visible</label>
            <input id="displayName" name="displayName" required minLength={2} maxLength={120} />
          </div>
          <div className="field full">
            <label htmlFor="password">Contraseña (mínimo 12 caracteres)</label>
            <input id="password" name="password" type="password" required minLength={12} autoComplete="new-password" />
          </div>
          <div className="field full">
            <label htmlFor="roles">Roles</label>
            <div className="row">
              {ROLES.map((role) => (
                <label key={role} className="small" style={{ fontWeight: 400, display: "flex", gap: "0.3rem", alignItems: "center" }}>
                  <input type="checkbox" name="roles" value={role} defaultChecked={role === "STUDENT"} />
                  {role}
                </label>
              ))}
            </div>
          </div>
          <div className="field full">
            <button type="submit" className="btn btn-primary">Crear usuario</button>
          </div>
        </form>
      </section>

      <section className="card" style={{ marginTop: "1rem" }}>
        <h2 style={{ fontSize: "1.1rem" }}>Usuarios</h2>
        <p className="small muted">Cambiar roles afecta permisos de inmediato. Deshabilitar un usuario cierra sus sesiones activas.</p>

        {users.length === 0 ? (
          <p className="muted">No hay usuarios.</p>
        ) : (
          <div className="stack" style={{ marginTop: "0.75rem" }}>
            {users.map((user) => {
              const userRoles = user.roles.map((entry) => entry.role.name);
              const isSelf = user.id === currentUser.id;

              return (
                <div key={user.id} className="card-flat" style={{ padding: "1rem" }}>
                  <div className="row-between" style={{ alignItems: "flex-start" }}>
                    <div>
                      <h3 style={{ margin: 0, fontSize: "1rem" }}>{user.displayName}</h3>
                      <p className="small muted" style={{ margin: "0.15rem 0 0" }}>{user.email}</p>
                    </div>
                    <span className="badge">{user.status}</span>
                  </div>

                  <p className="small" style={{ margin: "0.5rem 0" }}>
                    Roles: {userRoles.length > 0 ? userRoles.join(", ") : "sin roles"}
                  </p>

                  {isSelf ? (
                    <p className="hint" style={{ margin: 0 }}>No puedes modificar tu propia cuenta.</p>
                  ) : (
                    <div className="grid grid-2" style={{ gap: "0.75rem" }}>
                      <form action={updateUserRolesAction}>
                        <input type="hidden" name="userId" value={user.id} />
                        <div className="row">
                          {ROLES.map((role) => (
                            <label key={role} className="small" style={{ fontWeight: 400, display: "flex", gap: "0.3rem", alignItems: "center" }}>
                              <input type="checkbox" name="roles" value={role} defaultChecked={userRoles.includes(role)} />
                              {role}
                            </label>
                          ))}
                        </div>
                        <button type="submit" className="btn btn-sm btn-secondary" style={{ marginTop: "0.5rem" }}>
                          Guardar roles
                        </button>
                      </form>

                      <form action={toggleUserStatusAction}>
                        <input type="hidden" name="userId" value={user.id} />
                        <input type="hidden" name="status" value={user.status === "ACTIVE" ? "DISABLED" : "ACTIVE"} />
                        <button type="submit" className={`btn btn-sm ${user.status === "ACTIVE" ? "btn-danger" : "btn-primary"}`}>
                          {user.status === "ACTIVE" ? "Deshabilitar" : "Habilitar"}
                        </button>
                      </form>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}