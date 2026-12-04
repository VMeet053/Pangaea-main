import React, { useState } from "react";
import { useSiteContent } from "../../../../cms/SiteContent";
import { ChevronDown } from "lucide-react";
import FaqSchema from "./FaqSchema";
import "./faq.css";

const CountryFAQ = ({ countryName }) => {
  const [openId, setOpenId] = useState(null);
  const pageId = ({ Australia: "study-australia", Canada: "study-canada", UK: "study-uk", Europe: "study-europe", "New Zealand": "study-new-zealand", "United States": "study-united-states" })[countryName];
  const { data, labels } = useSiteContent(pageId);
  const selectedCountry = data.faqs;

  const toggle = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <>
      {/* ✅ SEO Schema */}
      {selectedCountry && <FaqSchema faqs={selectedCountry.faqs} />}

      {selectedCountry && (
        <section className="faq-section">
          <div className="faq-container">
            <h2 className="faq-title">{selectedCountry.country} – {labels.faqHeading}</h2>

            {selectedCountry.faqs.map((faq) => (
              <div key={faq.id} className="faq-item">
                <button className="faq-question1" onClick={() => toggle(faq.id)}>
                  {faq.question}
                  <span
                    className={`faq-icon ${openId === faq.id ? "rotate" : ""}`}
                  >
                    ▼
                  </span>
                </button>

                <div className={`faq-answer ${openId === faq.id ? "open" : ""}`}>
                  {faq.answer}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  );
};

export default CountryFAQ;
