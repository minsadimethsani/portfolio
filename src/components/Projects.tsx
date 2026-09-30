"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FolderGit2, ArrowRight, ExternalLink, Sparkles } from "lucide-react";
import { projectsList, Project } from "@/data/portfolioData";

export default function Projects() {
  const [filter, setFilter] = useState<string>("All");

  const categories = ["All", "Mobile", "AI & ML", "Web"];

  const filteredProjects =
    filter === "All"
      ? projectsList
      : projectsList.filter((p) => p.category === filter);

  return (
    <section id="portfolio" className="section-wrap">
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <div className="section-badge">
            <FolderGit2 size={14} />
            <span>Featured Portfolio</span>
          </div>
          <h2 className="section-title">
            Recent <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-subtitle">
            Engineered systems spanning real-time mobile computer vision, caregiver coordination platforms, and predictive neural network models.
          </p>

          {/* Filter Pills */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "10px",
              flexWrap: "wrap",
              marginTop: "32px",
            }}
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                style={{
                  padding: "9px 22px",
                  borderRadius: "var(--radius-full)",
                  fontSize: "0.9rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  transition: "var(--transition-fast)",
                  border: filter === cat ? "1px solid var(--accent-cyan)" : "1px solid var(--border-color)",
                  background: filter === cat ? "var(--accent-cyan)" : "var(--bg-card)",
                  color: filter === cat ? "#ffffff" : "var(--text-muted)",
                  boxShadow: filter === cat ? "0 4px 15px rgba(6, 182, 212, 0.3)" : "none",
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
            gap: "clamp(24px, 3.5vw, 36px)",
          }}
        >
          {filteredProjects.map((project: Project) => (
            <div
              key={project.id}
              className="glass-card"
              style={{
                display: "flex",
                flexDirection: "column",
                overflow: "hidden",
              }}
            >
              {/* Project Image Preview */}
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  height: "clamp(190px, 25vw, 230px)",
                  overflow: "hidden",
                  background: "var(--bg-tertiary)",
                }}
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  style={{
                    objectFit: "cover",
                    transition: "transform 0.5s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "scale(1.06)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "scale(1)";
                  }}
                />

                {/* Status Badge */}
                <div
                  style={{
                    position: "absolute",
                    top: "14px",
                    right: "14px",
                    zIndex: 2,
                    display: "flex",
                    gap: "8px",
                  }}
                >
                  <span
                    style={{
                      fontSize: "0.75rem",
                      fontWeight: 700,
                      padding: "4px 10px",
                      borderRadius: "var(--radius-full)",
                      background:
                        project.status === "Ongoing"
                          ? "rgba(245, 158, 11, 0.9)"
                          : "rgba(16, 185, 129, 0.9)",
                      color: "#ffffff",
                      backdropFilter: "blur(8px)",
                    }}
                  >
                    {project.status}
                  </span>
                </div>
              </div>

              {/* Card Content */}
              <div
                style={{
                  padding: "28px",
                  display: "flex",
                  flexDirection: "column",
                  flexGrow: 1,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    marginBottom: "8px",
                  }}
                >
                  <span
                    style={{
                      fontSize: "0.78rem",
                      fontWeight: 600,
                      textTransform: "uppercase",
                      letterSpacing: "1px",
                      color: "var(--accent-cyan)",
                    }}
                  >
                    {project.category}
                  </span>
                </div>

                <h3
                  style={{
                    fontSize: "1.35rem",
                    fontWeight: 700,
                    color: "var(--text-main)",
                    marginBottom: "8px",
                  }}
                >
                  {project.title}
                </h3>

                <p
                  style={{
                    fontSize: "0.92rem",
                    color: "var(--text-muted)",
                    lineHeight: 1.6,
                    marginBottom: "20px",
                  }}
                >
                  {project.tagline}
                </p>

                {/* Tech Pills */}
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "8px",
                    marginBottom: "24px",
                  }}
                >
                  {project.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      style={{
                        fontSize: "0.78rem",
                        fontWeight: 500,
                        padding: "4px 10px",
                        borderRadius: "var(--radius-sm)",
                        background: "var(--bg-tertiary)",
                        border: "1px solid var(--border-color)",
                        color: "var(--text-main)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Key Bullet Highlights */}
                <ul
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                    marginBottom: "28px",
                    marginTop: "auto",
                  }}
                >
                  {project.highlights.slice(0, 2).map((item, hIdx) => (
                    <li
                      key={hIdx}
                      style={{
                        fontSize: "0.85rem",
                        color: "var(--text-dim)",
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "8px",
                        lineHeight: 1.4,
                      }}
                    >
                      <span
                        style={{
                          width: "5px",
                          height: "5px",
                          borderRadius: "50%",
                          background: "var(--accent-cyan)",
                          marginTop: "6px",
                          flexShrink: 0,
                        }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Bottom Actions */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    paddingTop: "16px",
                    borderTop: "1px solid var(--border-color)",
                  }}
                >
                  {project.caseStudyUrl ? (
                    <Link
                      href={project.caseStudyUrl}
                      className="btn btn-primary"
                      style={{
                        width: "100%",
                        padding: "10px 18px",
                        fontSize: "0.88rem",
                      }}
                    >
                      <span>Explore Case Study</span>
                      <ArrowRight size={16} />
                    </Link>
                  ) : (
                    <span
                      style={{
                        fontSize: "0.85rem",
                        color: "var(--text-dim)",
                        fontStyle: "italic",
                      }}
                    >
                      Production Ready
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
