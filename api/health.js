import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
let clientPromise;

export async function GET() {
  const headers = { "Cache-Control": "no-store" };

  if (!uri) {
    return Response.json({ mongodb: "not_configured" }, { status: 503, headers });
  }

  try {
    if (!clientPromise) {
      const client = new MongoClient(uri, { serverSelectionTimeoutMS: 5000 });
      clientPromise = client.connect().catch((error) => {
        clientPromise = undefined;
        throw error;
      });
    }

    const client = await clientPromise;
    await client.db("admin").command({ ping: 1 });
    return Response.json({ mongodb: "connected" }, { headers });
  } catch (error) {
    console.error("MongoDB health check failed:", error);
    return Response.json({ mongodb: "unavailable" }, { status: 503, headers });
  }
}
