import process from "node:process";
import {
  createSessionCookie,
  isSameOriginRequest,
  verifyAdminCredentials,
} from "../server/admin-auth.js";

export async function POST(request) {
  if (!isSameOriginRequest(request)) {
    return Response.json({ error: "Request origin is not allowed." }, { status: 403 });
  }

  let credentials;
  try {
    credentials = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (typeof credentials.id !== "string" || typeof credentials.password !== "string"
    || credentials.id.length > 256 || credentials.password.length > 512) {
    return Response.json({ error: "Enter the admin ID and password." }, { status: 400 });
  }

  try {
    if (!verifyAdminCredentials(credentials.id, credentials.password)) {
      return Response.json({ error: "Incorrect admin ID or password." }, { status: 401 });
    }

    return Response.json(
      { authenticated: true, adminId: process.env.ADMIN_LOGIN_ID },
      { headers: { "Cache-Control": "no-store", "Set-Cookie": createSessionCookie() } },
    );
  } catch (error) {
    console.error("Admin login configuration error:", error.message);
    return Response.json({ error: "Admin login is not configured on the server." }, { status: 503 });
  }
}
