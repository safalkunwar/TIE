// Shared by middleware and server handlers. No credentials in the cookie.
const encoder = new TextEncoder();
export const sessionSeconds = 8 * 60 * 60;
export function adminSecret() {
  const value = process.env.ADMIN_SECRET;
  if (!value || value.length < 12 || (process.env.NODE_ENV === "production" && value.length < 32)) return null;
  return value;
}
async function signingKey(secret: string) {
  return crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
}
export async function issueSession(secret: string) {
  const data = String(Date.now() + sessionSeconds * 1000) + "." + crypto.randomUUID();
  const signature = await crypto.subtle.sign("HMAC", await signingKey(secret), encoder.encode(data));
  return data + "." + btoa(String.fromCharCode(...new Uint8Array(signature)));
}
export async function validSession(token?: string) {
  const secret = adminSecret();
  if (!secret || !token || token.length > 128) return false;
  const [expiry, nonce, sig, extra] = token.split(".");
  if (extra !== undefined || !sig || !nonce || !(Number(expiry) > Date.now())) return false;
  try {
    const bytes = Uint8Array.from(atob(sig), ch => ch.charCodeAt(0));
    return await crypto.subtle.verify("HMAC", await signingKey(secret), bytes, encoder.encode(expiry + "." + nonce));
  } catch {
    return false;
  }
}
