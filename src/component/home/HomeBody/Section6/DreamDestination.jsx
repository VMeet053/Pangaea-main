import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import ConsultationModal from "./ConsultationModel/ConsultationModel";
import { useSiteContent } from "../../../../cms/SiteContent";
import "./DreamDestination.css";

export default function DreamDestination() {
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [entered, setEntered] = useState(false);
  const { dream } = useSiteContent("home");
  const steps = useRef(null);

  useEffect(() => {
    if (!window.IntersectionObserver) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setEntered(true);
      observer.disconnect();
    }, { threshold: 0.15 });
    observer.observe(steps.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="study-journey" className="dream-roadmap" aria-labelledby="study-journey-title">
      <div className="agency-inner">
        <header className="dream-roadmap-heading">
          <h2 id="study-journey-title">{dream.title}</h2>
          <button type="button" onClick={() => setIsConsultationOpen(true)}>
            {dream.buttonLabel} <ArrowRight size={16} aria-hidden="true" />
          </button>
        </header>
        <ol ref={steps} className={`dream-numbered-steps${entered ? " dream-numbered-steps-entered" : ""}`} role="list">
          {dream.steps.map((step, index) => (
            <li key={step.id} style={{ "--step-delay": `${Math.min(index, 5) * 85}ms` }}>
              <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </li>
          ))}
        </ol>
      </div>
      <ConsultationModal isOpen={isConsultationOpen} onClose={() => setIsConsultationOpen(false)} />
    </section>
  );
}
