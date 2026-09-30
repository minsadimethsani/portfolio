"use client";

import { useState } from "react";
import {
  Smartphone,
  Coffee,
  Code2,
  Layers,
  Database,
  Brain,
  Cpu,
  Network,
  Terminal,
  BarChart3,
  Sparkles,
  Component,
  Code,
  Palette,
  GitBranch,
  Server,
  Cloud,
  Zap,
  Eye,
  Send,
  Shield,
  Layout,
  Wand2,
} from "lucide-react";
import { skillCategories } from "@/data/portfolioData";

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<number | "all">("all");

  const getIcon = (iconName: string) => {
    const props = { size: 26, style: { transition: "var(--transition-fast)" } };
    switch (iconName) {
      case "Smartphone":
        return <Smartphone {...props} />;
      case "Coffee":
        return <Coffee {...props} />;
      case "Code2":
        return <Code2 {...props} />;
      case "Layers":
        return <Layers {...props} />;
      case "Database":
        return <Database {...props} />;
      case "Brain":
        return <Brain {...props} />;
      case "Cpu":
        return <Cpu {...props} />;
      case "Network":
        return <Network {...props} />;
      case "Terminal":
        return <Terminal {...props} />;
      case "BarChart3":
        return <BarChart3 {...props} />;
      case "Sparkles":
        return <Sparkles {...props} />;
      case "Component":
        return <Component {...props} />;
      case "Code":
        return <Code {...props} />;
      case "Palette":
        return <Palette {...props} />;
      case "GitBranch":
        return <GitBranch {...props} />;
      case "Server":
        return <Server {...props} />;
      case "Cloud":
        return <Cloud {...props} />;
      case "Zap":
        return <Zap {...props} />;
      case "Eye":
        return <Eye {...props} />;
      case "Send":
        return <Send {...props} />;
      case "Shield":
        return <Shield {...props} />;
      case "Layout":
        return <Layout {...props} />;
      default:
        return <Code2 {...props} />;
    }
  };

  const getLevelColor = (level: string) => {
    switch (level.toLowerCase()) {
      case "expert":
        return { bg: "rgba(16, 185, 129, 0.12)", text: "#10b981", border: "rgba(16, 185, 129, 0.25)" };
      case "advanced":
        return { bg: "rgba(6, 182, 212, 0.12)", text: "#06b6d4", border: "rgba(6, 182, 212, 0.25)" };
      case "proficient":
        return { bg: "rgba(99, 102, 241, 0.12)", text: "#818cf8", border: "rgba(99, 102, 241, 0.25)" };
      default:
        return { bg: "rgba(245, 158, 11, 0.12)", text: "#fbbf24", border: "rgba(245, 158, 11, 0.25)" };
    }
  };

  const filteredCategories =
    activeCategory === "all"
      ? skillCategories
      : [skillCategories[activeCategory as number]];

  return (
    <section id="skills" className="section-wrap" style={{ position: "relative" }}>
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-badge">
            <Wand2 size={14} />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="section-title">
            Skills & <span className="gradient-text">Proficiencies</span>
          </h2>
          <p className="section-subtitle">
            Languages, frameworks, databases, and developer utilities I utilize to design, build, and deploy high-grade software systems.
          </p>

          {/* Category Tabs */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "10px",
              flexWrap: "wrap",
              marginTop: "32px",
            }}
          >
            <button
              onClick={() => setActiveCategory("all")}
              style={{
                padding: "8px 18px",
                borderRadius: "var(--radius-full)",
                fontSize: "0.88rem",
                fontWeight: 600,
                cursor: "pointer",
                transition: "var(--transition-fast)",
                border: activeCategory === "all" ? "1px solid var(--accent-cyan)" : "1px solid var(--border-color)",
                background: activeCategory === "all" ? "var(--accent-cyan)" : "var(--bg-card)",
                color: activeCategory === "all" ? "#ffffff" : "var(--text-muted)",
              }}
            >
              All Disciplines
            </button>

            {skillCategories.map((cat, idx) => (
              <button
                key={idx}
                onClick={() => setActiveCategory(idx)}
                style={{
                  padding: "8px 18px",
                  borderRadius: "var(--radius-full)",
                  fontSize: "0.88rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "var(--transition-fast)",
                  border: activeCategory === idx ? "1px solid var(--accent-cyan)" : "1px solid var(--border-color)",
                  background: activeCategory === idx ? "var(--accent-cyan)" : "var(--bg-card)",
                  color: activeCategory === idx ? "#ffffff" : "var(--text-muted)",
                }}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        {/* Categories Grid */}
        <div style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
          {filteredCategories.map((category, catIdx) => (
            <div key={catIdx}>
              <div style={{ marginBottom: "20px" }}>
                <h3
                  style={{
                    fontSize: "1.25rem",
                    fontWeight: 700,
                    color: "var(--text-main)",
                    marginBottom: "4px",
                  }}
                >
                  {category.title}
                </h3>
                <p style={{ fontSize: "0.88rem", color: "var(--text-dim)" }}>
                  {category.description}
                </p>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 140px), 1fr))",
                  gap: "clamp(12px, 2.5vw, 18px)",
                }}
              >
                {category.skills.map((skill, sIdx) => {
                  const badge = getLevelColor(skill.level);
                  return (
                    <div
                      key={sIdx}
                      className="glass-card"
                      style={{
                        padding: "clamp(16px, 3vw, 22px) clamp(12px, 2vw, 18px)",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        textAlign: "center",
                        gap: "12px",
                        cursor: "default",
                      }}
                      onMouseEnter={(e) => {
                        const iconContainer = e.currentTarget.querySelector(".skill-icon-wrap");
                        if (iconContainer) {
                          (iconContainer as HTMLElement).style.transform = "scale(1.15)";
                          (iconContainer as HTMLElement).style.color = "var(--accent-cyan)";
                        }
                      }}
                      onMouseLeave={(e) => {
                        const iconContainer = e.currentTarget.querySelector(".skill-icon-wrap");
                        if (iconContainer) {
                          (iconContainer as HTMLElement).style.transform = "scale(1)";
                          (iconContainer as HTMLElement).style.color = "var(--text-main)";
                        }
                      }}
                    >
                      <div
                        className="skill-icon-wrap"
                        style={{
                          width: "56px",
                          height: "56px",
                          borderRadius: "14px",
                          background: "var(--bg-tertiary)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "var(--text-main)",
                          transition: "var(--transition-fast)",
                          border: "1px solid var(--border-color)",
                        }}
                      >
                        {getIcon(skill.icon)}
                      </div>

                      <div>
                        <h4
                          style={{
                            fontSize: "1rem",
                            fontWeight: 600,
                            color: "var(--text-main)",
                            marginBottom: "4px",
                          }}
                        >
                          {skill.name}
                        </h4>
                        {skill.description && (
                          <p
                            style={{
                              fontSize: "0.78rem",
                              color: "var(--text-dim)",
                              lineHeight: 1.4,
                              marginBottom: "8px",
                            }}
                          >
                            {skill.description}
                          </p>
                        )}
                      </div>

                      <span
                        style={{
                          fontSize: "0.72rem",
                          fontWeight: 600,
                          padding: "3px 10px",
                          borderRadius: "var(--radius-full)",
                          background: badge.bg,
                          color: badge.text,
                          border: `1px solid ${badge.border}`,
                          marginTop: "auto",
                        }}
                      >
                        {skill.level}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
