import process from "node:process";
import { hasAdminSession } from "../server/admin-auth.js";

export async function GET(request) {
  try {
    if (!hasAdminSession(request)) {
      return Response.json({ authenticated: false }, { status: 401, headers: { "Cache-Control": "no-store" } });
    }

    return Response.json(
      { authenticated: true, adminId: process.env.ADMIN_LOGIN_ID },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("Admin session configuration error:", error.message);
    return Response.json({ error: "Admin login is not configured on the server." }, { status: 503 });
  }
}
