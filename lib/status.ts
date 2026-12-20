const labels: Record<string, string> = {
  DRAFT: "Borrador",
  IN_REVIEW: "En revisión",
  CHANGES_REQUESTED: "Cambios solicitados",
  APPROVED: "Aprobado",
  PUBLISHED: "Publicado",
  REJECTED: "Rechazado",
  ARCHIVED: "Archivado",
};

const classes: Record<string, string> = {
  DRAFT: "draft",
  IN_REVIEW: "review",
  CHANGES_REQUESTED: "changes",
  APPROVED: "approved",
  PUBLISHED: "published",
  REJECTED: "rejected",
  ARCHIVED: "archived",
};

export function statusLabel(status: string) {
  return labels[status] ?? status;
}

export function statusClass(status: string) {
  return classes[status] ?? "draft";
}