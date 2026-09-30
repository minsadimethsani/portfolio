import type { Metadata } from "next";
import Projects from "@/components/Projects";

export const metadata: Metadata = {
  title: "Featured Projects | Minsadi Methsani Peiris",
  description:
    "Portfolio of engineering projects spanning real-time mobile computer vision, caregiver coordination platforms, and predictive neural network models.",
};

export default function ProjectsPage() {
  return (
    <div style={{ position: "relative", minHeight: "100vh" }}>
      <div className="ambient-glow ambient-cyan" style={{ top: "6%" }} />
      <div className="ambient-glow ambient-purple" style={{ bottom: "10%" }} />
      <Projects />
    </div>
  );
}
