import DestinationIntro from "../../DestinationIntro";
import DestinationUniversities from "../../DestinationUniversities";
import WhyStudyIcon from "../../WhyStudyIcon";
import React from "react";
import "./UsSection1.css";
import { useSiteContent } from "../../../../cms/SiteContent";
import UsCourse from "./UsCourse/UsCourse";
import StudyInfoPanels from "../../StudyInfoPanels";
const UsSection1 = () => {
  const { data, labels } = useSiteContent("study-united-states");
  const Country = Array.isArray(data.country) ? data.country : [data.country];
  return (
    <>
      {Country.map((country, index) => (
        <DestinationIntro key={index} country={country} overviewLabel={labels.overview} data={data} />
      ))}
      {Country.map((section, index) => {
        return (
          <div className="Us-why-study" key={index}>
            <div className="Us-why-study-container">
              <div className="Us-why-study-text">
                <h1 className="Us-why-study-h1">
                  {labels.whyStudy}{" "}
                  <span className="Us-why-study-h1-span">{section.name} ?</span>
                </h1>
                <div className="Us-why-study-cards">
                  {section.whyStudyInUSA.map((item) => (
                    <div className="Us-why-study-card" key={item.id}>
                      <WhyStudyIcon symbol={item.icon} />
                      <h3 className="Us-why-study-card-h3">{item.title}</h3>
                      <p className="Us-why-study-card-p">{item.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );
      })}

      <DestinationUniversities universities={data.universities} country={Country[0]?.name} labels={labels} />
      <UsCourse />
      <StudyInfoPanels pageId="study-united-states" />
    </>
  );
};

export default UsSection1;
