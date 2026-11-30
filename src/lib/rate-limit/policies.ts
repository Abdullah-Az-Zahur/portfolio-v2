const FIFTEEN_MINUTES_MS = 15 * 60 * 1000;

export const contactRateLimitPolicy = {
  scope: "contact-form",
  maxRequests: 5,
  windowMs: FIFTEEN_MINUTES_MS,
};

export const adminLoginRateLimitPolicy = {
  scope: "admin-login",
  maxRequests: 5,
  windowMs: FIFTEEN_MINUTES_MS,
};
