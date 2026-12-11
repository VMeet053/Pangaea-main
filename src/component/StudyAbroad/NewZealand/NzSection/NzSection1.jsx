import DestinationIntro from "../../DestinationIntro";
import DestinationUniversities from "../../DestinationUniversities";
import WhyStudyIcon from "../../WhyStudyIcon";
import React from "react";
import { useSiteContent } from "../../../../cms/SiteContent";
import "./NzSection1.css";
import NzCourse from "./NzCourse/NzCourse";
import StudyInfoPanels from "../../StudyInfoPanels";


const NzSection1 = () => {
  const { data, labels } = useSiteContent("study-new-zealand");
  const Country = Array.isArray(data.country) ? data.country : [data.country];
  return (
    <>
      {Country.map((country, index) => (
        <DestinationIntro key={index} country={country} overviewLabel={labels.overview} data={data} />
      ))}
      {Country.map((section, index) => {
        return (
          <div className="Nz-why-study" key={index}>
            <div className="Nz-why-study-container">
              <div className="Nz-why-study-text">
                <h1 className="Nz-why-study-h1">
                  {labels.whyStudy}{" "}
                  <span className="Nz-why-study-h1-span">{section.name} ?</span>
                </h1>
                <div className="Nz-why-study-cards">
                  {section.whyStudyInNewZealand.map((item) => (
                    <div className="Nz-why-study-card" key={item.id}>
                      <WhyStudyIcon symbol={item.icon} />
                      <h3 className="Nz-why-study-card-h3">{item.title}</h3>
                      <p className="Nz-why-study-card-p">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}

      <DestinationUniversities universities={data.universities} country={Country[0]?.name} labels={labels} />


      <NzCourse />
      <StudyInfoPanels pageId="study-new-zealand" />

    </>
  );
};

export default NzSection1;
