import { getDatabase } from "../server/mongodb.js";

function contentWithoutMetadata(document) {
  if (!document) return null;
  const { _id, updatedAt: _updatedAt, updatedBy: _updatedBy, ...content } = document;
  return content;
}

export async function GET(request) {
  const ids = new URL(request.url).searchParams.get("ids")?.split(",") || [];
  if (!ids.length || ids.length > 3 || ids.some((id) => !/^[a-z0-9-]+$/i.test(id))) {
    return Response.json({ error: "One to three valid content IDs are required." }, { status: 400 });
  }

  try {
    const database = await getDatabase();
    const collection = database.collection("siteContent");
    const records = await collection.find({ _id: { $in: ids } }).toArray();
    const documents = Object.fromEntries(ids.map((id) => [id, null]));
    for (const record of records) documents[record._id] = contentWithoutMetadata(record);
    return Response.json({ documents }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Public content read failed:", error);
    return Response.json({ error: "Could not load website content." }, { status: 503 });
  }
}
