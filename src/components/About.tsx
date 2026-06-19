"use client";

import React, { useState } from "react";

export default function About() {
  const [activeTab, setActiveTab] = useState("education");

  return (
    <section id="about" className="section about-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title"><span className="gradient-text">About Me</span></h2>
          <p className="section-subtitle">Bridging the gap between robust backend systems and modern frontend interfaces.</p>
        </div>

        <div className="about-grid">
          <div className="about-bio glass-panel">
            <h3>Who I Am</h3>
            <p>
              I am a Software Developer and Technical Consultant with a deep passion for building high-performance systems and automating complex workflows. My approach combines clean, modular architecture with robust backend integration pipelines.
            </p>
            <p>
              Having worked extensively on enterprise SCM and ERP integrations, I enjoy solving data validation, transformation, and database persistence challenges. Currently, I focus heavily on utilizing TypeScript, Node.js, and modern AI platforms to build reliable software solutions.
            </p>

            <div className="bio-details">
              <div className="detail-item">
                <span className="label">Location</span>
                <span className="value">Coimbatore, India</span>
              </div>
              <div className="detail-item">
                <span className="label">Email</span>
                <span className="value">jeevikaashrikrishnan@gmail.com</span>
              </div>
              <div className="detail-item">
                <span className="label">Phone</span>
                <span className="value">+91 9787452939</span>
              </div>
            </div>
          </div>

          <div className="about-tabs-container">
            <div className="tab-buttons">
              <button
                className={`tab-btn ${activeTab === "education" ? "active" : ""}`}
                onClick={() => setActiveTab("education")}
              >
                Education & Certifications
              </button>
              <button
                className={`tab-btn ${activeTab === "tools" ? "active" : ""}`}
                onClick={() => setActiveTab("tools")}
              >
                Tools & Languages
              </button>
            </div>

            <div className="tab-content glass-panel">
              {activeTab === "education" && (
                <div className="education-tab">
                  <div className="edu-item">
                    <div className="item-header">
                      <h4>B.Tech in Information Technology</h4>
                      <span className="item-date">2019 - 2023</span>
                    </div>
                    <p className="item-location">Sri Shakthi Institute of Engineering & Technology, Coimbatore</p>
                    <ul className="item-bullets">
                      <li><strong>CGPA:</strong> 8.1 / 10</li>
                      <li><strong>Graduation Project:</strong> E-cart System (Full Stack web application)</li>
                    </ul>
                  </div>

                  <hr className="divider" />

                  <div className="certs-list">
                    <h4>Certifications & Licenses</h4>
                    <div className="certs-grid">
                      <div className="cert-card">
                        <h5>Node.js Developer Path</h5>
                        <p>MongoDB Academy</p>
                      </div>
                      <div className="cert-card">
                        <h5>Anthropic AI Certifications</h5>
                        <p>Anthropic Developer Platform</p>
                      </div>
                      <div className="cert-card">
                        <h5>Claude Code in Action</h5>
                        <p>Anthropic developer ecosystem</p>
                      </div>
                      <div className="cert-card">
                        <h5>Web Developer</h5>
                        <p>Verzeo</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "tools" && (
                <div className="tools-tab">
                  <div className="tools-section">
                    <h4>Development Tools</h4>
                    <div className="tools-grid">
                      {["Visual Studio Code", "Cursor", "Postman", "Git", "Claude"].map((tool) => (
                        <div key={tool} className="tool-badge">
                          {tool}
                        </div>
                      ))}
                    </div>
                  </div>

                  <hr className="divider" />

                  <div className="languages-section">
                    <h4>Languages</h4>
                    <div className="lang-bars">
                      <div className="lang-item">
                        <div className="lang-info">
                          <span>English</span>
                          <span>Proficient (C2)</span>
                        </div>
                        <div className="lang-bar-bg">
                          <div className="lang-bar-fill fill-100"></div>
                        </div>
                      </div>

                      <div className="lang-item">
                        <div className="lang-info">
                          <span>Tamil</span>
                          <span>Proficient (C2)</span>
                        </div>
                        <div className="lang-bar-bg">
                          <div className="lang-bar-fill fill-100"></div>
                        </div>
                      </div>

                      <div className="lang-item">
                        <div className="lang-info">
                          <span>Hindi</span>
                          <span>Advanced (C1)</span>
                        </div>
                        <div className="lang-bar-bg">
                          <div className="lang-bar-fill fill-80"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .about-section {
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

        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 3rem;
        }

        .about-bio {
          padding: 2.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .about-bio h3 {
          font-size: 1.75rem;
          color: var(--text-primary);
        }

        .about-bio p {
          color: var(--text-secondary);
          line-height: 1.6;
          font-size: 1.05rem;
        }

        .bio-details {
          margin-top: 1rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
          border-top: 1px solid var(--border-color);
          padding-top: 1.5rem;
        }

        .detail-item {
          display: flex;
          justify-content: space-between;
          font-size: 0.95rem;
        }

        .detail-item .label {
          color: var(--text-muted);
          font-weight: 500;
        }

        .detail-item .value {
          color: var(--text-primary);
          font-weight: 600;
        }

        .about-tabs-container {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .tab-buttons {
          display: flex;
          gap: 1rem;
          background: rgba(255, 255, 255, 0.03);
          padding: 0.35rem;
          border-radius: 10px;
          border: 1px solid var(--border-color);
        }

        .tab-btn {
          flex: 1;
          background: none;
          border: none;
          color: var(--text-secondary);
          font-family: var(--font-body);
          font-size: 0.95rem;
          font-weight: 600;
          padding: 0.75rem;
          border-radius: 8px;
          cursor: pointer;
          transition: all var(--transition-fast);
        }

        .tab-btn:hover {
          color: var(--text-primary);
        }

        .tab-btn.active {
          background: var(--accent-brown);
          color: white;
          box-shadow: 0 4px 10px rgba(140, 98, 57, 0.2);
        }

        .tab-content {
          padding: 2.5rem;
          min-height: 400px;
        }

        .divider {
          border: 0;
          height: 1px;
          background: var(--border-color);
          margin: 2rem 0;
        }

        /* Education Tab Styles */
        .edu-item h4 {
          font-size: 1.25rem;
          color: var(--text-primary);
        }

        .item-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.5rem;
        }

        .item-date {
          font-size: 0.85rem;
          color: var(--accent-brown);
          font-weight: 600;
          background: rgba(140, 98, 57, 0.08);
          padding: 0.2rem 0.6rem;
          border-radius: 4px;
        }

        .item-location {
          color: var(--text-muted);
          font-size: 0.9rem;
          margin-bottom: 0.75rem;
        }

        .item-bullets {
          list-style-position: inside;
          color: var(--text-secondary);
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          font-size: 0.95rem;
        }

        .certs-list h4 {
          margin-bottom: 1.25rem;
          font-size: 1.1rem;
          color: var(--text-primary);
        }

        .certs-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }

        .cert-card {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--border-color);
          padding: 1rem;
          border-radius: 8px;
          transition: all var(--transition-fast);
        }

        .cert-card:hover {
          border-color: var(--border-color-active);
          transform: translateY(-2px);
        }

        .cert-card h5 {
          font-size: 0.95rem;
          color: var(--text-primary);
          margin-bottom: 0.25rem;
        }

        .cert-card p {
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        /* Tools Tab Styles */
        .tools-section h4, .languages-section h4 {
          margin-bottom: 1.25rem;
          font-size: 1.1rem;
          color: var(--text-primary);
        }

        .tools-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
        }

        .tool-badge {
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid var(--border-color);
          padding: 0.5rem 1rem;
          border-radius: 8px;
          font-size: 0.9rem;
          font-weight: 500;
          color: var(--text-secondary);
        }

        .lang-bars {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .lang-info {
          display: flex;
          justify-content: space-between;
          font-size: 0.95rem;
          margin-bottom: 0.4rem;
        }

        .lang-bar-bg {
          height: 6px;
          background: rgba(255, 255, 255, 0.05);
          border-radius: 10px;
          overflow: hidden;
        }

        .lang-bar-fill {
          height: 100%;
          background: linear-gradient(90deg, var(--accent-brown), var(--accent-gold));
          border-radius: 10px;
        }

        .fill-100 { width: 100%; }
        .fill-80 { width: 80%; }

        /* Responsiveness */
        @media (max-width: 900px) {
          .about-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
          .tab-content {
            min-height: auto;
          }
        }

        @media (max-width: 500px) {
          .item-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.5rem;
          }
          .certs-grid {
            grid-template-columns: 1fr;
          }
          .about-bio {
            padding: 1.5rem;
          }
          .tab-content {
            padding: 1.5rem;
          }
        }
      `}</style>
    </section>
  );
}
