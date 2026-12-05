import { readFile } from "node:fs/promises";
import process from "node:process";
import { getDatabase } from "../server/mongodb.js";

const filePath = process.argv[2];
if (!filePath) {
  throw new Error("Usage: node --env-file=.env scripts/import-mongo-json.js <export.json>");
}

const exportData = JSON.parse(await readFile(filePath, "utf8"));
const allowedCollections = ["siteContent", "slots", "bookings"];
if (!exportData || typeof exportData !== "object" || Array.isArray(exportData)) {
  throw new Error("The export file must contain an object with siteContent, slots, and bookings arrays.");
}

const database = await getDatabase();
for (const name of allowedCollections) {
  const documents = exportData[name];
  if (!Array.isArray(documents)) {
    throw new Error(`The ${name} value must be an array.`);
  }
  for (const document of documents) {
    if (!document || typeof document !== "object" || Array.isArray(document)
      || typeof document._id !== "string" || !document._id) {
      throw new Error(`Every ${name} document must be an object with a non-empty string _id.`);
    }
    await database.collection(name).replaceOne({ _id: document._id }, document, { upsert: true });
  }
  console.log(`Imported ${documents.length} ${name} documents.`);
}
