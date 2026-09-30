"use client";

import { GraduationCap, Briefcase, Award, CheckCircle2, User, BookOpen, Phone, Mail, UserCheck } from "lucide-react";
import { personalInfo, educationList, experienceList, referencesList } from "@/data/portfolioData";

export default function About() {
  return (
    <section id="about" className="section-wrap" style={{ background: "var(--bg-secondary)" }}>
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <div className="section-badge">
            <User size={14} />
            <span>Discover My Background</span>
          </div>
          <h2 className="section-title">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="section-subtitle">
            A comprehensive look into my software engineering experience, academic foundation, and accredited references.
          </p>
        </div>

        {/* Main Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
            gap: "clamp(24px, 4vw, 40px)",
            alignItems: "start",
          }}
        >
          {/* Left Column: Work Experience & References */}
          <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
            {/* Work Experience Card */}
            <div className="glass-card" style={{ padding: "clamp(20px, 3.5vw, 32px)" }}>
              <h3
                style={{
                  fontSize: "1.35rem",
                  fontWeight: 700,
                  color: "var(--text-main)",
                  marginBottom: "20px",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                <Briefcase size={20} style={{ color: "var(--accent-cyan)" }} />
                Work Experience
              </h3>

              {experienceList.map((exp, index) => (
                <div key={index}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      flexWrap: "wrap",
                      gap: "8px",
                      marginBottom: "6px",
                    }}
                  >
                    <h4
                      style={{
                        fontSize: "1.15rem",
                        fontWeight: 700,
                        color: "var(--text-main)",
                      }}
                    >
                      {exp.role}
                    </h4>
                    {exp.badge && (
                      <span
                        style={{
                          fontSize: "0.72rem",
                          fontWeight: 700,
                          padding: "3px 10px",
                          borderRadius: "var(--radius-full)",
                          background: "rgba(16, 185, 129, 0.15)",
                          color: "var(--accent-emerald)",
                          border: "1px solid rgba(16, 185, 129, 0.3)",
                        }}
                      >
                        {exp.badge}
                      </span>
                    )}
                  </div>

                  <div
                    style={{
                      fontSize: "0.95rem",
                      color: "var(--accent-cyan)",
                      fontWeight: 600,
                      marginBottom: "16px",
                    }}
                  >
                    {exp.company} • <span style={{ color: "var(--text-dim)" }}>{exp.period}</span>
                  </div>

                  <ul style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                    {exp.responsibilities.map((resp, rIdx) => (
                      <li
                        key={rIdx}
                        style={{
                          display: "flex",
                          alignItems: "flex-start",
                          gap: "10px",
                          fontSize: "0.92rem",
                          color: "var(--text-muted)",
                          lineHeight: 1.6,
                        }}
                      >
                        <CheckCircle2
                          size={16}
                          style={{
                            color: "var(--accent-cyan)",
                            flexShrink: 0,
                            marginTop: "4px",
                          }}
                        />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Academic References */}
            <div className="glass-card" style={{ padding: "clamp(20px, 3.5vw, 32px)" }}>
              <h3
                style={{
                  fontSize: "1.35rem",
                  fontWeight: 700,
                  color: "var(--text-main)",
                  marginBottom: "8px",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                <UserCheck size={20} style={{ color: "var(--accent-indigo)" }} />
                Academic References
              </h3>
              <p style={{ fontSize: "0.88rem", color: "var(--text-muted)", marginBottom: "20px" }}>
                Faculty references from Rajarata University of Sri Lanka:
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                {referencesList.map((ref, idx) => (
                  <div
                    key={idx}
                    style={{
                      padding: "18px",
                      borderRadius: "var(--radius-md)",
                      background: "var(--bg-tertiary)",
                      border: "1px solid var(--border-color)",
                    }}
                  >
                    <div style={{ fontWeight: 700, fontSize: "1rem", color: "var(--text-main)", marginBottom: "2px" }}>
                      {ref.name}
                    </div>
                    <div style={{ fontSize: "0.85rem", color: "var(--accent-cyan)", fontWeight: 500, marginBottom: "8px" }}>
                      {ref.title} • {ref.institution}
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", fontSize: "0.82rem", color: "var(--text-dim)" }}>
                      <a
                        href={`mailto:${ref.email}`}
                        style={{ color: "var(--text-muted)", textDecoration: "none", display: "flex", alignItems: "center", gap: "6px" }}
                      >
                        <Mail size={13} style={{ color: "var(--accent-cyan)" }} />
                        {ref.email}
                      </a>
                      <a
                        href={`tel:${ref.phone}`}
                        style={{ color: "var(--text-muted)", textDecoration: "none", display: "flex", alignItems: "center", gap: "6px" }}
                      >
                        <Phone size={13} style={{ color: "var(--accent-emerald)" }} />
                        {ref.phone}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Education & Governance */}
          <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
            {/* Education Timeline */}
            <div className="glass-card" style={{ padding: "clamp(20px, 3.5vw, 32px)" }}>
              <h3
                style={{
                  fontSize: "1.35rem",
                  fontWeight: 700,
                  color: "var(--text-main)",
                  marginBottom: "24px",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                <GraduationCap size={20} style={{ color: "var(--accent-blue)" }} />
                Education & Credentials
              </h3>

              <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
                {educationList.map((edu, index) => (
                  <div
                    key={index}
                    style={{
                      position: "relative",
                      paddingLeft: "24px",
                      borderLeft: "2px solid var(--border-color)",
                    }}
                  >
                    {/* Node Dot */}
                    <span
                      style={{
                        position: "absolute",
                        left: "-7px",
                        top: "4px",
                        width: "12px",
                        height: "12px",
                        borderRadius: "50%",
                        background:
                          index === 0
                            ? "var(--accent-cyan)"
                            : index === 1
                            ? "var(--accent-blue)"
                            : "var(--accent-purple)",
                        boxShadow: `0 0 10px ${
                          index === 0 ? "var(--accent-cyan)" : "var(--accent-blue)"
                        }`,
                      }}
                    />

                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        flexWrap: "wrap",
                        marginBottom: "4px",
                      }}
                    >
                      <h4
                        style={{
                          fontSize: "1.05rem",
                          fontWeight: 700,
                          color: "var(--text-main)",
                        }}
                      >
                        {edu.degree}
                      </h4>
                      {edu.badge && (
                        <span
                          style={{
                            fontSize: "0.72rem",
                            fontWeight: 600,
                            padding: "2px 8px",
                            borderRadius: "var(--radius-full)",
                            background: "rgba(6, 182, 212, 0.12)",
                            color: "var(--accent-cyan)",
                            border: "1px solid rgba(6, 182, 212, 0.3)",
                          }}
                        >
                          {edu.badge}
                        </span>
                      )}
                    </div>

                    <div
                      style={{
                        fontSize: "0.9rem",
                        color: "var(--accent-cyan)",
                        fontWeight: 500,
                        marginBottom: "6px",
                      }}
                    >
                      {edu.institution} •{" "}
                      <span style={{ color: "var(--text-dim)" }}>{edu.period}</span>
                    </div>

                    {edu.description && (
                      <p style={{ fontSize: "0.88rem", color: "var(--text-muted)", lineHeight: 1.5 }}>
                        {edu.description}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Unique Profile Edge */}
            <div className="glass-card" style={{ padding: "32px" }}>
              <h3
                style={{
                  fontSize: "1.25rem",
                  fontWeight: 700,
                  color: "var(--text-main)",
                  marginBottom: "12px",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                }}
              >
                <Award size={20} style={{ color: "#f59e0b" }} />
                The Full-Stack & Analytical Advantage
              </h3>
              <p style={{ fontSize: "0.92rem", color: "var(--text-muted)", lineHeight: 1.7 }}>
                Combining strong <strong>Software Engineering & Deep Learning</strong> expertise with corporate financial governance training from the <strong>Institute of Chartered Accountants of Sri Lanka</strong>. This unique combination enables me to understand both the technical architecture and the commercial, economic impact of enterprise software products.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
