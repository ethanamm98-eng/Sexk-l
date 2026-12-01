import { createHash, timingSafeEqual } from "node:crypto";

export const checkoutCookie = "sexkul-checkout";
export function tokenHash(token: string) {
  return createHash("sha256").update(token).digest("hex");
}
export function validCheckoutToken(token: string | undefined, expected: string | undefined) {
  if (!token || !expected || !/^[a-f0-9]{64}$/.test(expected)) return false;
  return timingSafeEqual(Buffer.from(tokenHash(token), "hex"), Buffer.from(expected, "hex"));
}
