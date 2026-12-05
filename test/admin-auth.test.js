import assert from "node:assert/strict";
import test from "node:test";
import process from "node:process";
import { POST as login } from "../api/admin-login.js";
import { GET as session } from "../api/admin-session.js";
import { hasAdminSession, verifyAdminCredentials } from "../server/admin-auth.js";

process.env.ADMIN_LOGIN_ID = "test-admin";
process.env.ADMIN_LOGIN_PASSWORD = "not-a-production-password";
process.env.ADMIN_SESSION_SECRET = "test-session-secret-with-more-than-32-characters";
process.env.NODE_ENV = "test";

const request = (path, body, origin = "https://admin.example.test") => new Request(
  `https://admin.example.test/api/${path}`,
  {
    method: "POST",
    headers: { "Content-Type": "application/json", Origin: origin },
    body: JSON.stringify(body),
  },
);

test("admin credentials are checked on the server", async () => {
  assert.equal(verifyAdminCredentials("test-admin", "not-a-production-password"), true);
  assert.equal(verifyAdminCredentials("test-admin", "wrong-password"), false);

  const response = await login(request("admin-login", {
    id: "test-admin",
    password: "wrong-password",
  }));
  assert.equal(response.status, 401);
});

test("successful admin login creates an authenticated, tamper-resistant session", async () => {
  const response = await login(request("admin-login", {
    id: "test-admin",
    password: "not-a-production-password",
  }));
  assert.equal(response.status, 200);
  const cookie = response.headers.get("set-cookie");
  assert.match(cookie, /HttpOnly/);
  assert.match(cookie, /SameSite=Strict/);

  const cookiePair = cookie.split(";")[0];
  const sessionRequest = new Request("https://admin.example.test/api/admin-session", {
    headers: { Cookie: cookiePair },
  });
  assert.equal(hasAdminSession(sessionRequest), true);
  assert.equal((await session(sessionRequest)).status, 200);

  const [name, value] = cookiePair.split("=");
  const changedToken = value.startsWith("A") ? `B${value.slice(1)}` : `A${value.slice(1)}`;
  const tamperedRequest = new Request("https://admin.example.test/api/admin-session", {
    headers: { Cookie: `${name}=${changedToken}` },
  });
  assert.equal(hasAdminSession(tamperedRequest), false);
});

test("admin login rejects cross-origin requests", async () => {
  const response = await login(request("admin-login", {
    id: "test-admin",
    password: "not-a-production-password",
  }, "https://attacker.example"));
  assert.equal(response.status, 403);
});
