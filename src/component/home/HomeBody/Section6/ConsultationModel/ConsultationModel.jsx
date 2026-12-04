import React, { useState } from "react";
import "./consultationModel.css";
import { useSiteContent } from "../../../../../cms/SiteContent";
import SlotSelector from "../../../../freecounselling/SlotSelecter";
import BookingForm from "../../../../freecounselling/Booking";

const ConsultationModal = ({ isOpen, onClose }) => {
  const { consultationQuestions: questionsData, consultation } = useSiteContent("home");
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [userAnswers, setUserAnswers] = useState({});
  const [isComplete, setIsComplete] = useState(false);
  const [showBookingFlow, setShowBookingFlow] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date().toLocaleDateString('en-CA'));
  const [selectedSlot, setSelectedSlot] = useState(null);

  const handleOpen = () => {
    setCurrentQuestion(questionsData[0]);
    setUserAnswers({});
    setIsComplete(false);
    setShowBookingFlow(false);
    setSelectedSlot(null);
  };

  const handleAnswer = (answer) => {
    // Store user answer
    const newAnswers = {
      ...userAnswers,
      [currentQuestion.id]: answer.text
    };
    setUserAnswers(newAnswers);

    // Check if this is the final question
    if (currentQuestion.final) {
      setIsComplete(true);
      return;
    }

    // Go to next question
    if (answer.nextQuestion) {
      const nextQ = questionsData.find(q => q.id === answer.nextQuestion);
      setCurrentQuestion(nextQ);
    }
  };

  const handleClose = () => {
    setCurrentQuestion(null);
    setIsComplete(false);
    setShowBookingFlow(false);
    setSelectedSlot(null);
    onClose();
  };

  if (!isOpen && !currentQuestion) return null;

  return (
    <div className="consultation-overlay">
      <div className="consultation-modal">
        <button className="close-btn" onClick={handleClose}>✕</button>

        {!currentQuestion && !isComplete && (
          <div className="modal-content">
            <h2>{consultation.title}</h2>
            <p>{consultation.description}</p>
            <button className="start-btn" onClick={handleOpen}>
              {consultation.startLabel}
            </button>
          </div>
        )}

        {currentQuestion && !isComplete && (
          <div className="modal-content">
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${(currentQuestion.id / questionsData.length) * 100}%` }}
              ></div>
            </div>

            <h2>{currentQuestion.question}</h2>

            <div className="answers-list">
              {currentQuestion.answers.map((answer) => (
                <button
                  key={answer.id}
                  className="answer-btn"
                  onClick={() => handleAnswer(answer)}
                >
                  {answer.text}
                </button>
              ))}
            </div>
          </div>
        )}

        {isComplete && (
          <div className="modal-content success">
            {!showBookingFlow ? (
              <>
                <h2>{consultation.thanksTitle}</h2>
                <p>{consultation.thanksDescription}</p>
                <div className="answers-summary">
                  {Object.values(userAnswers).map((answer, idx) => (
                    <p key={idx}>✓ {answer}</p>
                  ))}
                </div>
                <button className="contact-btn" onClick={() => setShowBookingFlow(true)}>
                  {consultation.bookLabel}
                </button>
                <button className="close-final-btn" onClick={handleClose}>
                  {consultation.closeLabel}
                </button>
              </>
            ) : (
              <div className="booking-integration" style={{ textAlign: "left" }}>
                <SlotSelector
                  selectedSlot={selectedSlot}
                  setSelectedSlot={setSelectedSlot}
                  selectedDate={selectedDate}
                  setSelectedDate={setSelectedDate}
                  showDatePicker={true}
                />
                {selectedSlot && (
                  <div style={{ marginTop: "30px" }}>
                    <BookingForm
                      selectedSlot={selectedSlot}
                      selectedDate={selectedDate}
                      insideModal={true}
                    />
                  </div>
                )}
                <button
                  className="close-final-btn"
                  onClick={() => setShowBookingFlow(false)}
                  style={{ marginTop: "20px" }}
                >
                  {consultation.backLabel}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ConsultationModal;
