"use client";

import { useState } from "react";
import { Mail, MapPin, Copy, Check, Send, MessageSquare } from "lucide-react";
import { LinkedinIcon, GithubIcon } from "./SocialIcons";
import { personalInfo } from "@/data/portfolioData";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate responsive asynchronous sending
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormState({ name: "", email: "", subject: "", message: "" });
    }, 1200);
  };

  return (
    <section id="contact" className="section-wrap" style={{ background: "var(--bg-secondary)" }}>
      <div className="container">
        {/* Header */}
        <div className="section-header">
          <div className="section-badge">
            <MessageSquare size={14} />
            <span>Get In Touch</span>
          </div>
          <h2 className="section-title">
            Let&apos;s Build <span className="gradient-text">Together</span>
          </h2>
          <p className="section-subtitle">
            Whether you have a full-time software engineering role, a collaborative project, or simply want to connect, my inbox is always open.
          </p>
        </div>

        {/* Contact Container */}
        <div
          className="glass-card"
          style={{
            padding: "clamp(20px, 4vw, 50px)",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
            gap: "clamp(28px, 4vw, 50px)",
            alignItems: "start",
          }}
        >
          {/* Left Info Column */}
          <div>
            <h3
              style={{
                fontSize: "1.6rem",
                fontWeight: 700,
                color: "var(--text-main)",
                marginBottom: "16px",
              }}
            >
              Contact Information
            </h3>
            <p
              style={{
                color: "var(--text-muted)",
                lineHeight: 1.7,
                marginBottom: "32px",
                fontSize: "1rem",
              }}
            >
              I am actively seeking software engineering roles, collaborative development projects, and innovative research opportunities. Feel free to reach out directly!
            </p>

            {/* Email item with Copy Button */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "16px",
                padding: "16px 20px",
                background: "var(--bg-tertiary)",
                borderRadius: "var(--radius-md)",
                border: "1px solid var(--border-color)",
                marginBottom: "18px",
              }}
            >
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "12px",
                  background: "rgba(6, 182, 212, 0.15)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--accent-cyan)",
                  flexShrink: 0,
                }}
              >
                <Mail size={22} />
              </div>

              <div style={{ flexGrow: 1, minWidth: 0 }}>
                <div style={{ fontSize: "0.78rem", color: "var(--text-dim)", textTransform: "uppercase", letterSpacing: "1px", fontWeight: 600 }}>
                  Email Address
                </div>
                <a
                  href={`mailto:${personalInfo.email}`}
                  style={{
                    color: "var(--text-main)",
                    fontWeight: 600,
                    fontSize: "0.95rem",
                    textDecoration: "none",
                    wordBreak: "break-all",
                  }}
                >
                  {personalInfo.email}
                </a>
              </div>

              <button
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                title="Copy to clipboard"
                style={{
                  padding: "8px 12px",
                  borderRadius: "var(--radius-sm)",
                  background: copied ? "var(--accent-emerald)" : "var(--bg-secondary)",
                  border: "1px solid var(--border-color)",
                  color: "#ffffff",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  transition: "var(--transition-fast)",
                }}
              >
                {copied ? (
                  <>
                    <Check size={14} />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            {/* LinkedIn Info */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "16px",
                padding: "16px 20px",
                background: "var(--bg-tertiary)",
                borderRadius: "var(--radius-md)",
                border: "1px solid var(--border-color)",
                marginBottom: "18px",
              }}
            >
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "12px",
                  background: "rgba(59, 130, 246, 0.15)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--accent-blue)",
                  flexShrink: 0,
                }}
              >
                <LinkedinIcon size={22} />
              </div>

              <div style={{ flexGrow: 1 }}>
                <div style={{ fontSize: "0.78rem", color: "var(--text-dim)", textTransform: "uppercase", letterSpacing: "1px", fontWeight: 600 }}>
                  LinkedIn Network
                </div>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    color: "var(--text-main)",
                    fontWeight: 600,
                    fontSize: "0.95rem",
                    textDecoration: "none",
                  }}
                >
                  linkedin.com/in/minsadimethsani
                </a>
              </div>
            </div>

            {/* GitHub Info */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "16px",
                padding: "16px 20px",
                background: "var(--bg-tertiary)",
                borderRadius: "var(--radius-md)",
                border: "1px solid var(--border-color)",
                marginBottom: "18px",
              }}
            >
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "12px",
                  background: "rgba(139, 92, 246, 0.15)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--accent-purple)",
                  flexShrink: 0,
                }}
              >
                <GithubIcon size={22} />
              </div>

              <div style={{ flexGrow: 1 }}>
                <div style={{ fontSize: "0.78rem", color: "var(--text-dim)", textTransform: "uppercase", letterSpacing: "1px", fontWeight: 600 }}>
                  GitHub Profile
                </div>
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    color: "var(--text-main)",
                    fontWeight: 600,
                    fontSize: "0.95rem",
                    textDecoration: "none",
                  }}
                >
                  github.com/minsadimethsani
                </a>
              </div>
            </div>

            {/* Location item */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "16px",
                padding: "16px 20px",
                background: "var(--bg-tertiary)",
                borderRadius: "var(--radius-md)",
                border: "1px solid var(--border-color)",
              }}
            >
              <div
                style={{
                  width: "44px",
                  height: "44px",
                  borderRadius: "12px",
                  background: "rgba(16, 185, 129, 0.15)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "var(--accent-emerald)",
                  flexShrink: 0,
                }}
              >
                <MapPin size={22} />
              </div>

              <div>
                <div style={{ fontSize: "0.78rem", color: "var(--text-dim)", textTransform: "uppercase", letterSpacing: "1px", fontWeight: 600 }}>
                  Location
                </div>
                <div style={{ color: "var(--text-main)", fontWeight: 600, fontSize: "0.95rem" }}>
                  Sri Lanka • Available for Remote & On-Site
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div>
            <h3
              style={{
                fontSize: "1.6rem",
                fontWeight: 700,
                color: "var(--text-main)",
                marginBottom: "20px",
              }}
            >
              Send a Direct Message
            </h3>

            {isSubmitted ? (
              <div
                style={{
                  padding: "36px",
                  borderRadius: "var(--radius-md)",
                  background: "rgba(16, 185, 129, 0.1)",
                  border: "1px solid rgba(16, 185, 129, 0.3)",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    width: "56px",
                    height: "56px",
                    borderRadius: "50%",
                    background: "var(--accent-emerald)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#ffffff",
                    margin: "0 auto 16px",
                  }}
                >
                  <Check size={28} />
                </div>
                <h4 style={{ fontSize: "1.25rem", color: "var(--text-main)", marginBottom: "8px" }}>
                  Message Received!
                </h4>
                <p style={{ color: "var(--text-muted)", fontSize: "0.95rem", marginBottom: "20px" }}>
                  Thank you for reaching out. I will review your inquiry and get back to you shortly.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="btn btn-secondary"
                  style={{ fontSize: "0.85rem", padding: "8px 20px" }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                <div>
                  <label
                    style={{
                      display: "block",
                      fontSize: "0.85rem",
                      fontWeight: 600,
                      color: "var(--text-muted)",
                      marginBottom: "8px",
                    }}
                  >
                    Your Full Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Alex Silva"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    style={{
                      width: "100%",
                      padding: "14px 18px",
                      borderRadius: "var(--radius-md)",
                      background: "var(--bg-tertiary)",
                      border: "1px solid var(--border-color)",
                      color: "var(--text-main)",
                      fontSize: "1rem",
                      outline: "none",
                      transition: "var(--transition-fast)",
                    }}
                    onFocus={(e) => (e.target.style.borderColor = "var(--accent-cyan)")}
                    onBlur={(e) => (e.target.style.borderColor = "var(--border-color)")}
                  />
                </div>

                <div>
                  <label
                    style={{
                      display: "block",
                      fontSize: "0.85rem",
                      fontWeight: 600,
                      color: "var(--text-muted)",
                      marginBottom: "8px",
                    }}
                  >
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="alex@example.com"
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    style={{
                      width: "100%",
                      padding: "14px 18px",
                      borderRadius: "var(--radius-md)",
                      background: "var(--bg-tertiary)",
                      border: "1px solid var(--border-color)",
                      color: "var(--text-main)",
                      fontSize: "1rem",
                      outline: "none",
                      transition: "var(--transition-fast)",
                    }}
                    onFocus={(e) => (e.target.style.borderColor = "var(--accent-cyan)")}
                    onBlur={(e) => (e.target.style.borderColor = "var(--border-color)")}
                  />
                </div>

                <div>
                  <label
                    style={{
                      display: "block",
                      fontSize: "0.85rem",
                      fontWeight: 600,
                      color: "var(--text-muted)",
                      marginBottom: "8px",
                    }}
                  >
                    Subject
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Full-time Role / Collaboration / Project Inquiry"
                    value={formState.subject}
                    onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                    style={{
                      width: "100%",
                      padding: "14px 18px",
                      borderRadius: "var(--radius-md)",
                      background: "var(--bg-tertiary)",
                      border: "1px solid var(--border-color)",
                      color: "var(--text-main)",
                      fontSize: "1rem",
                      outline: "none",
                      transition: "var(--transition-fast)",
                    }}
                    onFocus={(e) => (e.target.style.borderColor = "var(--accent-cyan)")}
                    onBlur={(e) => (e.target.style.borderColor = "var(--border-color)")}
                  />
                </div>

                <div>
                  <label
                    style={{
                      display: "block",
                      fontSize: "0.85rem",
                      fontWeight: 600,
                      color: "var(--text-muted)",
                      marginBottom: "8px",
                    }}
                  >
                    Your Message
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Describe your project, position, or message here..."
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    style={{
                      width: "100%",
                      padding: "14px 18px",
                      borderRadius: "var(--radius-md)",
                      background: "var(--bg-tertiary)",
                      border: "1px solid var(--border-color)",
                      color: "var(--text-main)",
                      fontSize: "1rem",
                      outline: "none",
                      fontFamily: "inherit",
                      resize: "vertical",
                      transition: "var(--transition-fast)",
                    }}
                    onFocus={(e) => (e.target.style.borderColor = "var(--accent-cyan)")}
                    onBlur={(e) => (e.target.style.borderColor = "var(--border-color)")}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn-primary"
                  style={{
                    width: "100%",
                    padding: "14px 24px",
                    fontSize: "1rem",
                    cursor: isSubmitting ? "not-allowed" : "pointer",
                    opacity: isSubmitting ? 0.7 : 1,
                  }}
                >
                  {isSubmitting ? (
                    <span>Sending Message...</span>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send size={18} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
