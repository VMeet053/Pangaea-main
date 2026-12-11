import {
  BookOpen, BriefcaseBusiness, Clock3, FlaskConical, Globe2, GraduationCap,
  Laptop, Plane, Rocket, ShieldCheck, TrendingUp, Wallet,
} from "lucide-react";

const icons = new Map([
  ["🎓", [GraduationCap, "blue"]],
  ["🌍", [Globe2, "green"]],
  ["🌎", [Globe2, "green"]],
  ["🌏", [Globe2, "green"]],
  ["💼", [BriefcaseBusiness, "amber"]],
  ["🧑‍💻", [Laptop, "cyan"]],
  ["📚", [BookOpen, "violet"]],
  ["💰", [Wallet, "amber"]],
  ["🔬", [FlaskConical, "cyan"]],
  ["🚀", [Rocket, "rose"]],
  ["✈", [Plane, "blue"]],
  ["🛡", [ShieldCheck, "green"]],
  ["📈", [TrendingUp, "green"]],
  ["⏱", [Clock3, "rose"]],
]);

export default function WhyStudyIcon({ symbol }) {
  const [Icon, tone] = icons.get(symbol?.replaceAll("\uFE0F", "")) ?? [BookOpen, "violet"];
  return (
    <span className="why-study-topic-icon" data-tone={tone} aria-hidden="true">
      <Icon size={23} strokeWidth={1.8} />
    </span>
  );
}
