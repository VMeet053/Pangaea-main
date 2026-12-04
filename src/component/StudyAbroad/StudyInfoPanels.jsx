import { useState } from "react";
import { useSiteContent } from "../../cms/SiteContent";
import "./StudyInfoPanels.css";

const groups = [
  { id: "study", label: "Study details", fields: ["study_options", "types_of_courses", "popular_fields", "top_universities", "popular_countries", "eligibility", "english_requirements", "english_language_requirement", "admission_checklist"] },
  { id: "costs", label: "Costs & Scholarships", fields: ["costs", "scholarships"] },
  { id: "future", label: "Visa & Future", fields: ["work_rights", "pr_options", "intakes", "application_timeline", "student_visa_process"] },
];

const pretty = (text) => String(text).replace(/_/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2").replace(/^./, (char) => char.toUpperCase());

function ContentValue({ value }) {
  if (Array.isArray(value)) {
    if (value.every((item) => typeof item !== "object" || item === null)) return <ul className="study-info-list">{value.map((item, index) => <li key={index}>{String(item)}</li>)}</ul>;
    return <div className="study-info-nested">{value.map((item, index) => <div className="study-info-nested-item" key={index}>{typeof item === "object" ? <ContentObject value={item} /> : String(item)}</div>)}</div>;
  }
  if (value && typeof value === "object") return <ContentObject value={value} />;
  return <p className="study-info-value">{String(value)}</p>;
}

function ContentObject({ value }) {
  return <dl className="study-info-dl">{Object.entries(value).map(([key, item]) => <div key={key}><dt>{pretty(key)}</dt><dd><ContentValue value={item} /></dd></div>)}</dl>;
}

export default function StudyInfoPanels({ pageId }) {
  const [activeId, setActiveId] = useState("study");
  const { data, labels } = useSiteContent(pageId);
  const country = Array.isArray(data.country) ? data.country[0] : data.country;
  if (!country) return null;
  const visibleGroups = groups.map((group) => ({ ...group, items: group.fields.filter((field) => country[field] !== undefined && country[field] !== null) })).filter((group) => group.items.length);
  const activeGroup = visibleGroups.find((group) => group.id === activeId) || visibleGroups[0];
  if (!activeGroup) return null;

  return (
    <section className="study-info-section">
      <div className="study-info-inner">
        <div className="study-info-heading"><span>Plan with confidence</span><h2>{labels.planningTitle} <strong>{country.name}</strong></h2></div>
        <div className="study-info-tabs" role="tablist" aria-label="Study planning details">
          {visibleGroups.map((group) => <button key={group.id} className={activeGroup.id === group.id ? "active" : ""} onClick={() => setActiveId(group.id)} role="tab" aria-selected={activeGroup.id === group.id}>
            {labels.tabs[group.id] || group.label}
          </button>)}
        </div>
        <div className="study-info-cards">
          {activeGroup.items.map((field) => <article className="study-info-card" key={field}><h3>{pretty(field)}</h3><ContentValue value={country[field]} /></article>)}
        </div>
      </div>
    </section>
  );
}
