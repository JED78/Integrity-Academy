"use client";

import { useFormStatus } from "react-dom";
import { bulkPublishAllAction } from "@/lib/actions/admin";

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button type="submit" className="btn btn-primary" disabled={pending}>
      {pending ? "Publicando..." : "Publicar todos"}
    </button>
  );
}

export function BulkPublishButton() {
  return (
    <form
      action={bulkPublishAllAction}
      onSubmit={(event) => {
        const confirmed = window.confirm(
          "¿Publicar todos los módulos? Los borradores se enviarán a revisión, se aprobarán como administrador (salvo autores) y se publicarán. Cada paso quedará auditado.",
        );
        if (!confirmed) event.preventDefault();
      }}
    >
      <SubmitButton />
    </form>
  );
}