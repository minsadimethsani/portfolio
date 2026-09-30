import Hero from "@/components/Hero";
import Link from "next/link";
import { User, Wand2, Briefcase, FolderGit2, MessageSquare, ArrowRight } from "lucide-react";

export default function Home() {
  const sections = [
    {
      title: "About Me",
      description: "Discover my background, degree from Rajarata University, software engineering experience, and accredited references.",
      href: "/about",
      icon: User,
      accent: "var(--accent-cyan)",
      badge: "Experience & Education",
    },
    {
      title: "Skills & Proficiencies",
      description: "Android development, Deep Learning CNNs, React Native, Java, Kotlin, TypeScript, and modern engineering tools.",
      href: "/skills",
      icon: Wand2,
      accent: "var(--accent-blue)",
      badge: "Tech Capabilities",
    },
    {
      title: "Services & Offerings",
      description: "Mobile app engineering, AI/computer vision model integration, and full-stack web applications.",
      href: "/services",
      icon: Briefcase,
      accent: "var(--accent-purple)",
      badge: "What I Deliver",
    },
    {
      title: "Featured Projects",
      description: "Explore ongoing research and production systems including Snake Species ID and Caregiver coordination apps.",
      href: "/projects",
      icon: FolderGit2,
      accent: "var(--accent-emerald)",
      badge: "Portfolio Systems",
    },
    {
      title: "Get In Touch",
      description: "Open for full-time software engineering roles, research collaborations, and project inquiries.",
      href: "/contact",
      icon: MessageSquare,
      accent: "#f59e0b",
      badge: "Let's Connect",
    },
  ];

  return (
    <>
      <Hero />

      {/* Explore Pages Hub */}
      <section className="section-wrap" style={{ paddingTop: "20px", paddingBottom: "100px" }}>
        <div className="container">
          <div className="section-header">
            <div className="section-badge">
              <FolderGit2 size={14} />
              <span>Explore My Portfolio</span>
            </div>
            <h2 className="section-title">
              Navigate Through <span className="gradient-text">My Work</span>
            </h2>
            <p className="section-subtitle">
              Jump directly to specific pages to explore my experience, skill matrix, services, project case studies, and contact channels.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
              gap: "clamp(16px, 2.5vw, 24px)",
            }}
          >
            {sections.map((sec) => {
              const Icon = sec.icon;
              return (
                <Link
                  key={sec.title}
                  href={sec.href}
                  className="glass-card"
                  style={{
                    textDecoration: "none",
                    padding: "clamp(20px, 3vw, 30px)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    transition: "var(--transition-fast)",
                    border: "1px solid var(--border-color)",
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginBottom: "18px",
                      }}
                    >
                      <div
                        style={{
                          width: "48px",
                          height: "48px",
                          borderRadius: "var(--radius-md)",
                          background: `rgba(6, 182, 212, 0.1)`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: sec.accent,
                          border: `1px solid rgba(255, 255, 255, 0.08)`,
                        }}
                      >
                        <Icon size={24} />
                      </div>
                      <span
                        style={{
                          fontSize: "0.75rem",
                          fontWeight: 600,
                          textTransform: "uppercase",
                          letterSpacing: "1px",
                          color: "var(--text-dim)",
                          background: "var(--bg-tertiary)",
                          padding: "4px 10px",
                          borderRadius: "var(--radius-full)",
                        }}
                      >
                        {sec.badge}
                      </span>
                    </div>

                    <h3
                      style={{
                        fontSize: "1.25rem",
                        fontWeight: 700,
                        color: "var(--text-main)",
                        marginBottom: "10px",
                      }}
                    >
                      {sec.title}
                    </h3>
                    <p
                      style={{
                        fontSize: "0.92rem",
                        color: "var(--text-muted)",
                        lineHeight: 1.6,
                        marginBottom: "20px",
                      }}
                    >
                      {sec.description}
                    </p>
                  </div>

                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "8px",
                      fontSize: "0.9rem",
                      fontWeight: 600,
                      color: sec.accent,
                    }}
                  >
                    <span>View Page</span>
                    <ArrowRight size={16} />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
