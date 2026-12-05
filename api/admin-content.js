import process from "node:process";
import { hasAdminSession, isSameOriginRequest } from "../server/admin-auth.js";
import { getDatabase } from "../server/mongodb.js";

function getPageId(request) {
  const pageId = new URL(request.url).searchParams.get("id");
  return pageId && /^[a-z0-9-]+$/i.test(pageId) ? pageId : null;
}

function publicContent(document) {
  if (!document) return null;
  const { _id, updatedAt: _updatedAt, updatedBy: _updatedBy, ...content } = document;
  return content;
}

export async function GET(request) {
  try {
    if (!hasAdminSession(request)) {
      return Response.json({ error: "Sign in to the admin panel." }, { status: 401 });
    }
  } catch (error) {
    console.error("Admin session configuration error:", error.message);
    return Response.json({ error: "Admin login is not configured on the server." }, { status: 503 });
  }

  const id = getPageId(request);
  if (!id) return Response.json({ error: "A valid page ID is required." }, { status: 400 });

  try {
    const database = await getDatabase();
    const document = await database.collection("siteContent").findOne({ _id: id });
    return Response.json({ content: publicContent(document) }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Admin content read failed:", error);
    return Response.json({ error: "Could not load content from MongoDB." }, { status: 503 });
  }
}

export async function PUT(request) {
  try {
    if (!hasAdminSession(request)) {
      return Response.json({ error: "Sign in to the admin panel." }, { status: 401 });
    }
  } catch (error) {
    console.error("Admin session configuration error:", error.message);
    return Response.json({ error: "Admin login is not configured on the server." }, { status: 503 });
  }

  if (!isSameOriginRequest(request)) {
    return Response.json({ error: "Request origin is not allowed." }, { status: 403 });
  }

  const id = getPageId(request);
  if (!id) return Response.json({ error: "A valid page ID is required." }, { status: 400 });

  let content;
  try {
    content = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }
  if (!content || typeof content !== "object" || Array.isArray(content)) {
    return Response.json({ error: "Page content must be a JSON object." }, { status: 400 });
  }
  const { _id, updatedAt: _updatedAt, updatedBy: _updatedBy, ...fields } = content;

  try {
    const database = await getDatabase();
    await database.collection("siteContent").replaceOne(
      { _id: id },
      { ...fields, updatedAt: new Date(), updatedBy: process.env.ADMIN_LOGIN_ID, _id: id },
      { upsert: true },
    );
    return Response.json({ saved: true }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Admin content write failed:", error);
    return Response.json({ error: "Could not save content to MongoDB." }, { status: 503 });
  }
}
