"use client";
import { useEffect, useRef } from "react";

export default function About() {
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
      { threshold: 0.15 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section
      id="about"
      ref={ref}
      style={{ position: "relative", zIndex: 2, padding: "140px 6%" }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div className="reveal" style={{ marginBottom: "80px" }}>
          <div className="label" style={{ marginBottom: "16px" }}>
            About me
          </div>
          <h2
            className="display"
            style={{
              fontSize: "clamp(2.5rem,5vw,4rem)",
              color: "var(--white)",
              maxWidth: "700px",
            }}
          >
            I build backend systems that{" "}
            <span className="grad-text">actually scale.</span>
          </h2>
        </div>

        <div
          className="about-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "24px",
          }}
        >
          {/* Bio card */}
          <div
            className="glass reveal about-bio"
            style={{
              padding: "40px",
              gridRow: "span 2",
              transitionDelay: "0.1s",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "1.05rem",
                lineHeight: 1.85,
                color: "var(--grey-2)",
                marginBottom: "24px",
              }}
            >
              I&apos;m a CS undergraduate focused on backend engineering and
              distributed systems. My work sits at the intersection of clean
              architecture and systems thinking — I care about the{" "}
              <em style={{ color: "var(--grey-1)", fontStyle: "normal" }}>
                why
              </em>{" "}
              behind every design decision.
            </p>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "1.05rem",
                lineHeight: 1.85,
                color: "var(--grey-2)",
                marginBottom: "24px",
              }}
            >
              Currently building{" "}
              <strong style={{ color: "var(--accent-3)", fontWeight: 500 }}>
                Charon
              </strong>{" "}
              — a distributed job queue from first principles, with priority
              scheduling, retry logic, and observability. No BullMQ. No
              shortcuts.
            </p>
            <div
              style={{
                marginTop: "28px",
                display: "flex",
                gap: "12px",
                flexWrap: "wrap",
              }}
            >
              {["Node.js", "C++", "MongoDB", "Redis", "System Design"].map(
                (t) => (
                  <span
                    key={t}
                    style={{
                      background: "var(--grey-4)",
                      color: "var(--grey-1)",
                      padding: "6px 12px",
                      borderRadius: "20px",
                      fontSize: "0.8rem",
                      fontWeight: 500,
                      textTransform: "none",
                    }}
                  >
                    {t}
                  </span>
                ),
              )}
            </div>
          </div>

          {/* Stat cards */}
          {[
            {
              value: "Internship",
              label: "MERN Stack Web Developer Intern",
              sub: "Hands-on experience in full-stack development using MERN stack, building real-world applications and collaborating on team projects at Placify Technologies.",
            },
            {
              value: "Certificates",
              label: "Certifications",
              sub: "• MERN Stack Developer (Placify Technologies)\n• Data Structures & Algorithms (Skillstone)",
            },
            {
              value: "CS Undergrad",
              label: "Computer Science",
              sub: "Backend & Systems focus",
            },
            {
              value: "500+",
              label: "Problems Solved",
              sub: "LeetCode & GFG, 1593 rating, Top 25%",
            },
          ].map((s, i) => (
            <div
              key={s.label}
              className="glass reveal lift"
              style={{
                padding: "18px 22px",
                transitionDelay: `${0.15 + i * 0.08}s`,
              }}
            >
              <div
                className="display"
                style={{
                  fontSize: "clamp(1.35rem, 3vw, 1.75rem)",
                  color: "var(--white)",
                  marginBottom: "4px",
                  lineHeight: 1.15,
                }}
              >
                {s.value}
              </div>
              <div
                style={{
                  fontWeight: 600,
                  fontSize: "0.85rem",
                  color: "var(--grey-1)",
                  marginBottom: "3px",
                  lineHeight: 1.3,
                }}
              >
                {s.label}
              </div>
              <div
                className="label"
                style={{
                  color: "var(--grey-2)",
                  fontSize: "0.75rem",
                  lineHeight: 1.45,
                  whiteSpace: "pre-line",
                  textTransform: "none",
                  letterSpacing: "0.02em",
                }}
              >
                {s.sub}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
