import DestinationIntro from "../../DestinationIntro";
import DestinationUniversities from "../../DestinationUniversities";
import WhyStudyIcon from "../../WhyStudyIcon";
import React from "react";
import "./UkSection1.css";
import { useSiteContent } from "../../../../cms/SiteContent";

import UKCourse from "./sections/Uk_Course/UKCourse";
import StudyInfoPanels from "../../StudyInfoPanels";

// import "./UniversitySwiper.css";
const UkSection1 = () => {
  const { data, labels } = useSiteContent("study-uk");
  const Country = Array.isArray(data.country) ? data.country : [data.country];
  return (
    <>
      {Country.map((country, index) => (
        <DestinationIntro key={index} country={country} overviewLabel={labels.overview} data={data} />
      ))}
      {Country.map((section, index) => {
        return (
          <div className="uk-why-study" key={index}>
            <div className="why-study-container">
              <div className="why-study-text">
                <h1 className="why-study-h1">
                  {labels.whyStudy}{" "}
                  <span className="why-study-h1-span">{section.name} ?</span>
                </h1>
                <div className="why-study-cards">
                  {section.whyStudyInUk.map((item) => (
                    <div className="why-study-card" key={item.id}>
                      <WhyStudyIcon symbol={item.icon} />
                      <h3 className="why-study-card-h3">{item.title}</h3>
                      <p className="why-study-card-p">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}

      <DestinationUniversities universities={data.universities} country={Country[0]?.name} labels={labels} />

      <UKCourse/>
      <StudyInfoPanels pageId="study-uk" />
    </>
  );
};

export default UkSection1;
