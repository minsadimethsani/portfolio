"use client";

import { Smartphone, Globe, Brain, Check, Briefcase } from "lucide-react";
import { servicesList } from "@/data/portfolioData";

export default function Services() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Smartphone":
        return <Smartphone size={32} style={{ color: "var(--accent-cyan)" }} />;
      case "Globe":
        return <Globe size={32} style={{ color: "var(--accent-blue)" }} />;
      case "Brain":
        return <Brain size={32} style={{ color: "var(--accent-indigo)" }} />;
      default:
        return <Globe size={32} style={{ color: "var(--accent-cyan)" }} />;
    }
  };

  return (
    <section id="services" className="section-wrap" style={{ background: "var(--bg-secondary)" }}>
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <div className="section-badge">
            <Briefcase size={14} />
            <span>Offerings & Expertise</span>
          </div>
          <h2 className="section-title">
            Services I <span className="gradient-text">Provide</span>
          </h2>
          <p className="section-subtitle">
            Delivering robust mobile applications, clean modern web designs, and intelligent automated algorithms.
          </p>
        </div>

        {/* Services Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
            gap: "clamp(20px, 3vw, 30px)",
          }}
        >
          {servicesList.map((service, index) => (
            <div
              key={index}
              className="glass-card"
              style={{
                padding: "clamp(24px, 4vw, 40px) clamp(20px, 3.5vw, 32px)",
                display: "flex",
                flexDirection: "column",
                position: "relative",
              }}
            >
              {/* Service Icon */}
              <div
                style={{
                  width: "64px",
                  height: "64px",
                  borderRadius: "16px",
                  background: "var(--bg-tertiary)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: "24px",
                  border: "1px solid var(--border-color)",
                }}
              >
                {getIcon(service.icon)}
              </div>

              <h3
                style={{
                  fontSize: "1.35rem",
                  fontWeight: 700,
                  color: "var(--text-main)",
                  marginBottom: "14px",
                }}
              >
                {service.title}
              </h3>

              <p
                style={{
                  fontSize: "0.95rem",
                  color: "var(--text-muted)",
                  lineHeight: 1.6,
                  marginBottom: "28px",
                }}
              >
                {service.description}
              </p>

              <div
                style={{
                  marginTop: "auto",
                  paddingTop: "24px",
                  borderTop: "1px solid var(--border-color)",
                }}
              >
                <div
                  style={{
                    fontSize: "0.85rem",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "1px",
                    color: "var(--accent-cyan)",
                    marginBottom: "16px",
                  }}
                >
                  Deliverables & Highlights
                </div>

                <ul style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                  {service.features.map((feature, fIdx) => (
                    <li
                      key={fIdx}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        fontSize: "0.92rem",
                        color: "var(--text-main)",
                      }}
                    >
                      <div
                        style={{
                          width: "20px",
                          height: "20px",
                          borderRadius: "50%",
                          background: "rgba(6, 182, 212, 0.15)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "var(--accent-cyan)",
                          flexShrink: 0,
                        }}
                      >
                        <Check size={12} strokeWidth={3} />
                      </div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
