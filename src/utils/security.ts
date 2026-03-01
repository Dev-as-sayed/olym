import crypto from "crypto";

export function verifyWebhookSignature(
  payload: any,
  signature: string,
  secret: string,
  algorithm: string = "sha256",
): boolean {
  const hmac = crypto.createHmac(algorithm, secret);
  const calculatedSignature = hmac
    .update(JSON.stringify(payload))
    .digest("hex");
  return crypto.timingSafeEqual(
    Buffer.from(calculatedSignature),
    Buffer.from(signature),
  );
}

export function generateIdempotencyKey(): string {
  return `idemp_${Date.now()}_${crypto.randomBytes(8).toString("hex")}`;
}
