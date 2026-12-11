import DestinationIntro from "../../DestinationIntro";
import DestinationUniversities from "../../DestinationUniversities";
import WhyStudyIcon from "../../WhyStudyIcon";
import React from "react";
import "./CaSection1.css";
import { useSiteContent } from "../../../../cms/SiteContent";
import CanadaCourse from "./CanadaCourse/CanadaCourse";
import StudyInfoPanels from "../../StudyInfoPanels";
const CaSection1 = () => {
  const { data, labels } = useSiteContent("study-canada");
  const Country = Array.isArray(data.country) ? data.country : [data.country];
  return (
    <>
      {Country.map((country, index) => (
        <DestinationIntro key={index} country={country} overviewLabel={labels.overview} data={data} />
      ))}
      {Country.map((section, index) => {
        return (
          <div className="Ca-why-study" key={index}>
            <div className="Ca-why-study-container">
              <div className="Ca-why-study-text">
                <h1 className="Ca-why-study-h1">
                  {labels.whyStudy}{" "}
                  <span className="Ca-why-study-h1-span">{section.name} ?</span>
                </h1>
                <div className="Ca-why-study-cards">
                  {section.whyStudyInCanada.map((item) => (
                    <div className="Ca-why-study-card" key={item.id}>
                      <WhyStudyIcon symbol={item.icon} />
                      <h3 className="Ca-why-study-card-h3">{item.title}</h3>
                      <p className="Ca-why-study-card-p">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}

      <DestinationUniversities universities={data.universities} country={Country[0]?.name} labels={labels} />

      <CanadaCourse />
      <StudyInfoPanels pageId="study-canada" />
    </>
  );
};

export default CaSection1;
