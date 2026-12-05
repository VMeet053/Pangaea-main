import { getDatabase } from "../server/mongodb.js";

export async function GET(request) {
  const date = new URL(request.url).searchParams.get("date");
  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return Response.json({ error: "A valid consultation date is required." }, { status: 400 });
  }

  try {
    const database = await getDatabase();
    const [slots, bookings] = await Promise.all([
      database.collection("slots").find({}).sort({ time: 1 }).toArray(),
      database.collection("bookings").find({ date }, { projection: { slot_id: 1 } }).toArray(),
    ]);

    return Response.json({
      slots: slots.map(({ _id, ...slot }) => ({ ...slot, id: String(_id) })),
      bookedSlotIds: bookings.map((booking) => booking.slot_id).filter(Boolean),
    }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Booking availability read failed:", error);
    return Response.json({ error: "Could not load consultation availability." }, { status: 503 });
  }
}
