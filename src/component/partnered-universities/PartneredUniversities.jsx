import Hero1 from "./Section1/Hero1";
import UniversitiesList from "./Section2/UniversitiesList";
import { useSiteContent } from "../../cms/SiteContent";

export default function PartneredUniversities() {
  const content = useSiteContent("partnered-universities");

  return (
    <main className="university-directory">
      <Hero1 content={content} />
      <UniversitiesList content={content} />
    </main>
  );
}
