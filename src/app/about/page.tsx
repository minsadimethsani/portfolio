import type { Metadata } from "next";
import About from "@/components/About";

export const metadata: Metadata = {
  title: "About Me | Minsadi Methsani Peiris",
  description:
    "IT Graduate and Software Engineer from Rajarata University of Sri Lanka specializing in Mobile Engineering, Machine Learning, and Full-Stack Architecture.",
};

export default function AboutPage() {
  return (
    <div style={{ position: "relative", minHeight: "100vh" }}>
      <div className="ambient-glow ambient-cyan" style={{ top: "8%" }} />
      <div className="ambient-glow ambient-purple" style={{ bottom: "12%" }} />
      <About />
    </div>
  );
}
