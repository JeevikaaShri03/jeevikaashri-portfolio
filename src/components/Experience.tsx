"use client";

import React, { useState } from "react";

interface JobDetail {
  title: string;
  role: string;
  duration: string;
  location: string;
  bullets: string[];
}

export default function Experience() {
  const [activeJob, setActiveJob] = useState<number | null>(0);

  const jobs: JobDetail[] = [
    {
      title: "4i apps solutions",
      role: "Technical Consultant",
      duration: "06/2026 - Current",
      location: "Chennai / Coimbatore (Hybrid)",
      bullets: [
        "Led end-to-end backend integrations with Oracle Fusion Cloud using TypeScript and Node.js",
        "Architected REST API pipelines across 10+ SCM and ERP modules, reducing integration errors by 35%",
        "Owned data transformation and status tracking logic across complex upload workflows",
        "Collaborated with cross-functional teams to deliver scalable enterprise integration solutions"
      ]
    },
    {
      title: "4i apps solutions",
      role: "Senior Associate Technical Consultant",
      duration: "06/2024 - 06/2026",
      location: "Chennai",
      bullets: [
        "Built and maintained Oracle Fusion Cloud integrations for ASN uploads, item master, and price list modules",
        "Designed modular TypeScript services with database persistence and structured error reporting",
        "Developed payload grouping and transformation logic for Oracle SCM REST API workflows",
        "Debugged and resolved critical integration issues across header, line, and status update flows"
      ]
    },
    {
      title: "4i apps solutions",
      role: "Associate Technical Consultant",
      duration: "06/2023 - 05/2024",
      location: "Chennai",
      bullets: [
        "Developed backend REST API integrations using Node.js and TypeScript for Oracle SCM Cloud",
        "Implemented validation logic and transformed payloads for enterprise ERP data uploads, ensuring data integrity and compliance",
        "Built cross-reference mapping and item category management modules to enhance data organization and retrieval",
        "Supported end-to-end testing and resolved issues for Oracle Fusion Cloud upload workflows, improving overall process reliability"
      ]
    }
  ];

  return (
    <section id="experience" className="section experience-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title"><span className="gradient-text">Work Experience</span></h2>
          <p className="section-subtitle">My professional timeline showing growth and experience in technical consulting.</p>
        </div>

        <div className="timeline-container">
          <div className="timeline-track"></div>
          
          {jobs.map((job, index) => {
            const isActive = activeJob === index;
            return (
              <div 
                key={index} 
                className={`timeline-item ${isActive ? "active" : ""}`}
                onClick={() => setActiveJob(index)}
              >
                <div className="timeline-marker">
                  <div className="marker-inner"></div>
                </div>

                <div className="timeline-card glass-panel">
                  <div className="card-header">
                    <div>
                      <h3 className="job-role">{job.role}</h3>
                      <h4 className="job-company">{job.title}</h4>
                    </div>
                    <div className="job-meta">
                      <span className="job-duration">{job.duration}</span>
                      <span className="job-location">{job.location}</span>
                    </div>
                  </div>
                  
                  <div className={`card-content ${isActive ? "expanded" : "collapsed"}`}>
                    <ul className="bullets-list">
                      {job.bullets.map((bullet, idx) => (
                        <li key={idx}>{bullet}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="expand-indicator">
                    {isActive ? "Click to collapse" : "Click to expand details"}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style jsx>{`
        .experience-section {
          position: relative;
        }

        .section-header {
          text-align: center;
          margin-bottom: 5rem;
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

        .timeline-container {
          position: relative;
          max-width: 900px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 2.5rem;
          padding-left: 2.5rem; /* Space for the line and markers */
        }

        .timeline-track {
          position: absolute;
          left: 10px;
          top: 8px;
          bottom: 8px;
          width: 2px;
          background: linear-gradient(
            to bottom, 
            var(--accent-brown) 0%, 
            var(--accent-grey) 50%, 
            var(--accent-gold) 100%
          );
          opacity: 0.25;
        }

        .timeline-item {
          position: relative;
          cursor: pointer;
        }

        .timeline-marker {
          position: absolute;
          left: -2.5rem;
          top: 1.25rem;
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background: var(--bg-primary);
          border: 2px solid var(--border-color);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 5;
          transition: all var(--transition-fast);
        }

        .marker-inner {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: var(--border-color);
          transition: all var(--transition-fast);
        }

        .timeline-item:hover .timeline-marker {
          border-color: var(--accent-brown);
          box-shadow: 0 0 10px rgba(140, 98, 57, 0.2);
        }

        .timeline-item.active .timeline-marker {
          border-color: var(--accent-brown);
          box-shadow: 0 0 15px rgba(140, 98, 57, 0.35);
        }

        .timeline-item.active .marker-inner {
          background: var(--accent-brown);
        }

        .timeline-card {
          padding: 2rem;
          position: relative;
        }

        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 1.5rem;
        }

        .job-role {
          font-size: 1.35rem;
          color: var(--text-primary);
          margin-bottom: 0.25rem;
        }

        .job-company {
          font-size: 1.05rem;
          color: var(--accent-brown);
          font-weight: 600;
        }

        .job-meta {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 0.25rem;
        }

        .job-duration {
          font-size: 0.9rem;
          color: var(--text-primary);
          font-weight: 600;
        }

        .job-location {
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        .card-content {
          overflow: hidden;
          transition: max-height var(--transition-slow) ease-in-out, opacity var(--transition-normal);
        }

        .card-content.collapsed {
          max-height: 0;
          opacity: 0;
          margin-top: 0;
        }

        .card-content.expanded {
          max-height: 500px;
          opacity: 1;
          margin-top: 1.5rem;
          border-top: 1px solid var(--border-color);
          padding-top: 1.5rem;
        }

        .bullets-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.8rem;
        }

        .bullets-list li {
          color: var(--text-secondary);
          line-height: 1.6;
          font-size: 1rem;
          position: relative;
          padding-left: 1.25rem;
        }

        .bullets-list li::before {
          content: "•";
          position: absolute;
          left: 0;
          color: var(--accent-cyan);
          font-weight: bold;
        }

        .expand-indicator {
          margin-top: 1.25rem;
          font-size: 0.8rem;
          color: var(--text-muted);
          text-align: right;
          font-style: italic;
          transition: color var(--transition-fast);
        }

        .timeline-item:hover .expand-indicator {
          color: var(--text-secondary);
        }

        @media (max-width: 768px) {
          .card-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.75rem;
          }
          
          .job-meta {
            align-items: flex-start;
          }

          .timeline-card {
            padding: 1.5rem;
          }
        }
      `}</style>
    </section>
  );
}
