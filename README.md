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
