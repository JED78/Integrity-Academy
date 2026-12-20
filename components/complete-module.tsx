"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { completeModule } from "@/lib/actions/progress";

export function CompleteModule({
  moduleId,
  completed,
}: {
  moduleId: string;
  completed: boolean;
}) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");

  if (completed) {
    return <p className="success">Este módulo está marcado como completado.</p>;
  }

  async function handleComplete() {
    setPending(true);
    setMessage("");
    const result = await completeModule(moduleId);
    setPending(false);

    if (result.ok) {
      setMessage("Progreso actualizado: módulo completado.");
      router.refresh();
    } else {
      setMessage("No se pudo actualizar el progreso. Inténtalo de nuevo.");
    }
  }

  return (
    <div>
      <button type="button" className="btn btn-primary" onClick={handleComplete} disabled={pending}>
        {pending ? "Guardando..." : "Marcar como completado"}
      </button>
      {message && (
        <p className="small" role="status">
          {message}
        </p>
      )}
    </div>
  );
}