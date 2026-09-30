import type { Metadata } from "next";
import Skills from "@/components/Skills";

export const metadata: Metadata = {
  title: "Skills & Proficiencies | Minsadi Methsani Peiris",
  description:
    "Technical skill matrix covering Android development, Deep Learning (CNNs), React Native, Java, Kotlin, TypeScript, and Full-Stack Engineering.",
};

export default function SkillsPage() {
  return (
    <div style={{ position: "relative", minHeight: "100vh" }}>
      <div className="ambient-glow ambient-cyan" style={{ top: "10%" }} />
      <div className="ambient-glow ambient-purple" style={{ bottom: "15%" }} />
      <Skills />
    </div>
  );
}
