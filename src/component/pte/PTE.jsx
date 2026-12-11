import React, { useState } from "react";
import { BookOpen, Headphones, Mic, PenLine, Plus } from "lucide-react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import "./PTE.css";
import emailjs from "emailjs-com";
import { EMAILJS_CONFIG } from "../../utils/emailConfig";
import { useSiteContent } from "../../cms/SiteContent";

const schema = yup.object({
  name: yup.string().required("Name is required"),
  email: yup.string().email("Invalid email address").required("Email is required"),
  phone: yup.string().required("Phone number is required")
    .matches(/^\+\d{7,15}$/, "Enter a phone number with country code (e.g., +919000000000)"),
  location: yup.string().required("Location is required"),
  message: yup.string().optional(),
});

const skills = [
  { label: "Speaking", Icon: Mic },
  { label: "Writing", Icon: PenLine },
  { label: "Reading", Icon: BookOpen },
  { label: "Listening", Icon: Headphones },
];

const fields = [
  { name: "name", label: "Full name", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "phone", label: "Mobile number", type: "tel", autoComplete: "tel" },
  { name: "location", label: "Location", autoComplete: "address-level2" },
  { name: "message", label: "Message (optional)" },
];

export default function PTE() {
  const content = useSiteContent("pte");
  const heroImage = ["/assets/Img/pte/pte-footer.png", "/assets/Img/pte/pte-study-illustration.png"].includes(content.image)
    ? "/assets/Img/pte/pte-study-illustration.webp"
    : content.image;
  const isDefaultHero = heroImage === "/assets/Img/pte/pte-study-illustration.webp";
  const [feedback, setFeedback] = useState(null);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm({
    resolver: yupResolver(schema),
  });

  async function onSubmit(data) {
    setFeedback(null);
    try {
      await emailjs.send(
        EMAILJS_CONFIG.SERVICE_ID,
        EMAILJS_CONFIG.TEMPLATE_ID,
        { ...data, form_type: "PTE Registration" },
        EMAILJS_CONFIG.PUBLIC_KEY,
      );
      reset();
      setFeedback({ message: "Your registration has been sent." });
    } catch {
      setFeedback({ error: true, message: "We couldn’t send your registration. Please try again." });
    }
  }

  return (
    <main className="pte-studio">
      <header className="pte-hero">
        <div className="pte-hero-copy">
          <h1>Prepare for <em>{content.title}.</em></h1>
          <p>{content.intro}</p>
          <a className="pte-primary" href="#pte-registration">{content.formTitle}</a>
        </div>
        {heroImage && (
          <div className="pte-hero-visual">
            <img
              src={heroImage} alt="" fetchPriority="high" decoding="async"
              width={isDefaultHero ? 1024 : undefined} height={isDefaultHero ? 949 : undefined}
            />
          </div>
        )}
      </header>

      <section className="pte-skills" aria-labelledby="pte-skills-title">
        <h2 id="pte-skills-title">English skills covered</h2>
        <ul>
          {skills.map(({ label, Icon }) => (
            <li key={label}><Icon aria-hidden="true" size={21} /><span>{label}</span></li>
          ))}
        </ul>
      </section>

      <div className="pte-details">
        <section className="pte-guide" aria-labelledby="pte-guide-title">
          <h2 id="pte-guide-title">About PTE Academic</h2>
          {content.info.map((item, index) => (
            <details key={`${item.title}-${index}`} open={index === 0}>
              <summary>{item.title}<Plus size={18} aria-hidden="true" /></summary>
              <p>{item.description}</p>
            </details>
          ))}
        </section>

        <section className="pte-registration" id="pte-registration" aria-labelledby="pte-registration-title">
          <h2 id="pte-registration-title">{content.formTitle}</h2>
          <p className="pte-course-name">{content.courseLabel} <strong>{content.title}</strong></p>
          <form className="pte-register-form" onSubmit={handleSubmit(onSubmit)} noValidate>
            {fields.map(({ name, label, type, autoComplete }) => {
              const error = errors[name];
              const attributes = {
                ...register(name),
                id: `pte-${name}`,
                placeholder: content.formPlaceholders[name]?.replace(/\*$/, ""),
                "aria-invalid": error ? true : undefined,
                "aria-describedby": error ? `pte-${name}-error` : undefined,
                required: name !== "message",
              };
              return (
                <div className={name === "message" ? "pte-form-wide" : undefined} key={name}>
                  <label htmlFor={attributes.id}>{label}</label>
                  {name === "message" ? <textarea {...attributes} rows={3} /> : <input {...attributes} type={type || "text"} autoComplete={autoComplete} />}
                  {error && <p className="pte-form-error" id={`pte-${name}-error`}>{error.message}</p>}
                </div>
              );
            })}
            <button className="pte-primary pte-form-wide" type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Sending…" : content.submitLabel}
            </button>
            {feedback && <p className={`pte-form-wide ${feedback.error ? "pte-form-error" : "pte-form-success"}`} role={feedback.error ? "alert" : "status"}>{feedback.message}</p>}
          </form>
        </section>
      </div>
    </main>
  );
}
