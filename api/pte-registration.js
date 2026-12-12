import { sendFormNotification } from "../server/form-notification.js";

export async function POST(request) {
  const data = await request.json().catch(() => null);
  const { name, email, phone, location, message = "" } = data ?? {};
  const required = [name, email, phone, location];

  if (!required.every((value) => typeof value === "string" && value.trim() && value.length <= 300)
    || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    || !/^\+\d{7,15}$/.test(phone)
    || typeof message !== "string" || message.length > 3000) {
    return Response.json({ error: "Enter valid registration details." }, { status: 400 });
  }

  const sent = await sendFormNotification({
    fields: [
      ["Name", name.trim()],
      ["Email", email],
      ["Phone", phone],
      ["Location", location.trim()],
      ["Message", message.trim()],
    ],
    caption: "PTE registration",
    subject: "New PTE registration",
    replyTo: email,
  });

  return sent
    ? Response.json({ sent: true }, { status: 201 })
    : Response.json({ error: "Registration could not be sent. Please try again later." }, { status: 503 });
}
