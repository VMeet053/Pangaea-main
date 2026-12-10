import process from "node:process";

export async function sendBookingNotification(bookingId, booking) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.RESEND_FROM_EMAIL?.trim();
  if (!apiKey || !from) {
    console.error("Counselling notification skipped: Resend is not configured.");
    return;
  }

  const text = [
    "Name: " + [booking.first_name, booking.last_name].join(" "),
    "Email: " + booking.email,
    "Phone: " + booking.phone,
    "Study destination: " + booking.study_destination,
    "Study timeline: " + booking.study_timeline,
    "Preferred year: " + booking.preferred_year,
    "Consultation date: " + booking.date,
    (booking.preferred_time ? "Preferred time: " : "Booked time: ")
      + (booking.preferred_time ?? booking.slot_time) + " IST",
  ].join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: "Bearer " + apiKey,
        "Content-Type": "application/json",
        "Idempotency-Key": "counselling-booking/" + bookingId,
      },
      body: JSON.stringify({
        from,
        to: ["admin@pangaeapathways.com"],
        reply_to: booking.email,
        subject: booking.preferred_time ? "New counselling request" : "New counselling booking",
        text,
      }),
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) console.error("Resend counselling notification failed:", response.status);
  } catch {
    console.error("Resend counselling notification request failed.");
  }
}
