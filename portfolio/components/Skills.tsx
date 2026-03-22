"use client";
import { useEffect, useRef } from "react";

const GROUPS = [
  {
    label: "Backend",
    color: "var(--accent)",
    skills: [
      "Node.js",
      "Express",
      "REST APIs",
      "MongoDB",
      "Redis",
      "Message Queues",
    ],
  },
  {
    label: "Languages",
    color: "#a78bfa",
    skills: ["C++", "JavaScript", "Python"],
  },
  {
    label: "Frontend",
    color: "#c4b5fd",
    skills: ["React.js", "Next.js", "Tailwind CSS", "HTML / CSS"],
  },
  {
    label: "Systems & DSA",
    color: "#818cf8",
    skills: ["Data Structures", "Algorithms", "Design Patterns"],
  },
];

const TOOLS = [
  "Git",
  "Docker",
  "Linux",
  "Postman",
  "VS Code",
  "MongoDB Atlas",
  "Vercel",
  "Cloudinary",
  "JWT",
  "WebSockets",
  "Nginx",
  "GitHub Actions",
];

export default function Skills() {
  const ref = useRef<HTMLElement>(null);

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
      id="skills"
      ref={ref}
      style={{
        position: "relative",
        zIndex: 2,
        paddingTop: "100px",
        paddingBottom: "100px",
        paddingLeft: "6%",
        paddingRight: "6%",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div className="reveal" style={{ marginBottom: "72px" }}>
          <div className="label" style={{ marginBottom: "16px" }}>
            Capabilities
          </div>
          <h2
            className="display"
            style={{
              fontSize: "clamp(2.5rem,5vw,4rem)",
              color: "var(--white)",
            }}
          >
            My <span className="grad-text">arsenal</span>
          </h2>
        </div>

        {/* Skill groups */}
        <div
          className="skills-groups"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2,1fr)",
            gap: "20px",
            marginBottom: "20px",
          }}
        >
          {GROUPS.map((g, gi) => (
            <div
              key={g.label}
              className="glass reveal"
              style={{
                paddingTop: "32px",
                paddingRight: "36px",
                paddingBottom: "32px",
                paddingLeft: "36px",
                transitionDelay: `${gi * 0.08}s`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  marginBottom: "22px",
                }}
              >
                <div
                  style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    background: g.color,
                    boxShadow: `0 0 12px ${g.color}`,
                  }}
                />
                <span
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 700,
                    fontSize: "0.9rem",
                    color: "var(--grey-1)",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {g.label}
                </span>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {g.skills.map((s) => (
                  <span
                    key={s}
                    style={{
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.78rem",
                      paddingTop: "5px",
                      paddingBottom: "5px",
                      paddingLeft: "13px",
                      paddingRight: "13px",
                      borderRadius: "100px",
                      background: `${g.color}12`,
                      border: `0.5px solid ${g.color}35`,
                      color: g.color,
                      transition: "all 0.2s",
                      cursor: "default",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = `${g.color}22`;
                      e.currentTarget.style.borderColor = `${g.color}70`;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = `${g.color}12`;
                      e.currentTarget.style.borderColor = `${g.color}35`;
                    }}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Tools */}
        <div
          className="glass reveal"
          style={{
            paddingTop: "32px",
            paddingRight: "36px",
            paddingBottom: "32px",
            paddingLeft: "36px",
            transitionDelay: "0.35s",
          }}
        >
          <div className="label" style={{ marginBottom: "18px" }}>
            Tools & technologies
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            {TOOLS.map((t) => (
              <span
                key={t}
                className="tag"
                style={{
                  transition: "all 0.25s",
                  cursor: "default",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(124,111,255,0.12)";
                  e.currentTarget.style.borderColor = "rgba(124,111,255,0.3)";
                  e.currentTarget.style.color = "var(--accent-3)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "var(--grey-4)";
                  e.currentTarget.style.borderColor = "var(--border)";
                  e.currentTarget.style.color = "var(--grey-2)";
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
