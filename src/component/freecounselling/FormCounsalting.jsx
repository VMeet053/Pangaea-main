import React, { useState } from 'react'
import SlotSelector from './SlotSelecter'
import BookingForm from './Booking'

const FormCounsalting = ({ panelImage } = {}) => {
    const [selectedSlot, setSelectedSlot] = useState(null);
    const [selectedDate, setSelectedDate] = useState(new Date().toLocaleDateString('en-CA')); // YYYY-MM-DD local format
    const slotSelector = (
        <SlotSelector
                selectedSlot={selectedSlot}
                setSelectedSlot={setSelectedSlot}
                selectedDate={selectedDate}
                setSelectedDate={setSelectedDate}
                showDatePicker={true}
            />
    );

    return (
        <>
            {panelImage ? (
                <div className="consultation-photo-panel">
                    {slotSelector}
                    <div className="consultation-photo-frame">
                        <img src={panelImage} alt="" loading="lazy" />
                    </div>
                </div>
            ) : slotSelector}
            <BookingForm selectedSlot={selectedSlot} selectedDate={selectedDate} />
        </>
    );
}

export default FormCounsalting

