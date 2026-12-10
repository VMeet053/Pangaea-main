import { useEffect, useState } from "react";
import { requestJson } from "../utils/api";

export default function AdminBookings({ onSessionExpired }) {
  const [page, setPage] = useState(1);
  const [reload, setReload] = useState(0);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    requestJson("/api/bookings?page=" + page, { signal: controller.signal })
      .then((data) => {
        if (!controller.signal.aborted) setResult(data);
      })
      .catch((failure) => {
        if (controller.signal.aborted) return;
        if (failure.status === 401) onSessionExpired();
        else setError(failure instanceof TypeError ? "Could not reach the server. Try refreshing." : failure.message);
      });
    return () => controller.abort();
  }, [onSessionExpired, page, reload]);

  function loadPage(nextPage) {
    setResult(null);
    setError("");
    setPage(nextPage);
    setReload((value) => value + 1);
  }

  return (
    <main className="admin-main">
      <header className="admin-topbar">
        <span className="admin-breadcrumb">Counselling requests</span>
        <button type="button" className="admin-primary-button" onClick={() => loadPage(1)}>Refresh</button>
      </header>
      <div className="admin-editor-wrap">
        <div className="admin-page-title-row"><h1>Counselling requests</h1></div>
        {error && <p className="admin-notice error" role="alert">{error}</p>}
        {!result && !error && <p role="status">Loading counselling requests…</p>}
        {result && (
          <div className="admin-content-card">
            {result.bookings.length === 0 ? (
              <div className="admin-content-card-head">No counselling requests found.</div>
            ) : (
              <div className="admin-bookings-scroll">
                <table className="admin-bookings-table">
                  <thead><tr><th scope="col">Student</th><th scope="col">Contact</th><th scope="col">Study plans</th><th scope="col">Consultation (IST)</th></tr></thead>
                  <tbody>
                    {result.bookings.map((booking) => (
                      <tr key={booking._id}>
                        <td>{[booking.first_name, booking.last_name].filter(Boolean).join(" ") || "—"}</td>
                        <td><div>{booking.email}</div><div>{booking.phone}</div></td>
                        <td><div>{booking.study_destination}</div><div>{[booking.study_timeline, booking.preferred_year].filter(Boolean).join(" · ")}</div></td>
                        <td><div>{booking.date} {booking.preferred_time || booking.slot_time}</div><div>{booking.status || (booking.preferred_time ? "pending" : "booked")}</div></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {(page > 1 || result.hasMore) && (
              <div className="admin-content-card-head">
                <button type="button" className="admin-primary-button" disabled={page === 1} onClick={() => loadPage(page - 1)}>Previous</button>
                <span>Page {page}</span>
                <button type="button" className="admin-primary-button" disabled={!result.hasMore} onClick={() => loadPage(page + 1)}>Next</button>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
