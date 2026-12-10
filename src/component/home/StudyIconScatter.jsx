import { Backpack, BookMarked, BookOpen, Compass, Globe2, GraduationCap, Landmark, Luggage, MapPin, Plane, Ticket } from "lucide-react";

const studyIcons = [BookOpen, GraduationCap, Plane, Globe2, Luggage, Backpack, Landmark, MapPin, Compass, Ticket, BookMarked];

export default function StudyIconScatter() {
  return (
    <div className="home-icon-scatter" aria-hidden="true">
      <span className="home-study-icon home-study-icon-1">
        <img src="/assets/Img/study-passport.svg" alt="" />
      </span>
      {studyIcons.map((Icon, index) => (
        <span className={"home-study-icon home-study-icon-" + (index + 2)} key={index}>
          <Icon strokeWidth={1.8} />
        </span>
      ))}
    </div>
  );
}
