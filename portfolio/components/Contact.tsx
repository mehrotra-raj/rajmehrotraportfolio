"use client";
import { useEffect, useRef, useState } from "react";
import { CV_PDF_HREF } from "@/lib/cv";

const SOCIALS = [
  {
    label: "CV",
    handle: "PDF — opens in new tab",
    href: CV_PDF_HREF,
    color: "var(--accent-3)",
  },
  {
    label: "GitHub",
    handle: "mehrotra-raj",
    href: "https://github.com/mehrotra-raj",
    color: "var(--grey-1)",
  },
  {
    label: "LinkedIn",
    handle: "mehrotra-raj",
    href: "https://linkedin.com/in/mehrotra-raj",
    color: "#7c6fff",
  },
  {
    label: "LeetCode",
    handle: "mehrotra-raj",
    href: "https://leetcode.com/mehrotra-raj",
    color: "#f59e0b",
  },
  {
    label: "Email",
    handle: "rajmehrotra078@gmail.com",
    href: "mailto:rajmehrotra078@gmail.com",
    color: "#c4b5fd",
  },
];

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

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

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    await new Promise((r) => setTimeout(r, 1600));
    setSending(false);
    setSent(true);
  };

  return (
    <section
      id="contact"
      ref={ref}
      style={{ position: "relative", zIndex: 2, padding: "100px 6% 160px" }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div className="reveal" style={{ marginBottom: "80px" }}>
          <div className="label" style={{ marginBottom: "16px" }}>
            Get in touch
          </div>
          <h2
            className="display"
            style={{
              fontSize: "clamp(2.5rem,5vw,4rem)",
              color: "var(--white)",
              maxWidth: "600px",
            }}
          >
            Let&apos;s build something{" "}
            <span className="grad-text">great together.</span>
          </h2>
          <p
            style={{
              marginTop: "20px",
              color: "var(--grey-3)",
              fontSize: "1.05rem",
              lineHeight: 1.7,
              maxWidth: "480px",
            }}
          >
            Open to backend engineering roles, SDE internships, freelance
            projects, and collaborative projects.
          </p>
        </div>

        <div
          className="contact-layout"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1.5fr",
            gap: "24px",
          }}
        >
          {/* Socials */}
          <div
            style={{ display: "flex", flexDirection: "column", gap: "12px" }}
          >
            {SOCIALS.map((s, i) => (
              <a
                key={s.label}
                href={s.href}
                target={
                  s.href.startsWith("mailto:") || s.href.startsWith("tel:")
                    ? undefined
                    : "_blank"
                }
                rel={
                  s.href.startsWith("mailto:") || s.href.startsWith("tel:")
                    ? undefined
                    : "noopener noreferrer"
                }
                className="glass reveal"
                style={{
                  padding: "22px 28px",
                  textDecoration: "none",
                  display: "flex",
                  alignItems: "center",
                  gap: "16px",
                  transition: "all 0.3s cubic-bezier(0.16,1,0.3,1)",
                  transitionDelay: `${i * 0.07}s`,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateX(6px)";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)";
                  e.currentTarget.style.background = "rgba(255,255,255,0.05)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateX(0)";
                  e.currentTarget.style.borderColor = "var(--border)";
                  e.currentTarget.style.background = "var(--surface)";
                }}
              >
                <div
                  style={{
                    width: "3px",
                    height: "32px",
                    borderRadius: "2px",
                    background: s.color,
                    flexShrink: 0,
                  }}
                />
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontSize: "0.78rem",
                      fontWeight: 600,
                      color: "var(--grey-1)",
                      marginBottom: "2px",
                    }}
                  >
                    {s.label}
                  </div>
                  <div
                    className="mono"
                    style={{ fontSize: "0.72rem", color: "var(--grey-3)" }}
                  >
                    {s.handle}
                  </div>
                </div>
                <span style={{ color: "var(--grey-3)", fontSize: "0.9rem" }}>
                  ↗
                </span>
              </a>
            ))}

            {/* Availability */}
            <div
              className="glass reveal"
              style={{
                padding: "24px 28px",
                marginTop: "8px",
                border: "1px solid rgba(34,197,94,0.15)",
                background: "rgba(34,197,94,0.03)",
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
                <div
                  style={{
                    width: "6px",
                    height: "6px",
                    borderRadius: "50%",
                    background: "#22c55e",
                    boxShadow: "0 0 8px #22c55e",
                    animation: "scroll-pulse 2s infinite",
                  }}
                />
                <span
                  style={{
                    fontSize: "0.8rem",
                    fontWeight: 600,
                    color: "#22c55e",
                  }}
                >
                  Available now
                </span>
              </div>
              <p className="label" style={{ lineHeight: 1.7 }}>
                Seeking backend / SDE roles. Response time under 24 hours.
              </p>
            </div>
          </div>

          {/* Form */}
          <div
            className="glass-2 reveal"
            style={{ padding: "48px", transitionDelay: "0.1s" }}
          >
            {sent ? (
              <div style={{ textAlign: "center", padding: "60px 0" }}>
                <div
                  style={{
                    width: "56px",
                    height: "56px",
                    borderRadius: "50%",
                    background: "rgba(124,111,255,0.12)",
                    border: "1px solid rgba(124,111,255,0.3)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 20px",
                    fontSize: "1.4rem",
                  }}
                >
                  ✓
                </div>
                <h3
                  className="display"
                  style={{
                    fontSize: "1.5rem",
                    color: "var(--white)",
                    marginBottom: "10px",
                  }}
                >
                  Message sent!
                </h3>
                <p style={{ color: "var(--grey-3)", fontSize: "0.9rem" }}>
                  I&apos;ll get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form
                onSubmit={submit}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "20px",
                }}
              >
                <div
                  className="contact-form-row"
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "16px",
                  }}
                >
                  {[
                    {
                      id: "name",
                      label: "Name",
                      type: "text",
                      ph: "Your name",
                    },
                    {
                      id: "email",
                      label: "Email",
                      type: "email",
                      ph: "your@email.com",
                    },
                  ].map((f) => (
                    <div key={f.id}>
                      <label
                        style={{
                          display: "block",
                          fontSize: "0.78rem",
                          color: "var(--grey-3)",
                          marginBottom: "8px",
                          fontWeight: 500,
                        }}
                      >
                        {f.label}
                      </label>
                      <input
                        type={f.type}
                        placeholder={f.ph}
                        required
                        value={form[f.id as keyof typeof form]}
                        onChange={(e) =>
                          setForm((p) => ({ ...p, [f.id]: e.target.value }))
                        }
                        className="input"
                      />
                    </div>
                  ))}
                </div>
                <div>
                  <label
                    style={{
                      display: "block",
                      fontSize: "0.78rem",
                      color: "var(--grey-3)",
                      marginBottom: "8px",
                      fontWeight: 500,
                    }}
                  >
                    Message
                  </label>
                  <textarea
                    className="input"
                    placeholder="What's on your mind…"
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) =>
                      setForm((p) => ({ ...p, message: e.target.value }))
                    }
                    style={{ resize: "vertical" }}
                  />
                </div>
                <button
                  type="submit"
                  disabled={sending}
                  className="btn btn-primary"
                  style={{
                    width: "100%",
                    justifyContent: "center",
                    opacity: sending ? 0.7 : 1,
                  }}
                >
                  {sending ? "Sending…" : "Send message"}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Footer */}
        <div
          className="contact-footer"
          style={{
            marginTop: "100px",
            paddingTop: "40px",
            borderTop: "1px solid var(--border)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span
            className="mono"
            style={{ fontSize: "0.72rem", color: "var(--grey-3)" }}
          >
            © 2026 Raj Mehrotra
          </span>
          <span
            className="mono"
            style={{ fontSize: "0.72rem", color: "var(--grey-3)" }}
          >
            Built with Next.js + Three.js
          </span>
        </div>
      </div>
    </section>
  );
}
