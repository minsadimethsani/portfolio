"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDown, Mail, Sparkles, Briefcase, FileText, Phone, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";
import { personalInfo } from "@/data/portfolioData";

export default function Hero() {
  return (
    <section
      id="home"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        position: "relative",
        paddingTop: "clamp(95px, 12vw, 120px)",
        paddingBottom: "clamp(45px, 8vw, 80px)",
        overflow: "hidden",
      }}
    >
      {/* Ambient background glows */}
      <div className="ambient-glow ambient-cyan" />
      <div className="ambient-glow ambient-purple" />

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
            gap: "clamp(36px, 5vw, 60px)",
            alignItems: "center",
          }}
        >
          {/* Left Column: Intro copy */}
          <div>
            {/* Live Role Badge */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "8px 16px",
                borderRadius: "var(--radius-full)",
                background: "rgba(6, 182, 212, 0.1)",
                border: "1px solid rgba(6, 182, 212, 0.25)",
                color: "var(--accent-cyan)",
                fontSize: "0.85rem",
                fontWeight: 600,
                marginBottom: "20px",
              }}
            >
              <Briefcase size={16} />
              <span>Software Engineer @ Codezela Technologies</span>
            </div>

            <h1
              style={{
                fontSize: "clamp(2.1rem, 5.5vw, 3.8rem)",
                fontWeight: 800,
                lineHeight: 1.1,
                letterSpacing: "-0.03em",
                color: "var(--text-main)",
                marginBottom: "16px",
              }}
            >
              Hi, I&apos;m <span className="gradient-text">{personalInfo.heroName}</span>
            </h1>

            <h2
              style={{
                fontSize: "clamp(1.2rem, 2.5vw, 1.5rem)",
                fontWeight: 600,
                color: "var(--accent-cyan)",
                marginBottom: "16px",
              }}
            >
              {personalInfo.role} • Cloud, Mobile & AI
            </h2>

            <p
              style={{
                fontSize: "1.05rem",
                color: "var(--text-muted)",
                lineHeight: 1.7,
                marginBottom: "24px",
                maxWidth: "580px",
              }}
            >
              {personalInfo.summary}
            </p>

            {/* Quick Contact Badges */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "16px",
                fontSize: "0.88rem",
                color: "var(--text-dim)",
                marginBottom: "32px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <MapPin size={15} style={{ color: "var(--accent-cyan)" }} />
                <span>{personalInfo.location}</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <Phone size={15} style={{ color: "var(--accent-emerald)" }} />
                <span>{personalInfo.phone}</span>
              </div>
            </div>

            {/* CTAs */}
            <div
              className="hero-ctas"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "14px",
                flexWrap: "wrap",
                marginBottom: "36px",
              }}
            >
              <Link href="/projects" className="btn btn-primary">
                View My Projects
                <ArrowDown size={18} style={{ transform: "rotate(-90deg)" }} />
              </Link>
              <Link href="/contact" className="btn btn-secondary">
                Get In Touch
                <Mail size={18} />
              </Link>
              <Link
                href="/about"
                className="btn btn-outline"
                style={{ fontSize: "0.9rem" }}
              >
                <FileText size={16} />
                Experience & Education
              </Link>
            </div>

            {/* Social Links */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "16px",
              }}
            >
              <span
                style={{
                  fontSize: "0.85rem",
                  textTransform: "uppercase",
                  letterSpacing: "1px",
                  color: "var(--text-dim)",
                  fontWeight: 600,
                }}
              >
                Connect:
              </span>

              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                style={{
                  width: "42px",
                  height: "42px",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "var(--bg-card)",
                  border: "1px solid var(--border-color)",
                  color: "var(--text-main)",
                  transition: "var(--transition-fast)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "var(--accent-cyan)";
                  e.currentTarget.style.color = "var(--accent-cyan)";
                  e.currentTarget.style.transform = "translateY(-3px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "var(--border-color)";
                  e.currentTarget.style.color = "var(--text-main)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <GithubIcon size={20} />
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                style={{
                  width: "42px",
                  height: "42px",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "var(--bg-card)",
                  border: "1px solid var(--border-color)",
                  color: "var(--text-main)",
                  transition: "var(--transition-fast)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "var(--accent-blue)";
                  e.currentTarget.style.color = "var(--accent-blue)";
                  e.currentTarget.style.transform = "translateY(-3px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "var(--border-color)";
                  e.currentTarget.style.color = "var(--text-main)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <LinkedinIcon size={20} />
              </a>

              <a
                href={`mailto:${personalInfo.email}`}
                aria-label="Direct Email"
                style={{
                  width: "42px",
                  height: "42px",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "var(--bg-card)",
                  border: "1px solid var(--border-color)",
                  color: "var(--text-main)",
                  transition: "var(--transition-fast)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "var(--accent-purple)";
                  e.currentTarget.style.color = "var(--accent-purple)";
                  e.currentTarget.style.transform = "translateY(-3px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "var(--border-color)";
                  e.currentTarget.style.color = "var(--text-main)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Right Column: Hero Visual Image with Floating Tech Chips */}
          <div
            style={{
              position: "relative",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            {/* Ambient Circular Glow */}
            <div
              style={{
                position: "absolute",
                width: "min(340px, 80vw)",
                height: "min(340px, 80vw)",
                borderRadius: "50%",
                background: "var(--gradient-primary)",
                filter: "blur(60px)",
                opacity: 0.35,
                zIndex: 0,
              }}
            />

            {/* Profile Avatar Card */}
            <div
              style={{
                position: "relative",
                zIndex: 1,
                width: "min(290px, 72vw)",
                height: "min(290px, 72vw)",
                borderRadius: "50%",
                padding: "8px",
                background: "linear-gradient(135deg, rgba(6, 182, 212, 0.8), rgba(99, 102, 241, 0.8))",
                boxShadow: "0 20px 50px rgba(0, 0, 0, 0.4)",
              }}
            >
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  height: "100%",
                  borderRadius: "50%",
                  overflow: "hidden",
                  border: "4px solid var(--bg-primary)",
                }}
              >
                <Image
                  src="/minsadi-profile.jpg"
                  alt={personalInfo.heroName}
                  fill
                  sizes="320px"
                  priority
                  style={{
                    objectFit: "cover",
                    objectPosition: "center 18%",
                  }}
                />
              </div>
            </div>

            {/* Floating Chip 1: Next.js & Full-Stack */}
            <div
              className="glass-card animate-float"
              style={{
                position: "absolute",
                top: "6%",
                right: "0px",
                zIndex: 2,
                padding: "8px 14px",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                borderRadius: "var(--radius-full)",
                border: "1px solid rgba(6, 182, 212, 0.4)",
                background: "var(--bg-glass)",
                boxShadow: "var(--shadow-md)",
              }}
            >
              <span
                style={{
                  width: "10px",
                  height: "10px",
                  borderRadius: "50%",
                  background: "#10b981",
                  boxShadow: "0 0 10px #10b981",
                }}
              />
              <span style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--text-main)" }}>
                Next.js & React
              </span>
            </div>

            {/* Floating Chip 2: Mobile & AI */}
            <div
              className="glass-card"
              style={{
                position: "absolute",
                bottom: "6%",
                left: "0px",
                zIndex: 2,
                padding: "8px 14px",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                borderRadius: "var(--radius-full)",
                border: "1px solid rgba(99, 102, 241, 0.4)",
                background: "var(--bg-glass)",
                boxShadow: "var(--shadow-md)",
                animation: "floatAnimation 6s ease-in-out infinite 1s",
              }}
            >
              <Sparkles size={16} style={{ color: "#f59e0b" }} />
              <span style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--text-main)" }}>
                Mobile & CNNs
              </span>
            </div>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div
          style={{
            marginTop: "clamp(45px, 8vw, 80px)",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 140px), 1fr))",
            gap: "clamp(12px, 2.5vw, 20px)",
          }}
        >
          {[
            { label: "Industry Experience", val: "Codezela Tech", desc: "Software Engineer" },
            { label: "Degree & Education", val: "BSc IT Graduate", desc: "Rajarata University" },
            { label: "Production Projects", val: "5+ Systems", desc: "Next.js, Mobile & AI" },
            { label: "Professional Training", val: "JavaSE & CA", desc: "UCSC & CA Sri Lanka" },
          ].map((stat, i) => (
            <div
              key={i}
              className="glass-card"
              style={{
                padding: "clamp(16px, 3vw, 24px) clamp(12px, 2.5vw, 20px)",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontSize: "1.35rem",
                  fontWeight: 700,
                  color: "var(--accent-cyan)",
                  marginBottom: "4px",
                }}
              >
                {stat.val}
              </div>
              <div style={{ fontSize: "0.88rem", fontWeight: 600, color: "var(--text-main)" }}>
                {stat.label}
              </div>
              <div style={{ fontSize: "0.78rem", color: "var(--text-dim)", marginTop: "4px" }}>
                {stat.desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
