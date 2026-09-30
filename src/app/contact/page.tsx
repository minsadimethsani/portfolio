import type { Metadata } from "next";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "Contact & Collaboration | Minsadi Methsani Peiris",
  description:
    "Get in touch with Minsadi Methsani Peiris for software engineering opportunities, mobile projects, or research collaborations.",
};

export default function ContactPage() {
  return (
    <div style={{ position: "relative", minHeight: "100vh" }}>
      <div className="ambient-glow ambient-cyan" style={{ top: "8%" }} />
      <div className="ambient-glow ambient-purple" style={{ bottom: "14%" }} />
      <Contact />
    </div>
  );
}
