import { hasAdminSession } from "../server/admin-auth.js";
import { getDatabase } from "../server/mongodb.js";
import { sendBookingNotification } from "../server/booking-notification.js";

const validTime = (value) => typeof value === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(value);
const validDate = (value) => {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
};
const FORM_FIELDS = ["first_name", "last_name", "email", "phone", "study_destination", "study_timeline", "preferred_year"];

function validFormData(data) {
  return data && typeof data === "object"
    && FORM_FIELDS.every((field) => typeof data[field] === "string" && data[field].trim().length > 0 && data[field].length <= 300)
    && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)
    && /^\+\d{7,15}$/.test(data.phone);
}

export async function GET(request) {
  const headers = { "Cache-Control": "private, no-store" };
  try {
    if (!hasAdminSession(request)) {
      return Response.json({ error: "Sign in to the admin panel." }, { status: 401, headers });
    }

    const page = Number(new URL(request.url).searchParams.get("page") ?? 1);
    if (!Number.isSafeInteger(page) || page < 1 || page > 1000000) {
      return Response.json({ error: "Invalid bookings page." }, { status: 400, headers });
    }

    const pageSize = 25;
    const database = await getDatabase();
    const bookings = await database.collection("bookings")
      .find({}, {
        projection: Object.fromEntries([
          ...FORM_FIELDS, "date", "preferred_time", "slot_time", "status", "created_at",
        ].map((field) => [field, 1])),
      })
      .sort({ _id: -1 })
      .skip((page - 1) * pageSize)
      .limit(pageSize + 1)
      .toArray();

    return Response.json({ bookings: bookings.slice(0, pageSize), hasMore: bookings.length > pageSize }, { headers });
  } catch (error) {
    console.error("Admin bookings read failed:", error.name);
    return Response.json({ error: "Could not load counselling requests." }, { status: 503, headers });
  }
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { booking, selectedSlot, date } = body || {};
  if (!validFormData(booking) || !validDate(date) || !selectedSlot || typeof selectedSlot !== "object") {
    return Response.json({ error: "Enter valid consultation details and choose a time." }, { status: 400 });
  }

  try {
    const database = await getDatabase();
    const bookings = database.collection("bookings");
    const formData = Object.fromEntries(FORM_FIELDS.map((field) => [field, booking[field].trim()]));

    if (selectedSlot.requested === true) {
      if (!validTime(selectedSlot.time)) {
        return Response.json({ error: "Choose a valid preferred time." }, { status: 400 });
      }
      const bookingDocument = {
        ...formData,
        date,
        preferred_time: selectedSlot.time,
        time_zone: "Asia/Kolkata",
        status: "pending",
        created_at: new Date().toISOString(),
      };
      const { insertedId } = await bookings.insertOne(bookingDocument);
      await sendBookingNotification(insertedId, bookingDocument);
      return Response.json({ booked: true, requested: true }, { status: 201 });
    }

    if (typeof selectedSlot.id !== "string" || !validTime(selectedSlot.time)) {
      return Response.json({ error: "Choose a valid available slot." }, { status: 400 });
    }

    const slot = await database.collection("slots").findOne({ _id: selectedSlot.id });
    if (!slot || slot.status === "booked" || slot.time !== selectedSlot.time) {
      return Response.json({ error: "This consultation slot is no longer available." }, { status: 409 });
    }

    await bookings.createIndex(
      { date: 1, slot_time: 1 },
      {
        name: "unique_date_slot_time",
        unique: true,
        partialFilterExpression: { slot_time: { $type: "string" } },
      },
    );
    const bookingDocument = {
      ...formData,
      slot_id: selectedSlot.id,
      slot_time: selectedSlot.time,
      date,
      created_at: new Date().toISOString(),
    };
    const { insertedId } = await bookings.insertOne(bookingDocument);
    await sendBookingNotification(insertedId, bookingDocument);
    return Response.json({ booked: true, requested: false }, { status: 201 });
  } catch (error) {
    if (error.code === 11000) {
      return Response.json({ error: "Sorry, this slot was just booked by someone else for this date." }, { status: 409 });
    }
    console.error("Booking creation failed:", error);
    return Response.json({ error: "Booking could not be saved. Please try again later." }, { status: 503 });
  }
}
