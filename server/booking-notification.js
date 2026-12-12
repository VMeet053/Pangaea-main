import { sendFormNotification } from "./form-notification.js";

export async function sendBookingNotification(bookingId, booking) {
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
  await sendFormNotification({
    fields,
    caption: "Counselling details",
    subject: booking.preferred_time ? "New counselling request" : "New counselling booking",
    replyTo: booking.email,
    idempotencyKey: "counselling-booking/" + bookingId,
  });
}
