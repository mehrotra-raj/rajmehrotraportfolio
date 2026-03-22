"use client";
import { useEffect, useRef, useState } from "react";

const PROJECTS = [
  {
    id: "01",
    name: "Retriev",
    tagline: "RAG Document Intelligence",
    desc: "Full-stack RAG pipeline for PDF Q&A. Cosine similarity retrieval, chunked embeddings, async job processing, and a clean React interface. Powered by Groq API.",
    tech: ["Node.js", "Express", "MongoDB", "React", "Groq API"],
    status: "Live",
    statusDot: "#22c55e",
    link: "https://github.com/mehrotra-raj",
    featured: true,
  },
  {
    id: "02",
    name: "DevStash",
    tagline: "Developer Portfolio Platform",
    desc: "Platform for developers to build public profiles, showcase projects, and get discovered. Next.js SSG/ISR for performance. Cloudinary CDN for assets.",
    tech: ["Next.js", "MongoDB", "Tailwind", "Cloudinary"],
    status: "Live",
    statusDot: "#22c55e",
    link: "https://github.com/mehrotra-raj",
    featured: false,
  },
  {
    id: "03",
    name: "Hapttitude Books",
    tagline: "E-Commerce Bookstore",
    desc: "Freelance client project. Full-featured bookstore with cart, Stripe payments, inventory management, and an admin dashboard. Real users, real transactions.",
    tech: ["Node.js", "React", "MongoDB", "Stripe", "Express"],
    status: "Deployed",
    statusDot: "#7c6fff",
    link: "https://github.com/mehrotra-raj",
    featured: false,
  },
  {
    id: "04",
    name: "Charon",
    tagline: "Distributed Job Queue System",
    desc: "Built from first principles — priority scheduling, retry logic with exponential backoff, dead-letter queues, and real-time observability. No BullMQ. No shortcuts.",
    tech: ["Node.js", "Redis", "MongoDB", "Docker"],
    status: "In progress",
    statusDot: "#f59e0b",
    link: "https://github.com/mehrotra-raj",
    featured: false,
  },
];

export default function Projects() {
  const ref = useRef<HTMLElement>(null);
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    const els = ref.current?.querySelectorAll(".reveal");
    if (!els) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        });
      },
      { threshold: 0.1 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section
      id="projects"
      ref={ref}
      style={{ position: "relative", zIndex: 2, padding: "100px 6%" }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div className="reveal" style={{ marginBottom: "72px" }}>
          <div className="label" style={{ marginBottom: "16px" }}>
            Selected work
          </div>
          <h2
            className="display"
            style={{
              fontSize: "clamp(2.5rem,5vw,4rem)",
              color: "var(--white)",
            }}
          >
            Things I&apos;ve <span className="grad-text">shipped</span>
          </h2>
        </div>

        {/* Featured project */}
        {PROJECTS.filter((p) => p.featured).map((p) => (
          <div
            key={p.id}
            className="glass-2 reveal lift project-featured"
            style={{
              padding: "52px",
              marginBottom: "24px",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "60px",
              alignItems: "center",
              transitionDelay: "0.1s",
            }}
          >
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  marginBottom: "20px",
                }}
              >
                <span
                  className="mono"
                  style={{ fontSize: "0.75rem", color: "var(--grey-3)" }}
                >
                  {p.id}
                </span>
                <div
                  style={{
                    width: "1px",
                    height: "12px",
                    background: "var(--border-2)",
                  }}
                />
                <span
                  style={{ display: "flex", alignItems: "center", gap: "6px" }}
                >
                  <span
                    style={{
                      width: "6px",
                      height: "6px",
                      borderRadius: "50%",
                      background: p.statusDot,
                      boxShadow: `0 0 8px ${p.statusDot}`,
                    }}
                  />
                  <span
                    className="mono"
                    style={{ fontSize: "0.72rem", color: "var(--grey-3)" }}
                  >
                    {p.status}
                  </span>
                </span>
              </div>
              <h3
                className="display"
                style={{
                  fontSize: "2.8rem",
                  color: "var(--white)",
                  marginBottom: "12px",
                }}
              >
                {p.name}
              </h3>
              <p
                className="label"
                style={{ marginBottom: "20px", color: "var(--accent-3)" }}
              >
                {p.tagline}
              </p>
              <p
                style={{
                  color: "var(--grey-2)",
                  lineHeight: 1.8,
                  fontSize: "0.95rem",
                  marginBottom: "28px",
                }}
              >
                {p.desc}
              </p>
              <a
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
                style={{ fontSize: "0.8rem" }}
              >
                View on GitHub ↗
              </a>
            </div>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "10px",
                alignContent: "flex-start",
              }}
            >
              {p.tech.map((t) => (
                <span
                  key={t}
                  className="tag"
                  style={{ fontSize: "0.75rem", padding: "6px 14px" }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}

        {/* Grid projects */}
        <div
          className="projects-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3,1fr)",
            gap: "20px",
          }}
        >
          {PROJECTS.filter((p) => !p.featured).map((p, i) => (
            <div
              key={p.id}
              className="glass reveal"
              onMouseEnter={() => setHovered(p.id)}
              onMouseLeave={() => setHovered(null)}
              style={{
                padding: "36px",
                transition: "all 0.4s cubic-bezier(0.16,1,0.3,1)",
                transform:
                  hovered === p.id ? "translateY(-6px)" : "translateY(0)",
                boxShadow:
                  hovered === p.id
                    ? "0 30px 80px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.1)"
                    : "none",
                transitionDelay: `${0.15 + i * 0.07}s`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  marginBottom: "24px",
                }}
              >
                <span
                  className="mono"
                  style={{ fontSize: "0.7rem", color: "var(--grey-3)" }}
                >
                  {p.id}
                </span>
                <span
                  style={{ display: "flex", alignItems: "center", gap: "6px" }}
                >
                  <span
                    style={{
                      width: "5px",
                      height: "5px",
                      borderRadius: "50%",
                      background: p.statusDot,
                    }}
                  />
                  <span
                    className="mono"
                    style={{ fontSize: "0.68rem", color: "var(--grey-3)" }}
                  >
                    {p.status}
                  </span>
                </span>
              </div>
              <h3
                className="display"
                style={{
                  fontSize: "1.6rem",
                  color: "var(--white)",
                  marginBottom: "8px",
                }}
              >
                {p.name}
              </h3>
              <p
                className="label"
                style={{ marginBottom: "14px", color: "var(--accent-3)" }}
              >
                {p.tagline}
              </p>
              <p
                style={{
                  color: "var(--grey-3)",
                  lineHeight: 1.75,
                  fontSize: "0.875rem",
                  marginBottom: "24px",
                }}
              >
                {p.desc}
              </p>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "6px",
                  marginBottom: "24px",
                }}
              >
                {p.tech.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
              <a
                href={p.link}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.8rem",
                  fontWeight: 500,
                  color: hovered === p.id ? "var(--accent-3)" : "var(--grey-3)",
                  textDecoration: "none",
                  transition: "color 0.2s",
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                }}
              >
                View project{" "}
                <span
                  style={{
                    transform:
                      hovered === p.id ? "translateX(3px)" : "translateX(0)",
                    transition: "transform 0.2s",
                  }}
                >
                  →
                </span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
