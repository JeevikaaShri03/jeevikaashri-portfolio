"use client";

import React, { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<{ type: "idle" | "loading" | "success" | "error"; message: string }>({
    type: "idle",
    message: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Client-side validations
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus({ type: "error", message: "Please fill in all fields." });
      return;
    }

    if (!formData.email.includes("@") || !formData.email.includes(".")) {
      setStatus({ type: "error", message: "Please enter a valid email address." });
      return;
    }

    setStatus({ type: "loading", message: "Sending your message..." });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      const data = await res.json();

      if (res.ok) {
        setStatus({ type: "success", message: data.message });
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus({ type: "error", message: data.error || "Failed to send message." });
      }
    } catch (err) {
      console.error(err);
      setStatus({ type: "error", message: "Network error. Please try again." });
    }
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title"><span className="gradient-text">Get In Touch</span></h2>
          <p className="section-subtitle">Have a project in mind, need backend integration, or just want to say hi?</p>
        </div>

        <div className="contact-grid">
          <div className="contact-info glass-panel">
            <h3>Let's Connect</h3>
            <p>
              I am open to new opportunities, backend consulting projects, and enterprise integration collaborations. Drop a message, and I'll respond as soon as possible.
            </p>

            <div className="info-list">
              <div className="info-item">
                <div className="info-icon">✉</div>
                <div>
                  <h4>Email</h4>
                  <a href="mailto:jeevikaashrikrishnan@gmail.com">jeevikaashrikrishnan@gmail.com</a>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon">☎</div>
                <div>
                  <h4>Phone</h4>
                  <a href="tel:+919787452939">+91 9787452939</a>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon">📍</div>
                <div>
                  <h4>Location</h4>
                  <p>Coimbatore, India</p>
                </div>
              </div>
            </div>

            <div className="social-links-container">
              <h4>Social Profile</h4>
              <a 
                href="https://www.linkedin.com/in/jeevikaa-shri-g-n-ba56141a9/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="linkedin-link"
              >
                LinkedIn Profile
              </a>
            </div>
          </div>

          <div className="contact-form-container glass-panel">
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  disabled={status.type === "loading"}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Your email address"
                  disabled={status.type === "loading"}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  rows={6}
                  disabled={status.type === "loading"}
                  required
                ></textarea>
              </div>

              {status.message && (
                <div className={`status-message ${status.type}`}>
                  {status.message}
                </div>
              )}

              <button 
                type="submit" 
                className="submit-btn"
                disabled={status.type === "loading"}
              >
                {status.type === "loading" ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </div>

      <style jsx>{`
        .contact-section {
          position: relative;
          background: rgba(15, 14, 23, 0.3);
        }

        .section-header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .section-title {
          font-size: 2.5rem;
          margin-bottom: 1rem;
        }

        .section-subtitle {
          color: var(--text-secondary);
          font-size: 1.1rem;
          max-width: 600px;
          margin: 0 auto;
        }

        .contact-grid {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 3rem;
          max-width: 1000px;
          margin: 0 auto;
        }

        .contact-info {
          padding: 2.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .contact-info h3 {
          font-size: 1.75rem;
          color: var(--text-primary);
        }

        .contact-info p {
          color: var(--text-secondary);
          line-height: 1.6;
        }

        .info-list {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          margin: 1rem 0;
        }

        .info-item {
          display: flex;
          gap: 1rem;
          align-items: center;
        }

        .info-icon {
          width: 44px;
          height: 44px;
          background: rgba(140, 98, 57, 0.08);
          border: 1px solid var(--border-color);
          border-radius: 8px;
          display: flex;
          justify-content: center;
          align-items: center;
          font-size: 1.2rem;
          color: var(--accent-brown);
        }

        .info-item h4 {
          font-size: 0.9rem;
          color: var(--text-muted);
          margin-bottom: 0.15rem;
        }

        .info-item a, .info-item p {
          font-size: 1rem;
          color: var(--text-primary);
          text-decoration: none;
          font-weight: 500;
          transition: color var(--transition-fast);
        }

        .info-item a:hover {
          color: var(--accent-brown);
        }

        .social-links-container {
          border-top: 1px solid var(--border-color);
          padding-top: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .social-links-container h4 {
          font-size: 0.95rem;
          color: var(--text-muted);
        }

        .linkedin-link {
          display: inline-block;
          background: rgba(140, 98, 57, 0.06);
          border: 1px solid rgba(140, 98, 57, 0.25);
          color: var(--accent-brown);
          padding: 0.6rem 1.2rem;
          border-radius: 6px;
          text-decoration: none;
          font-size: 0.9rem;
          font-weight: 600;
          text-align: center;
          transition: all var(--transition-fast);
          width: fit-content;
        }

        .linkedin-link:hover {
          background: var(--accent-brown);
          color: white;
          box-shadow: 0 4px 12px rgba(140, 98, 57, 0.2);
          transform: translateY(-2px);
        }

        /* Form Styling */
        .contact-form-container {
          padding: 2.5rem;
        }

        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .form-group label {
          font-size: 0.9rem;
          font-weight: 500;
          color: var(--text-secondary);
        }

        .form-group input, .form-group textarea {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--border-color);
          border-radius: 8px;
          padding: 0.8rem 1rem;
          font-family: var(--font-body);
          font-size: 0.95rem;
          color: var(--text-primary);
          transition: all var(--transition-fast);
          width: 100%;
        }

        .form-group input:focus, .form-group textarea:focus {
          outline: none;
          border-color: var(--border-color-active);
          background: rgba(255, 255, 255, 0.05);
          box-shadow: 0 0 10px rgba(140, 98, 57, 0.1);
        }

        .submit-btn {
          background: linear-gradient(135deg, var(--accent-brown), var(--accent-dark));
          border: none;
          color: white;
          padding: 0.9rem;
          border-radius: 8px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all var(--transition-fast);
          box-shadow: 0 4px 12px rgba(140, 98, 57, 0.15);
          font-family: var(--font-body);
        }

        .submit-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 6px 18px rgba(140, 98, 57, 0.3);
        }

        .submit-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .status-message {
          padding: 0.8rem 1rem;
          border-radius: 6px;
          font-size: 0.9rem;
          line-height: 1.4;
        }

        .status-message.success {
          background: rgba(16, 185, 129, 0.08);
          border: 1px solid rgba(16, 185, 129, 0.2);
          color: #34d399;
        }

        .status-message.error {
          background: rgba(239, 68, 68, 0.08);
          border: 1px solid rgba(239, 68, 68, 0.2);
          color: #f87171;
        }

        .status-message.loading {
          background: rgba(59, 130, 246, 0.08);
          border: 1px solid rgba(59, 130, 246, 0.2);
          color: #60a5fa;
        }

        @media (max-width: 900px) {
          .contact-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }

        @media (max-width: 500px) {
          .contact-info, .contact-form-container {
            padding: 1.5rem;
          }
        }
      `}</style>
    </section>
  );
}
