import { getMongoClient } from "../server/mongodb.js";
import process from "node:process";

export async function GET() {
  const headers = { "Cache-Control": "no-store" };

  if (!process.env.MONGODB_URI) {
    return Response.json({ mongodb: "not_configured" }, { status: 503, headers });
  }

  try {
    const client = await getMongoClient();
    await client.db("admin").command({ ping: 1 });
    return Response.json({ mongodb: "connected" }, { headers });
  } catch (error) {
    console.error("MongoDB health check failed:", error);
    return Response.json({ mongodb: "unavailable" }, { status: 503, headers });
  }
}
