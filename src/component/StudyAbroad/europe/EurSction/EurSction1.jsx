import DestinationIntro from "../../DestinationIntro";
import DestinationUniversities from "../../DestinationUniversities";
import WhyStudyIcon from "../../WhyStudyIcon";
import React from "react";
import "./EurSection.css";
import { useSiteContent } from "../../../../cms/SiteContent";
import EuCourse from "./EuCourse/EuCourse";
import StudyInfoPanels from "../../StudyInfoPanels";
const EurSction1 = () => {
  const { data, labels } = useSiteContent("study-europe");
  const Country = Array.isArray(data.country) ? data.country : [data.country];
  return (
    <>
      {Country.map((country, index) => (
        <DestinationIntro key={index} country={country} overviewLabel={labels.overview} data={data} />
      ))}
      {Country.map((section, index) => {
        return (
          <div className="Eu-why-study" key={index}>
            <div className="Eu-why-study-container">
              <div className="Eu-why-study-text">
                <h1 className="Eu-why-study-h1">
                  {labels.whyStudy}{" "}
                  <span className="Eu-why-study-h1-span">{section.name} ?</span>
                </h1>
                <div className="Eu-why-study-cards">
                  {section.whyStudyInEurope.map((item) => (
                    <div className="Eu-why-study-card" key={item.id}>
                      <WhyStudyIcon symbol={item.icon} />
                      <h3 className="Eu-why-study-card-h3">{item.title}</h3>
                      <p className="Eu-why-study-card-p">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}

      <DestinationUniversities universities={data.universities} country={Country[0]?.name} labels={labels} />

      <EuCourse />
      <StudyInfoPanels pageId="study-europe" />
    </>
  );
};

export default EurSction1;
