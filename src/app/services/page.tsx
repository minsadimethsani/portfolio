import type { Metadata } from "next";
import Services from "@/components/Services";

export const metadata: Metadata = {
  title: "Services & Offerings | Minsadi Methsani Peiris",
  description:
    "Professional engineering services in Mobile App Development, AI & Computer Vision Integration, and Full-Stack Web Development.",
};

export default function ServicesPage() {
  return (
    <div style={{ position: "relative", minHeight: "100vh" }}>
      <div className="ambient-glow ambient-purple" style={{ top: "10%" }} />
      <div className="ambient-glow ambient-cyan" style={{ bottom: "12%" }} />
      <Services />
    </div>
  );
}
