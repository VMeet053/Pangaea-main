export async function requestJson(path, options = {}) {
  const response = await fetch(path, {
    ...options,
    credentials: "same-origin",
    headers: {
      Accept: "application/json",
      ...(options.body ? { "Content-Type": "application/json" } : {}),
      ...options.headers,
    },
  });

  let payload;
  try {
    payload = await response.json();
  } catch {
    throw new Error(`The server returned an invalid response (HTTP ${response.status}). Check the Vercel API deployment.`);
  }

  if (!response.ok) {
    const error = new Error(payload.error || `Request failed (HTTP ${response.status}).`);
    error.status = response.status;
    throw error;
  }

  return payload;
}
