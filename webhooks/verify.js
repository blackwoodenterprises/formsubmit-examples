import crypto from "node:crypto";

/**
 * Verify the X-FormSubmit-Signature header ("t=<unix seconds>,v1=<hex HMAC>").
 * The signature is HMAC-SHA256(secret, `${t}.${rawBody}`). Always use the raw body.
 */
export function verifyFormSubmit(rawBody, header, secret, toleranceSec = 300) {
  const parts = Object.fromEntries((header ?? "").split(",").map((p) => p.split("=")));
  const t = Number(parts.t);
  if (!t || Math.abs(Date.now() / 1000 - t) > toleranceSec) return false;
  const expected = crypto.createHmac("sha256", secret).update(`${t}.${rawBody}`).digest("hex");
  const received = String(parts.v1 ?? "");
  if (received.length !== expected.length) return false;
  return crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(received));
}
