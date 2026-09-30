import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Smartphone, Brain, ShieldAlert, PhoneCall, CheckCircle2, Cpu, Database, Award } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Snake ID App | Project Case Study | Minsadi Methsani",
  description: "A real-time CNN-powered Android application for identifying indigenous snake species and mitigating snakebite mortality.",
};

export default function SnakeIdCaseStudy() {
  return (
    <div style={{ minHeight: "100vh", background: "var(--bg-primary)", paddingTop: "100px", paddingBottom: "80px" }}>
      {/* Background Glows */}
      <div className="ambient-glow ambient-cyan" style={{ top: "5%" }} />
      <div className="ambient-glow ambient-purple" style={{ bottom: "10%" }} />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        {/* Navigation Back */}
        <div style={{ marginBottom: "36px" }}>
          <Link
            href="/projects"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              color: "var(--accent-cyan)",
              textDecoration: "none",
              fontWeight: 600,
              fontSize: "0.95rem",
              padding: "8px 16px",
              borderRadius: "var(--radius-full)",
              background: "rgba(6, 182, 212, 0.1)",
              border: "1px solid rgba(6, 182, 212, 0.25)",
              transition: "var(--transition-fast)",
            }}
          >
            <ArrowLeft size={16} />
            Back to All Projects
          </Link>
        </div>

        {/* Header Hero */}
        <div className="glass-card" style={{ padding: "clamp(20px, 4vw, 50px)", marginBottom: "32px" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginBottom: "16px" }}>
            <span
              style={{
                fontSize: "0.78rem",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "1.2px",
                padding: "4px 12px",
                borderRadius: "var(--radius-full)",
                background: "rgba(245, 158, 11, 0.15)",
                color: "#f59e0b",
                border: "1px solid rgba(245, 158, 11, 0.3)",
              }}
            >
              Ongoing Research Project
            </span>
            <span
              style={{
                fontSize: "0.78rem",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "1.2px",
                padding: "4px 12px",
                borderRadius: "var(--radius-full)",
                background: "rgba(6, 182, 212, 0.15)",
                color: "var(--accent-cyan)",
                border: "1px solid rgba(6, 182, 212, 0.3)",
              }}
            >
              Mobile & Computer Vision
            </span>
          </div>

          <h1
            style={{
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 800,
              lineHeight: 1.2,
              color: "var(--text-main)",
              marginBottom: "16px",
            }}
          >
            Real-Time Snake Identification & <span className="gradient-text">Emergency Response</span>
          </h1>

          <p
            style={{
              fontSize: "1.15rem",
              color: "var(--text-muted)",
              lineHeight: 1.7,
              maxWidth: "850px",
              marginBottom: "32px",
            }}
          >
            An on-device mobile AI application engineered to address high-mortality snakebite emergencies across Sri Lanka and tropical regions through deep learning computer vision, immediate first aid protocols, and automated emergency routing.
          </p>

          {/* Tech Stack Pills */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            {["Android Studio", "Java / Kotlin", "TensorFlow Lite", "Convolutional Neural Networks", "Firebase"].map(
              (tech, idx) => (
                <span
                  key={idx}
                  style={{
                    padding: "6px 14px",
                    borderRadius: "var(--radius-full)",
                    background: "var(--bg-tertiary)",
                    border: "1px solid var(--border-color)",
                    color: "var(--text-main)",
                    fontSize: "0.85rem",
                    fontWeight: 600,
                  }}
                >
                  {tech}
                </span>
              )
            )}
          </div>
        </div>

        {/* Two-Column Details */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
            gap: "clamp(20px, 3vw, 36px)",
            marginBottom: "36px",
          }}
        >
          {/* Main Content Column */}
          <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
            {/* Overview Card */}
            <div className="glass-card" style={{ padding: "clamp(20px, 3.5vw, 36px)" }}>
              <h2
                style={{
                  fontSize: "1.45rem",
                  fontWeight: 700,
                  color: "var(--text-main)",
                  marginBottom: "16px",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                <Brain size={22} style={{ color: "var(--accent-cyan)" }} />
                The Problem & Solution
              </h2>
              <p style={{ color: "var(--text-muted)", lineHeight: 1.8, marginBottom: "16px" }}>
                In Sri Lanka, snakebites represent a critical medical emergency with over 30,000 hospital admissions annually. Rapid and accurate species identification is crucial for administering the correct monovalent or polyvalent antivenom and minimizing fatalities.
              </p>
              <p style={{ color: "var(--text-muted)", lineHeight: 1.8 }}>
                The application bridges this gap by embedding a pre-trained, lightweight Deep Learning Convolutional Neural Network (CNN) directly on the mobile handset via <strong>TensorFlow Lite</strong>. This allows users, rural healthcare workers, and wildlife rescuers to identify snake species even in offline, remote areas without cellular connectivity.
              </p>
            </div>

            {/* Key Features */}
            <div className="glass-card" style={{ padding: "36px" }}>
              <h2
                style={{
                  fontSize: "1.45rem",
                  fontWeight: 700,
                  color: "var(--text-main)",
                  marginBottom: "20px",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                <Smartphone size={22} style={{ color: "var(--accent-blue)" }} />
                Core Capabilities & Architecture
              </h2>

              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {[
                  {
                    title: "Real-Time Camera Recognition",
                    desc: "Sub-second inference pipeline classifying indigenous species using device camera feed with confidence percentage scoring.",
                  },
                  {
                    title: "Look-Alike Disambiguation",
                    desc: "Specially calibrated to differentiate deadly venomous species from non-venomous mimics (e.g. Common Krait vs. harmless Wolf Snake).",
                  },
                  {
                    title: "Clinical First-Aid & Venom Guidance",
                    desc: "Provides immediate, medically approved do's and don'ts (immobilization techniques, avoiding tourniquets/incisions).",
                  },
                  {
                    title: "Emergency Routing & Hotline",
                    desc: "Quick one-tap contact buttons for government poison information centers, regional base hospitals, and wildlife rescuers.",
                  },
                ].map((feat, i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "12px",
                      padding: "16px",
                      borderRadius: "var(--radius-md)",
                      background: "var(--bg-tertiary)",
                      border: "1px solid var(--border-color)",
                    }}
                  >
                    <CheckCircle2 size={18} style={{ color: "var(--accent-cyan)", flexShrink: 0, marginTop: "2px" }} />
                    <div>
                      <div style={{ fontWeight: 600, color: "var(--text-main)", marginBottom: "4px" }}>
                        {feat.title}
                      </div>
                      <div style={{ fontSize: "0.88rem", color: "var(--text-muted)", lineHeight: 1.5 }}>
                        {feat.desc}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Visuals & Tech Specs */}
          <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
            {/* Visual Preview */}
            <div className="glass-card" style={{ padding: "24px" }}>
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  height: "280px",
                  borderRadius: "var(--radius-md)",
                  overflow: "hidden",
                  marginBottom: "20px",
                }}
              >
                <Image
                  src="/snake.jpeg"
                  alt="Snake ID App Snapshot"
                  fill
                  style={{ objectFit: "cover" }}
                />
              </div>

              <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "var(--text-main)", marginBottom: "8px" }}>
                Target Species & Classification Engine
              </h3>
              <p style={{ fontSize: "0.88rem", color: "var(--text-muted)", lineHeight: 1.6 }}>
                Trained on curated photographic datasets encompassing the &quot;Big Four&quot; venomous snakes of South Asia (Russell&apos;s Viper, Saw-scaled Viper, Indian Cobra, and Common Krait) as well as common non-venomous colubrids.
              </p>
            </div>

            {/* Technical Specifications Sheet */}
            <div className="glass-card" style={{ padding: "32px" }}>
              <h3
                style={{
                  fontSize: "1.25rem",
                  fontWeight: 700,
                  color: "var(--text-main)",
                  marginBottom: "20px",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                <Cpu size={20} style={{ color: "var(--accent-indigo)" }} />
                Technical Specifications
              </h3>

              <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                {[
                  { label: "Target Platform", val: "Android 8.0+ (API Level 26+)" },
                  { label: "Primary Languages", val: "Java / Kotlin" },
                  { label: "AI Framework", val: "TensorFlow Lite with 8-bit Quantization" },
                  { label: "Model Architecture", val: "MobileNetV2 / Custom CNN Backbone" },
                  { label: "Offline Support", val: "100% On-device Edge Inference" },
                  { label: "Cloud Services", val: "Firebase (Telemetry & Updates)" },
                ].map((spec, sIdx) => (
                  <div
                    key={sIdx}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      fontSize: "0.88rem",
                      paddingBottom: "10px",
                      borderBottom: "1px solid var(--border-color)",
                    }}
                  >
                    <span style={{ color: "var(--text-dim)" }}>{spec.label}</span>
                    <span style={{ fontWeight: 600, color: "var(--text-main)", textAlign: "right" }}>{spec.val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Back Action Banner */}
        <div
          className="glass-card"
          style={{
            padding: "40px",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <h3 style={{ fontSize: "1.5rem", fontWeight: 700, color: "var(--text-main)" }}>
            Interested in learning more about this project?
          </h3>
          <p style={{ color: "var(--text-muted)", maxWidth: "550px" }}>
            Reach out to discuss the computer vision methodology, mobile optimization techniques, or potential research collaboration.
          </p>
          <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", justifyContent: "center" }}>
            <Link href="/contact" className="btn btn-primary">
              Contact Minsadi
            </Link>
            <Link href="/projects" className="btn btn-secondary">
              View Other Projects
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
