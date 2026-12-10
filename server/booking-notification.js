import process from "node:process";

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll(String.fromCharCode(34), "&quot;")
    .replaceAll(String.fromCharCode(39), "&#39;");
}

export async function sendBookingNotification(bookingId, booking) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.RESEND_FROM_EMAIL?.trim();
  if (!apiKey || !from) {
    console.error("Counselling notification skipped: Resend is not configured.");
    return;
  }

  const fields = [
    ["Name", [booking.first_name, booking.last_name].join(" ")],
    ["Email", booking.email],
    ["Phone", booking.phone],
    ["Study destination", booking.study_destination],
    ["Study timeline", booking.study_timeline],
    ["Preferred year", booking.preferred_year],
    ["Consultation date", booking.date],
    [booking.preferred_time ? "Preferred time" : "Booked time", (booking.preferred_time ?? booking.slot_time) + " IST"],
  ];
  const text = fields.map(([label, value]) => label + ": " + value).join("\n");
  const rows = fields.map(([label, value]) =>
    "<tr>" +
    "<th scope=\"row\" style=\"text-align:left;background:#f1f5f9;padding:10px;border:1px solid #cbd5e1;\">" + label + "</th>" +
    "<td style=\"padding:10px;border:1px solid #cbd5e1;overflow-wrap:anywhere;\">" + escapeHtml(value) + "</td>" +
    "</tr>",
  ).join("");
  const html = "<table style=\"width:100%;max-width:640px;border-collapse:collapse;font-family:Arial,sans-serif;color:#102952;\">"
    + "<caption style=\"text-align:left;font-size:18px;font-weight:bold;padding:0 0 12px;\">Counselling details</caption>"
    + "<tbody>" + rows + "</tbody></table>";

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
        html,
      }),
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) console.error("Resend counselling notification failed:", response.status);
  } catch {
    console.error("Resend counselling notification request failed.");
  }
}
