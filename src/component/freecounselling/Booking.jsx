import { useId, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useLocation } from "react-router-dom";
import { useSiteContent } from "../../cms/SiteContent";
import { requestJson } from "../../utils/api";

// 1. Define Validation Schema
const schema = yup.object().shape({
  first_name: yup.string().required("First name is required"),
  last_name: yup.string().required("Last name is required"),
  email: yup.string().email("Invalid email address").required("Email is required"),
  phone: yup
    .string()
    .matches(/^\+\d{7,15}$/, "Enter a valid phone number with country code (e.g., +919876543210)")
    .required("Phone number is required"),
  study_destination: yup.string().required("Preferred destination is required"),
  study_timeline: yup.string().required("Timeline is required"),
  preferred_year: yup.string().required("Preferred year is required"),
});

function BookingForm({ selectedSlot, selectedDate, insideModal = false }) {
  const { pathname } = useLocation();
  const pageContent = useSiteContent(pathname === "/free-counselling" ? "free-counselling" : "home");
  const copy = pathname === "/free-counselling" ? pageContent : pageContent.freeCounselling;
  const formCopy = copy.form;
  const yearId = useId();
  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 5 }, (_, index) => currentYear + index);
  const [feedback, setFeedback] = useState(null);
  // 2. Initialize Hook Form
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: { preferred_year: "" },
  });

  const onSubmit = async (data) => {
    setFeedback(null);
    if (!selectedSlot) {
      setFeedback({ error: true, message: "Please select a consultation time first." });
      return;
    }

    try {
      const result = await requestJson("/api/bookings", {
        method: "POST",
        body: JSON.stringify({ booking: data, selectedSlot, date: selectedDate }),
      });

      reset();
      setFeedback({ message: result.requested
        ? "Thank you! We received your request and will confirm your preferred time."
        : "Thank you! Your counselling booking is confirmed." });
    } catch (error) {
      setFeedback({ error: true, message: error instanceof TypeError
        ? "We could not reach the booking server. Please check your connection before submitting again."
        : error.message });
    }
  };

  const formContent = (
    <form className="counselling-form" onSubmit={handleSubmit(onSubmit, () => setFeedback(null))}>
      <div className="form-row">
        <div>
          <label>{formCopy.firstNameLabel}</label>
          <input
            {...register("first_name")}
            placeholder={formCopy.firstNamePlaceholder}
            style={{ width: "100%", borderColor: errors.first_name ? "#e63946" : "" }}
          />
          {errors.first_name && <span className="error-msg">{errors.first_name.message}</span>}
        </div>
        <div>
          <label>{formCopy.lastNameLabel}</label>
          <input
            {...register("last_name")}
            placeholder={formCopy.lastNamePlaceholder}
            style={{ width: "100%", borderColor: errors.last_name ? "#e63946" : "" }}
          />
          {errors.last_name && <span className="error-msg">{errors.last_name.message}</span>}
        </div>
      </div>

      <div className="form-row">
        <div>
          <label>{formCopy.emailLabel}</label>
          <input
            {...register("email")}
            placeholder={formCopy.emailPlaceholder}
            style={{ width: "100%", borderColor: errors.email ? "#e63946" : "" }}
          />
          {errors.email && <span className="error-msg">{errors.email.message}</span>}
        </div>
        <div>
          <label>{formCopy.phoneLabel}</label>
          <input
            {...register("phone")}
            placeholder={formCopy.phonePlaceholder}
            style={{ width: "100%", borderColor: errors.phone ? "#e63946" : "" }}
          />
          {errors.phone && <span className="error-msg">{errors.phone.message}</span>}
        </div>
      </div>

      <div className="form-row">
        <div>
          <label>{formCopy.destinationLabel}</label>
          <select
            {...register("study_destination")}
            style={{ width: "100%", borderColor: errors.study_destination ? "#e63946" : "", padding: "10px", borderRadius: "5px", border: "1px solid #ccc" }}
          >
            <option value="">{formCopy.destinationPrompt}</option>
            {formCopy.destinations.map((destination) => <option key={destination} value={destination}>{destination}</option>)}
          </select>
          {errors.study_destination && <span className="error-msg">{errors.study_destination.message}</span>}
        </div>
      </div>

      <div className="form-row">
        <div>
          <label>{formCopy.timelineLabel}</label>
          <select
            {...register("study_timeline")}
            style={{ width: "100%", borderColor: errors.study_timeline ? "#e63946" : "", padding: "10px", borderRadius: "5px", border: "1px solid #ccc" }}
          >
            <option value="">{formCopy.timelinePrompt}</option>
            {formCopy.timelines.map((timeline) => <option key={timeline} value={timeline}>{timeline}</option>)}
          </select>
          {errors.study_timeline && <span className="error-msg">{errors.study_timeline.message}</span>}
        </div>

        <div>
          <label htmlFor={yearId}>{formCopy.yearLabel}</label>
          <select
            {...register("preferred_year")}
            id={yearId}
            aria-invalid={Boolean(errors.preferred_year)}
            aria-describedby={errors.preferred_year ? yearId + "-error" : undefined}
            style={{ width: "100%", borderColor: errors.preferred_year ? "#e63946" : "" }}
          >
            <option value="" disabled>{formCopy.yearPlaceholder}</option>
            {years.map((year) => <option key={year} value={year}>{year}</option>)}
          </select>
          {errors.preferred_year && <span className="error-msg" id={yearId + "-error"}>{errors.preferred_year.message}</span>}
        </div>
      </div>

      <button type="submit" disabled={isSubmitting}>{isSubmitting ? "Submitting…" : formCopy.submitLabel}</button>
      {feedback && (
        <div className={feedback.error ? "booking-feedback booking-feedback-error" : "booking-feedback"} role={feedback.error ? "alert" : "status"}>
          {feedback.message}
        </div>
      )}
    </form>
  );

  if (insideModal) {
    return (
      <div className="counselling-box-mini">
        <h2 style={{ textAlign: "left", fontSize: "24px" }}>Schedule Your Session</h2>
        <p style={{ textAlign: "left" }}>Fill in your details to confirm your slot.</p>
        {formContent}
      </div>
    );
  }

  return (
    <>
      <section className="counselling-container">
        <div className="counselling-box">
          <h2>{copy.title}</h2>
          <p>
            {copy.description}
          </p>
          {formContent}
        </div>
      </section>
    </>
  );
}

export default BookingForm;

