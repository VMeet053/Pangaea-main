import { GraduationCap, MapPin, Wallet } from "lucide-react";
import { formatUniversityFees } from "./universityCardDetails";

export default function UniversityCardMeta({ type, fees, city }) {
  return (
    <div className="uni-meta university-card-meta">
      <span><GraduationCap size={17} aria-hidden="true" />{Array.isArray(type) ? type.join(", ") : type}</span>
      <span><Wallet size={17} aria-hidden="true" />{formatUniversityFees(fees)}</span>
      <span><MapPin size={17} aria-hidden="true" />{city}</span>
    </div>
  );
}
