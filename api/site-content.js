import { getDatabase } from "../server/mongodb.js";

function contentWithoutMetadata(document) {
  if (!document) return null;
  const { _id, updatedAt: _updatedAt, updatedBy: _updatedBy, ...content } = document;
  return content;
}

export async function GET(request) {
  const ids = new URL(request.url).searchParams.get("ids")?.split(",") || [];
  if (!ids.length || ids.length > 2 || ids.some((id) => !/^[a-z0-9-]+$/i.test(id))) {
    return Response.json({ error: "One or two valid content IDs are required." }, { status: 400 });
  }

  try {
    const database = await getDatabase();
    const documents = {};
    for (const id of ids) {
      documents[id] = contentWithoutMetadata(await database.collection("siteContent").findOne({ _id: id }));
    }
    return Response.json({ documents }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Public content read failed:", error);
    return Response.json({ error: "Could not load website content." }, { status: 503 });
  }
}
