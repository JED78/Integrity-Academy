import type { Locale } from "./i18n";
import { dictionaries } from "./i18n";

const classes: Record<string, string> = {
  DRAFT: "draft",
  IN_REVIEW: "review",
  CHANGES_REQUESTED: "changes",
  APPROVED: "approved",
  PUBLISHED: "published",
  REJECTED: "rejected",
  ARCHIVED: "archived",
};

export function statusLabel(status: string, locale: Locale = "es") {
  const key = `status.${status}` as string;
  return dictionaries[locale][key] ?? dictionaries.es[key] ?? status;
}

export function statusClass(status: string) {
  return classes[status] ?? "draft";
}
