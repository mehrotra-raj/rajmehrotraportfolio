"use client";
import { useEffect, useRef, useState } from "react";
import { CV_PDF_HREF } from "@/lib/cv";

const roles = [
  "Backend Engineer",
  "Systems Builder",
  "API Architect",
  "DSA Grinder",
];

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  /* typewriter */
  useEffect(() => {
    const cur = roles[roleIdx];
    const delay = deleting ? 35 : 85;
    const t = setTimeout(() => {
      if (!deleting && text.length < cur.length)
        setText(cur.slice(0, text.length + 1));
      else if (!deleting && text.length === cur.length)
        setTimeout(() => setDeleting(true), 2000);
      else if (deleting && text.length > 0)
        setText(cur.slice(0, text.length - 1));
      else {
        setDeleting(false);
        setRoleIdx((i) => (i + 1) % roles.length);
      }
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, roleIdx]);

  /* scroll parallax */
  useEffect(() => {
    const fn = () => {
      if (!wrapRef.current) return;
      const y = window.scrollY;
      wrapRef.current.style.transform = `translateY(${y * 0.28}px)`;
      wrapRef.current.style.opacity = String(1 - y / 600);
    };
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <>
      <section
        id="hero"
        aria-label="Raj Mehrotra"
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          position: "relative",
          padding: "90px 6% 0",
          zIndex: 2,
          overflow: "hidden",
        }}
      >
        <div
          ref={wrapRef}
          style={{
            maxWidth: "900px",
            width: "100%",
            willChange: "transform",
          }}
        >
          {/* Name — sizing in globals.css (.hero-heading) */}
          <h1 className="display hero-heading">
            <span className="hero-heading-line">Raj</span>
            <br />
            <span className="grad-text hero-heading-line">Mehrotra</span>
          </h1>

          {/* Typewriter role */}
          <div
            style={{
              height: "2.4rem",
              marginBottom: "32px",
              marginTop: "16px",
              display: "flex",
              alignItems: "center",
            }}
          >
            <span
              className="mono"
              style={{
                fontSize: "clamp(1rem, 2vw, 1.25rem)",
                color: "var(--grey-2)",
              }}
            >
              {text}
              <span
                style={{
                  borderRight: "2px solid var(--accent)",
                  marginLeft: "2px",
                  animation: "scroll-pulse 1s steps(1) infinite",
                }}
              />
            </span>
          </div>

          {/* Description */}
          <p
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "clamp(1rem,1.5vw,1.15rem)",
              color: "var(--grey-3)",
              lineHeight: 1.8,
              maxWidth: "520px",
              marginBottom: "48px",
              fontWeight: 400,
            }}
          >
            CS undergrad building distributed systems and backend
            infrastructure. Obsessed with clean architecture, performance, and
            production-grade engineering.
          </p>

          {/* CTAs */}
          <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
            <a href="#projects" className="btn btn-primary">
              View my work
            </a>
            <a href="#contact" className="btn btn-ghost">
              Get in touch
            </a>
            <a
              href={CV_PDF_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              View CV ↗
            </a>
          </div>

          {/* Stats row */}
          <div
            className="hero-stats-row"
            style={{
              display: "flex",
              gap: "40px",
              marginTop: "72px",
              paddingTop: "40px",
              borderTop: "1px solid var(--border)",
            }}
          >
            {[
              { n: "5+", label: "Projects shipped" },
              { n: "Top 25%", label: "LeetCode contests" },
              { n: "500+", label: "Problems solved" },
              { n: "production-grade", label: "Interview target" },
            ].map((s) => (
              <div key={s.label}>
                <div
                  className="display"
                  style={{
                    fontSize: "1.6rem",
                    color: "var(--white)",
                    marginBottom: "2px",
                  }}
                >
                  {s.n}
                </div>
                <div className="label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          style={{
            position: "absolute",
            bottom: "40px",
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <span
            className="label"
            style={{ fontSize: "0.6rem", letterSpacing: "0.2em" }}
          >
            scroll
          </span>
          <div className="scroll-line" />
        </div>
      </section>
    </>
  );
}
