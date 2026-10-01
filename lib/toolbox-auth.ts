import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const TOOLBOX_COOKIE = "toolbox_session";
export const TOOLBOX_SESSION_MAX_AGE = 60 * 60 * 24 * 30; // 30 jours

function getPassword(): string | null {
  const password = process.env.TOOLBOX_PASSWORD;
  return password && password.length > 0 ? password : null;
}

function sha256(value: string): Buffer {
  return createHash("sha256").update(value).digest();
}

/** Signature du token : dépend du mot de passe, donc le changer invalide toutes les sessions. */
function sign(expiresAt: number, password: string): string {
  return createHmac("sha256", password)
    .update(`toolbox-session:${expiresAt}`)
    .digest("base64url");
}

export function isToolboxConfigured(): boolean {
  return getPassword() !== null;
}

export function checkPassword(candidate: string): boolean {
  const password = getPassword();
  if (!password) return false;
  // Comparaison à temps constant sur des empreintes de même longueur.
  return timingSafeEqual(sha256(candidate), sha256(password));
}

export function createSessionToken(): string {
  const password = getPassword();
  if (!password) throw new Error("TOOLBOX_PASSWORD non défini.");
  const expiresAt = Math.floor(Date.now() / 1000) + TOOLBOX_SESSION_MAX_AGE;
  return `${expiresAt}.${sign(expiresAt, password)}`;
}

function verifySessionToken(token: string | undefined): boolean {
  const password = getPassword();
  if (!password || !token) return false;

  const [rawExpiresAt, signature] = token.split(".");
  const expiresAt = Number(rawExpiresAt);
  if (!Number.isInteger(expiresAt) || !signature) return false;
  if (expiresAt < Math.floor(Date.now() / 1000)) return false;

  const expected = Buffer.from(sign(expiresAt, password));
  const received = Buffer.from(signature);
  return (
    expected.length === received.length && timingSafeEqual(expected, received)
  );
}

export async function isToolboxAuthenticated(): Promise<boolean> {
  const store = await cookies();
  return verifySessionToken(store.get(TOOLBOX_COOKIE)?.value);
}
