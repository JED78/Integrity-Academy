export function isDevAdminLoginEnabled(): boolean {
  return process.env.NODE_ENV !== "production" && process.env.ALLOW_DEV_ADMIN_LOGIN === "true";
}