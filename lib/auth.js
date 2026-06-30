// Very simple shared-secret admin auth.
// The admin dashboard sends the password with every request in the
// "x-admin-password" header. We just compare it to an environment variable.
// This is fine for a single small cohort (DC_50) — not bank-grade security,
// but nobody can create sessions or see the report without the password.
export function isAdminAuthorized(req) {
  const provided = req.headers['x-admin-password'];
  return Boolean(provided) && provided === process.env.ADMIN_PASSWORD;
}
