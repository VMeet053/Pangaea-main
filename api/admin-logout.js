import { clearSessionCookie, isSameOriginRequest } from "../server/admin-auth.js";

export async function POST(request) {
  if (!isSameOriginRequest(request)) {
    return Response.json({ error: "Request origin is not allowed." }, { status: 403 });
  }

  return Response.json(
    { authenticated: false },
    { headers: { "Cache-Control": "no-store", "Set-Cookie": clearSessionCookie() } },
  );
}
