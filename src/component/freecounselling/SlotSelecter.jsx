import React, { useEffect, useState } from "react";
import { collection, getDocs, query, orderBy, where } from "firebase/firestore";
import { db } from "../../firebase";
import { useLocation } from "react-router-dom";
import { useSiteContent } from "../../cms/SiteContent";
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

    const slotsQuery = query(collection(db, "slots"), orderBy("time", "asc"));
    const bookingsQuery = query(collection(db, "bookings"), where("date", "==", selectedDate));

    Promise.all([getDocs(slotsQuery), getDocs(bookingsQuery)])
      .then(([slotSnapshot, bookingSnapshot]) => {
        if (!active) return;
        setSlots(slotSnapshot.docs.map((doc) => ({ ...doc.data(), id: doc.id })));
        setBookedTimes(bookingSnapshot.docs.map((doc) => doc.data().slot_id));
        setAvailability({ date: selectedDate });
      })
      .catch(() => {
        if (active) setAvailability({ date: selectedDate, failed: true });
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
      {selectedDate && !isLoading && !hasSlots && (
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


