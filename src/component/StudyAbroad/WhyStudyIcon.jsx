import {
  BookOpen, BriefcaseBusiness, Clock3, FlaskConical, Globe2, GraduationCap,
  Laptop, Plane, Rocket, ShieldCheck, TrendingUp, Wallet,
} from "lucide-react";

const icons = new Map([
  ["🎓", GraduationCap],
  ["🌍", Globe2],
  ["🌎", Globe2],
  ["🌏", Globe2],
  ["💼", BriefcaseBusiness],
  ["🧑‍💻", Laptop],
  ["📚", BookOpen],
  ["💰", Wallet],
  ["🔬", FlaskConical],
  ["🚀", Rocket],
  ["✈", Plane],
  ["🛡", ShieldCheck],
  ["📈", TrendingUp],
  ["⏱", Clock3],
]);

export default function WhyStudyIcon({ symbol }) {
  const Icon = icons.get(symbol?.replaceAll("\uFE0F", "")) ?? BookOpen;
  return (
    <span className="why-study-topic-icon" aria-hidden="true">
      <Icon size={23} strokeWidth={1.8} />
    </span>
  );
}
