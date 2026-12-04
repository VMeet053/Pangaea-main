import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import "./Contact.css";
import { MapPin as FaMapMarkerAlt, Phone as FaPhoneAlt, Mail as FaEnvelope } from "lucide-react";
import emailjs from "emailjs-com";
import { EMAILJS_CONFIG } from "../../utils/emailConfig";
import { useSiteContent } from "../../cms/SiteContent";

// 1. Define Validation Schema
const schema = yup.object().shape({
  fname: yup.string().required("First name is required"),
  lname: yup.string().required("Last name is required"),
  email: yup.string().email("Invalid email address").required("Email is required"),
  phone: yup
    .string()
    .matches(/^\+\d{7,15}$/, "Enter a valid phone number with country code (e.g., +919876543210)")
    .required("Phone number is required"),
  time_slot: yup.string().required("Please select a contact time"),
  message: yup.string().required("Message is required").min(10, "Message too short"),
});

const Contact = () => {
  const content = useSiteContent("contact");

  // 2. Initialize Hook Form
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: { time_slot: "" },
  });


  const onSubmit = (data) => {
    // ✅ EMAIL SEND
    const emailPayload = {
      name: `${data.fname} ${data.lname}`,
      email: data.email,
      phone: data.phone,
      form_type: "Contact Us",
      message: data.message,
      time: data.time_slot
    };

    emailjs
      .send(EMAILJS_CONFIG.SERVICE_ID, EMAILJS_CONFIG.TEMPLATE_ID, emailPayload, EMAILJS_CONFIG.PUBLIC_KEY)
      .then(
        () => {
          alert("Message Sent Automatically ✅");
          reset();
        },
        (err) => {
          console.error(err);
          alert("Message saved. But failed to auto-send email ❌ (Check EmailJS keys in config)");
        },
      );
  };

  const times = content.timeSlots;

  return (
    <section className="contact-section">
      <div className="contact-container">
        {/* LEFT INFO */}
        <div className="contact-info">
          <h1>{content.title}</h1>
          <div className="info-box">
            <div className="icon-wrap">
              <FaMapMarkerAlt />
            </div>
            <div className="info-text">
              <h2>{content.officeTitle}</h2>
              <p style={{ whiteSpace: "pre-line" }}>{content.officeAddress}</p>
            </div>
          </div>

          <div className="info-box">
            <div className="icon-wrap">
              <FaPhoneAlt />
            </div>
            <div className="info-text">
              <h2>{content.phoneTitle}</h2>
              <p className="contact-phone-links">
                {content.phones.split(/\r?\n/).map(phone => phone.trim()).filter(Boolean).map((phone, index) => (
                  <a key={index} href={"tel:" + phone.replace(/[^+\d]/g, "")}>{phone}</a>
                ))}
              </p>
            </div>
          </div>

          <div className="info-box">
            <div className="icon-wrap">
              <FaEnvelope />
            </div>
            <div className="info-text">
              <h2>{content.emailTitle}</h2>
              <p><a href={"mailto:" + content.email}>{content.email}</a></p>
            </div>
          </div>
        </div>

        {/* RIGHT FORM */}
        <form className="contact-form" onSubmit={handleSubmit(onSubmit)}>
          <h2>{content.formTitle}</h2>

          <div className="form-row">
            <div>
              <input
                {...register("fname")}
                aria-label={content.formLabels.firstName} placeholder={content.formLabels.firstName}
                style={{ borderColor: errors.fname ? "#e63946" : "" }}
              />
              {errors.fname && <span className="error">{errors.fname.message}</span>}
            </div>
            <div>
              <input
                {...register("lname")}
                aria-label={content.formLabels.lastName} placeholder={content.formLabels.lastName}
                style={{ borderColor: errors.lname ? "#e63946" : "" }}
              />
              {errors.lname && <span className="error">{errors.lname.message}</span>}
            </div>
          </div>

          <div className="form-row">
            <div>
              <input
                type="email"
                {...register("email")}
                aria-label={content.formLabels.email} placeholder={content.formLabels.email}
                style={{ borderColor: errors.email ? "#e63946" : "" }}
              />
              {errors.email && <span className="error">{errors.email.message}</span>}
            </div>
            <div>
              <input
                type="tel" {...register("phone")}
                aria-label={content.formLabels.phone} placeholder={content.formLabels.phone}
                style={{ borderColor: errors.phone ? "#e63946" : "" }}
              />
              {errors.phone && <span className="error">{errors.phone.message}</span>}
            </div>
          </div>

          <div className="contact-time">
            <select {...register("time_slot")} aria-label={content.formLabels.contactTime} aria-invalid={Boolean(errors.time_slot)}>
              <option value="" disabled>{content.formLabels.contactTime}</option>
              {times.map(time => <option key={time}>{time}</option>)}
            </select>
            {errors.time_slot && <span className="error">{errors.time_slot.message}</span>}
          </div>

          <div style={{ marginBottom: "22px" }}>
            <textarea
              {...register("message")}
              aria-label={content.formLabels.message} placeholder={content.formLabels.message}
              style={{ borderColor: errors.message ? "#e63946" : "", marginBottom: "5px" }}
            ></textarea>
            {errors.message && <span className="error">{errors.message.message}</span>}
          </div>

          <button type="submit">{content.submitLabel}</button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
