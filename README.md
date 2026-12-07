# Pangaea
React
"# Pangaea-main" 
"# Pangaea-main" 

## Vercel MongoDB health check

The `/api/health` endpoint pings MongoDB Atlas. In the Vercel project settings,
add `MONGODB_URI` as an environment variable for each environment that should
use the check (Production, Preview, and/or Development). Use the Atlas
connection string as the value and keep it out of source control.

- `200 {"mongodb":"connected"}` means the database is reachable.
- `503 {"mongodb":"not_configured"}` means `MONGODB_URI` is missing.
- `503 {"mongodb":"unavailable"}` means the connection or ping failed. Check
  the Vercel function logs and the Atlas network access list.

## Cloudinary media uploads

The admin editor uploads images and PDFs to Cloudinary. Copy `.env.example` to
`.env` for local development and set `VITE_CLOUDINARY_CLOUD_NAME` and
`VITE_CLOUDINARY_UPLOAD_PRESET`. Add the same variables to the Vercel project
environment and redeploy. Configure the unsigned preset to accept image formats
and PDF, and limit uploads to 10 MB. Do not expose a Cloudinary API secret in
the frontend. Existing files in `public/assets` remain local until migrated.
