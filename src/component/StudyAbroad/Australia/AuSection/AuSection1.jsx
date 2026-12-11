import DestinationIntro from "../../DestinationIntro";
import DestinationUniversities from "../../DestinationUniversities";
import WhyStudyIcon from "../../WhyStudyIcon";
import React from "react";
import "./AuSection1.css";
import { useSiteContent } from "../../../../cms/SiteContent";
import AuCourse from "./AuCourse/AuCourse";
import StudyInfoPanels from "../../StudyInfoPanels";
const AuSection1 = () => {
  const { data, labels } = useSiteContent("study-australia");
  const AuCountry = Array.isArray(data.country) ? data.country : [data.country];
  return (
    <>
      {AuCountry.map((country, index) => (
        <DestinationIntro key={index} country={country} overviewLabel={labels.overview} data={data} />
      ))}
      {AuCountry.map((section, index) => {
        return (
          <div className="Au-why-study" key={index}>
            <div className="Au-why-study-container">
              <div className="Au-why-study-text">
                <h1 className="Au-why-study-h1">
                    {labels.whyStudy}{" "}
                  <span className="Au-why-study-h1-span">{section.name} ?</span>
                </h1>
                <div className="Au-why-study-cards">
                  {section.whyStudyInAustralia.map((item) => (
                    <div className="Au-why-study-card" key={item.id}>
                      <WhyStudyIcon symbol={item.icon} />
                      <h3 className="Au-why-study-card-h3">{item.title}</h3>
                      <p className="Au-why-study-card-p">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}

      <DestinationUniversities universities={data.universities} country={AuCountry[0]?.name} labels={labels} />


      <AuCourse />
      <StudyInfoPanels pageId="study-australia" />
    </>
  );
};

export default AuSection1;
