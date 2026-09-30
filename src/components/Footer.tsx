"use client";

import Link from "next/link";
import { ArrowUp, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";
import { personalInfo } from "@/data/portfolioData";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      style={{
        background: "var(--bg-primary)",
        borderTop: "1px solid var(--border-color)",
        padding: "60px 0 30px",
        position: "relative",
      }}
    >
      <div className="container">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "30px",
            paddingBottom: "40px",
            borderBottom: "1px solid var(--border-color)",
          }}
        >
          {/* Brand Info */}
          <div>
            <Link
              href="#home"
              style={{
                textDecoration: "none",
                fontSize: "1.45rem",
                fontWeight: 800,
                color: "var(--text-main)",
                display: "inline-block",
                marginBottom: "8px",
              }}
            >
              {personalInfo.shortName}
              <span style={{ color: "var(--accent-cyan)" }}>.</span>
            </Link>
            <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", maxWidth: "400px" }}>
              Computing Undergraduate passionate about Mobile Engineering, Computer Vision, and Full-Stack Development.
            </p>
          </div>

          {/* Socials & Back to Top */}
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                background: "var(--bg-tertiary)",
                border: "1px solid var(--border-color)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--text-main)",
                transition: "var(--transition-fast)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--accent-cyan)";
                e.currentTarget.style.color = "var(--accent-cyan)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--border-color)";
                e.currentTarget.style.color = "var(--text-main)";
              }}
            >
              <GithubIcon size={18} />
            </a>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                background: "var(--bg-tertiary)",
                border: "1px solid var(--border-color)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--text-main)",
                transition: "var(--transition-fast)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--accent-blue)";
                e.currentTarget.style.color = "var(--accent-blue)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--border-color)";
                e.currentTarget.style.color = "var(--text-main)";
              }}
            >
              <LinkedinIcon size={18} />
            </a>

            <a
              href={`mailto:${personalInfo.email}`}
              aria-label="Email"
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                background: "var(--bg-tertiary)",
                border: "1px solid var(--border-color)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--text-main)",
                transition: "var(--transition-fast)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--accent-purple)";
                e.currentTarget.style.color = "var(--accent-purple)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--border-color)";
                e.currentTarget.style.color = "var(--text-main)";
              }}
            >
              <Mail size={18} />
            </a>

            <button
              onClick={scrollToTop}
              aria-label="Scroll to top"
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                background: "var(--bg-tertiary)",
                border: "1px solid var(--border-color)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "var(--text-main)",
                cursor: "pointer",
                transition: "var(--transition-fast)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--accent-cyan)";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "var(--border-color)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <ArrowUp size={18} />
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "16px",
            paddingTop: "24px",
            fontSize: "0.85rem",
            color: "var(--text-dim)",
          }}
        >
          <div>
            &copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <span>Powered by Next.js 16 & React 19</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
