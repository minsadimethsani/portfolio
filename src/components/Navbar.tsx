"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeToggle from "./ThemeToggle";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { personalInfo } from "@/data/portfolioData";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Skills", href: "/skills" },
    { name: "Services", href: "/services" },
    { name: "Projects", href: "/projects" },
    { name: "Contact", href: "/contact" },
  ];

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(href);
  };

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        backdropFilter: "blur(18px)",
        WebkitBackdropFilter: "blur(18px)",
        backgroundColor: scrolled ? "var(--bg-glass)" : "transparent",
        borderBottom: scrolled ? "1px solid var(--border-color)" : "1px solid transparent",
        transition: "var(--transition-normal)",
        padding: scrolled ? "14px 0" : "22px 0",
      }}
    >
      <div className="container" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        {/* Brand Logo */}
        <Link
          href="/"
          style={{
            textDecoration: "none",
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <span
            style={{
              fontSize: "1.45rem",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: "var(--text-main)",
            }}
          >
            {personalInfo.shortName}
            <span style={{ color: "var(--accent-cyan)" }}></span>
          </span>
          <span
            className="nav-available-badge"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              fontSize: "0.72rem",
              fontWeight: 600,
              padding: "3px 10px",
              borderRadius: "var(--radius-full)",
              background: "rgba(16, 185, 129, 0.12)",
              color: "var(--accent-emerald)",
              border: "1px solid rgba(16, 185, 129, 0.25)",
            }}
          >
            <span
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                background: "var(--accent-emerald)",
                boxShadow: "0 0 8px var(--accent-emerald)",
              }}
            />
            Available
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          style={{
            display: "none",
            alignItems: "center",
            gap: "12px",
          }}
          className="desktop-nav"
        >
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.name}
                href={link.href}
                style={{
                  color: active ? "var(--accent-cyan)" : "var(--text-muted)",
                  textDecoration: "none",
                  fontSize: "0.93rem",
                  fontWeight: active ? 600 : 500,
                  transition: "var(--transition-fast)",
                  position: "relative",
                  padding: "6px 14px",
                  borderRadius: "var(--radius-full)",
                  background: active ? "rgba(6, 182, 212, 0.12)" : "transparent",
                  border: active ? "1px solid rgba(6, 182, 212, 0.3)" : "1px solid transparent",
                }}
                onMouseEnter={(e) => {
                  if (!active) {
                    e.currentTarget.style.color = "var(--accent-cyan)";
                    e.currentTarget.style.background = "rgba(6, 182, 212, 0.06)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!active) {
                    e.currentTarget.style.color = "var(--text-muted)";
                    e.currentTarget.style.background = "transparent";
                  }
                }}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Right CTA & Theme Toggle */}
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <ThemeToggle />

          <Link
            href="/contact"
            className="btn btn-primary nav-cta-btn"
            style={{
              padding: "9px 20px",
              fontSize: "0.88rem",
              display: "none",
            }}
          >
            Let&apos;s Connect
            <ArrowUpRight size={16} />
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle navigation menu"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "40px",
              height: "40px",
              borderRadius: "var(--radius-sm)",
              background: "var(--bg-tertiary)",
              border: "1px solid var(--border-color)",
              color: "var(--text-main)",
              cursor: "pointer",
            }}
            className="mobile-toggle-btn"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div
          style={{
            position: "absolute",
            top: "100%",
            left: 0,
            right: 0,
            maxHeight: "calc(100vh - 75px)",
            overflowY: "auto",
            background: "var(--bg-secondary)",
            borderBottom: "1px solid var(--border-color)",
            padding: "20px 20px 26px",
            boxShadow: "var(--shadow-lg)",
            display: "flex",
            flexDirection: "column",
            gap: "8px",
          }}
        >
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                style={{
                  color: active ? "var(--accent-cyan)" : "var(--text-main)",
                  textDecoration: "none",
                  fontSize: "1rem",
                  fontWeight: active ? 600 : 500,
                  padding: "10px 14px",
                  borderRadius: "var(--radius-sm)",
                  background: active ? "rgba(6, 182, 212, 0.12)" : "transparent",
                  border: active ? "1px solid rgba(6, 182, 212, 0.25)" : "1px solid transparent",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <span>{link.name}</span>
                {active && (
                  <span
                    style={{
                      width: "6px",
                      height: "6px",
                      borderRadius: "50%",
                      background: "var(--accent-cyan)",
                      boxShadow: "0 0 8px var(--accent-cyan)",
                    }}
                  />
                )}
              </Link>
            );
          })}

          <Link
            href="/contact"
            onClick={() => setIsOpen(false)}
            className="btn btn-primary"
            style={{ width: "100%", marginTop: "12px" }}
          >
            Get In Touch
            <ArrowUpRight size={18} />
          </Link>
        </div>
      )}

      <style jsx>{`
        @media (max-width: 480px) {
          .nav-available-badge {
            display: none !important;
          }
        }
        @media (min-width: 860px) {
          .desktop-nav {
            display: flex !important;
          }
          .nav-cta-btn {
            display: inline-flex !important;
          }
          .mobile-toggle-btn {
            display: none !important;
          }
        }
      `}</style>
    </header>
  );
}
