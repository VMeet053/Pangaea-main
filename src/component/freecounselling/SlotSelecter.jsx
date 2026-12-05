import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useSiteContent } from "../../cms/SiteContent";
import { requestJson } from "../../utils/api";
import "./FreeCounselling.css";

function SlotSelector({ selectedSlot, setSelectedSlot, selectedDate, setSelectedDate, showDatePicker = false }) {
  const { pathname } = useLocation();
  const pageContent = useSiteContent(pathname === "/free-counselling" ? "free-counselling" : "home");
  const heading = pathname === "/free-counselling" ? pageContent.slotHeading : pageContent.freeCounselling.slotHeading;
  const [slots, setSlots] = useState([]);
  const [bookedTimes, setBookedTimes] = useState([]);

  const [availability, setAvailability] = useState(null);
  const isLoading = !!selectedDate && availability?.date !== selectedDate;
  const failed = !isLoading && availability?.failed;
  const hasSlots = !isLoading && !failed && slots.length > 0;

  useEffect(() => {
    if (!selectedDate) return;
    let active = true;

    const query = new URLSearchParams({ date: selectedDate });
    requestJson(`/api/booking-slots?${query}`)
      .then(({ slots: nextSlots, bookedSlotIds }) => {
        if (!active) return;
        setSlots(nextSlots);
        setBookedTimes(bookedSlotIds);
        setAvailability({ date: selectedDate });
      })
      .catch((error) => {
        if (active) setAvailability({ date: selectedDate, failed: true, error: error.message });
      });

    return () => { active = false; };
  }, [selectedDate]);
  return (
    <div className="slot-selector-container" style={{ width: "100%" }}>
      <h3 className="slot-heading">{heading}</h3>
      <div className="slot-fields">
      {showDatePicker && (
        <label className="slot-date-field">
          <span>Consultation date</span>
          <input
            type="date" aria-label="Consultation date"
            className="date-picker-input"
            value={selectedDate}
            onChange={(e) => {
              setSelectedDate(e.target.value);
              setSelectedSlot(null);
            }}
            min={new Date().toLocaleDateString('en-CA')}
          />
        </label>
      )}
      {isLoading && <p className="slot-message" role="status">Checking available times…</p>}
      {failed && <p className="slot-message" role="alert">{availability.error || "Could not load consultation availability."}</p>}
      {selectedDate && !isLoading && !failed && !hasSlots && (
        <div className="preferred-slot">
          <label htmlFor="preferred-consultation-time">Preferred time (IST)</label>
          <input
            id="preferred-consultation-time"
            className="date-picker-input"
            type="time"
            value={selectedSlot?.requested ? selectedSlot.time : ""}
            onChange={(event) => {
              const time = event.target.value;
              setSelectedSlot(time ? { time, requested: true } : null);
            }}
          />
          <p className="slot-message">Our team will confirm your appointment time.</p>
        </div>
      )}
      </div>
      <div className="slot-booking">
        {selectedDate && hasSlots && slots.map((slot) => {
          const isSlotBooked = bookedTimes.includes(slot.id) || slot.status === "booked";
          let btnClass = "slot-btn";
          if (isSlotBooked) btnClass += " booked";
          else if (selectedSlot?.id === slot.id) btnClass += " selected";
          else btnClass += " available";

          return (
            <button
              key={slot.id} type="button" aria-pressed={selectedSlot?.id === slot.id}
              disabled={isSlotBooked}
              className={btnClass}
              onClick={() => setSelectedSlot(slot)}
            >
              {slot.time}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default SlotSelector;


