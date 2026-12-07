# Website admin and MongoDB setup

The admin panel is available at `/admin`. It uses a server-verified admin ID/password and a signed, HTTP-only session cookie. Credentials are never bundled into the browser.

## Vercel environment variables

Set these variables for the Vercel project and redeploy:

- `ADMIN_LOGIN_ID`: the admin username/ID.
- `ADMIN_LOGIN_PASSWORD`: a long, unique admin password.
- `ADMIN_SESSION_SECRET`: a randomly generated secret with at least 32 characters. Generate one with `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"`.
- `MONGODB_URI`: the MongoDB connection string, including the database name.
- `VITE_CLOUDINARY_CLOUD_NAME` and `VITE_CLOUDINARY_UPLOAD_PRESET`: needed for image and PDF uploads.

Never use `VITE_` on admin credentials, and never commit real environment values. Admin sessions expire after eight hours.

## MongoDB collections

The server uses the database named in `MONGODB_URI` and these collections:

- `siteContent`: CMS documents, with each document ID stored as `_id`.
- `slots`: consultation slots, with each slot ID stored as `_id` and fields such as `time` and `status`.
- `bookings`: consultation requests/bookings. Confirmed slots are protected against duplicate bookings for the same date and time.

## Move existing data before disconnecting Firebase

This code no longer connects to Firebase. Export the existing `siteContent`, `slots`, and `bookings` records to JSON and import them into MongoDB before relying on the replacement APIs. Preserve each Firestore document ID as MongoDB `_id`; retain fields such as `date`, `slot_id`, `slot_time`, `time`, and `status`. The import file must have this shape:

```json
{
  "siteContent": [{ "_id": "home", "title": "..." }],
  "slots": [{ "_id": "slot-id", "time": "10:00", "status": "available" }],
  "bookings": [{ "_id": "booking-id", "date": "2026-12-05", "slot_time": "10:00" }]
}
```

Set `MONGODB_URI` in a local `.env`, then run `node --env-file=.env scripts/import-mongo-json.js firestore-export.json`. Import is repeatable and updates matching IDs without deleting other MongoDB records. Back up both databases and verify imported CMS pages, slots, and bookings before disconnecting Firebase or deleting its data.

Public website content reads use `/api/site-content`; the admin uses protected `/api/admin-*` routes. Booking availability and submissions use `/api/booking-slots` and `/api/bookings`.

## Cloudinary image uploads

Create an unsigned upload preset restricted to image formats and PDF, with a 10 MB maximum file size and a `pangaea/site-content` folder. Configure the two `VITE_CLOUDINARY_*` variables in Vercel. Images upload using Cloudinary's `image` resource and PDFs use its `raw` resource. The unsigned preset is public, so restrict formats and file size in Cloudinary.
