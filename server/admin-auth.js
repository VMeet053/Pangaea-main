import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { Buffer } from "node:buffer";
import process from "node:process";

const COOKIE_NAME = "pangaea_admin_session";
const SESSION_DURATION_SECONDS = 8 * 60 * 60;

function getCredentials() {
  const id = process.env.ADMIN_LOGIN_ID;
  const password = process.env.ADMIN_LOGIN_PASSWORD;
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!id || !password || !secret || secret.length < 32) {
    throw new Error("Admin login is not configured. Set ADMIN_LOGIN_ID, ADMIN_LOGIN_PASSWORD, and a 32-character ADMIN_SESSION_SECRET.");
  }
  return { id, password, secret };
}

function constantTimeEqual(left, right) {
  const leftHash = createHash("sha256").update(String(left)).digest();
  const rightHash = createHash("sha256").update(String(right)).digest();
  return timingSafeEqual(leftHash, rightHash);
}

function sign(payload, secret) {
  return createHmac("sha256", secret).update(payload).digest("base64url");
}

export function verifyAdminCredentials(id, password) {
  const credentials = getCredentials();
  return constantTimeEqual(id, credentials.id) && constantTimeEqual(password, credentials.password);
}

export function createSessionCookie() {
  const { secret } = getCredentials();
  const payload = Buffer.from(JSON.stringify({
    expiresAt: Math.floor(Date.now() / 1000) + SESSION_DURATION_SECONDS,
  })).toString("base64url");
  const token = `${payload}.${sign(payload, secret)}`;
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  return `${COOKIE_NAME}=${token}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${SESSION_DURATION_SECONDS}${secure}`;
}

export function clearSessionCookie() {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  return `${COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0${secure}`;
}

export function hasAdminSession(request) {
  const { secret } = getCredentials();
  const cookie = request.headers.get("cookie") || "";
  const token = cookie.split(";").map((part) => part.trim())
    .find((part) => part.startsWith(`${COOKIE_NAME}=`))
    ?.slice(COOKIE_NAME.length + 1);
  if (!token) return false;

  const [payload, signature, extra] = token.split(".");
  if (!payload || !signature || extra) return false;
  if (!constantTimeEqual(signature, sign(payload, secret))) return false;

  try {
    const session = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    return Number.isInteger(session.expiresAt) && session.expiresAt > Math.floor(Date.now() / 1000);
  } catch {
    return false;
  }
}

export function isSameOriginRequest(request) {
  const origin = request.headers.get("origin");
  return origin === new URL(request.url).origin;
}
