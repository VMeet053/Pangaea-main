import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { useSiteContent } from "../../../cms/SiteContent";

export default function CountryFAQ({ pageId }) {
  const id = useId();
  const [openIndex, setOpenIndex] = useState(null);
  const { data, labels } = useSiteContent(pageId);
  const country = data.faqs;
  if (!country?.faqs?.length) return null;

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: country.faqs.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };

  return (
    <section id="destination-faq" className="destination-faq" aria-labelledby={id + "-title"}>
      <script type="application/ld+json">{JSON.stringify(schema).replaceAll("<", "\\u003c")}</script>
      <header className="destination-faq-heading">
        <h2 id={id + "-title"}>{labels.faqHeading}</h2>
        <p>{country.country}</p>
      </header>
      <div className="destination-faq-list">
        {country.faqs.map((faq, index) => {
          const open = openIndex === index;
          const questionId = id + "-question-" + index;
          const answerId = id + "-answer-" + index;
          return (
            <article className="destination-faq-item" key={index}>
              <h3>
                <button
                  type="button" id={questionId} aria-expanded={open} aria-controls={answerId}
                  onClick={() => setOpenIndex((current) => current === index ? null : index)}
                >
                  {faq.question}
                  <ChevronDown size={20} aria-hidden="true" />
                </button>
              </h3>
              <div className="destination-faq-answer" id={answerId} aria-labelledby={questionId} aria-hidden={!open}>
                <div className="destination-faq-answer-content"><p>{faq.answer}</p></div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
