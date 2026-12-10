import { useId, useState } from "react";
import { BookOpen, Globe2, Wallet } from "lucide-react";
import { useSiteContent } from "../../cms/SiteContent";
import "./StudyInfoPanels.css";

const groups = [
  { id: "study", label: "Study details", icon: BookOpen, fields: ["study_options", "types_of_courses", "popular_fields", "top_universities", "popular_countries", "eligibility", "english_requirements", "english_language_requirement", "admission_checklist"] },
  { id: "costs", label: "Costs & Scholarships", icon: Wallet, fields: ["costs", "scholarships"] },
  { id: "future", label: "Visa & Future", icon: Globe2, fields: ["work_rights", "pr_options", "intakes", "application_timeline", "student_visa_process"] },
];

const pretty = (text) => String(text).replace(/_/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2").replace(/^./, (char) => char.toUpperCase());

function readableText(value) {
  return String(value ?? "")
    .replaceAll("\u00e2\u20ac\u2122", "\u2019")
    .replaceAll("\u00e2\u20ac\u201c", "\u2013")
    .replaceAll("\u00c2\u00a3", "\u00a3");
}

function ContentValue({ value }) {
  if (Array.isArray(value)) {
    if (value.every((item) => typeof item !== "object" || item === null)) return <ul className="study-info-list">{value.map((item, index) => <li key={index}>{readableText(item)}</li>)}</ul>;
    return <div className="study-info-nested">{value.map((item, index) => <div className="study-info-nested-item" key={index}>{item && typeof item === "object" ? <ContentObject value={item} /> : readableText(item)}</div>)}</div>;
  }
  if (value && typeof value === "object") return <ContentObject value={value} />;
  return <p className="study-info-value">{readableText(value)}</p>;
}

function ContentObject({ value }) {
  return <dl className="study-info-dl">{Object.entries(value).map(([key, item]) => <div key={key}><dt>{pretty(key)}</dt><dd><ContentValue value={item} /></dd></div>)}</dl>;
}

export default function StudyInfoPanels({ pageId }) {
  const id = useId();
  const [activeId, setActiveId] = useState("study");
  const { data, labels } = useSiteContent(pageId);
  const country = Array.isArray(data.country) ? data.country[0] : data.country;
  if (!country) return null;
  const visibleGroups = groups.map((group) => ({ ...group, items: group.fields.filter((field) => country[field] !== undefined && country[field] !== null) })).filter((group) => group.items.length);
  const activeGroup = visibleGroups.find((group) => group.id === activeId) || visibleGroups[0];
  if (!activeGroup) return null;

  function navigateTabs(event, index) {
    const last = visibleGroups.length - 1;
    let next;
    switch (event.key) {
      case "ArrowLeft": next = index === 0 ? last : index - 1; break;
      case "ArrowRight": next = index === last ? 0 : index + 1; break;
      case "Home": next = 0; break;
      case "End": next = last; break;
      default: return;
    }
    event.preventDefault();
    const nextId = visibleGroups[next].id;
    setActiveId(nextId);
    document.getElementById(id + "-tab-" + nextId)?.focus();
  }

  return (
    <section className="study-info-section" aria-labelledby={id + "-title"}>
      <div className="study-info-inner">
        <header className="study-info-heading">
          <h2 id={id + "-title"}>{labels.planningTitle} <strong>{country.name}</strong></h2>
          <div className="study-info-tabs" role="tablist" aria-label="Study planning details">
            {visibleGroups.map(({ id: groupId, label, icon: Icon }, index) => {
              const selected = activeGroup.id === groupId;
              return (
                <button
                  key={groupId} type="button" role="tab" id={id + "-tab-" + groupId}
                  aria-controls={id + "-panel-" + groupId} aria-selected={selected} tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveId(groupId)} onKeyDown={(event) => navigateTabs(event, index)}
                >
                  <Icon size={18} aria-hidden="true" />
                  {labels.tabs[groupId] || label}
                </button>
              );
            })}
          </div>
        </header>
        {visibleGroups.map((group) => (
          <div
            className="study-info-cards" key={group.id} id={id + "-panel-" + group.id}
            role="tabpanel" aria-labelledby={id + "-tab-" + group.id}
            hidden={activeGroup.id !== group.id} tabIndex={0}
          >
            {activeGroup.id === group.id && group.items.map((field) => (
              <article className="study-info-card" key={field}>
                <h3>{pretty(field)}</h3>
                <ContentValue value={country[field]} />
              </article>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
